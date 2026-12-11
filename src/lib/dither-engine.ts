/**
 * Motor matemático de Quantização Híbrida de 1-Bit (Ordered Bayer + Stochastic Blue Noise)
 * com compressão opcional de massas (blackClip/whiteClip) e contorno adaptativo (Edge Ink).
 * Compartilhado entre a interface Web e a interface Terminal (TUI).
 */

export type DitherMode = "hybrid" | "bayer8" | "bayer4" | "bluenoise" | "threshold"
export type SurfaceRole = "panel" | "organic" | "border" | "text"
export type FinishPresetId = "halftone" | "woodcut" | "obradinn"

export interface FinishPreset {
  readonly id: FinishPresetId
  readonly name: string
  readonly shortName: string
  readonly blackClip: number
  readonly whiteClip: number
  readonly edgeStrength: number
}

export const FINISH_PRESETS: readonly FinishPreset[] = [
  {
    id: "halftone",
    name: "Halftone (Padrão)",
    shortName: "Halftone",
    blackClip: 0.0,
    whiteClip: 1.0,
    edgeStrength: 0.0,
  },
  {
    id: "woodcut",
    name: "Xilogravura",
    shortName: "Xilogravura",
    blackClip: 0.18,
    whiteClip: 0.82,
    edgeStrength: 0.45,
  },
  {
    id: "obradinn",
    name: "Obra Dinn",
    shortName: "Obra Dinn",
    blackClip: 0.28,
    whiteClip: 0.72,
    edgeStrength: 0.75,
  },
]

export function getFinishPreset(id: FinishPresetId): FinishPreset {
  return FINISH_PRESETS.find((p) => p.id === id) ?? FINISH_PRESETS[0]
}

export function nextFinishPresetId(current: FinishPresetId): FinishPresetId {
  const idx = Math.max(
    0,
    FINISH_PRESETS.findIndex((p) => p.id === current),
  )
  return FINISH_PRESETS[(idx + 1) % FINISH_PRESETS.length].id
}

export interface ThresholdMap {
  readonly name: string
  readonly size: number
  /** Valores normalizados em (0, 1), indexados por y * size + x. */
  readonly values: Float32Array
}

/** Etapa 1: Conversão para luminância perceptual (Rec. 601 / especificação GLSL). */
export function rgbToLuminance(r: number, g: number, b: number): number {
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255
}

/** Etapa 1 (canais já normalizados em 0..1). */
export function luminance01(r: number, g: number, b: number): number {
  return 0.299 * r + 0.587 * g + 0.114 * b
}

/** Limita um valor ao intervalo [0, 1]. */
export function clamp01(value: number): number {
  return Math.max(0, Math.min(1, value))
}

/**
 * Etapa 1.5 (Opcional): Compressão de faixa / Massas sólidas (Dither Band).
 * Abaixo de `blackClip` vira 0.0 (escuro sólido); acima de `whiteClip` vira 1.0 (claro sólido).
 * Com (0.0, 1.0), preserva integralmente a luminância original.
 */
export function crushLuminance(luminance: number, blackClip: number, whiteClip: number): number {
  if (blackClip <= 0 && whiteClip >= 1) {
    return clamp01(luminance)
  }
  const span = Math.max(0.01, whiteClip - blackClip)
  return clamp01((luminance - blackClip) / span)
}

/** Etapa 2A: Matriz de Bayer recursiva (2x2, 4x4, 8x8) normalizada em (0, 1). */
export function createBayerMatrix(size: 2 | 4 | 8): ThresholdMap {
  let matrix: number[][] = [
    [0, 2],
    [3, 1],
  ]
  while (matrix.length < size) {
    const n = matrix.length
    const next: number[][] = Array.from({ length: n * 2 }, () => Array.from({ length: n * 2 }, () => 0))
    for (let y = 0; y < n; y++) {
      for (let x = 0; x < n; x++) {
        const base = matrix[y][x] * 4
        next[y][x] = base
        next[y][x + n] = base + 2
        next[y + n][x] = base + 3
        next[y + n][x + n] = base + 1
      }
    }
    matrix = next
  }

  const total = size * size
  const values = new Float32Array(total)
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      values[y * size + x] = (matrix[y][x] + 0.5) / total
    }
  }
  return { name: `Bayer ${size}x${size}`, size, values }
}

/** PRNG determinístico Mulberry32 para reprodutibilidade do Blue Noise. */
function mulberry32(seed: number): () => number {
  let state = seed >>> 0
  return () => {
    state = (state + 0x6d2b79f5) >>> 0
    let t = Math.imul(state ^ (state >>> 15), 1 | state)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/**
 * Etapa 2B: Gerador Void-and-Cluster (Ulichney 1993) de mapa Blue Noise tileable (periódico).
 * Usa kernel gaussiano toroidal com atualizações incrementais de energia para rodar em ~15-25ms
 * em 64x64 preservando a distribuição espectral de alta frequência sem padrões visíveis.
 */
export function createBlueNoiseMap(size = 64, sigma = 1.5, seed = 0x1b17d174): ThresholdMap {
  const total = size * size
  const radius = Math.min(Math.floor(size / 2), Math.max(4, Math.ceil(sigma * 4)))
  const span = radius * 2 + 1
  const kernel = new Float32Array(span * span)
  const twoSigmaSq = 2 * sigma * sigma
  for (let dy = -radius; dy <= radius; dy++) {
    for (let dx = -radius; dx <= radius; dx++) {
      const distSq = dx * dx + dy * dy
      kernel[(dy + radius) * span + (dx + radius)] = Math.exp(-distSq / twoSigmaSq)
    }
  }

  const wrapCoord = (value: number): number => {
    const m = value % size
    return m < 0 ? m + size : m
  }

  const addDelta = (energy: Float32Array, index: number, sign: number): void => {
    const cx = index % size
    const cy = (index - cx) / size
    for (let dy = -radius; dy <= radius; dy++) {
      const ny = wrapCoord(cy + dy) * size
      const kRow = (dy + radius) * span
      for (let dx = -radius; dx <= radius; dx++) {
        const nx = wrapCoord(cx + dx)
        energy[ny + nx] += sign * kernel[kRow + dx + radius]
      }
    }
  }

  const findTightestCluster = (binary: Uint8Array, energy: Float32Array): number => {
    let bestIndex = -1
    let bestEnergy = Number.NEGATIVE_INFINITY
    for (let i = 0; i < total; i++) {
      if (binary[i] === 1 && energy[i] > bestEnergy) {
        bestEnergy = energy[i]
        bestIndex = i
      }
    }
    return bestIndex
  }

  const findLargestVoid = (binary: Uint8Array, energy: Float32Array): number => {
    let bestIndex = -1
    let bestEnergy = Number.POSITIVE_INFINITY
    for (let i = 0; i < total; i++) {
      if (binary[i] === 0 && energy[i] < bestEnergy) {
        bestEnergy = energy[i]
        bestIndex = i
      }
    }
    return bestIndex
  }

  const initialOnes = Math.max(1, Math.round(total * 0.1))
  const binary = new Uint8Array(total)
  const energy = new Float32Array(total)
  const order = new Uint32Array(total)
  for (let i = 0; i < total; i++) {
    order[i] = i
  }
  const rand = mulberry32(seed)
  for (let i = total - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1))
    const tmp = order[i]
    order[i] = order[j]
    order[j] = tmp
  }
  for (let k = 0; k < initialOnes; k++) {
    const idx = order[k]
    binary[idx] = 1
    addDelta(energy, idx, 1)
  }

  const maxRelax = total * 2
  for (let iter = 0; iter < maxRelax; iter++) {
    const cluster = findTightestCluster(binary, energy)
    binary[cluster] = 0
    addDelta(energy, cluster, -1)

    const largestVoid = findLargestVoid(binary, energy)
    binary[largestVoid] = 1
    addDelta(energy, largestVoid, 1)

    if (largestVoid === cluster) {
      break
    }
  }

  const savedBinary = new Uint8Array(binary)
  const savedEnergy = new Float32Array(energy)
  const ranks = new Int32Array(total)

  for (let rank = initialOnes - 1; rank >= 0; rank--) {
    const cluster = findTightestCluster(binary, energy)
    binary[cluster] = 0
    addDelta(energy, cluster, -1)
    ranks[cluster] = rank
  }

  binary.set(savedBinary)
  energy.set(savedEnergy)
  for (let rank = initialOnes; rank < total; rank++) {
    const largestVoid = findLargestVoid(binary, energy)
    binary[largestVoid] = 1
    addDelta(energy, largestVoid, 1)
    ranks[largestVoid] = rank
  }

  const values = new Float32Array(total)
  for (let i = 0; i < total; i++) {
    values[i] = (ranks[i] + 0.5) / total
  }
  return { name: `Blue Noise ${size}x${size}`, size, values }
}

/** Instâncias padrão compartilhadas (pré-calculadas sob demanda). */
export const BAYER_2 = createBayerMatrix(2)
export const BAYER_4 = createBayerMatrix(4)
export const BAYER_8 = createBayerMatrix(8)

let cachedBlueNoise64: ThresholdMap | null = null
export function getBlueNoise64(): ThresholdMap {
  if (!cachedBlueNoise64) {
    cachedBlueNoise64 = createBlueNoiseMap(64, 1.5, 0x1b17d174)
  }
  return cachedBlueNoise64
}

/** Etapa 4 (2D): Amostragem ancorada em coordenadas do documento (evita Screen Door Effect). */
export function sampleThreshold2D(map: ThresholdMap, x: number, y: number): number {
  const s = map.size
  const ix = ((Math.floor(x) % s) + s) % s
  const iy = ((Math.floor(y) % s) + s) % s
  return map.values[iy * s + ix]
}

/**
 * Etapa 4 (3D): Projeção esférica do mapa de ruído ao redor da câmera.
 * Recebe a direção normalizada do raio (dx, dy, dz) no espaço de mundo.
 */
export function sampleThreshold3D(
  map: ThresholdMap,
  dirX: number,
  dirY: number,
  dirZ: number,
  angularResolution = 720,
): number {
  const theta = Math.atan2(dirZ, dirX)
  const phi = Math.acos(Math.max(-1, Math.min(1, dirY)))
  const u = (theta / (2 * Math.PI) + 0.5) * angularResolution
  const v = (phi / Math.PI) * (angularResolution * 0.5)
  return sampleThreshold2D(map, u, v)
}

/** Etapa 3: Quantização binária pura (retorna true para cor clara, false para cor escura). */
export function quantizeBit(luminance: number, threshold: number): boolean {
  return luminance > threshold
}

/**
 * Quantização Híbrida orientada pelo papel semântico do pixel:
 * - panel -> Ordered Bayer 8x8
 * - organic -> Stochastic Blue Noise 64x64
 * - border / text -> 1-bit puro (sem dithering)
 */
export function quantizeHybridPixel(
  luminance: number,
  role: SurfaceRole,
  mode: DitherMode,
  x: number,
  y: number,
  blueNoise: ThresholdMap = getBlueNoise64(),
): boolean {
  if (role === "border" || role === "text") {
    return luminance >= 0.5
  }
  switch (mode) {
    case "hybrid": {
      const map = role === "organic" ? blueNoise : BAYER_8
      return luminance > sampleThreshold2D(map, x, y)
    }
    case "bayer8":
      return luminance > sampleThreshold2D(BAYER_8, x, y)
    case "bayer4":
      return luminance > sampleThreshold2D(BAYER_4, x, y)
    case "bluenoise":
      return luminance > sampleThreshold2D(blueNoise, x, y)
    case "threshold":
      return luminance > 0.5
  }
}

/**
 * Buffer reutilizável de 2 passadas (G-buffer leve) para o Contorno Adaptativo (Etapa 3 opcional).
 * Guarda luminância, papel semântico, profundidade, normal, id de objeto e direção 3D.
 */
export interface SceneGridBuffer {
  width: number
  height: number
  lum: Float32Array
  /** 0=panel, 1=organic, 2=border, 3=text */
  role: Uint8Array
  depth: Float32Array
  nx: Float32Array
  ny: Float32Array
  nz: Float32Array
  objId: Uint8Array
  dirX: Float32Array
  dirY: Float32Array
  dirZ: Float32Array
  has3d: Uint8Array
}

export function createSceneGridBuffer(width: number, height: number): SceneGridBuffer {
  const n = Math.max(1, width * height)
  return {
    width,
    height,
    lum: new Float32Array(n),
    role: new Uint8Array(n),
    depth: new Float32Array(n),
    nx: new Float32Array(n),
    ny: new Float32Array(n),
    nz: new Float32Array(n),
    objId: new Uint8Array(n),
    dirX: new Float32Array(n),
    dirY: new Float32Array(n),
    dirZ: new Float32Array(n),
    has3d: new Uint8Array(n),
  }
}

export function ensureSceneGridBuffer(
  existing: SceneGridBuffer | null,
  width: number,
  height: number,
): SceneGridBuffer {
  if (existing && existing.width === width && existing.height === height) {
    return existing
  }
  return createSceneGridBuffer(width, height)
}

export function roleToCode(role: SurfaceRole): number {
  if (role === "organic") return 1
  if (role === "border") return 2
  if (role === "text") return 3
  return 0
}

export function codeToRole(code: number): SurfaceRole {
  if (code === 1) return "organic"
  if (code === 2) return "border"
  if (code === 3) return "text"
  return "panel"
}

/**
 * Detecta borda de 1px no estilo Obra Dinn usando:
 * - Em regiões 3D (com profundidade/normais): descontinuidade de objeto, profundidade e normal (Roberts-Cross).
 * - Em regiões 2D / fotos: gradiente Sobel 3x3 sobre a luminância.
 * Retorna `0` (não é borda), `1` (borda CLARA sobre área escura), ou `-1` (borda ESCURA sobre área clara).
 */
export function evaluateAdaptiveEdge(
  buf: SceneGridBuffer,
  x: number,
  y: number,
  edgeStrength: number,
  blackClip: number,
  whiteClip: number,
): -1 | 0 | 1 {
  if (edgeStrength <= 0.01) return 0
  const { width, height } = buf
  if (x <= 0 || y <= 0 || x >= width - 1 || y >= height - 1) return 0

  const i = y * width + x
  const iR = i + 1
  const iD = i + width

  let isEdge = false
  const hasGeo = buf.depth[i] > 0 || buf.depth[iR] > 0 || buf.depth[iD] > 0

  if (hasGeo) {
    // Passada geométrica 3D (Object ID + Depth + Normals — estilo Return of the Obra Dinn)
    const idDiff = buf.objId[i] !== buf.objId[iR] || buf.objId[i] !== buf.objId[iD]
    const depthThresh = 0.55 - edgeStrength * 0.42 // 0.55 (fraco) .. 0.13 (forte)
    const dDiff = Math.max(Math.abs(buf.depth[i] - buf.depth[iR]), Math.abs(buf.depth[i] - buf.depth[iD]))

    const dotR = buf.nx[i] * buf.nx[iR] + buf.ny[i] * buf.ny[iR] + buf.nz[i] * buf.nz[iR]
    const dotD = buf.nx[i] * buf.nx[iD] + buf.ny[i] * buf.ny[iD] + buf.nz[i] * buf.nz[iD]
    const normalDiff = Math.max(1 - dotR, 1 - dotD)
    const normalThresh = 0.72 - edgeStrength * 0.54 // 0.72 .. 0.18

    isEdge = (idDiff && edgeStrength >= 0.25) || dDiff > depthThresh || normalDiff > normalThresh
  }

  if (!isEdge) {
    // Passada 2D (Sobel 3x3 na luminância — funciona para fotos e planos 2D)
    const tl = buf.lum[i - width - 1]
    const tc = buf.lum[i - width]
    const tr = buf.lum[i - width + 1]
    const ml = buf.lum[i - 1]
    const mr = buf.lum[i + 1]
    const bl = buf.lum[i + width - 1]
    const bc = buf.lum[i + width]
    const br = buf.lum[i + width + 1]

    const gx = -tl + tr - 2 * ml + 2 * mr - bl + br
    const gy = -tl - 2 * tc - tr + bl + 2 * bc + br
    const mag = Math.hypot(gx, gy)
    const lumThresh = 1.05 - edgeStrength * 0.78 // 1.05 (fraco) .. 0.27 (forte)
    isEdge = mag > lumThresh
  }

  if (!isEdge) return 0

  // Polaridade adaptativa: escolhe cor oposta à luminância média local já comprimida
  const avgRaw = (buf.lum[i] * 2 + buf.lum[i - 1] + buf.lum[i + 1] + buf.lum[i - width] + buf.lum[i + width]) / 6
  const localTone = crushLuminance(avgRaw, blackClip, whiteClip)
  return localTone < 0.48 ? 1 : -1
}

/**
 * Codificação de bloco Unicode para Ordered Dithering no Terminal (Seção 4.B).
 */
const BLOCK_SHADES = [" ", "░", "▒", "▓", "█"] as const

export function orderedBlockChar(
  density: number,
  docX: number,
  docY: number,
  useBayerJitter = true,
): (typeof BLOCK_SHADES)[number] {
  const d = clamp01(density)
  if (d <= 0.01) return " "
  if (d >= 0.99) return "█"
  const scaled = d * (BLOCK_SHADES.length - 1)
  const base = Math.floor(scaled)
  const frac = scaled - base
  const threshold = useBayerJitter ? sampleThreshold2D(BAYER_4, docX, docY) : 0.5
  const idx = Math.min(BLOCK_SHADES.length - 1, frac > threshold ? base + 1 : base)
  return BLOCK_SHADES[idx]
}

/**
 * Mapeamento de bits de sub-pixel 2x4 para glifo Braille Unicode (U+2800..U+28FF).
 */
const BRAILLE_BITS = [0x01, 0x08, 0x02, 0x10, 0x04, 0x20, 0x40, 0x80] as const

export function encodeBrailleMask(mask: number): string {
  return String.fromCharCode(0x2800 + (mask & 0xff))
}

export function brailleBitFor(dx: number, dy: number): number {
  return BRAILLE_BITS[dy * 2 + dx]
}

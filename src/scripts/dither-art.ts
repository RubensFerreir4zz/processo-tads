/**
 * Artes procedurais em dither blue noise (duotone papel + tinta).
 * Cada cena é uma função de luminância (0 = tinta, 1 = papel).
 */
import { getBlueNoise64, sampleThreshold2D } from "../lib/dither-engine"

type Scene = (u: number, v: number, aspect: number) => number

const PIXEL = 2 // px CSS por ponto de dither

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

/* ── Cena 1: porta aberta com luz no fim do cômodo ─────────── */
const doorway: Scene = (u, v) => {
  const vpx = 0.5
  const vpy = 0.47
  const bx0 = 0.29
  const bx1 = 0.71
  const by0 = 0.17
  const by1 = 0.72
  const dx = u - vpx
  const dy = v - vpy
  const sx = dx > 0 ? dx / (bx1 - vpx) : -dx / (vpx - bx0)
  const sy = dy > 0 ? dy / (by1 - vpy) : -dy / (vpy - by0)
  const s = Math.max(sx, sy)
  const t = 1 / Math.max(1, s) // 1 na parede do fundo, menor perto de quem olha

  // folha da porta, aberta na direção de quem olha (desenhada por cima de tudo)
  const hinge = 0.565
  const free = 0.635
  if (u > hinge && u < free) {
    const k = (u - hinge) / (free - hinge)
    const top = 0.37 - 0.05 * k
    const bot = 0.72 + 0.05 * k
    if (v > top && v < bot) return 0.22 + 0.18 * k
  }

  // arestas do cômodo: contorno da parede do fundo e as quatro quinas em perspectiva
  if (s > 1 && s < 1.018) return 0.1
  if (s > 1 && Math.abs(sx - sy) < 0.011 * s) return 0.1

  if (s <= 1) {
    // parede do fundo
    const inDoor = u > 0.435 && u < 0.565 && v > 0.37 && v <= by1
    if (inDoor) return 0.94 + 0.06 * smooth(0.37, 0.72, v)
    const frame = u > 0.425 && u < 0.575 && v > 0.36 && v <= by1
    if (frame) return 0.12
    const glow = Math.exp(-((u - 0.5) ** 2 / 0.018 + (v - 0.56) ** 2 / 0.06))
    return 0.58 + 0.4 * glow
  }

  if (sy >= sx) {
    if (dy > 0) {
      // piso: tábuas convergindo ao ponto de fuga + luz derramada
      const ray = dx / dy
      const boards = 0.5 + 0.5 * Math.sin(ray * 22)
      let floor = 0.5 + 0.3 * t + 0.06 * boards
      const depth = (v - by1) / (1 - by1)
      const half = 0.065 + 0.17 * depth
      const center = 0.5 + 0.03 * depth
      const spill = smooth(half, half * 0.55, Math.abs(u - center)) * (0.95 - 0.5 * depth)
      floor = Math.max(floor, spill)
      return floor
    }
    return 0.4 + 0.3 * t // teto
  }
  return 0.44 + 0.3 * t // paredes laterais
}

/* ── Cena 2: uma chave sobre o papel ───────────────────────── */
const sdBox = (px: number, py: number, cx: number, cy: number, hx: number, hy: number) => {
  const qx = Math.abs(px - cx) - hx
  const qy = Math.abs(py - cy) - hy
  const ox = Math.max(qx, 0)
  const oy = Math.max(qy, 0)
  return Math.hypot(ox, oy) + Math.min(Math.max(qx, qy), 0)
}

const keySdf = (x: number, y: number) => {
  const ring = Math.abs(Math.hypot(x + 0.3, y) - 0.15) - 0.048
  const shaft = sdBox(x, y, 0.13, 0, 0.3, 0.034)
  const collar = sdBox(x, y, -0.115, 0, 0.022, 0.065)
  const t1 = sdBox(x, y, 0.37, 0.075, 0.035, 0.055)
  const t2 = sdBox(x, y, 0.26, 0.06, 0.022, 0.045)
  return Math.min(ring, shaft, collar, t1, t2)
}

const key: Scene = (u, v, aspect) => {
  const a = -0.38
  let x = (u - 0.5) * aspect
  let y = v - 0.5
  const cs = Math.cos(a)
  const sn = Math.sin(a)
  ;[x, y] = [x * cs - y * sn, x * sn + y * cs]
  x *= 0.92
  y *= 0.92

  const d = keySdf(x, y)
  if (d < 0) {
    const e = 0.002
    const gx = (keySdf(x + e, y) - keySdf(x - e, y)) / (2 * e)
    const gy = (keySdf(x, y + e) - keySdf(x, y - e)) / (2 * e)
    const h = Math.min(1, -d / 0.03)
    let nx = -gx * (1 - h)
    let ny = -gy * (1 - h)
    let nz = h + 0.15
    const len = Math.hypot(nx, ny, nz) || 1
    nx /= len
    ny /= len
    nz /= len
    const lambert = Math.max(0, nx * -0.5 + ny * -0.55 + nz * 0.67)
    if (d > -0.005) return 0.1
    return 0.1 + 0.78 * lambert
  }
  const shadow = smooth(0.06, -0.01, keySdf(x - 0.03, y - 0.04)) * 0.42
  return 1.02 - 0.08 * v - shadow
}

const scenes: Record<string, Scene> = { doorway, key }

/* ── Cores ──────────────────────────────────────────────────── */
const probe = document.createElement("canvas").getContext("2d", { willReadFrequently: true })!
function toRgb(color: string): [number, number, number] {
  probe.clearRect(0, 0, 1, 1)
  probe.fillStyle = "#000"
  probe.fillStyle = color
  probe.fillRect(0, 0, 1, 1)
  const [r, g, b] = probe.getImageData(0, 0, 1, 1).data
  return [r, g, b]
}

/* ── Renderização ───────────────────────────────────────────── */
function render(canvas: HTMLCanvasElement) {
  const scene = scenes[canvas.dataset.art ?? ""]
  if (!scene) return
  const rect = canvas.getBoundingClientRect()
  const w = Math.max(1, Math.round(rect.width / PIXEL))
  const h = Math.max(1, Math.round(rect.height / PIXEL))
  if (canvas.width !== w) canvas.width = w
  if (canvas.height !== h) canvas.height = h

  const style = getComputedStyle(canvas)
  const paper = toRgb(style.getPropertyValue("--sheet").trim() || "#fcfcfa")
  const ink = toRgb(style.getPropertyValue("--art-ink").trim() || "#1b1d1f")
  const noise = getBlueNoise64()
  const ctx = canvas.getContext("2d")!
  const img = ctx.createImageData(w, h)
  const data = img.data
  const aspect = w / h

  for (let y = 0; y < h; y++) {
    const v = (y + 0.5) / h
    for (let x = 0; x < w; x++) {
      const u = (x + 0.5) / w
      const lum = scene(u, v, aspect)
      const c = lum > sampleThreshold2D(noise, x, y) ? paper : ink
      const i = (y * w + x) * 4
      data[i] = c[0]
      data[i + 1] = c[1]
      data[i + 2] = c[2]
      data[i + 3] = 255
    }
  }
  ctx.putImageData(img, 0, 0)
}

let mounted = false
export function mountDitherArt() {
  if (mounted) return
  mounted = true
  const canvases = [...document.querySelectorAll<HTMLCanvasElement>("canvas[data-art]")]
  const pending = new Map<HTMLCanvasElement, number>()
  const schedule = (c: HTMLCanvasElement) => {
    cancelAnimationFrame(pending.get(c) ?? 0)
    pending.set(c, requestAnimationFrame(() => render(c)))
  }
  const ro = new ResizeObserver((entries) => entries.forEach((e) => schedule(e.target as HTMLCanvasElement)))
  canvases.forEach((c) => ro.observe(c))
}

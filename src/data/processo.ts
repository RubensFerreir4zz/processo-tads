/**
 * Fonte única do processo Floorplan.
 * Página, fichas, matriz RACI, diagrama UML e planta baixa leem daqui.
 */

export type RoleId = "owner" | "steward" | "lead" | "builders" | "inspector" | "residents" | "surveyor"
export type Raci = "R" | "A" | "C" | "P" | "I"
export type PhaseId = "foundation" | "days" | "handover" | "continuous"
export type RoomType = "feature" | "hallway" | "courtyard" | "retrofit" | "hazard"
export type Side = "n" | "e" | "s" | "w"

export interface Role {
  id: RoleId
  name: string
  tech: string
  who: string
  description: string
  rotating?: boolean
}

export interface Activity {
  id: string
  code: string
  name: string
  tech: string
  phase: PhaseId
  summary: string
  description: string
  moments?: { title: string; text: string }[]
  artifacts: string[]
  practices: string[]
  note?: string
  /** Posição na planta baixa (linha 0 = topo) e portas da sala. */
  plan: { row: number; col: number; rowSpan?: number; doors: Side[] }
}

export const process = {
  name: "Floorplan",
  tagline: "Uma metodologia familiar para arquitetos, de mansões a software.",
  context: "Metodologia ágil para desenvolvimento de software",
  revision: "rev. 0.3",
  year: 2026,
}

export const phases: Record<PhaseId, { name: string; tech: string; cadence: string }> = {
  foundation: { name: "Foundation", tech: "Concepção · Sprint 0", cadence: "uma vez" },
  days: { name: "The Days", tech: "Iteração semanal", cadence: "1 dia = 1 semana" },
  handover: { name: "Handover", tech: "Encerramento e transição", cadence: "uma vez" },
  continuous: { name: "Stewardship", tech: "Gestão contínua", cadence: "atravessa tudo" },
}

export const roles: Role[] = [
  {
    id: "owner",
    name: "Owner",
    tech: "Product Owner",
    who: "Responsável de produto na equipe",
    description:
      "Mantém a visão do produto, prioriza o Room Archive, prepara opções de cômodos para o Drafting e valida o aceite funcional.",
  },
  {
    id: "steward",
    name: "Steward",
    tech: "Facilitador · Scrum Master",
    who: "Membro da equipe, em rodízio por release",
    description: "Conduz as cerimônias, acompanha o chaveiro e o Risk Log e protege o ritmo da iteração.",
  },
  {
    id: "lead",
    name: "Lead Drafter",
    tech: "Arquiteto · Tech Lead",
    who: "Membro com maior domínio da arquitetura e stack",
    description:
      "Cuida do Master Plan, valida o encaixe técnico entre portas, coordena o Lock-in e registra decisões arquiteturais (ADRs).",
  },
  {
    id: "builders",
    name: "Builders",
    tech: "Equipe de desenvolvimento",
    who: "Desenvolvedores do time",
    description: "Estimam em passos, implementam, escrevem testes e realizam revisões cruzadas.",
  },
  {
    id: "inspector",
    name: "Inspector",
    tech: "QA · revisor cruzado",
    who: "Qualquer Builder que não implementou o item",
    description: "Confere critérios de aceitação, revisão de PR e atendimento à DoD durante a Inspection.",
    rotating: true,
  },
  {
    id: "residents",
    name: "Residents",
    tech: "Cliente e usuários",
    who: "Stakeholders e usuários finais",
    description: "Trazem necessidades do domínio, avaliam entregas na Open House e dão o aceite final.",
  },
  {
    id: "surveyor",
    name: "Surveyor",
    tech: "Sponsor · avaliador",
    who: "Patrocinador, mentor ou avaliador externo",
    description: "Acompanha os marcos de entrega, orienta decisões de processo e avalia os resultados.",
  },
]

/** Matriz papel × atividade. Ordem das colunas = ordem de `activities`. */
export const raci: Record<RoleId, (Raci | "")[]> = {
  //          A1   A2   A3   A4   A5   A6   A7   A8   A9   ST
  owner: ["R", "R", "R", "", "A", "I", "R", "P", "R", "C"],
  steward: ["P", "P", "P", "C", "", "I", "P", "R", "P", "R"],
  lead: ["P", "R", "C", "C", "C", "R", "P", "P", "P", "C"],
  builders: ["P", "P", "R", "R", "P", "P", "P", "P", "P", ""],
  inspector: ["", "", "", "", "R", "", "", "", "", ""],
  residents: ["C", "", "", "", "", "", "C", "", "A", ""],
  surveyor: ["C", "", "", "", "", "", "C", "", "A", ""],
}

export const raciLegend: Record<Raci, string> = {
  R: "responsável",
  A: "aprova",
  C: "consultado",
  P: "participa",
  I: "informado",
}

export const activities: Activity[] = [
  {
    id: "a1",
    code: "A1",
    name: "Charter",
    tech: "Concepção e Visão",
    phase: "foundation",
    summary: "Alinhar problema, usuários e Meta do Produto.",
    description:
      "Levantar o problema de negócio, identificar os Residents (stakeholders e perfis de uso) e definir a Meta do Produto.",
    artifacts: ["Charter (Documento de Visão + Meta do Produto + Stakeholders)"],
    practices: ["Lean Inception", "Product Vision Board", "Entrevistas", "Personas"],
    plan: { row: 3, col: 2, doors: ["s", "w"] },
  },
  {
    id: "a2",
    code: "A2",
    name: "Master Plan",
    tech: "Mapeamento e Arquitetura Inicial",
    phase: "foundation",
    summary: "Estruturar o story map como planta e definir a base técnica.",
    description:
      "Organizar o User Story Map na grade da mansão, especificar os primeiros cômodos, definir a arquitetura inicial, mapear riscos e firmar as Mansion Rules.",
    artifacts: [
      "Room Archive v0 (Product Backlog)",
      "Master Plan v0 (arquitetura, domínio, ADRs e story map)",
      "Mansion Rules (DoR, DoD e acordo de trabalho)",
      "Risk Log",
    ],
    practices: ["User Story Mapping", "Histórias INVEST", "DoR / DoD", "ADR", "Acordo de trabalho"],
    plan: { row: 3, col: 1, doors: ["e", "n", "w"] },
  },
  {
    id: "a3",
    code: "A3",
    name: "Daybreak",
    tech: "Sprint Planning",
    phase: "days",
    summary: "Definir meta, capacidade em passos e puxar cômodos.",
    description: "Abertura semanal da iteração em duas etapas conectadas:",
    moments: [
      {
        title: "Meta e capacidade",
        text: "Revisar a melhoria permanente do último Site Log, calcular o orçamento de passos (velocidade recente ajustada pela disponibilidade da semana) e definir a meta do dia.",
      },
      {
        title: "Drafting",
        text: "Para cada frente aberta na grade, o Owner traz até 3 opções prontas (DoR) do Room Archive. A equipe estima em passos, verifica o encaixe das portas e puxa o que cabe no orçamento. Portas trancadas só entram com chave no chaveiro.",
      },
    ],
    artifacts: ["Day Cycle (meta do dia + plano do dia com estimativas e tarefas)"],
    practices: ["Sprint Planning", "Planning Poker em passos", "Sistema puxado", "Limite de WIP"],
    plan: { row: 2, col: 1, doors: ["s", "e", "n", "w"] },
  },
  {
    id: "a4",
    code: "A4",
    name: "Fieldwork",
    tech: "Design e Desenvolvimento",
    phase: "days",
    summary: "Implementar os cômodos planejados.",
    description:
      "Desenvolver os itens selecionados com modelagem leve, código e testes. O Round (daily assíncrona ou curta, 3× a 5× por semana) registra o que avançou, o próximo passo e eventuais bloqueios.",
    artifacts: ["Código versionado e testes automatizados", "Day Cycle atualizado no quadro"],
    practices: [
      "Integração contínua",
      "Refatoração contínua",
      "Daily (Round)",
      "Kanban",
      "Programação em par em pontos críticos",
    ],
    plan: { row: 2, col: 2, doors: ["w", "e"] },
  },
  {
    id: "a5",
    code: "A5",
    name: "Inspection",
    tech: "Testes e Garantia de Qualidade",
    phase: "days",
    summary: "Revisão cruzada, CI e critérios de aceitação.",
    description:
      "Validar cada cômodo contra os critérios de aceitação, pipeline de CI, revisão cruzada de Pull Request e DoD. Se falhar, o item retorna ao Fieldwork.",
    artifacts: [
      "Pull Requests revisados + checks de CI",
      "Defeitos registrados como Hazards no Room Archive",
    ],
    practices: ["BDD (Dado / Quando / Então)", "Code review via PR", "Definition of Done"],
    plan: { row: 2, col: 3, doors: ["w", "n"] },
  },
  {
    id: "a6",
    code: "A6",
    name: "Lock-in",
    tech: "Integração, Staging e Documentação",
    phase: "days",
    summary: "Integrar o que passou e atualizar o Master Plan.",
    description:
      "Consolidar os cômodos aprovados na branch principal, publicar em homologação com notas de versão e atualizar o Master Plan (ADRs e diagramas). O que não foi concluído volta ao Room Archive.",
    artifacts: [
      "Build em homologação + notas de versão",
      "Master Plan atualizado",
      "Room Archive atualizado",
    ],
    practices: ["Entrega contínua", "Versionamento semântico", "Documentação viva"],
    note: "Acontece antes da Open House para o cliente validar apenas entregas integradas e estáveis.",
    plan: { row: 1, col: 3, doors: ["s", "w"] },
  },
  {
    id: "a7",
    code: "A7",
    name: "Open House",
    tech: "Sprint Review",
    phase: "days",
    summary: "Demonstrar entregas a stakeholders e avaliadores.",
    description:
      "Apresentar aos Residents e ao Surveyor os cômodos consolidados na semana, coletar feedback, registrar novos Feature Rooms ou Hazards e repriorizar o Room Archive.",
    artifacts: [
      "Incremento validado e feedback registrado",
      "Room Archive repriorizado",
      "Charter atualizado, quando houver mudança de escopo",
    ],
    practices: ["Sprint Review", "Demo", "Repriorização do backlog", "Testes de usabilidade em marcos"],
    plan: { row: 1, col: 2, doors: ["e", "w"] },
  },
  {
    id: "a8",
    code: "A8",
    name: "Site Log",
    tech: "Retrospectiva",
    phase: "days",
    summary: "Registrar aprendizados e uma melhoria permanente.",
    description:
      "Avaliar o que funcionou e o que travou no dia, definindo ao menos uma melhoria permanente para as Mansion Rules, válida já no próximo Daybreak.",
    artifacts: ["Site Log (ata + melhoria permanente)", "Mansion Rules atualizadas"],
    practices: ["Retrospectiva", "Kaizen", "Start / Stop / Continue"],
    plan: { row: 1, col: 1, doors: ["e", "s", "n", "w"] },
  },
  {
    id: "a9",
    code: "A9",
    name: "Handover",
    tech: "Entrega Final e Transição",
    phase: "handover",
    summary: "Publicação em produção e passagem de bastão.",
    description:
      "Publicar a versão final, conduzir treinamento e transição com o cliente, entregar o manual de uso e fechar a retrospectiva geral do projeto.",
    artifacts: ["Release final", "Manual de uso e guia de transição", "Relatório final do projeto"],
    practices: ["Demo final", "Handover", "Retrospectiva de projeto"],
    plan: { row: 0, col: 1, doors: ["s", "n", "w"] },
  },
  {
    id: "st",
    code: "ST",
    name: "Stewardship",
    tech: "Gestão Contínua do Projeto",
    phase: "continuous",
    summary: "Acompanhamento de fluxo, capacidade, bloqueios e riscos.",
    description:
      "Manter o quadro atualizado, acompanhar o consumo de passos, gerenciar o chaveiro (impedimentos e chaves pendentes), monitorar o Risk Log e manter o alinhamento com os stakeholders.",
    artifacts: ["Quadro visual + contador de passos + chaveiro", "Risk Log atualizado"],
    practices: ["Kanban (WIP, fluxo)", "Burndown de passos", "Gestão visual de riscos"],
    plan: { row: 0, col: 0, rowSpan: 4, doors: ["e"] },
  },
]

export const decisions = {
  d1: { question: "Cômodo aprovado?", yes: "Lock-in", no: "volta ao Fieldwork" },
  d2: { question: "Meta do Produto atingida?", yes: "Handover", no: "novo dia" },
}

export const roomTypes: { id: RoomType; name: string; item: string; effect: string; example: string }[] = [
  {
    id: "feature",
    name: "Feature Room",
    item: "Funcionalidade",
    effect: "Entrega valor direto ao usuário.",
    example: "Fluxo completo de pedido ou cadastro principal",
  },
  {
    id: "hallway",
    name: "Hallway",
    item: "Habilitador técnico",
    effect: "Conecta e abre portas para outros cômodos.",
    example: "Setup de CI/CD, containers ou autenticação base",
  },
  {
    id: "courtyard",
    name: "Courtyard",
    item: "Spike · pesquisa",
    effect: "Gera chaves que destrancam portas.",
    example: "Prova de conceito ou validação de regra externa",
  },
  {
    id: "retrofit",
    name: "Retrofit",
    item: "Débito técnico · refatoração",
    effect: "Economiza passos futuros e reduz retrabalho.",
    example: "Extração de serviço compartilhado ou ajustes de arquitetura",
  },
  {
    id: "hazard",
    name: "Hazard",
    item: "Bug · risco materializado",
    effect: "Consome passos sem entregar funcionalidade nova.",
    example: "Falha funcional ou problema encontrado em teste",
  },
]

/** Dicionário condensado: termo da metáfora → equivalente ágil. */
export const dictionary: { term: string; agile: string; note?: string }[] = [
  { term: "Mansão (Mansion)", agile: "Produto", note: "cresce de forma cumulativa" },
  { term: "Dia (Day)", agile: "Sprint de 1 semana", note: "ciclo semanal fixo" },
  { term: "Passos (Steps)", agile: "Capacidade da sprint", note: "escala discreta 1 · 2 · 3 · 5" },
  { term: "Cômodo (Room)", agile: "Item do backlog", note: "cor, custo e dependências" },
  { term: "Portas (Doors)", agile: "Dependências", note: "item só entra se conectar" },
  { term: "Porta trancada (Locked Door)", agile: "Item bloqueado", note: "não atende à DoR ainda" },
  { term: "Chave (Key)", agile: "Desbloqueio", note: "decisão externa ou spike" },
  { term: "Grade da mansão", agile: "User Story Map", note: "colunas = jornadas, fileiras = releases" },
]

export const artifacts: { n: number; name: string; tech: string; created: string; updated: string }[] = [
  { n: 1, name: "Charter", tech: "Visão + Meta do Produto + Stakeholders", created: "A1", updated: "A7" },
  { n: 2, name: "Room Archive", tech: "Product Backlog, com prioridades e chaves", created: "A2", updated: "A5 · A6 · A7" },
  { n: 3, name: "Master Plan", tech: "Arquitetura, domínio, dados, ADRs e story map", created: "A2", updated: "A6" },
  { n: 4, name: "Mansion Rules", tech: "DoR, DoD e acordo de trabalho", created: "A2", updated: "A8" },
  { n: 5, name: "Risk Log", tech: "Registro de riscos do projeto", created: "A2", updated: "ST" },
  { n: 6, name: "Day Cycle", tech: "Meta do dia + Sprint Backlog + tarefas", created: "A3", updated: "A4" },
  { n: 7, name: "Increment & Inspection", tech: "Código, testes, PRs revisados e CI", created: "A4", updated: "A5" },
  { n: 8, name: "Release & Staging Notes", tech: "Build em homologação, notas de versão e manual", created: "A6", updated: "A9" },
  { n: 9, name: "Site Log & Board", tech: "Atas, retrospectivas, quadro, passos e chaveiro", created: "ST · A8", updated: "contínuo" },
]

export const practices: { origin: string; items: string[]; where: string[] }[] = [
  { origin: "Scrum", items: ["Sprint semanal", "Planning", "Daily (Round)", "Review", "Retrospectiva", "DoD"], where: ["A3", "A4", "A7", "A8"] },
  { origin: "Kanban", items: ["Quadro visual", "Fluxo puxado", "Limite de WIP", "Chaveiro de bloqueios"], where: ["A3", "A4", "ST"] },
  { origin: "XP", items: ["Integração contínua", "Refatoração contínua", "Revisão em par", "Testes automatizados"], where: ["A4", "A5"] },
  { origin: "Produto", items: ["Lean Inception", "User Story Mapping", "Histórias INVEST", "Planning Poker"], where: ["A1", "A2", "A3"] },
  { origin: "DevOps & Qualidade", items: ["Entrega contínua", "Versionamento semântico", "BDD", "Code review"], where: ["A5", "A6"] },
  { origin: "Melhoria", items: ["ADR", "Kaizen", "Spikes (Courtyards)"], where: ["A2", "A3", "A6", "A8"] },
]

export const authors = [
  {
    name: "Mateus Felipe de Souza Damasceno",
    role: "Autoria e formalização do processo",
    course: "TADS · IFRN",
  },
  {
    name: "Rubens Ferreira Campos Neto",
    role: "Autoria e formalização do processo",
    course: "TADS · IFRN",
  },
]

export const roleById = (id: RoleId) => roles.find((r) => r.id === id)!

/** Papéis de uma atividade, derivados da matriz (evita divergência entre ficha e tabela). */
export function rolesFor(activityIndex: number): { role: Role; raci: Raci }[] {
  const order: Raci[] = ["R", "A", "C", "P", "I"]
  return roles
    .map((role) => ({ role, raci: raci[role.id][activityIndex] }))
    .filter((x): x is { role: Role; raci: Raci } => x.raci !== "")
    .sort((a, b) => order.indexOf(a.raci) - order.indexOf(b.raci))
}

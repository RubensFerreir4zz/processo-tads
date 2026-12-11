# Floorplan

**Metodologia ágil para desenvolvimento iterativo de software.**  
*Uma metodologia familiar para arquitetos, de mansões a software.*

O produto é tratado como uma **mansão** em construção contínua. A cada **dia** (iteração semanal), a equipe escolhe **cômodos** (itens do backlog) que encaixam nas **portas** abertas (dependências), respeitando o orçamento de **passos** (capacidade). Portas trancadas pedem **chaves**, obtidas por decisão de negócio ou por um spike técnico.

## O ciclo

```
FOUNDATION (uma vez)  →  THE DAYS (1 por semana)  →  HANDOVER (uma vez)
        └──────────── STEWARDSHIP (gestão contínua) ────────────┘
```

| Código | Atividade | Equivalente técnico |
|---|---|---|
| A1 | **Charter** | Concepção e visão |
| A2 | **Master Plan** | Mapeamento e arquitetura inicial |
| A3 | **Daybreak** | Sprint Planning (meta, passos e Drafting) |
| A4 | **Fieldwork** | Design e desenvolvimento + daily (Round) |
| A5 | **Inspection** | Testes, CI e revisão cruzada |
| A6 | **Lock-in** | Integração, staging e documentação viva |
| A7 | **Open House** | Sprint Review |
| A8 | **Site Log** | Retrospectiva e melhoria permanente |
| A9 | **Handover** | Entrega final e transição |
| ST | **Stewardship** | Gestão contínua (quadro, passos, chaveiro e riscos) |

**Papéis:** Owner (Product Owner) · Steward (Facilitador / Scrum Master) · Lead Drafter (Arquiteto / Tech Lead) · Builders (Desenvolvedores) · Inspector (QA / Revisor cruzado rotativo) · Residents (Cliente e usuários) · Surveyor (Sponsor / avaliador).

## O site

Página estática em [Astro](https://astro.build), com estética de prancha técnica e ilustrações em dithering (Blue Noise). Todo o conteúdo do processo vive em [`src/data/processo.ts`](src/data/processo.ts), de onde são geradas as fichas, a matriz RACI e os dois diagramas (planta baixa interativa e UML).

O rascunho de concepção trabalhado antes da implementação está preservado em [`docs/PROCESSO.md`](docs/PROCESSO.md).

```sh
bun install
bun run dev      # http://localhost:4321
bun run build    # gera dist/
bun run check    # checagem de tipos
```

Deploy:
- **Vercel:** importe o repositório; o [`vercel.json`](vercel.json) já define o Bun e a saída em `dist/`.
- **GitHub Pages:** ative **Settings → Pages → Source: GitHub Actions**; o workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) ajusta `site`/`base` automaticamente sem afetar a Vercel.

## Autores

- **Mateus Felipe de Souza Damasceno**
- **Rubens Ferreira Campos Neto**

Proposta elaborada na disciplina PDS Corporativo (TADS · IFRN · 2026). A lógica de progressão por dias, orçamento de passos, portas e cômodos foi livremente inspirada no jogo *Blue Prince*.

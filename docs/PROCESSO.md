# Floorplan: processo ágil para o PDS Corporativo

> **Status:** rascunho v4 — nome definido (**Floorplan**), metáfora ajustada para **mansão**, nomes próprios do processo em inglês e descrições em português natural.
> Este arquivo é o documento de trabalho da equipe. A página final (site) sai dele.
> Ajustes pontuais opcionais nos nomes em inglês estão em [§9](#9-ajustes-de-nomenclatura-en).

---

## Registro de decisões

| # | Decisão | Data |
|---|---|---|
| D1 | O jogo é **só inspiração** de visual e mecânicas. A página não cita o nome dele nem reproduz arte ou interface. | 11/12/2026 |
| D2 | A metáfora é de **arquitetura/planta de uma mansão** (sem a camada de herança), refletindo a escala crescente do projeto. | 11/12/2026 |
| D3 | **1 dia = 1 semana** (uma iteração semanal, alinhada ao calendário do PDS). | 11/12/2026 |
| D4 | Os recursos são só **passos** (capacidade em escala discreta) e **chaves** (desbloqueios). Gemas e dados ficam de fora. | 11/12/2026 |
| D5 | O domínio de exemplo é o **SAFO**, nosso projeto real do PDS. | 11/12/2026 |
| D6 | A paleta parte do **papel claro** (Prancha Limpa do estilo drafting + dither). Vamos testar como fica. | 11/12/2026 |
| D7 | No fim do dia, o que foi **consolidado permanece na mansão**; o que zera é o **orçamento de passos** e o **canteiro ativo**, ver [§2.1](#21-o-que-fica-e-o-que-zera-no-fim-do-dia). | 11/12/2026 |
| D8 | São **5 cores** de cômodo (a amarela foi cortada por não ter equivalente claro). | 11/12/2026 |
| D9 | O ciclo semanal tem **6 atividades no dia** (A3–A8), com **integração/staging (A6) antes da Review (A7)**, alinhando fluxo lógico e calendário da quarta-feira. | 11/12/2026 |
| D10 | **Padrão bilíngue:** nomes próprios do processo (atividades, papéis, artefatos e tipos de cômodo) em inglês; descrições e texto corrido em português natural, usando termos como *mansão*, *dia*, *passos*, *cômodo*, *portas* e *chaves*. | 11/12/2026 |
| D11 | **Nome do processo definido:** **Floorplan**. | 11/12/2026 |

---

## 0. O que o enunciado pede

| # | Entregável exigido | Onde está |
|---|---|---|
| 1 | Diagrama de atividades do ciclo de vida | [§7](#7-diagrama-de-atividades) |
| 2 | Descrição de cada atividade | [§4](#4-ciclo-de-vida-e-atividades) |
| 3 | Papéis e associação às atividades | [§5](#5-papéis) |
| 4 | Artefatos de cada atividade | [§4](#4-ciclo-de-vida-e-atividades) e [§6](#6-artefatos) |
| 5 | Práticas ágeis por atividade | [§4](#4-ciclo-de-vida-e-atividades) e [§6.1](#61-práticas-ágeis) |

---

## 1. Referências dos períodos anteriores

| Projeto | Metáfora | O que aproveitar | O que evitar |
|---|---|---|---|
| **Bússola** | Navegação | Metáfora consistente do início ao fim. Matriz papel × atividade. Diagrama em Mermaid. Decisões explícitas no fluxo. Gestão contínua e transversal. | Numeração que não casa com as fases. Inconsistências entre cards e tabela. |
| **Beeline** | Colmeia | Contexto real do PDS (iteração semanal, orientador como papel). Prática ágil rotulada em cada atividade. | Não tem artefatos por atividade. Diagramas em imagem. Um papel concentra tudo. |
| **Saga** | Jornada de RPG | Apelo narrativo e visual forte. | O conteúdo técnico está em imagem ou ausente. A narrativa engole a especificação. |

**Lição:** a metáfora tem que servir ao processo. Cada nome em inglês vem acompanhado do conceito técnico equivalente, e todo conteúdo exigido fica em texto.

---

## 2. A inspiração (uso interno, não vai para a página)

Estrutura que pegamos emprestada:

- uma mansão é **desenhada cômodo a cômodo** numa grade;
- a cada porta aberta, o time escolhe entre **poucas opções de planta já prontas**, e a escolhida precisa encaixar nas portas vizinhas;
- cada **dia** tem um orçamento de **passos**, e o dia termina quando os passos acabam;
- os **cômodos** têm **tipos/cores** com efeitos diferentes;
- **portas trancadas** exigem **chaves**;
- quando o dia termina, o que foi **entregue incorpora-se à obra**, enquanto o orçamento reseta e só ficam as **melhorias permanentes** e o **conhecimento** registrado;
- há um **marco final** como objetivo de longo prazo, que leva vários dias para alcançar conforme a mansão cresce.

### 2.1 O que fica e o que zera no fim do dia

Diferente do jogo (em que o mapa inteiro reseta), num produto de software a construção é cumulativa. Portanto:

- **O que permanece de um dia para o outro:**
  1. **os cômodos consolidados (A6)** — passam a fazer parte permanente da **mansão** (código integrado e em homologação) e do **Master Plan**;
  2. **as melhorias permanentes**, decididas no **Site Log** (retrospectiva) e incorporadas às **Mansion Rules**;
  3. **o conhecimento da equipe**, registrado no **Master Plan** (ADRs, domínio) e no **Site Log**.
- **O que zera a cada dia:**
  - o **orçamento de passos** (capacidade da sprint) e o **canteiro ativo** (o **Day Plan**). Cada dia começa com nova meta, novo plano e passos cheios. O que ficou inacabado volta para o **Room Archive** e concorre de novo no próximo **Drafting**, sem prioridade automática.

### 2.2 Por que a metáfora encaixa

| Mecânica | Ideia ágil |
|---|---|
| A mansão só se revela enquanto é desenhada | Requisitos emergentes |
| Orçamento fixo de passos por dia | Timebox e capacidade |
| Escolher plantas prontas que encaixem nas portas abertas | Puxar itens priorizados (DoR) respeitando dependências e arquitetura |
| O dia recomeça com orçamento novo, mas entregas e aprendizado ficam | Sprints independentes e incrementais, com melhoria contínua |
| Objetivo final alcançado após vários dias | Meta do Produto |

---

## 3. Dicionário da metáfora

**A mansão é o produto, e a planta-mestra é o conhecimento que a equipe tem sobre ele.** A cada dia a equipe projeta e constrói novos cômodos, conectando-os do jeito certo à medida que a mansão cresce.

*(Entre parênteses estão os termos originais em inglês usados nos nomes próprios de atividades, papéis e artefatos.)*

| Conceito no processo | Equivalente ágil / técnico | Observação |
|---|---|---|
| **Mansão** (*Mansion*) | Produto (o SAFO) | O que está construído e integrado cresce a cada dia |
| **Master Plan** *(Planta-Mestra)* | Arquitetura + documentação viva + story map | Conhecimento acumulado sobre a mansão |
| **Dia** (*Day*) | Sprint de 1 semana | Vira na reunião presencial de quarta |
| **Passos** (*Steps*) | Capacidade / esforço na sprint | Escala discreta (`1, 2, 3, 5` passos por item), calibrada pela velocidade da equipe |
| **Contador de passos** (*Step Counter*) | Burndown / acompanhamento da sprint | |
| **Cômodo** (*Room*) | Item do backlog (história de usuário) | Tem cor, custo em passos e portas |
| **Room Archive** *(Acervo de Plantas)* | Product Backlog | |
| **Day Plan** *(Planta do Dia)* | Sprint Backlog | Recorte planejado na grade para o dia |
| **Drafting** *(Seleção de Plantas)* | Escolha de itens na Sprint Planning | O Owner traz opções prontas (até 3 por frente aberta) e a equipe puxa o que encaixa e cabe nos passos |
| **Portas** (*Doors*) | Dependências e interfaces | Um cômodo só entra se a porta conectar com um cômodo já planejado ou existente |
| **Formato do cômodo** (*Room Shape*: beco, corredor, L, T, cruz) | Quantos itens aquele item habilita | Um cômodo em cruz é um *enabler* que abre várias frentes |
| **Colunas da grade** (*Grid Columns*) | Jornadas / épicos (backbone do story map) | |
| **Fileiras da grade** (*Grid Rows*) | Releases | **A grade da mansão é o User Story Map** (lido da base `R1` para o topo `R3`) |
| **Porta trancada** (*Locked Door*) | Item bloqueado (não atende à DoR por depender de decisão externa ou conhecimento ausente) | |
| **Chave** (*Key*) | Desbloqueio: decisão do cliente, credencial/acesso ou resultado de spike | |
| **Chaveiro** (*Keyring*) | Registro de impedimentos e dependências | |
| **Lock-in** *(Consolidação)* | Integração contínua, staging e atualização do Master Plan | Acontece antes da demonstração ao cliente |
| **Open House** *(Visita à Obra)* | Sprint Review | Demonstração do incremento já em homologação |
| **Handover** *(Entrega Final)* | Meta do Produto / entrega final e transição | |
| **Site Log** *(Diário de Obra)* | Atas, decisões, retrospectivas | Registro de campo da obra |
| **Mansion Rules** *(Regras da Mansão)* | DoR, DoD, acordo de trabalho | Onde moram as melhorias permanentes |

### Tipos de cômodo → tipos de item

| Cor | Tipo de cômodo | Tipo de item | Efeito no fluxo | Exemplo no SAFO |
|---|---|---|---|---|
| 🟦 Azul | **Feature Room** | **Funcionalidade** | Entrega valor direto ao usuário | RF04 Efetuar venda |
| 🟧 Laranja | **Hallway** | **Habilitador técnico** | Conecta e abre portas para outros cômodos | Docker Compose + CI, API com JWT |
| 🟩 Verde | **Courtyard** | **Spike / pesquisa** | **Gera chaves** que destrancam portas | Validar regras contábeis com o contador (R01) |
| 🟪 Roxo | **Retrofit** | **Débito técnico / refatoração** | **Economiza passos futuros**: melhora a circulação e barateia os próximos cômodos | Aplicar padrões de projeto no backend |
| 🟥 Vermelho | **Hazard** | **Bug / risco materializado** | Consome passos sem trazer funcionalidade nova | Botão "Editar" que passa despercebido (teste de usabilidade) |

### As chaves têm duas origens

- **externa:** o cliente decide, libera um acesso ou fornece uma credencial (ex.: credenciais do emissor de nota fiscal, R07);
- **interna:** um **Courtyard** (spike verde) gera o conhecimento que destranca a porta (ex.: spike de contabilidade destranca o RF09, R01).

---

## 4. Ciclo de vida e atividades

```
FOUNDATION (uma vez)  →  THE DAYS (1 por semana, repete)  →  HANDOVER (uma vez)
          └──────────── STEWARDSHIP (contínua, atravessa tudo) ────────────┘
```

### Como o dia se encaixa na semana do SAFO

| Momento | Atividades |
|---|---|
| **Quarta, reunião presencial (10:30–12:00, DIATINF)** | Fecha o dia N: **Open House** (A7) + **Site Log** (A8). Abre o dia N+1: **Daybreak** (A3). |
| **Quarta, reunião online (20h, Discord)** | Quebra técnica dos cômodos escolhidos em tarefas e ajustes de encaixe. |
| **Durante a semana** | **Fieldwork** + **Round** assíncrono (A4), **Inspection** (A5) e **Lock-in** em homologação (A6). |
| **Ferramentas** | Linear + issues do GitHub (quadro e chaveiro), WhatsApp/Discord (Round). |

---

### Fase I · Foundation (Concepção / Sprint 0)

#### A1 · Charter (Concepção e Visão)
Entender o problema do cliente, mapear os moradores da mansão (**Residents**: stakeholders e perfis de usuário) e definir a Meta do Produto.
- **Papéis:** Owner (R), Residents (C), Surveyor (C), Lead Drafter (P), Builders (P), Steward (P / facilita)
- **Artefatos:** Charter (Documento de Visão + Meta do Produto + Mapa de Stakeholders)
- **Práticas:** Lean Inception / Product Vision Board, entrevistas, personas
- **No SAFO:** `doc/visao`. Problema: estoque e vendas em papel ou planilha. Moradores: Gerente Geral, Estoquista, Vendedor e Financeiro da Freedom Arts.

#### A2 · Master Plan (Mapeamento e arquitetura inicial)
Montar o User Story Map *como a grade da mansão*, escrever os primeiros cômodos, definir a arquitetura inicial, levantar riscos e combinar as **Mansion Rules**.
- **Papéis:** Lead Drafter (R, arquitetura), Owner (R, backlog), Builders (P), Steward (P / facilita)
- **Artefatos:** Room Archive v0 (Product Backlog), Master Plan v0 (arquitetura, domínio, ADRs, story map), Mansion Rules (DoR, DoD, acordo de trabalho), Risk Log
- **Práticas:** User Story Mapping, histórias INVEST, DoR/DoD, ADR, acordo de trabalho
- **No SAFO:** RF01–RF13, modelo de domínio e de dados, `doc-riscos.md` (R01–R07), stack Django REST + React/TS.

---

### Fase II · The Days (Iteração semanal, repetida)

#### A3 · Daybreak (Sprint Planning)
Em dois momentos ligados na abertura do dia:
1. **Meta e capacidade:** ler a melhoria permanente adotada no último Site Log, calcular o orçamento de **passos** do dia (velocidade histórica ajustada pela disponibilidade da semana) e definir a **meta do dia**.
2. **Drafting (seleção de cômodos):** para cada frente aberta na grade, o Owner apresenta opções prontas (DoR) do topo do Room Archive (até 3 por frente para manter o foco). A equipe estima em passos, verifica o encaixe das portas e puxa o que cabe no orçamento. **Portas trancadas só entram se a chave já estiver no chaveiro.**
- **Papéis:** Owner (R, meta e opções), Builders (R, estimativa e compromisso), Lead Drafter (C, encaixe arquitetural), Steward (P / facilita)
- **Artefatos:** Day Cycle (meta do dia + plano do dia com estimativas e tarefas)
- **Práticas:** Sprint Planning, Planning Poker (em escala de passos), sistema puxado, limite de WIP
- **No SAFO:** início na quarta presencial (meta e seleção) + fechamento técnico na quarta à noite no Discord (quebra em sub-tarefas no Linear).

#### A4 · Fieldwork (Design e Desenvolvimento)
Construir os cômodos selecionados: modelagem leve, implementação e testes. O **Round** (daily assíncrona por escrito no Discord, 3× por semana) registra: o que avançou, o que vem a seguir e qual porta está trancada.
- **Papéis:** Builders (R), Lead Drafter (C), Steward (C, remove impedimentos)
- **Artefatos:** Código versionado + testes automatizados, Day Cycle atualizado no quadro
- **Práticas:** integração contínua, refatoração contínua, daily assíncrona (Round), Kanban; programação em par e testes automatizados priorizados nos fluxos críticos
- **No SAFO:** branches por issue no GitHub vinculadas ao Linear; comunicação contínua no Discord/WhatsApp.

#### A5 · Inspection (Testes e Garantia de Qualidade)
Cada cômodo tem critérios de aceitação. Ele só é aprovado se passar na inspeção técnica (revisão cruzada de PR + CI + critérios de aceitação + DoD). Se reprovar, retorna para A4.
- **Papéis:** Inspector (R — *atribuição rotativa entre Builders que não escreveram o item*), Builders (P), Lead Drafter (C, quando afeta arquitetura), Owner (A, aceite funcional)
- **Artefatos:** Pull Requests revisados + verificações de CI (evidência da inspeção), bugs registrados como **Hazards** (cômodos vermelhos) no Room Archive
- **Práticas:** critérios Dado/Quando/Então (BDD), code review via Pull Request, Definition of Done
- **No SAFO:** histórias já especificam critérios em *Dado / Quando / Então* (ex.: RF01, CA01–CA03).

#### A6 · Lock-in (Integração, Staging e Documentação)
Os cômodos aprovados na Inspection entram na branch principal, sobem para o ambiente de homologação (staging) com notas de versão e atualizam o **Master Plan** (ADRs, diagramas, documentação viva). Itens inacabados ao fim da semana voltam ao Room Archive.
- **Papéis:** Lead Drafter (R), Builders (P), Owner (I), Steward (I)
- **Artefatos:** Release/build em homologação + notas de versão, Master Plan atualizado, Room Archive atualizado
- **Práticas:** entrega contínua, versionamento semântico, documentação viva
- **Por que antes da A7:** garante que o cliente teste e avalie na Review apenas cômodos já integrados e estáveis em homologação.

#### A7 · Open House (Sprint Review)
Demonstrar aos **Residents** (cliente e usuários) e ao **Surveyor** (orientador) os cômodos consolidados no dia. Coletar feedback, registrar achados (novos Feature Rooms ou Hazards) e repriorizar o Room Archive.
- **Papéis:** Owner (R), Lead Drafter (P), Builders (P), Residents (C), Surveyor (C), Steward (P / facilita)
- **Artefatos:** Incremento validado / feedback registrado, Room Archive repriorizado, Charter atualizado (se a visão mudar)
- **Práticas:** Sprint Review, demo, repriorização contínua do backlog, teste de usabilidade (em marcos-chave)
- **No SAFO:** o teste de usabilidade com 4 usuários gerou Hazards e novos Feature Rooms (botão "Editar" discreto, menu financeiro sem destaque, aba confundida com botão, gráfico sem eixos).

#### A8 · Site Log (Retrospectiva)
Fechamento do dia: o que funcionou, o que travou e **qual melhoria permanente** a equipe adota. A melhoria é gravada nas **Mansion Rules** e passa a valer já no próximo Daybreak.
- **Papéis:** Steward (R / facilita), Owner (P), Lead Drafter (P), Builders (P)
- **Artefatos:** Site Log (ata + melhoria permanente), Mansion Rules atualizadas
- **Práticas:** Retrospectiva, Kaizen, Start/Stop/Continue

**Decisão:** *a Meta do Produto foi atingida (ou o prazo do PDS acabou)?*
- não → novo dia (A3)
- sim → Fase III

---

### Fase III · Handover (Encerramento / Transição)

#### A9 · Handover (Entrega Final e Transição)
Publicação da versão final em produção, transição e treinamento para o cliente, entrega do guia de uso e retrospectiva geral do projeto.
- **Papéis:** Owner (R), Builders (P), Lead Drafter (P), Steward (P), Residents (A, aceite final), Surveyor (A, avaliação)
- **Artefatos:** Release final, manual de uso / guia de transição, relatório final do projeto
- **Práticas:** demo final, handover, retrospectiva de projeto

---

### Contínua · Stewardship (Gestão do projeto)
Manter o fluxo no quadro, acompanhar o consumo de passos, gerenciar o **chaveiro** (impedimentos e chaves faltantes), monitorar o Risk Log e facilitar a comunicação com cliente e orientador.
- **Papéis:** Steward (R), Owner (C), Lead Drafter (C)
- **Artefatos:** Quadro visual + contador de passos + chaveiro (Linear + issues), Risk Log atualizado
- **Práticas:** Kanban (WIP, fluxo), acompanhamento de burndown/capacidade, gestão visual de riscos

---

## 5. Papéis

| Papel | Equivalente técnico | Quem assume no PDS | Descrição |
|---|---|---|---|
| **Owner** | Product Owner | Aluno de interface com a Freedom Arts | Guarda a visão do produto, prioriza o Room Archive, leva opções prontas ao Drafting e faz o aceite funcional |
| **Steward** | Facilitador / Scrum Master | Aluno (rodízio por release) | Conduz cerimônias, cuida do chaveiro e do Risk Log, e protege o ritmo da equipe |
| **Lead Drafter** | Arquiteto / Tech Lead | Aluno com maior domínio da stack | Guarda o Master Plan, valida o encaixe arquitetural das portas, lidera o Lock-in e registra ADRs |
| **Builders** | Equipe de desenvolvimento | Os 7 alunos | Estimam, implementam, testam e revisam os cômodos |
| **Inspector** *(chapéu rotativo)* | QA / Revisor cruzado | Qualquer Builder que não implementou o item | Verifica critérios de aceitação, revisão de PR e DoD em A5 |
| **Residents** | Cliente e usuários | Freedom Arts (Gerente, Estoquista, Vendedor, Financeiro) | Fornecem requisitos, participam da Open House e dão o aceite final |
| **Surveyor** | Orientador / avaliador | Professor(a) do PDS | Acompanha marcos, orienta e avalia o processo e o produto |

> **Regras de equilíbrio:**
> 1. **Owner e Steward não podem ser a mesma pessoa** (evita o gargalo observado no *Beeline*).
> 2. **Inspector não é uma pessoa extra:** é uma função rotativa entre os 7 Builders para garantir revisão independente sem criar silo de QA.

### Matriz papel × atividade

R = responsável · A = aprova · C = consultado · P = participa · I = informado

| | A1 | A2 | A3 | A4 | A5 | A6 | A7 | A8 | A9 | Stew. |
|---|---|---|---|---|---|---|---|---|---|---|
| **Owner** | R | R | R | | A | I | R | P | R | C |
| **Steward** | P | P | P | C | | I | P | R | P | R |
| **Lead Drafter** | P | R | C | C | C | R | P | P | P | C |
| **Builders** | P | P | R | R | P | P | P | P | P | |
| **Inspector** *(rotativo dos Builders)* | | | | | R | | | | | |
| **Residents** | C | | | | | | C | | A | |
| **Surveyor** | C | | | | | | C | | A | |

---

## 6. Artefatos

Consolidados em **9 artefatos reais** para manter a leveza de um processo ágil:

| # | Artefato | Equivalente técnico | Criado em | Atualizado em | Onde vive no SAFO |
|---|---|---|---|---|---|
| 1 | **Charter** | Visão + Meta do Produto + Stakeholders | A1 | A7 | `doc/visao` |
| 2 | **Room Archive** | Product Backlog (com prioridades e chaves) | A2 | A5, A6, A7 | RF01–RF13 + Linear |
| 3 | **Master Plan** | Arquitetura, domínio, dados, ADRs e story map | A2 | A6 | `doc/dominio`, `doc/bd`, C4 |
| 4 | **Mansion Rules** | DoR, DoD e acordo de trabalho | A2 | A8 | Guia do desenvolvedor |
| 5 | **Risk Log** | Matriz/lista de riscos | A2 | Stewardship | `doc-riscos.md` |
| 6 | **Day Cycle** | Meta do dia + plano do dia (Sprint Backlog + tarefas) | A3 | A4 | Ciclo semanal no Linear |
| 7 | **Increment & Inspection** | Código + testes + PRs revisados + checks de CI | A4 | A5 | Repositório GitHub |
| 8 | **Release & Staging Notes** | Build em homologação/produção + notas de versão + manual final | A6 | A9 | Tags / Releases + `README`/manual |
| 9 | **Site Log & Board** | Atas, retrospectivas, quadro Kanban, contador de passos e chaveiro | Stewardship / A8 | contínuo | Linear + Discord + atas |

### 6.1 Práticas ágeis

| Origem | Prática | Onde aparece |
|---|---|---|
| **Scrum** | Sprint semanal (timebox), Planning, Daily (Round), Review, Retrospectiva, DoD | A3, A4, A7, A8 |
| **Kanban** | Quadro visual, fluxo puxado, limite de WIP, gestão de bloqueios (chaveiro) | A3, A4, Stewardship |
| **XP / Engenharia** | Integração contínua, refatoração contínua, revisão em par (em itens críticos), testes automatizados | A4, A5 |
| **Produto** | Lean Inception / Vision Board, User Story Mapping, histórias INVEST, Planning Poker | A1, A2, A3 |
| **DevOps & Qualidade** | Entrega contínua em homologação, versionamento semântico, BDD (Dado/Quando/Então), code review | A5, A6 |
| **Melhoria & Descoberta** | ADR, Kaizen (melhoria permanente), Spikes (Courtyards) | A2, A3, A6, A8 |

---

## 6.2 Exemplo: a grade do SAFO (story map como planta da mansão)

Ilustrativo. Colunas são jornadas e fileiras são releases, **lidas de baixo para cima** (do térreo `R1` ao topo `R3`, como uma mansão que cresce a partir da fundação). 🔒 = porta trancada.

| Fileira \ Coluna | Acesso | Estoque | Vendas | Financeiro | Plataforma |
|---|---|---|---|---|---|
| **R3** | 🟧 RF10 Isolamento por organização (R05) | 🟦 RF13 Alerta de estoque baixo | 🟦 RF08 Emissão de NF 🔒 *credenciais do emissor* | 🟦 RF09 Contabilidade 🔒 *regras validadas* | 🟦 RF11 Assinatura |
| **R2** | 🟦 RF06 Gerenciar usuários | 🟦 RF02 Contagem · RF03 Movimentação | 🟦 RF05 Listar vendas | 🟩 Courtyard: regras contábeis → 🔑 RF09 | 🟪 Retrofit: padrões de projeto |
| **R1** | 🟦 RF12 Autenticação | 🟦 RF01 Gerenciar produtos | 🟦 RF04 Efetuar venda | 🟦 RF07 Painel financeiro | 🟧 Docker Compose + CI · API JWT |
| | | | 🟥 *Hazards do teste de usabilidade entram onde aparecem* | | |

---

## 7. Diagrama de atividades

**Duas vistas do mesmo fluxo**, com um botão para alternar entre elas:
1. **Vista UML:** diagrama de atividades canônico (nó inicial, decisões, nó final), em Mermaid renderizado no HTML.
2. **Vista Planta:** o mesmo fluxo como **planta baixa interativa** (*floorplan*), onde cada atividade é um cômodo e cada transição é uma porta (hover mostra papéis, artefatos e práticas).

```mermaid
flowchart TD
    start((●)) --> A1[A1 · Charter<br/>Concepção e Visão]
    A1 --> A2[A2 · Master Plan<br/>Story Map e Arquitetura]
    A2 --> A3

    subgraph DIA [The Days · Sprint semanal]
        A3[A3 · Daybreak<br/>Meta, passos e Drafting] --> A4[A4 · Fieldwork<br/>Desenvolvimento + Round]
        A4 --> A5[A5 · Inspection<br/>Testes e Revisão Cruzada]
        A5 --> D1{Cômodo<br/>aprovado?}
        D1 -- não --> A4
        D1 -- sim --> A6[A6 · Lock-in<br/>Integração, Staging e Master Plan]
        A6 --> A7[A7 · Open House<br/>Sprint Review]
        A7 --> A8[A8 · Site Log<br/>Retrospectiva e Mansion Rules]
    end

    A8 --> D2{Meta do Produto<br/>atingida?}
    D2 -- não: novo dia --> A3
    D2 -- sim --> A9[A9 · Handover<br/>Entrega Final e Aceite]
    A9 --> fim((◉))

    Z[Stewardship · gestão contínua<br/>Kanban · passos · chaveiro · Risk Log]
    Z -.-> A1
    Z -.-> DIA
    Z -.-> A9
```

---

## 8. Direção visual da página

- **Estilo:** drafting + dither, na variação Prancha Limpa: **papel claro**, tinta azul, moldura de trilhos e cruzetas, cotas discretas na borda e ilustrações em dithering (Bayer + blue noise).
- **As 5 cores de cômodo** aparecem como tintas suaves de impressão (ou hachura/dither), sem cor chapada.
- **Navegação como planta:** um minimapa em grade; cada seção é um cômodo desenhado conforme a rolagem.
- **Carimbo da prancha** no topo: **FLOORPLAN**, `"DIA 01"`, `"PASSOS"`, escala e data.
- **Fichas de atividade como plantas de cômodo:** cor, formato das portas, papéis, artefatos e práticas.
- **Tudo em texto/SVG**, sem diagramas em imagem estática.

### Estrutura da página

1. Capa / carimbo da prancha
2. O que é um processo de software
3. Contexto: o PDS Corporativo e o SAFO
4. A metáfora em uma tela
5. Ciclo de vida: as três fases e a semana
6. Diagrama de atividades (vista UML ↔ vista Planta)
7. Atividades (fichas A1–A9 + Stewardship)
8. Papéis + matriz RACI
9. Artefatos
10. Práticas ágeis
11. Exemplo: a grade do SAFO
12. Equipe / créditos

---

## 9. Ajustes de nomenclatura (EN)

Nome oficial fechado: **Floorplan** (decisão D11). Abaixo ficam apenas as alternativas pontuais para nomes próprios em inglês, caso a equipe queira trocar algum antes da implementação do site.

| Elemento | Adotado no rascunho v4 | Alternativas EN |
|---|---|---|
| **Backlog (A2)** | **Room Archive** | *Plan Pool* · *Blueprint Deck* |
| **Regras (A2/A8)** | **Mansion Rules** | *House Rules* · *Site Rules* |
| **Planning (A3)** | **Daybreak** *(+ Drafting)* | *Drafting* direto como nome da A3 |
| **Daily assíncrona (A4)** | **Round** | *Check-in* · *Standup* |
| **Integração & Staging (A6)** | **Lock-in** | *Seal* · *Staging* |
| **Sprint Review (A7)** | **Open House** | *Walkthrough* |
| **Entrega Final (A9)** | **Handover** | *Keyhole* · *Final Room* |
| **Orientador / Professor** | **Surveyor** | *Advisor* |
| **Zelador / Gestão contínua** | **Steward / Stewardship** | *Caretaker / Site Ops* |

---

## 10. Questões em aberto

| # | Questão | Estado atual |
|---|---|---|
| Q1 | **Ajustes finos nos termos EN** | Validar escolhas opcionais da tabela [§9](#9-ajustes-de-nomenclatura-en) |
| Q2 | **Escala de passos** | Proposta v4: escala discreta (`1, 2, 3, 5` passos) calibrada pela velocidade semanal |
| Q3 | **Steward fixo ou em rodízio?** | Proposta: rodízio por release (ou a cada 2–3 dias) |
| Q4 | **Stack do site** | HTML/CSS/JS puro com Mermaid via CDN (deploy direto no GitHub Pages) ou SvelteKit estático |
| Q5 | **Quem ocupa cada papel no time do SAFO** | A definir com os 7 integrantes |

---

## 11. Próximos passos

- [x] Definir o nome do processo (**Floorplan**)
- [ ] Fechar eventuais trocas de termos EN (Q1) e decisões Q2–Q5
- [ ] Validar a estrutura (A1–A9 + Stewardship) com o restante da equipe
- [ ] Protótipo visual da capa (carimbo de prancha) e de uma ficha de cômodo em papel claro
- [ ] Desenhar a vista Planta interativa do diagrama de atividades
- [ ] Construir o site e publicar no GitHub Pages

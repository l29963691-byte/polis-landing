<!-- Convertido de MUSE_UIX-DESYNGSYSTEM_CLAUDEMD.docx (fonte original do usuário). -->

Vou ler as instruções da skill de design system e depois montar o
CLAUDE.md e o polis.workflow.yaml com os tokens corretos da família
Muse.

# **Correção aplicada**

O design system e os tokens passam a ser os da **página Muse** (paleta,
escala tipográfica e padrão de CTAs das suas imagens). As cores
navy/azul-elétrico dos mockups POLIS ficam apenas como referência de
**layout e comportamento**, não de estilo.

Como a página Muse não cobre todos os componentes do workspace, os novos
seguem a mesma família. Os valores têm três níveis de confiança,
marcados no arquivo:

| **Nível** | **Significa**                            | **Exemplo**                    |
|-----------|------------------------------------------|--------------------------------|
| observado | Veio da página Muse                      | #005AC0, 62.445 px            |
| derivado  | Calculado a partir de um observado       | tint do azul via color-mix     |
| proposto  | Necessário ao POLIS, ainda não observado | raios, motion, rótulo de 12 px |

Dois arquivos abaixo, prontos para colar.

## **1) CLAUDE.md**

# POLIS Engine — Single Interactive Workspace

## 0. Prevalece sobre qualquer outra referência

- **Design System = família Muse** (tokens da seção 4). Os mockups
POLIS (navy, azul-elétrico, verde/laranja/roxo) servem **só** para
layout e comportamento. Nunca copiar suas cores.

- Todo componente novo herda o **DNA Muse** (seção 4.5). Se um
componente não existe, estenda a família; não invente um estilo.

- Valores têm nível de confiança: `observado` > `derivado` >
`proposto`. Não promover `proposto` a `observado` sem conferir no
site.

## 1. Missão

Apresentação interativa que **é** a aplicação: uma pauta legislativa
(PL 123/2025, Câmara Municipal de Santos) entra no sistema e passa por 6
fases: Systems Thinking → System Modeling → System Dynamics → POLIS
Agent Engine → POLIS Application → Plenary Experience. A demonstração
mostra técnicas, operações dos agentes e resultados de cada etapa, com
acúmulo de conhecimento.

## 2. Regras de ouro (nunca violar)

1. **Uma tela.** Um único workspace; sem rotas de "slide".

2. **A grade 3×2 é UM componente** (`RegionGrid`), não seis
cards. Divisórias finas, container único.

3. **Cada clique = uma operação real** do workflow (um evento
XState). Nada de animação sem evento.

4. **Tudo declarativo** em `polis.workflow.yaml`. Contadores ("6
fases • 48 tarefas • 12 entregáveis", "Entregáveis (n)") são
**derivados**, nunca digitados.

5. **Acúmulo:** concluir uma fase libera a próxima e **nunca
remove** resultados anteriores.

6. **Tokens, não valores.** Nenhum hex, px ou ms fora de
`tokens.css`/`tokens.ts`.

7. **Hierarquia fixa:** documento = fonte · canvas = transformação
· entregáveis = resultado persistente.

8. **Linked brushing:** todo elemento extraído aponta para o trecho
de origem no documento (e vice-versa).

9. **Trocar um Tweak nunca reinicia o workflow.**

## 3. Stack e estrutura

React + Vite + TypeScript · Tailwind (mapeado para CSS variables) ·
**XState v5** (orquestração) · `js-yaml` + `zod` (validar o YAML
no boot) · Framer Motion · d3 (escalas/force/shape) · Zustand (UI + sync
com query string) · Vitest + Playwright + axe.

```

/src

/workflow polis.workflow.yaml · schema.ts · machine.ts · runner.ts ·
derive.ts

/design-system tokens.css · tokens.ts · primitives/ · patterns/ · docs/

/workspace Workspace.tsx · RegionGrid.tsx · Region.tsx ·
PipelineStepper.tsx

/document DocumentPanel.tsx · SourceSpan.tsx · useLinkedBrushing.ts

/deliverables DeliverablesList.tsx · DeliverableCard.tsx

/viz Iceberg · Ontology · ActorMap · CausalLoop · StockFlow · Scenarios
· Tornado · KnowledgeGraph

/presenter PresenterBar.tsx · OperationLog.tsx

/tweaks TweaksPanel.tsx · tweaks.schema.ts

/locales pt-BR.json · en.json

```

## 4. Design System (fonte: página Muse)

### 4.1 Cores

| Token | Valor | Nível | Papel |

|---|---|---|---|

| `--color-bg` | `#FCFCFC` | observado | Fundo principal |

| `--color-text` | `#111112` | observado | Texto primário e títulos |

| `--color-action` | `#005AC0` | observado | Ação primária, seleção, foco |

| `--color-text-muted` | `rgba(0,4,9,.59)` (base `#000409`) |
observado | Texto secundário |

| `--color-field` | `#F0F0F0` | observado | Fundo de input e superfícies neutras |

| `--color-bg-dark` | `#17171A` | observado | Tema dark (preparado) |

| `--color-on-action` | `#FCFCFC` | derivado | Texto sobre azul |

| `--color-action-soft` | `color-mix(action 10%, bg)` | derivado | Fundo de seleção/chip ativo |

| `--color-action-hover` | `color-mix(action 88%, #000)` |
derivado | Hover do primário |

| `--color-border` | `color-mix(text 10%, transparent)` |
derivado | Divisórias hairline |

| `--gradient-panel` | `linear-gradient(180deg, bg, color-mix(action 14%, bg))` | derivado | Painéis de mídia/visualização (como o painel gradiente da página) |

**Regra de ênfase (da análise da paleta):** fundo 10 · texto 8 ·
secundário 5 · **azul 4** · input 3 · dark 2. O azul é
**escasso**: use só para ação primária, item ativo/selecionado e
foco. Nunca como fundo de áreas grandes.

**Tema dark:** `--color-bg:#17171A; --color-text:#FCFCFC;
--color-text-muted:rgba(252,252,252,.59); --color-field:
color-mix(#FCFCFC 8%, #17171A)` (os três últimos são derivados;
conferir contraste AA).

### 4.2 Paleta de dataviz (rampa observada nos gráficos, aprox.)

`--viz-1 #005AC0` · `--viz-2 #4A8BDB` · `--viz-3 #8DB6EC` ·
`--viz-4 #C0D8F4` · `--viz-ink #111112` · `--viz-gray #7A7A80`.

Regra: sequência azul para magnitude/ordem; preto e cinza para
categorias neutras. **Sem novos matizes.**

### 4.3 Codificação semântica (sem inventar cores)

Estado e tipo de evidência usam **forma + preenchimento + ícone +
texto**, nunca só cor.

| Estado | Visual |

|---|---|

| `pendente` | contorno cinza (`--viz-gray`), ícone círculo vazio |

| `pronta` | contorno azul, ícone seta |

| `executando` | anel azul girando + chip "Processando…" |

| `concluida` | preenchimento azul + check |

| `bloqueada` | contorno tracejado cinza + cadeado + "Aguardando: <dep>" |

| `erro` | preenchimento `--viz-ink` + ícone "!" + texto (o tema não tem vermelho; ver decisão 3) |

| Tipo de evidência | Marca |

|---|---|

| `extraido` | `--viz-1` sólido + ícone documento |

| `inferido` | `--viz-2` borda tracejada + ícone ramificação |

| `simulado` | `--viz-3` textura pontilhada + ícone gráfico |

| `validado` | `--viz-ink` + ícone check-duplo |

### 4.4 Tipografia (observada)

Família: `"Optimistic", "optimisticAI", system-ui, sans-serif`; peso
dos títulos **500**. A Optimistic é fonte proprietária: **não
embutir sem licença**; o fallback `system-ui` é aceitável.

| Token | Tamanho | Nível | Uso |

|---|---|---|---|

| `--font-display` | 62.445px (valor computado; tratar como fluido: `clamp`) | observado | H1 de abertura/intro |

| `--font-h3` | 40px | observado | Títulos de seção de intro |

| `--font-body` | 16px | observado | Texto corrido, campos de formulário |

| `--font-cta` | 14px / peso 500 | observado | Botões |

| `--font-title-md` | 20/28, 500 | proposto | Título de região e de fase no workspace |

| `--font-label` | 12/16, 500 | proposto | Chips, eixos, legendas |

Dentro do workspace use **title-md, body, cta, label**. Display e h3
ficam para a tela de abertura (pauta entrando).

### 4.5 DNA Muse (todo componente novo deve cumprir)

1. **Arejado:** muito espaço em branco; um assunto por bloco.

2. **Pílula para o que é ação ou estado** (botões, chips, tabs
segmentadas, status). **Raio grande para contêineres.**

3. **Plano:** borda hairline em vez de sombra pesada. Elevação só
em overlays (sheet, popover).

4. **Um azul, um propósito:** a ação primária. Uma ação primária
por seção (a página Muse tem 1 CTA por função UX; o POLIS segue:
"Avançar etapa" é a única primária da tela).

5. **Títulos em 500**, nunca bold; corpo em 400.

6. **Campos** com fundo `--color-field`, sem borda, texto de
16px.

7. **Painéis de visualização** com `--gradient-panel`; conteúdo
sobre superfície clara.

8. **Texto curto e direto** (microcopy). Legal/auxiliar em
`--color-text-muted` + `--font-label`.

### 4.6 Raio, espaço, motion

| Token | Valor | Nível |

|---|---|---|

| `--radius-pill` | 999px | proposto |

| `--radius-field` | 12px | proposto |

| `--radius-panel` | 16px | proposto |

| `--radius-media` | 24px (vídeo/mockup/grade) | proposto |

| `--space-1…9` | 4, 8, 12, 16, 24, 32, 48, 64, 96 px | proposto |

| `--dur-fast/base/slow` | 150 / 300 / 500 ms | proposto |

| `--ease-standard` | `cubic-bezier(.2,0,0,1)` | proposto |

| `--ease-decel` | `cubic-bezier(0,0,0,1)` | proposto | Conferir os raios no site Muse; se divergirem, atualizar só
`tokens.css`.

### 4.7 Inventário observado na página Muse (componentes que já existem
na família)

| Componente | Anatomia |

|---|---|

| `TopBar` | Logo à esquerda, botão "Log in" pílula à direita |

| `HeroTitle` | H1 centralizado, peso 500 |

| `Field` | Input `--color-field`, 16px, rótulo/placeholder muted |

| `Button` `primary` | Azul, texto 14px/500, pílula |

| `Microcopy` | Texto legal/auxiliar 12px muted |

| `ScrollCue` | "Learn more ↓" discreto |

| `SectionIntro` | H2/H3 centralizado + parágrafo muted |

| `MediaPanel` | Painel com `--gradient-panel`, raio de mídia |

| `FeatureRow` | Texto (H3 + parágrafo) ⟷ mockup, alternando lados |

| `VideoCard` | Mídia com botão play central |

| `LinkListItem` | Ícone + título 500 + descrição muted + chevron, divisória |

| `FinalCTA` | Título centralizado + botão primário |

| `Footer` | Linha mínima, links muted |

### 4.8 Componentes novos (mesma família)

| Componente | Herda de | Props-chave | Estados |

|---|---|---|---|

| `Button` `secondary` / `ghost` | Button | `variant, size(md=44px alvo), loading` | default, hover, active, disabled, loading |

| `StatusPill` | Button (pílula) + chip | `state, label, icon` |
os 6 estados da 4.3 |

| `EvidenceTag` | StatusPill | `kind: extraido/inferido/simulado/validado` | default, hover (mostra origem) |

| `SegmentedTabs` | Pílula + Field | `items, value, onChange` |
default, selected (`action-soft` + texto `action`), focus |

| `PipelineStepper` | StatusPill | `phases, current, variant: top/rail/drawer/compact` | por fase: futura(bloqueada), ativa, concluída |

| `RegionGrid` | MediaPanel | `layout: grid3x2/focus/stack, selected, onSelect` | container único, divisórias hairline |

| `Region` | MediaPanel | `id, title, question, state, deps, preview` | skeleton, running, done, selected, preview, error |

| `TechniqueHeader` | SectionIntro (compacto) | `tecnica, agente, etapa i/n` | visível ao selecionar |

| `DocumentPanel` | Superfície clara + Microcopy | `doc, highlights, mode: dock/split/drawer/sheet` | default, destaque ativo |

| `SourceSpan` | EvidenceTag (inline) | `spanId, kind` |
default, linked (sublinhado azul), focus |

| `DeliverablesList` / `DeliverableCard` | LinkListItem |
`items, selectedId, variant` | oculto, emergindo, disponível,
selecionado |

| `OperationLog` | LinkListItem (denso) | `events[]` | cada linha: agente · técnica · entrada→saída |

| `PresenterBar` | TopBar | `runMode, speed` | visível/oculto (`H`) |

| `TweaksPanel` | Field + SegmentedTabs | `schema, values` |
aberto/recolhido (`T`) |

| `BottomSheet` | MediaPanel + elevação | `snap: peek/half/full` | arrastando, snapped |

| `Skeleton` | `--color-field` | `shape` | shimmer sutil (respeita reduced-motion) |

| Viz (`Iceberg`, `Ontology`, `ActorMap`, `CausalLoop`, `StockFlow`, `Scenarios`, `Tornado`, `KnowledgeGraph`) |
MediaPanel + rampa `--viz-*` | `data, step, encoding` | todas
aceitam `step` para animar por etapa |

Cada componente novo entra em `/design-system/docs/<Componente>.md`
(variantes, props, estados, a11y, do/don't) **no mesmo PR** que o
cria.

## 5. Workflow (BPM)

- Fonte: `src/workflow/polis.workflow.yaml` validado por
`schema.ts` (zod) no boot; falha = tela de erro com o caminho do campo
inválido.

- Uma atividade só vai a `pronta` se **todas** as `depende_de`
(mesma fase) estão `concluida` **e** todos os `consome`
(entregáveis de fases anteriores) estão `disponivel`.

- Máquina:

```

Workspace

├─ pauta: vazia → entrando → carregada

├─ fase[p]: bloqueada → liberada → executando → concluida

├─ atividade[a]: pendente → pronta → executando(etapa i/n) → concluida
| erro

└─ entregavel[d]: oculto → emergindo → disponivel → selecionado

Eventos: LOAD_PAUTA · STEP · RUN_PHASE · ACTIVITY_DONE · PHASE_DONE ·
ADVANCE_PHASE ·

SELECT_REGION · SELECT_DELIVERABLE · VIEW_BACK · RESET

```

- `STEP` avança **uma etapa** da próxima atividade pronta (ordem:
topológica, desempate por região A→F).

- `VIEW_BACK` só muda a visualização; não desfaz o workflow.

- `derive.ts` calcula: nº de fases, tarefas (soma de `tarefas`),
entregáveis, % de progresso (tarefas concluídas / total).

- Região com atividade `pendente` mostra skeleton + "Aguardando:
<atividade ou entregável>".

## 6. Layout e responsivo

Desktop ≥1280: header (logo · título · stepper · status/%) · canvas ≈70%
com `RegionGrid` 3×2 (colunas `1.1fr 1fr 1fr`, linhas `1fr 1fr`; a
selecionada ganha mais `fr`, com morph) · documento ≈30% + entregáveis
· footer fixo (pauta carregada · contadores · Voltar · **Avançar
etapa**).

| Breakpoint | Mudança |

|---|---|

| 1024–1279 | Documento 35%; rótulos do stepper abreviados |

| 768–1023 | Grade 3×2 mantida; documento em `drawerOverlay`; entregáveis em `tab`/`bottomStrip` |

| <768 | Uma região por vez (`chipsSnap`) + mini-mapa 3×2; documento em `BottomSheet`; pipeline em drawer; CTA primário fixo embaixo (zona do polegar) |

A grade A–F é **invariante** entre fases: só o conteúdo muda
(memória espacial).

## 7. Tweaks (painel flutuante, tecla `T`, estado na URL)

Cada tweak tem `id, group, label, options, default, technique` em
`tweaks.schema.ts`; botão **"Copiar configuração"** exporta
JSON/URL. Trocar tweak nunca reinicia o workflow.

**Web**

| id | Opções (default em **negrito**) | Técnica |

|---|---|---|

| `layout` | **grid3x2** · sidebarTabs · focusExpand | Bento / Overview+Detail / Focus+Context |

| `regionSelect` | **expand** · swap · modal | Progressive disclosure; details on demand |

| `pipelinePos` | **topStepper** · leftRail · bottomBar |
Wayfinding por stepper |

| `docPanel` | **dockRight** · splitResizable · drawerOverlay · collapsed | Master-detail |

| `docWidth` | 25 · **30** · 35 · 40 % | Proporção fonte/trabalho |

| `deliverables` | **rightBelowDoc** · tab · leftRail · bottomStrip | Proximidade (Gestalt) |

| `density` | compact · **comfortable** · presentation (+2 steps) | Escalas de densidade |

| `theme` | **light** · dark | Tokens Muse (dark `#17171A` preparado) |

**Smartphone**

| id | Opções | Técnica |

|---|---|---|

| `mobileNav` | **bottomTabs** (Canvas/Entregáveis/Documento/Insights) · topTabs | Zona do polegar |

| `regionNav` | **chipsSnap** · miniMap3x2 · accordion |
Chunking; memória espacial |

| `docMobile` | **bottomSheet** · fullScreenTab | Bottom sheet |

| `pipelineMobile` | **drawer** · compactStepper (1/6) |
Drawer; progresso |

| `touchTarget` | **48** · 44 | Material 48 dp / Apple 44 pt |

| `gestures` | swipeRegions, swipeDeliverables, longPressInspect, pinchZoomViz (todos on) | Gestos nunca como única via |

**Data viz**

| id | Opções | Técnica |

|---|---|---|

| `vizEncoding` | **semantic** (forma+preenchimento, seção 4.3) · phaseRamp (rampa azul por fase) | Codificação semântica; Cleveland-McGill |

| `evidenceTags` | **on** · off | Rótulo redundante |

| `vizDetail` | overview · **overviewZoomFilter** · detailAlways | Mantra de Shneiderman |

| `smallMultiples` | **on** (cenários lado a lado) · overlay |
Small multiples (Tufte) |

| `causalViz` | **loopDiagram** · forceGraph · sankey | CLD / force-directed |

| `linkedBrushing` | **on** · off | Linked views |

| `chartScale` | **auto** · fixed0 (barras sempre do zero) |
Honestidade gráfica |

| `colorSafe` | off · **on** (texturas) | WCAG 1.4.1 |

**Orquestração e motion**

| id | Opções | Nota |

|---|---|---|

| `runMode` | **clickStep** · autoPlay · phaseAtOnce |
clickStep = modo demo |

| `speed` | 0.5× · **1×** · 2× | escala `duracao_ms` |

| `showOperationLog` | **on** · off | agente, técnica, entrada→saída |

| `showDependencies` | **onHover** · always · off | linhas tracejadas entre regiões |

| `motion` | full · **auto** (respeita `prefers-reduced-motion`) · off | |

| `skeletonUntilReady` | **on** · off | |

| `i18n` | **pt-BR** · en | |

## 8. Motion (a serviço do estado)

| Elemento | Gatilho | Animação | Duração | Easing |

|---|---|---|---|---|

| Trechos do documento | Início da extração | Progressive reveal, stagger 60ms | 40–60ms/trecho | `--ease-decel` |

| Nós (atores, conceitos) | Atividade concluída | Node emergence: scale .6→1 + fade, stagger 40ms | 240ms | `--ease-standard` |

| Setas causais | Relações / CLD | Causal path: `stroke-dashoffset`; polaridade surge no fim | 600ms/aresta |
ease-in-out |

| Região selecionada | Clique | Morphing de layout (FLIP) | 350ms |
`--ease-standard` |

| Skeleton → conteúdo | Dependência atendida | Cross-fade | 200ms |
ease-out |

| Entregável novo | `ACTIVITY_DONE` | Voa da região à lista (shared element) + pulso | 450ms | `--ease-standard` |

| Troca de fase | `PHASE_DONE` | Stepper preenche; conteúdo troca mantendo a grade | 500ms | `--ease-standard` |

| Curvas | Etapa de cenários | Desenho progressivo (`pathLength`) | 800ms | ease-in-out |

Motion só comunica mudança de estado. Resposta a input <400ms.
`prefers-reduced-motion` → fade 100ms. `speed` escala tudo.

## 9. Acessibilidade

- Foco: header → stepper → grade (A→F) → documento → entregáveis →
rodapé. Anel de foco 2px `--color-action`.

- Grade: `role="group"` + `aria-label`; regiões `role="button"`
com `aria-pressed`/`aria-expanded`; roving tabindex com setas 2D.

- Stepper: `aria-current="step"`; fase bloqueada com
`aria-disabled` + motivo em `aria-describedby`. Progresso:
`role="progressbar"`.

- `aria-live="polite"`: "Atividade Diagnóstico concluída. Entregável
Diagnóstico Sistêmico disponível."

- Viz: `<title>`/`<desc>` + botão "Ver como tabela".

- Contraste AA (4.5:1 texto, 3:1 UI) validado no CI com axe; estado
nunca só por cor.

- Alvos de toque ≥44–48px. Teclado: `→`/Espaço avança · `←` volta a
visão · `1–6` fase liberada · `A–F` região · `D` documento · `T`
tweaks · `H` oculta controles · `Esc` fecha overlays.

## 10. Edge cases

Vazio (antes da pauta): grade em skeleton + CTA "Carregar pauta" · Erro
de atividade: só ela e suas dependentes ficam `bloqueada`; botão retry
· Ementa/justificativa: truncar em 4 linhas + "Ver mais" · Título da PL
até 3 linhas · Rótulos de região em 1 linha com ellipsis + `title` ·
i18n: +30% de largura em chips · Sem dados: "Sem dados para
<variável>" (nunca gráfico vazio) · >15 nós: agrupar por categoria ·
Reset: "Reiniciar demo" limpa tudo sem recarregar · `?export=1`
renderiza a fase atual estática.

## 11. Ordem de implementação

1. `tokens.css` + `tokens.ts` + primitives (Button, Field,
StatusPill, SegmentedTabs, Skeleton) + página interna `/design-system`
com os docs.

2. `schema.ts` + YAML + `machine.ts` + testes de dependência
(incluindo `consome` entre fases).

3. Workspace estático (`grid3x2`) + `DocumentPanel` com
`SourceSpan`.

4. Runner (`STEP`, `autoPlay`, `speed`) + `OperationLog` +
`DeliverablesList`.

5. Viz da fase 01 + linked brushing + animações por etapa.

6. `TweaksPanel` + sync com URL + copiar configuração.

7. Variantes `sidebarTabs`, `focusExpand` e mobile.

8. Fases 02–06.

9. A11y, reduced-motion, export, QA.

## 12. Critérios de aceite

- [ ] Nenhum hex/px/ms fora dos tokens (lint).

- [ ] Contadores derivados do YAML.

- [ ] Cada "Avançar etapa" = exatamente um evento, visível no
`OperationLog`.

- [ ] Região só executa com dependências prontas; o motivo do
bloqueio é visível.

- [ ] Fase concluída libera a próxima e mantém todos os entregáveis
acessíveis.

- [ ] Hover no canvas destaca o trecho de origem no documento (e
vice-versa).

- [ ] Trocar qualquer tweak não reinicia o workflow.

- [ ] Funciona em 1440×900, 1024×768 e 390×844 com a mesma máquina de
estados.

- [ ] 100% navegável por teclado; axe sem violações sérias.

- [ ] Todo componente novo tem doc em `/design-system/docs` e
cumpre o DNA 4.5.

## 13. Decisões abertas

1. Raios, espaçamentos e motion (`proposto`): conferir no site Muse.

2. Licença da fonte Optimistic: usar fallback `system-ui` por
enquanto.

3. Cor de erro: o tema não tem vermelho; por ora erro = preto + ícone +
texto. Aprovar ou não um `--color-danger`.

4. PL 123/2025: texto fictício em JSON mock ou documento real?

## 14. Comandos

`pnpm dev` · `pnpm test` · `pnpm lint` (inclui regra anti-hex) ·
`pnpm e2e` · `pnpm a11y`

## **2) polis.workflow.yaml**

version: 1

meta:

id: polis-engine-demo

nome: POLIS Engine

descricao: Transformação progressiva de uma pauta legislativa em
inteligência sistêmica

# Contadores (fases, tarefas, entregáveis, %) são DERIVADOS deste
arquivo. Nunca digitar.

pauta:

id: PL-123-2025

orgao: Câmara Municipal de Santos

data: 2025-04-14

titulo: Institui o Programa Municipal de Mobilidade Sustentável

paragrafos:

- { id: p_ementa, rotulo: Ementa, texto: "Dispõe sobre a implementação
de medidas para promover a mobilidade urbana sustentável no município."
}

- { id: p_justificativa, rotulo: Justificativa, texto: "A presente
proposição visa reduzir as emissões de carbono, melhorar a qualidade do
transporte público e incentivar modais sustentáveis, como bicicleta e
transporte coletivo." }

estados:

atividade: [pendente, pronta, executando, concluida, bloqueada, erro]

fase: [bloqueada, liberada, executando, concluida]

entregavel: [oculto, emergindo, disponivel, selecionado]

evidencias: # codificação visual definida no CLAUDE.md §4.3

extraido: { rotulo: Extraído }

inferido: { rotulo: Inferido }

simulado: { rotulo: Simulado }

validado: { rotulo: Validado }

agentes:

extrator: { nome: Agente Extrator, papel: Lê e segmenta o texto
normativo }

sistemico: { nome: Agente Sistêmico, papel: Aplica modelos de pensamento
sistêmico }

ontologo: { nome: Agente Ontólogo, papel: Constrói conceitos e relações
do domínio }

atores: { nome: Agente de Atores, papel: Mapeia stakeholders e
interesses }

causal: { nome: Agente Causal, papel: Modela relações de causa e efeito
}

modelador: { nome: Agente Modelador, papel: Formaliza estoques, fluxos e
arquétipos }

simulador: { nome: Agente Simulador, papel: Executa e calibra o modelo
dinâmico }

orquestrador: { nome: Agente Orquestrador, papel: Coordena agentes e
dependências }

pesquisador: { nome: Agente Pesquisador, papel: Busca evidências em
fontes confiáveis }

validador: { nome: Agente Validador, papel: Verifica consistência e
confiança }

analista: { nome: Agente Analista, papel: Gera indicadores, riscos e
comparações }

narrador: { nome: Agente Narrador, papel: Redige a narrativa para
decisão }

fases:

# ───────────────────────── FASE 01 ─────────────────────────

- id: p01

ordem: 1

nome: Systems Thinking

subtitulo: Compreender e delimitar o problema em sua complexidade

objetivo: Delimitar o problema e suas camadas antes de modelar

libera: p02

regioes:

A: { nome: Diagnóstico, pergunta: "O que está em jogo?" }

B: { nome: Iceberg, pergunta: "Camadas do problema" }

C: { nome: Ontologia, pergunta: "Conceitos e relações" }

D: { nome: Mapa Sistêmico, pergunta: "Visão integrada" }

E: { nome: Relações, pergunta: "Causa e efeito" }

F: { nome: Modelagem, pergunta: "Síntese do modelo", modo: preview }

atividades:

- { id: p01.diagnostico, regiao: A, agente: extrator,

tecnica: "Extração estruturada de texto normativo",

depende_de: [], consome: [pauta], tarefas: 2, duracao_ms: 2400,

viz: DocumentExtraction, motion: progressive_reveal,

trechos: [p_ementa, p_justificativa],

etapas: [Ler o documento, Segmentar em unidades, Extrair entidades] }

- { id: p01.iceberg, regiao: B, agente: sistemico,

tecnica: "Modelo do Iceberg (Eventos > Padrões > Estruturas > Modelos
Mentais)",

depende_de: [p01.diagnostico], consome: [], tarefas: 1, duracao_ms:
2200,

viz: Iceberg, motion: node_emergence, trechos: [p_justificativa],

etapas: [Classificar achados por camada, Ligar camadas] }

- { id: p01.ontologia, regiao: C, agente: ontologo,

tecnica: "Ontologia de domínio (conceitos e relações)",

depende_de: [p01.diagnostico], consome: [], tarefas: 2, duracao_ms:
2400,

viz: Ontology, motion: node_emergence, trechos: [p_ementa],

etapas: [Definir conceitos centrais, Relacionar conceitos] }

- { id: p01.mapa_sistemico, regiao: D, agente: atores,

tecnica: "Mapeamento de atores (stakeholder mapping)",

depende_de: [p01.iceberg, p01.ontologia], consome: [], tarefas: 1,
duracao_ms: 2600,

viz: ActorMap, motion: node_emergence,

etapas: [Posicionar atores, Conectar interesses] }

- { id: p01.relacoes, regiao: E, agente: causal,

tecnica: "Relações causais com polaridade (+/−)",

depende_de: [p01.ontologia, p01.mapa_sistemico], consome: [],
tarefas: 1, duracao_ms: 2800,

viz: CausalLoop, motion: causal_path,

etapas: [Propor relações, Atribuir polaridade] }

- { id: p01.modelagem_preview, regiao: F, agente: sistemico,

tecnica: "Síntese do modelo (prévia da Fase 03)",

depende_de: [p01.relacoes], consome: [], tarefas: 1, duracao_ms:
1800,

viz: ScenariosPreview, motion: path_draw, modo: preview,

etapas: [Esboçar trajetória inicial] }

entregaveis:

- { id: p01.d1, nome: Diagnóstico Sistêmico, tipo: extraido,

produzido_por: [p01.diagnostico, p01.iceberg] }

- { id: p01.d2, nome: Mapa de Atores e Relações Causais, tipo:
inferido,

produzido_por: [p01.mapa_sistemico, p01.relacoes] }

# ───────────────────────── FASE 02 ─────────────────────────

- id: p02

ordem: 2

nome: System Modeling

subtitulo: Mapear a estrutura

objetivo: Transformar o diagnóstico em estrutura formal de ciclos,
estoques e fluxos

libera: p03

regioes:

A: { nome: Fronteira e escopo, pergunta: "O que entra e o que fica de
fora?" }

B: { nome: Loops causais, pergunta: "Quais ciclos governam o sistema?" }

C: { nome: Estoques e fluxos, pergunta: "O que acumula e o que flui?" }

D: { nome: Arquétipos, pergunta: "Que padrões se repetem?" }

E: { nome: Alavancagem, pergunta: "Onde intervir?" }

F: { nome: Hipóteses dinâmicas, pergunta: "O que esperamos observar?" }

atividades:

- { id: p02.fronteira, regiao: A, agente: modelador,

tecnica: "Delimitação de fronteira do sistema",

depende_de: [], consome: [p01.d1, p01.d2], tarefas: 1, duracao_ms:
2000,

viz: SystemBoundary, motion: progressive_reveal,

etapas: [Definir escopo e exclusões] }

- { id: p02.cld, regiao: B, agente: causal,

tecnica: "Diagrama de loops causais (CLD)",

depende_de: [p02.fronteira], consome: [], tarefas: 2, duracao_ms:
3000,

viz: CausalLoop, motion: causal_path,

etapas: [Fechar ciclos de reforço, Fechar ciclos de balanço] }

- { id: p02.estoques_fluxos, regiao: C, agente: modelador,

tecnica: "Diagrama de estoques e fluxos",

depende_de: [p02.cld], consome: [], tarefas: 2, duracao_ms: 3000,

viz: StockFlow, motion: node_emergence,

etapas: [Identificar estoques, Identificar fluxos] }

- { id: p02.arquetipos, regiao: D, agente: sistemico,

tecnica: "Arquétipos sistêmicos",

depende_de: [p02.cld], consome: [], tarefas: 1, duracao_ms: 2200,

viz: ArchetypeCards, motion: node_emergence,

etapas: [Reconhecer arquétipos nos ciclos] }

- { id: p02.alavancagem, regiao: E, agente: sistemico,

tecnica: "Pontos de alavancagem (hierarquia de Meadows)",

depende_de: [p02.estoques_fluxos, p02.arquetipos], consome: [],
tarefas: 1, duracao_ms: 2400,

viz: LeverageLadder, motion: progressive_reveal,

etapas: [Ranquear pontos de intervenção] }

- { id: p02.hipoteses, regiao: F, agente: modelador,

tecnica: "Hipóteses dinâmicas (modos de referência)",

depende_de: [p02.alavancagem], consome: [], tarefas: 1, duracao_ms:
2000,

viz: ReferenceModes, motion: path_draw,

etapas: [Formular comportamento esperado ao longo do tempo] }

entregaveis:

- { id: p02.d1, nome: Diagrama de Loops Causais, tipo: inferido,

produzido_por: [p02.cld, p02.arquetipos] }

- { id: p02.d2, nome: Modelo de Estoques e Fluxos, tipo: inferido,

produzido_por: [p02.estoques_fluxos, p02.alavancagem, p02.hipoteses] }

# ───────────────────────── FASE 03 ─────────────────────────

- id: p03

ordem: 3

nome: System Dynamics

subtitulo: Simular cenários

objetivo: Tornar o modelo executável e comparar cenários até 2040

libera: p04

regioes:

A: { nome: Parametrização, pergunta: "Quais valores sustentam o modelo?"
}

B: { nome: Modelo stock-flow, pergunta: "O modelo executa?" }

C: { nome: Cenários, pergunta: "O que muda em A, B e C?" }

D: { nome: Sensibilidade, pergunta: "O que mais pesa no resultado?" }

E: { nome: Loops ativos, pergunta: "Quais ciclos dominam e quando?" }

F: { nome: Trajetórias, pergunta: "Para onde o sistema vai (2025–2040)?"
}

atividades:

- { id: p03.parametrizacao, regiao: A, agente: simulador,

tecnica: "Calibração de parâmetros",

depende_de: [], consome: [p02.d2], tarefas: 1, duracao_ms: 2200,

viz: ParameterTable, motion: progressive_reveal,

etapas: [Atribuir valores iniciais e faixas] }

- { id: p03.modelo, regiao: B, agente: simulador,

tecnica: "Modelo de System Dynamics executável",

depende_de: [p03.parametrizacao], consome: [], tarefas: 2,
duracao_ms: 3200,

viz: StockFlow, motion: node_emergence,

etapas: [Compilar equações, Executar passo de teste] }

- { id: p03.cenarios, regiao: C, agente: simulador,

tecnica: "Simulação de cenários (A/B/C)",

depende_de: [p03.modelo], consome: [], tarefas: 2, duracao_ms: 3400,

viz: Scenarios, motion: path_draw,

etapas: [Definir cenários, Rodar simulações] }

- { id: p03.sensibilidade, regiao: D, agente: analista,

tecnica: "Análise de sensibilidade (tornado)",

depende_de: [p03.modelo], consome: [], tarefas: 1, duracao_ms: 2600,

viz: Tornado, motion: progressive_reveal,

etapas: [Variar parâmetros e ranquear impacto] }

- { id: p03.loops_ativos, regiao: E, agente: causal,

tecnica: "Dominância de loops ao longo do tempo",

depende_de: [p03.cenarios], consome: [], tarefas: 1, duracao_ms:
2400,

viz: LoopDominance, motion: causal_path,

etapas: [Identificar ciclo dominante por período] }

- { id: p03.trajetorias, regiao: F, agente: analista,

tecnica: "Síntese de trajetórias 2025–2040",

depende_de: [p03.cenarios, p03.sensibilidade], consome: [], tarefas:
1, duracao_ms: 2400,

viz: Scenarios, motion: path_draw,

etapas: [Consolidar trajetórias e faixas de incerteza] }

entregaveis:

- { id: p03.d1, nome: Modelo Dinâmico Executável, tipo: simulado,

produzido_por: [p03.parametrizacao, p03.modelo] }

- { id: p03.d2, nome: Cenários e Trajetórias 2025–2040, tipo: simulado,

produzido_por: [p03.cenarios, p03.sensibilidade, p03.loops_ativos,
p03.trajetorias] }

# ───────────────────────── FASE 04 ─────────────────────────

- id: p04

ordem: 4

nome: POLIS Agent Engine

subtitulo: Orquestrar agentes

objetivo: Pesquisar, validar e auditar as evidências que sustentam o
modelo

libera: p05

regioes:

A: { nome: Orquestrador, pergunta: "Quem faz o quê, e em que ordem?" }

B: { nome: Pesquisa, pergunta: "Que fontes sustentam as hipóteses?" }

C: { nome: Validação de evidências, pergunta: "O que resiste à
verificação?" }

D: { nome: Grafo de conhecimento, pergunta: "Como tudo se conecta?" }

E: { nome: Log de execução, pergunta: "O que cada agente fez?" }

F: { nome: Confiança, pergunta: "Quão confiável é o resultado?" }

atividades:

- { id: p04.orquestrador, regiao: A, agente: orquestrador,

tecnica: "Orquestração multiagente por dependências (BPM)",

depende_de: [], consome: [p03.d1, p03.d2], tarefas: 1, duracao_ms:
2000,

viz: AgentFlow, motion: node_emergence,

etapas: [Distribuir tarefas entre agentes] }

- { id: p04.pesquisa, regiao: B, agente: pesquisador,

tecnica: "Pesquisa dirigida por hipótese",

depende_de: [p04.orquestrador], consome: [], tarefas: 2, duracao_ms:
3200,

viz: SourceList, motion: progressive_reveal,

etapas: [Buscar fontes, Extrair evidências] }

- { id: p04.validacao, regiao: C, agente: validador,

tecnica: "Validação cruzada de evidências",

depende_de: [p04.pesquisa], consome: [], tarefas: 2, duracao_ms:
3000,

viz: EvidenceMatrix, motion: progressive_reveal,

etapas: [Cruzar fontes, Classificar nível de evidência] }

- { id: p04.grafo, regiao: D, agente: ontologo,

tecnica: "Grafo de conhecimento",

depende_de: [p04.validacao], consome: [], tarefas: 1, duracao_ms:
2800,

viz: KnowledgeGraph, motion: node_emergence,

etapas: [Ligar evidências a hipóteses e variáveis] }

- { id: p04.log, regiao: E, agente: orquestrador,

tecnica: "Trilha de auditoria de execução",

depende_de: [p04.orquestrador], consome: [], tarefas: 1, duracao_ms:
1800,

viz: OperationTimeline, motion: progressive_reveal,

etapas: [Registrar operações por agente] }

- { id: p04.confianca, regiao: F, agente: validador,

tecnica: "Pontuação de confiança por achado",

depende_de: [p04.validacao, p04.grafo, p04.log], consome: [],
tarefas: 1, duracao_ms: 2000,

viz: ConfidenceBars, motion: path_draw,

etapas: [Calcular confiança agregada] }

entregaveis:

- { id: p04.d1, nome: Evidências Validadas, tipo: validado,

produzido_por: [p04.pesquisa, p04.validacao, p04.confianca] }

- { id: p04.d2, nome: Grafo de Conhecimento e Trilha de Auditoria,
tipo: validado,

produzido_por: [p04.grafo, p04.log, p04.orquestrador] }

# ───────────────────────── FASE 05 ─────────────────────────

- id: p05

ordem: 5

nome: POLIS Application

subtitulo: Explorar resultados

objetivo: Dar forma explorável aos resultados: indicadores, território,
intervenções e riscos

libera: p06

regioes:

A: { nome: Indicadores, pergunta: "Como está o sistema?" }

B: { nome: Mapa territorial, pergunta: "Onde o impacto acontece?" }

C: { nome: Simulador de intervenções, pergunta: "E se mudarmos isto?" }

D: { nome: Comparador de cenários, pergunta: "Qual alternativa
compensa?" }

E: { nome: Riscos e alertas, pergunta: "O que pode dar errado?" }

F: { nome: Relatório, pergunta: "O que registrar?" }

atividades:

- { id: p05.indicadores, regiao: A, agente: analista,

tecnica: "Painel de indicadores (visão geral antes do detalhe)",

depende_de: [], consome: [p03.d2, p04.d1], tarefas: 1, duracao_ms:
2200,

viz: KpiPanel, motion: progressive_reveal,

etapas: [Selecionar e calcular indicadores] }

- { id: p05.mapa, regiao: B, agente: analista,

tecnica: "Mapa territorial coroplético",

depende_de: [p05.indicadores], consome: [], tarefas: 1, duracao_ms:
2600,

viz: TerritoryMap, motion: progressive_reveal,

etapas: [Distribuir impactos por território] }

- { id: p05.simulador, regiao: C, agente: simulador,

tecnica: "Simulação interativa de intervenções",

depende_de: [p05.indicadores, p05.mapa], consome: [p03.d1], tarefas:
2, duracao_ms: 3200,

viz: InterventionSimulator, motion: path_draw,

etapas: [Aplicar intervenção, Recalcular indicadores] }

- { id: p05.comparador, regiao: D, agente: analista,

tecnica: "Comparação de cenários (small multiples)",

depende_de: [p05.simulador], consome: [], tarefas: 1, duracao_ms:
2600,

viz: ScenarioCompare, motion: path_draw,

etapas: [Alinhar cenários lado a lado] }

- { id: p05.riscos, regiao: E, agente: validador,

tecnica: "Matriz de riscos e alertas",

depende_de: [p05.simulador], consome: [p04.d1], tarefas: 1,
duracao_ms: 2400,

viz: RiskMatrix, motion: node_emergence,

etapas: [Cruzar impacto e probabilidade] }

- { id: p05.relatorio, regiao: F, agente: narrador,

tecnica: "Relatório técnico estruturado",

depende_de: [p05.comparador, p05.riscos], consome: [], tarefas: 2,
duracao_ms: 2800,

viz: ReportPreview, motion: progressive_reveal,

etapas: [Compor seções, Referenciar evidências] }

entregaveis:

- { id: p05.d1, nome: Painel de Indicadores e Mapa Territorial, tipo:
simulado,

produzido_por: [p05.indicadores, p05.mapa] }

- { id: p05.d2, nome: Simulador de Intervenções e Relatório Técnico,
tipo: validado,

produzido_por: [p05.simulador, p05.comparador, p05.riscos,
p05.relatorio] }

# ───────────────────────── FASE 06 ─────────────────────────

- id: p06

ordem: 6

nome: Plenary Experience

subtitulo: Apresentar no plenário

objetivo: Converter a inteligência sistêmica em apresentação para
decisão

libera: null

regioes:

A: { nome: Sumário executivo, pergunta: "O que o plenário precisa
saber?" }

B: { nome: Narrativa, pergunta: "Qual é a história do problema?" }

C: { nome: Cenários para votação, pergunta: "Que futuros estão em
votação?" }

D: { nome: Impacto por ator, pergunta: "Quem ganha e quem perde?" }

E: { nome: Recomendações, pergunta: "O que fazer?" }

F: { nome: Modo plenário, pergunta: "Como apresentar?" }

atividades:

- { id: p06.sumario, regiao: A, agente: narrador,

tecnica: "Sumário executivo (pirâmide invertida)",

depende_de: [], consome: [p05.d1, p05.d2], tarefas: 1, duracao_ms:
2200,

viz: ExecutiveSummary, motion: progressive_reveal,

etapas: [Sintetizar achados principais] }

- { id: p06.narrativa, regiao: B, agente: narrador,

tecnica: "Narrativa de dados (data storytelling)",

depende_de: [p06.sumario], consome: [p01.d1, p03.d2], tarefas: 2,
duracao_ms: 3000,

viz: StoryTimeline, motion: progressive_reveal,

etapas: [Estruturar arco, Ligar evidências às cenas] }

- { id: p06.cenarios_votacao, regiao: C, agente: analista,

tecnica: "Apresentação de cenários para decisão",

depende_de: [p06.sumario], consome: [p03.d2], tarefas: 1,
duracao_ms: 2600,

viz: ScenarioCompare, motion: path_draw,

etapas: [Selecionar cenários decisórios] }

- { id: p06.impacto_atores, regiao: D, agente: analista,

tecnica: "Matriz de impacto por ator",

depende_de: [p06.cenarios_votacao], consome: [p01.d2], tarefas: 1,
duracao_ms: 2400,

viz: ActorImpactMatrix, motion: node_emergence,

etapas: [Cruzar cenários e atores] }

- { id: p06.recomendacoes, regiao: E, agente: narrador,

tecnica: "Recomendações priorizadas",

depende_de: [p06.impacto_atores, p06.narrativa], consome: [p04.d1],
tarefas: 2, duracao_ms: 2800,

viz: RecommendationList, motion: progressive_reveal,

etapas: [Priorizar, Vincular a evidências] }

- { id: p06.modo_plenario, regiao: F, agente: orquestrador,

tecnica: "Montagem da apresentação final",

depende_de: [p06.recomendacoes], consome: [], tarefas: 1,
duracao_ms: 2000,

viz: PlenaryDeck, motion: morph,

etapas: [Compor roteiro de apresentação] }

entregaveis:

- { id: p06.d1, nome: Sumário e Narrativa de Plenário, tipo: validado,

produzido_por: [p06.sumario, p06.narrativa, p06.cenarios_votacao,
p06.impacto_atores] }

- { id: p06.d2, nome: Apresentação para o Plenário, tipo: validado,

produzido_por: [p06.recomendacoes, p06.modo_plenario] }

apresentacao:

run_mode_padrao: clickStep

velocidade_padrao: 1

mostrar_log_operacoes: true

mostrar_dependencias: onHover

## **Conferências antes de rodar no Claude Code**

- **Contagem:** o YAML soma **48 tarefas** (8 por fase), **12 entregáveis** (2 por fase) e 36 atividades. O derive.ts deve reproduzir esses números, e isso vira um teste.

- **Conteúdo das fases 02–06:** as regiões e técnicas são propostas minhas (padrões como CLD, alavancagem de Meadows, tornado). Se você tiver o escopo oficial de cada fase, ajuste só o YAML.

- **Decisão que precisa de você:** o tema Muse não tem cor de erro. Por ora o erro é preto, com ícone e texto. Se aprovar um vermelho, entra como um único token.

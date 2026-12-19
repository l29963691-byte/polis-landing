# POLIS Engine — Single Interactive Workspace

## 0. Prevalece sobre qualquer outra referência
- **Design System = família Muse** (tokens da seção 4). Os mockups POLIS (navy, azul-elétrico, verde/laranja/roxo) servem **só** para layout e comportamento. Nunca copiar suas cores.
- Todo componente novo herda o **DNA Muse** (seção 4.5). Se um componente não existe, estenda a família; não invente um estilo.
- Valores têm nível de confiança: `observado` > `derivado` > `proposto`. Não promover `proposto` a `observado` sem conferir no site.

## 0.1 Diagramas = skill `cld-fluxo-integro` (sempre)
- Todo diagrama sistêmico (CLD, system map, estoques e fluxos, grafo, mapa de atores) usa a skill `.claude/skills/cld-fluxo-integro`, paleta **`branco`**.
- Fundo branco **e fluxo majoritariamente branco** (faixas, anéis e nós brancos com contorno hairline + sombra suave). Cor só como acento: nó de resultado (azul Muse), selos de laço, brushing.
- No app: `src/viz/NetworkViz.tsx` + `src/viz/route.ts` (ligações ortogonais). `tests/unit/viz-fluxo-integro.test.ts` aplica o validador da skill (sem nó sobreposto, sem ligação atravessando nó, ≤1 nó de resultado).
- Fora do app (docs, apresentações): JSON em `docs/diagrams/*.json` → `python3 .claude/skills/cld-fluxo-integro/scripts/render_cld.py <json> <png>` (requer `rsvg-convert` e a fonte Inter).
- Mermaid não substitui a skill para diagramas sistêmicos.

## 1. Missão

Apresentação interativa que **é** a aplicação: uma pauta legislativa (PL 123/2025, Câmara Municipal de Santos) entra no sistema e passa por 6 fases: Systems Thinking → System Modeling → System Dynamics → POLIS Agent Engine → POLIS Application → Plenary Experience. A demonstração mostra técnicas, operações dos agentes e resultados de cada etapa, com acúmulo de conhecimento.

## 2. Regras de ouro (nunca violar)
1. **Uma tela.** Um único workspace; sem rotas de "slide".
2. **A grade 3×2 é UM componente** (`RegionGrid`), não seis cards. Divisórias finas, container único.
3. **Cada clique = uma operação real** do workflow (um evento XState). Nada de animação sem evento.
4. **Tudo declarativo** em `polis.workflow.yaml`. Contadores ("6 fases • 48 tarefas • 12 entregáveis", "Entregáveis (n)") são **derivados**, nunca digitados.
5. **Acúmulo:** concluir uma fase libera a próxima e **nunca remove** resultados anteriores.
6. **Tokens, não valores.** Nenhum hex, px ou ms fora de `tokens.css`/`tokens.ts`.
7. **Hierarquia fixa:** documento = fonte · canvas = transformação · entregáveis = resultado persistente.
8. **Linked brushing:** todo elemento extraído aponta para o trecho de origem no documento (e vice-versa).
9. **Trocar um Tweak nunca reinicia o workflow.**

## 3. Stack e estrutura

React + Vite + TypeScript · Tailwind (mapeado para CSS variables) · **XState v5** (orquestração) · `js-yaml` + `zod` (validar o YAML no boot) · Framer Motion · d3 (escalas/force/shape) · Zustand (UI + sync com query string) · Vitest + Playwright + axe.

```
/src
  /styles          tokens.css (ÚNICA fonte de valores) · globals.css (@theme Tailwind v4)
  /design-system   tokens.ts · primitives/ · docs/<Componente>.md
  /landing         LandingPage.tsx · content/ · mockups/ · sections/ · layout/
  /pages           DesignSystemPage.tsx (rota /design-system)
  /lib             cn · format · use-fit-scale · use-media · sleep
  /workflow        polis.workflow.yaml  (+ schema.ts · machine.ts · runner.ts · derive.ts — próxima entrega)
  /workspace       Workspace · RegionGrid · Region · PipelineStepper            (próxima entrega)
  /document        DocumentPanel · SourceSpan · useLinkedBrushing               (próxima entrega)
  /deliverables    DeliverablesList · DeliverableCard                           (próxima entrega)
  /viz             Iceberg · Ontology · ActorMap · CausalLoop · StockFlow · Scenarios · Tornado · KnowledgeGraph
  /presenter       PresenterBar · OperationLog                                  (próxima entrega)
  /tweaks          TweaksPanel · tweaks.schema.ts                               (próxima entrega)
  /locales         pt-BR.json · en.json                                         (próxima entrega)
/tests/unit        vitest (limites de copy, lorem, format, primitives)
/tests/e2e         playwright (overflow 320–1440, axe, teclado, formulários)
/docs/specs        especificações originais (Muse DS + Guidelines da landing)
```

## 4. Design System (fonte: página Muse)

### 4.1 Cores

| Token | Valor | Nível | Papel |
|---|---|---|---|
| `--color-bg` | `#FCFCFC` | observado | Fundo principal |
| `--color-text` | `#111112` | observado | Texto primário e títulos |
| `--color-action` | `#005AC0` | observado | Ação primária, seleção, foco |
| `--color-text-muted` | `rgba(0,4,9,.59)` (base `#000409`) | observado | Texto secundário |
| `--color-field` | `#F0F0F0` | observado | Fundo de input e superfícies neutras |
| `--color-bg-dark` | `#17171A` | observado | Tema dark (preparado) |
| `--color-on-action` | `#FCFCFC` | derivado | Texto sobre azul |
| `--color-action-soft` | `color-mix(action 10%, bg)` | derivado | Fundo de seleção/chip ativo |
| `--color-action-hover` | `color-mix(action 88%, #000)` | derivado | Hover do primário |
| `--color-border` | `color-mix(text 10%, transparent)` | derivado | Divisórias hairline |
| `--gradient-panel` | `linear-gradient(180deg, bg, color-mix(action 14%, bg))` | derivado | Painéis de mídia/visualização (como o painel gradiente da página) |

**Regra de ênfase (da análise da paleta):** fundo 10 · texto 8 · secundário 5 · **azul 4** · input 3 · dark 2. O azul é **escasso**: use só para ação primária, item ativo/selecionado e foco. Nunca como fundo de áreas grandes.

**Tema dark:** `--color-bg:#17171A; --color-text:#FCFCFC; --color-text-muted:rgba(252,252,252,.59); --color-field: color-mix(#FCFCFC 8%, #17171A)` (os três últimos são derivados; conferir contraste AA).

### 4.2 Paleta de dataviz (rampa observada nos gráficos, aprox.)

`--viz-1 #005AC0` · `--viz-2 #4A8BDB` · `--viz-3 #8DB6EC` · `--viz-4 #C0D8F4` · `--viz-ink #111112` · `--viz-gray #7A7A80`.

Regra: sequência azul para magnitude/ordem; preto e cinza para categorias neutras. **Sem novos matizes.**

### 4.3 Codificação semântica (sem inventar cores)

Estado e tipo de evidência usam **forma + preenchimento + ícone + texto**, nunca só cor.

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

Família: `"Optimistic", "optimisticAI", system-ui, sans-serif`; peso dos títulos **500**. A Optimistic é fonte proprietária: **não embutir sem licença**; o fallback `system-ui` é aceitável.

| Token | Tamanho | Nível | Uso |
|---|---|---|---|
| `--font-display` | 62.445px (valor computado; tratar como fluido: `clamp`) | observado | H1 de abertura/intro |
| `--font-h3` | 40px | observado | Títulos de seção de intro |
| `--font-body` | 16px | observado | Texto corrido, campos de formulário |
| `--font-cta` | 14px / peso 500 | observado | Botões |
| `--font-title-md` | 20/28, 500 | proposto | Título de região e de fase no workspace |
| `--font-label` | 12/16, 500 | proposto | Chips, eixos, legendas |

Dentro do workspace use **title-md, body, cta, label**. Display e h3 ficam para a tela de abertura (pauta entrando).

### 4.5 DNA Muse (todo componente novo deve cumprir)
1. **Arejado:** muito espaço em branco; um assunto por bloco.
2. **Pílula para o que é ação ou estado** (botões, chips, tabs segmentadas, status). **Raio grande para contêineres.**
3. **Plano:** borda hairline em vez de sombra pesada. Elevação só em overlays (sheet, popover).
4. **Um azul, um propósito:** a ação primária. Uma ação primária por seção (a página Muse tem 1 CTA por função UX; o POLIS segue: "Avançar etapa" é a única primária da tela).
5. **Títulos em 500**, nunca bold; corpo em 400.
6. **Campos** com fundo `--color-field`, sem borda, texto de 16px.
7. **Painéis de visualização** com `--gradient-panel`; conteúdo sobre superfície clara.
8. **Texto curto e direto** (microcopy). Legal/auxiliar em `--color-text-muted` + `--font-label`.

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
| `StatusPill` | Button (pílula) + chip | `state, label, icon` | os 6 estados da 4.3 |
| `EvidenceTag` | StatusPill | `kind: extraido/inferido/simulado/validado` | default, hover (mostra origem) |
| `SegmentedTabs` | Pílula + Field | `items, value, onChange` | default, selected (`action-soft` + texto `action`), focus |
| `PipelineStepper` | StatusPill | `phases, current, variant: top/rail/drawer/compact` | por fase: futura(bloqueada), ativa, concluída |
| `RegionGrid` | MediaPanel | `layout: grid3x2/focus/stack, selected, onSelect` | container único, divisórias hairline |
| `Region` | MediaPanel | `id, title, question, state, deps, preview` | skeleton, running, done, selected, preview, error |
| `TechniqueHeader` | SectionIntro (compacto) | `tecnica, agente, etapa i/n` | visível ao selecionar |
| `DocumentPanel` | Superfície clara + Microcopy | `doc, highlights, mode: dock/split/drawer/sheet` | default, destaque ativo |
| `SourceSpan` | EvidenceTag (inline) | `spanId, kind` | default, linked (sublinhado azul), focus |
| `DeliverablesList` / `DeliverableCard` | LinkListItem | `items, selectedId, variant` | oculto, emergindo, disponível, selecionado |
| `OperationLog` | LinkListItem (denso) | `events[]` | cada linha: agente · técnica · entrada→saída |
| `PresenterBar` | TopBar | `runMode, speed` | visível/oculto (`H`) |
| `TweaksPanel` | Field + SegmentedTabs | `schema, values` | aberto/recolhido (`T`) |
| `BottomSheet` | MediaPanel + elevação | `snap: peek/half/full` | arrastando, snapped |
| `Skeleton` | `--color-field` | `shape` | shimmer sutil (respeita reduced-motion) |
| Viz (`Iceberg`, `Ontology`, `ActorMap`, `CausalLoop`, `StockFlow`, `Scenarios`, `Tornado`, `KnowledgeGraph`) | MediaPanel + rampa `--viz-*` | `data, step, encoding` | todas aceitam `step` para animar por etapa |

Cada componente novo entra em `/design-system/docs/<Componente>.md` (variantes, props, estados, a11y, do/don't) **no mesmo PR** que o cria.

## 5. Workflow (BPM)
- Fonte: `src/workflow/polis.workflow.yaml` validado por `schema.ts` (zod) no boot; falha = tela de erro com o caminho do campo inválido.
- Uma atividade só vai a `pronta` se **todas** as `depende_de` (mesma fase) estão `concluida` **e** todos os `consome` (entregáveis de fases anteriores) estão `disponivel`.
- Máquina:

```
Workspace
├─ pauta: vazia → entrando → carregada
├─ fase[p]: bloqueada → liberada → executando → concluida
├─ atividade[a]: pendente → pronta → executando(etapa i/n) → concluida | erro
└─ entregavel[d]: oculto → emergindo → disponivel → selecionado

Eventos: LOAD_PAUTA · STEP · RUN_PHASE · ACTIVITY_DONE · PHASE_DONE · ADVANCE_PHASE ·
         SELECT_REGION · SELECT_DELIVERABLE · VIEW_BACK · RESET
```
- `STEP` avança **uma etapa** da próxima atividade pronta (ordem: topológica, desempate por região A→F).
- `VIEW_BACK` só muda a visualização; não desfaz o workflow.
- `derive.ts` calcula: nº de fases, tarefas (soma de `tarefas`), entregáveis, % de progresso (tarefas concluídas / total).
- Região com atividade `pendente` mostra skeleton + "Aguardando: <atividade ou entregável>".

## 6. Layout e responsivo

Desktop ≥1280: header (logo · título · stepper · status/%) · canvas ≈70% com `RegionGrid` 3×2 (colunas `1.1fr 1fr 1fr`, linhas `1fr 1fr`; a selecionada ganha mais `fr`, com morph) · documento ≈30% + entregáveis · footer fixo (pauta carregada · contadores · Voltar · **Avançar etapa**).

| Breakpoint | Mudança |
|---|---|
| 1024–1279 | Documento 35%; rótulos do stepper abreviados |
| 768–1023 | Grade 3×2 mantida; documento em `drawerOverlay`; entregáveis em `tab`/`bottomStrip` |
| <768 | Uma região por vez (`chipsSnap`) + mini-mapa 3×2; documento em `BottomSheet`; pipeline em drawer; CTA primário fixo embaixo (zona do polegar) |

A grade A–F é **invariante** entre fases: só o conteúdo muda (memória espacial).

## 7. Tweaks (painel flutuante, tecla `T`, estado na URL)

Cada tweak tem `id, group, label, options, default, technique` em `tweaks.schema.ts`; botão **"Copiar configuração"** exporta JSON/URL. Trocar tweak nunca reinicia o workflow.

**Web**

| id | Opções (default em **negrito**) | Técnica |
|---|---|---|
| `layout` | **grid3x2** · sidebarTabs · focusExpand | Bento / Overview+Detail / Focus+Context |
| `regionSelect` | **expand** · swap · modal | Progressive disclosure; details on demand |
| `pipelinePos` | **topStepper** · leftRail · bottomBar | Wayfinding por stepper |
| `docPanel` | **dockRight** · splitResizable · drawerOverlay · collapsed | Master-detail |
| `docWidth` | 25 · **30** · 35 · 40 % | Proporção fonte/trabalho |
| `deliverables` | **rightBelowDoc** · tab · leftRail · bottomStrip | Proximidade (Gestalt) |
| `density` | compact · **comfortable** · presentation (+2 steps) | Escalas de densidade |
| `theme` | **light** · dark | Tokens Muse (dark `#17171A` preparado) |

**Smartphone**

| id | Opções | Técnica |
|---|---|---|
| `mobileNav` | **bottomTabs** (Canvas/Entregáveis/Documento/Insights) · topTabs | Zona do polegar |
| `regionNav` | **chipsSnap** · miniMap3x2 · accordion | Chunking; memória espacial |
| `docMobile` | **bottomSheet** · fullScreenTab | Bottom sheet |
| `pipelineMobile` | **drawer** · compactStepper (1/6) | Drawer; progresso |
| `touchTarget` | **48** · 44 | Material 48 dp / Apple 44 pt |
| `gestures` | swipeRegions, swipeDeliverables, longPressInspect, pinchZoomViz (todos on) | Gestos nunca como única via |

**Data viz**

| id | Opções | Técnica |
|---|---|---|
| `vizEncoding` | **semantic** (forma+preenchimento, seção 4.3) · phaseRamp (rampa azul por fase) | Codificação semântica; Cleveland-McGill |
| `evidenceTags` | **on** · off | Rótulo redundante |
| `vizDetail` | overview · **overviewZoomFilter** · detailAlways | Mantra de Shneiderman |
| `smallMultiples` | **on** (cenários lado a lado) · overlay | Small multiples (Tufte) |
| `causalViz` | **loopDiagram** · forceGraph · sankey | CLD / force-directed |
| `linkedBrushing` | **on** · off | Linked views |
| `chartScale` | **auto** · fixed0 (barras sempre do zero) | Honestidade gráfica |
| `colorSafe` | off · **on** (texturas) | WCAG 1.4.1 |

**Orquestração e motion**

| id | Opções | Nota |
|---|---|---|
| `runMode` | **clickStep** · autoPlay · phaseAtOnce | clickStep = modo demo |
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
| Setas causais | Relações / CLD | Causal path: `stroke-dashoffset`; polaridade surge no fim | 600ms/aresta | ease-in-out |
| Região selecionada | Clique | Morphing de layout (FLIP) | 350ms | `--ease-standard` |
| Skeleton → conteúdo | Dependência atendida | Cross-fade | 200ms | ease-out |
| Entregável novo | `ACTIVITY_DONE` | Voa da região à lista (shared element) + pulso | 450ms | `--ease-standard` |
| Troca de fase | `PHASE_DONE` | Stepper preenche; conteúdo troca mantendo a grade | 500ms | `--ease-standard` |
| Curvas | Etapa de cenários | Desenho progressivo (`pathLength`) | 800ms | ease-in-out |

Motion só comunica mudança de estado. Resposta a input <400ms. `prefers-reduced-motion` → fade 100ms. `speed` escala tudo.

## 9. Acessibilidade
- Foco: header → stepper → grade (A→F) → documento → entregáveis → rodapé. Anel de foco 2px `--color-action`.
- Grade: `role="group"` + `aria-label`; regiões `role="button"` com `aria-pressed`/`aria-expanded`; roving tabindex com setas 2D.
- Stepper: `aria-current="step"`; fase bloqueada com `aria-disabled` + motivo em `aria-describedby`. Progresso: `role="progressbar"`.
- `aria-live="polite"`: "Atividade Diagnóstico concluída. Entregável Diagnóstico Sistêmico disponível."
- Viz: `<title>`/`<desc>` + botão "Ver como tabela".
- Contraste AA (4.5:1 texto, 3:1 UI) validado no CI com axe; estado nunca só por cor.
- Alvos de toque ≥44–48px. Teclado: `→`/Espaço avança · `←` volta a visão · `1–6` fase liberada · `A–F` região · `D` documento · `T` tweaks · `H` oculta controles · `Esc` fecha overlays.

## 10. Edge cases

Vazio (antes da pauta): grade em skeleton + CTA "Carregar pauta" · Erro de atividade: só ela e suas dependentes ficam `bloqueada`; botão retry · Ementa/justificativa: truncar em 4 linhas + "Ver mais" · Título da PL até 3 linhas · Rótulos de região em 1 linha com ellipsis + `title` · i18n: +30% de largura em chips · Sem dados: "Sem dados para <variável>" (nunca gráfico vazio) · >15 nós: agrupar por categoria · Reset: "Reiniciar demo" limpa tudo sem recarregar · `?export=1` renderiza a fase atual estática.

## 11. Ordem de implementação
1. `tokens.css` + `tokens.ts` + primitives (Button, Field, StatusPill, SegmentedTabs, Skeleton) + página interna `/design-system` com os docs.
2. `schema.ts` + YAML + `machine.ts` + testes de dependência (incluindo `consome` entre fases).
3. Workspace estático (`grid3x2`) + `DocumentPanel` com `SourceSpan`.
4. Runner (`STEP`, `autoPlay`, `speed`) + `OperationLog` + `DeliverablesList`.
5. Viz da fase 01 + linked brushing + animações por etapa.
6. `TweaksPanel` + sync com URL + copiar configuração.
7. Variantes `sidebarTabs`, `focusExpand` e mobile.
8. Fases 02–06.
9. A11y, reduced-motion, export, QA.

## 12. Critérios de aceite
- [ ] Nenhum hex/px/ms fora dos tokens (lint).
- [ ] Contadores derivados do YAML.
- [ ] Cada "Avançar etapa" = exatamente um evento, visível no `OperationLog`.
- [ ] Região só executa com dependências prontas; o motivo do bloqueio é visível.
- [ ] Fase concluída libera a próxima e mantém todos os entregáveis acessíveis.
- [ ] Hover no canvas destaca o trecho de origem no documento (e vice-versa).
- [ ] Trocar qualquer tweak não reinicia o workflow.
- [ ] Funciona em 1440×900, 1024×768 e 390×844 com a mesma máquina de estados.
- [ ] 100% navegável por teclado; axe sem violações sérias.
- [ ] Todo componente novo tem doc em `/design-system/docs` e cumpre o DNA 4.5.

## 13. Decisões abertas
1. Raios, espaçamentos e motion (`proposto`): conferir no site Muse.
2. Licença da fonte Optimistic: usar fallback `system-ui` por enquanto.
3. Cor de erro: o tema não tem vermelho; por ora erro = preto + ícone + texto. Aprovar ou não um `--color-danger`.
4. PL 123/2025: texto fictício em JSON mock ou documento real?

## 14. Comandos

`pnpm dev` · `pnpm test` · `pnpm lint` (inclui regra anti-hex) · `pnpm e2e` · `pnpm a11y`

## 15. Repositório — estado e convenções

### 15.1 Entregas
| # | Entrega | Estado |
|---|---|---|
| 1 | Setup + tokens + primitives + mockups + landing (lorem) | concluída |
| 2 | Workflow (schema zod, engine, máquina XState, derive) + Workspace POLIS em `/dashboard` (alias `/app`) | concluída |
| 3 | TweaksPanel + sync URL · BottomSheet/drawer mobile · viz dedicadas por técnica | próxima |

### 15.2 Landing (`docs/specs/POLISWEB_GUIDELINES.md`)
- **Layout = página de referência Muse** (ordem, fundos, alturas): Navbar · Hero (1284px @1440) · Showcase (subtle) · 6 FeatureRows (748px, fundo e lado alternados) · Vídeo · Learn more (4 linhas) · CTA final · Footer em 1 linha. Medidas em tokens `--hero-min-h`, `--feature-row-h`, `--container-site/media`.
- Limites de texto (§4) e mockups web3 (§6) seguem a Guidelines. Mockups não mudam para o domínio POLIS.
- Sem marca, mascote, foto ou logos de terceiros da referência: só a estrutura é copiada.
- **Tokens seguem a família Muse (§4 deste arquivo)**, não os tokens da Guidelines. Onde divergem, Muse vence.
- Sem verde/vermelho/laranja: delta positivo = azul + seta ↑; negativo = tinta + seta ↓; `Failed` = `erro` (§4.3).
- Pastéis da Guidelines (sky, lavender, mint…) → `action-soft`, `viz-4`, `viz-3`, `field`, `gradient-panel`.
- Toda copy em `src/landing/content/site.ts` (`CONTENT_MODE = 'lorem'`). Trocar a copy = editar só esse arquivo.
- Todo texto de conteúdo usa `<Text limit="…">` ou `{ text, limit }`; `tests/unit/content-limits.test.ts` falha se exceder.
- Geometria de mockups (px de design) só em `src/landing/mockups/geometry.ts` (`G.scenes`); textos das cenas só em `mock-data.ts` (`scenes`).
- Galeria em `/design-system` → "Mockups web3": cada cena isolada (`#mock-<Nome>`). Conferir lá antes de mudar uma cena.
- `tests/unit/docs-coverage.test.ts` falha se um primitive ou padrão da landing não tiver doc, se o doc fugir do formato ou se a `Fonte` não existir.

### 15.3 Regras de código
- CSS global fica em `@layer base`; utilitárias Tailwind sempre vencem.
- `pnpm lint` = ESLint (bloqueia hex/rgb em TS) + `scripts/check-tokens.mjs` (bloqueia hex/rgb em TS e CSS fora dos tokens e qualquer raster).
- Sem `any`, `@ts-ignore`, TODO/FIXME, `Math.random()`/`Date.now()` no render, requisições externas em runtime.
- Rotas: `/` landing · `/design-system` catálogo · `/dashboard` (alias `/app`) workspace.
- Para e2e: `pnpm e2e` faz build + preview na porta 4173. Mate um preview antigo antes (servidor reaproveitado serve build velho).
- Deploy: Worker `polis-landing` via Workers Builds (`wrangler.jsonc`, assets em `dist/`, SPA). Build `pnpm run build`, deploy `npx wrangler deploy`.

### 15.4 Workspace (`/dashboard`)
- Regras do workflow só em `src/workflow/engine.ts` (puro, testado). `machine.ts` só orquestra tempo (delay da etapa = `duracao_ms / etapas / speed`) e o modo automático.
- `STEP` inicia uma etapa; a conclusão vem pelo delay. `RUN_PHASE` para na fronteira da fase. Visão (`SELECT_*`, `VIEW_BACK`, `ADVANCE_PHASE`) nunca altera `feitas`/`entregaveis`.
- Ação primária única derivada por `primaryAction()`: Carregar pauta → Avançar etapa → Ir para Fase N.
- Trechos de origem em `pauta.destaques` do YAML (o schema exige texto existente e sem sobreposição). Dados das viz (fictícios) em `src/viz/data.ts`, uma entrada por atividade.
- Viz medem o contêiner (`useSize`) e usam texto em `--font-label`; layout de nós em 0–100 × 0–60.
- Parâmetros de demo: `?speed=0.5|1|2|4` · `?falha=<atividade>` (simula erro + retry).
- Layout: ≥1280 canvas 70% | documento 30% em altura da janela; <1280 documento abaixo (regiões ficariam com ~200px); <768 uma região por vez com chips.

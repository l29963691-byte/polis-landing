<!-- Convertido de POLISWEB-GUIDELINES.docx (fonte original do usuário). -->

# **COMANDO STANDALONE — Landing Page Web3 (sistema visual Muse)**

**Executor:** Claude Code.  
**Instrução zero:** leia este arquivo inteiro antes de escrever qualquer
código. Ele é autossuficiente: **não existe imagem de referência**. Tudo
o que você precisa (tokens, componentes, layout, limites de texto,
overflow, estados, mockups, acessibilidade, critérios de aceite) está
descrito aqui. Não peça imagens, não pergunte nada, não deixe TODO, stub
ou seção vazia.  
**Fonte de verdade:** se algo aqui conflitar com sua intuição visual,
vale este documento. Os valores de token foram extraídos visualmente das
referências (aproximados); a partir de agora **este arquivo é o design
system**.

## **0. Missão**

Gerar **em um único passe** uma landing page **completa, responsiva e
acessível** que apresenta um **app/produto web3**(carteira, aprovação de
transações, cofre de chaves, metas de staking, integrações com redes). A
página combina:

| **Origem (referência)**      | **O que herdamos**                                                                                                                                                                                                                                                                                          |
|------------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| **Muse** (base de tudo)      | Tokens (cor, tipografia, raio, sombra), hero centralizado, card de showcase em gradiente, seções split alternadas texto/mockup, card de aprovação (Allow/Deny), cofre de credenciais, metas + ideias, grid de integrações com fade radial, card de vídeo, lista "Learn more", CTA final, footer minimalista |
| **finerrr**                  | Grid de features 3 + 2 com cards brancos, chip "Features", mockups flutuantes (stats, lista de transações empilhada, gráfico de barras)                                                                                                                                                                     |
| **SmartHome (Key Benefits)** | Bento 4 cards em cinza claro com telas de celular cortadas na borda                                                                                                                                                                                                                                         |
| **ISO Meet**                 | Cards de problema com ícone, marquee de públicos em chips, bento pastel com toggle, FAQ + formulário com borda em gradiente, CTA final com avatares flutuantes, footer                                                                                                                                      |

**Regra de homogeneização:** tudo é re-skinado com os tokens Muse da
seção 3. Proibido manter fonte serifada, botões pretos, fonte mono em
eyebrow ou paletas próprias das outras referências. Onde as referências
divergem, **Muse vence**.

### **Regras de ouro (inegociáveis)**

1.  **Página completa:** as 14 seções da seção 7 existem, com conteúdo, mockups e estados. Nada de "em breve".

2.  **Conteúdo em lorem ipsum** (seção 12), sempre dentro dos limites de caracteres da seção 4.

3.  **Zero imagem raster / zero asset externo:** mockups, ícones, avatares, logos de rede e fotos são **React + SVG inline + CSS**. Nenhuma requisição de rede em runtime.

4.  **Tokens, nunca valores:** componentes só usam variáveis de tokens.css (via Tailwind @theme). Hex, px de cor/raio/sombra hardcoded são erro de lint. Única exceção: geometria interna de mockups em mockups/geometry.ts.

5.  **Nada vaza:** cada texto e cada mockup tem limite + regra de overflow (seções 4 e 6). Sem scroll horizontal em nenhuma largura ≥ 320px.

6.  **Mockups web3 são só UI:** nenhuma lib web3 real (sem wagmi/ethers/WalletConnect), nenhum input real de seed phrase/chave privada. Dados fictícios e determinísticos (sem Math.random() no render).

7.  **Sem marcas de terceiros:** não use nome, logo, mascote ou ilustrações da Meta/Muse. A marca é um placeholder em siteConfig.name = "Brand".

## **1. Stack e setup**

- **Next.js 15 (App Router) + TypeScript strict + Tailwind CSS v4 + pnpm**

- lucide-react (ícones), motion (animações; só em Reveal, Marquee e micro-interações), clsx + tailwind-merge(cn)

- Fonte: @fontsource-variable/inter (self-hosted, sem request externo)

- Testes: vitest (limites de conteúdo) + @playwright/test (overflow/responsivo)

pnpm create next-app@latest landing-web3 --ts --tailwind --eslint --app
--src-dir --import-alias "@/*" --use-pnpm

cd landing-web3

pnpm add lucide-react motion clsx tailwind-merge
@fontsource-variable/inter

pnpm add -D vitest @playwright/test

tsconfig: "strict": true, "noUncheckedIndexedAccess": true. ESLint:
ative no-restricted-syntax para bloquear literais #hex e rgb( fora de
tokens.css e mockups/geometry.ts.

## **2. Arquitetura de pastas**

src/

├─ app/

│ ├─ layout.tsx # fonte, metadata, <html lang="en">, skip-link,
Navbar/Footer

│ ├─ page.tsx # compõe as 14 seções, na ordem da seção 7

│ └─ globals.css # @import tokens + tailwind + reset + regras globais
de overflow

├─ styles/

│ └─ tokens.css # ÚNICA fonte de tokens (seção 3)

├─ content/

│ ├─ site.ts # TODA a copy (lorem), tipada por LIMITS

│ ├─ limits.ts # mapa de limites de caracteres/linhas (seção 4)

│ ├─ mock-data.ts # dados fictícios web3 determinísticos

│ └─ lorem.ts # gerador determinístico (seção 12)

├─ lib/

│ ├─ cn.ts

│ ├─ format.ts # shortAddress, formatCompact, formatUsd

│ └─ use-fit-scale.ts # hook de escala dos mockups (seção 6)

├─ components/

│ ├─ primitives/ # Container, Section, SectionHeader, Heading, Text,
Button, Chip,

│ │ # Input, Avatar, AvatarStack, Card, IconTile, InlineGlyph,
Accordion,

│ │ # SegmentedControl, Marquee, GradientBorderCard, ListRow, Reveal,
ScrollHint

│ ├─ layout/ # Navbar, MobileMenu, Footer

│ ├─ mockups/ # MockupStage, PhoneFrame, BrowserFrame + todos os
mockups (seção 6)

│ └─ sections/ # 14 seções (seção 7), 1 arquivo por seção

└─ tests/

├─ content-limits.test.ts # vitest: toda string de site.ts respeita
LIMITS

└─ overflow.spec.ts # playwright: sem scroll horizontal + screenshots

Regra de dependência: sections → mockups/primitives → lib/tokens. Seções
só leem texto de content/site.ts. Primitives não conhecem conteúdo.

## **3. Design tokens (Muse homogeneizado)**

### **3.1 src/styles/tokens.css (criar exatamente assim)**

:root {

/* ---------- Cor: neutros ---------- */

--color-bg: #FFFFFF;

--color-bg-subtle: #F7F8FA; /* seções alternadas */

--color-surface: #FFFFFF; /* cards, mockups */

--color-surface-muted: #F1F3F5; /* inputs, bento cinza */

--color-border: #E4E7EB; /* hairline 1px */

--color-border-strong: #CBD2D9;

--color-text: #1C2B33;

--color-text-secondary: #5D6C7B;

--color-text-tertiary: #8595A4;

--color-text-on-primary: #FFFFFF;

/* ---------- Cor: marca ---------- */

--color-primary: #0064E0;

--color-primary-hover: #0057C2;

--color-primary-pressed: #004BA8;

--color-primary-soft: #E8F1FD;

--color-focus: #0064E0;

/* ---------- Cor: semântica ---------- */

--color-success: #1A8F4C; --color-success-soft: #E5F5EC;

--color-danger: #D92D20; --color-danger-soft: #FDECEA;

--color-warning: #B76E00; --color-warning-soft: #FFF3DC;

/* ---------- Tints pastel (bento, IconTile, avatares) ---------- */

--tint-sky: #E3EEFD; --tint-lavender: #EEE8FB; --tint-mint: #E1F4EA;

--tint-peach: #FDEBE2; --tint-pink: #FCE6EF;

/* ---------- Gradientes ---------- */

--gradient-showcase: linear-gradient(180deg, #FFFFFF 0%, #E4EEFF
100%);

--gradient-accent: linear-gradient(135deg, #8FB8F5 0%, #C7B6F2 50%,
#A9E0C4 100%); /* borda do form */

--mask-fade-x: linear-gradient(90deg, transparent 0, #000 8%, #000
92%, transparent 100%);

--mask-fade-bottom: linear-gradient(180deg, #000 60%, transparent
100%);

--mask-radial: radial-gradient(closest-side, #000 55%, transparent
100%);

/* ---------- Tipografia ---------- */

--font-sans: "Inter Variable", Inter, system-ui, -apple-system, "Segoe
UI", Roboto, sans-serif;

--font-mono: ui-monospace, "SF Mono", Menlo, Consolas, monospace; /* só
endereços/hashes dentro de mockups */

--text-display: clamp(2.5rem, 1.9rem + 2.4vw, 3.5rem); /* lh 1.08 |
w500 | ls -0.025em */

--text-h1: clamp(2rem, 1.6rem + 1.6vw, 2.75rem); /* lh 1.12 | w500 |
ls -0.02em */

--text-h2: clamp(1.5rem, 1.3rem + 0.8vw, 2rem); /* lh 1.20 | w500 |
ls -0.015em */

--text-h3: 1.25rem; /* lh 1.30 | w600 | ls -0.01em */

--text-body-lg: 1.125rem; /* lh 1.60 | w400 */

--text-body: 1rem; /* lh 1.50 | w400 */

--text-body-sm: 0.875rem; /* lh 1.45 | w400 */

--text-caption: 0.75rem; /* lh 1.35 | w500 */

/* ---------- Espaçamento (base 4px; layout) ---------- */

--gutter: 24px; /* 20px < 640px */

--section-y: 96px; /* 64px < 768px */

--gap-card: 16px;

--gap-split: 64px; /* 32px < 1024px */

/* ---------- Layout ---------- */

--container: 1200px;

--container-narrow: 720px;

--container-wide: 1360px;

/* ---------- Raio ---------- */

--radius-xs: 8px; --radius-sm: 12px; --radius-md: 16px;

--radius-lg: 24px; --radius-xl: 32px; --radius-pill: 9999px;

/* ---------- Sombra ---------- */

--shadow-sm: 0 1px 2px rgb(28 43 51 / 0.06);

--shadow-md: 0 8px 24px rgb(28 43 51 / 0.08);

--shadow-lg: 0 24px 64px rgb(28 43 51 / 0.12); /* mockups flutuantes
*/

/* ---------- Z-index ---------- */

--z-nav: 50; --z-sheet: 60; --z-modal: 70;

/* ---------- Motion ---------- */

--dur-fast: 150ms; --dur-base: 250ms; --dur-slow: 500ms;

--ease-standard: cubic-bezier(0.2, 0, 0, 1);

--ease-emphasized: cubic-bezier(0.3, 0, 0, 1.15);

/* ---------- Alvos ---------- */

--hit-min: 44px;

--control-h-sm: 36px; --control-h-md: 48px; --control-h-lg: 56px;

}

@media (max-width: 639px) { :root { --gutter: 20px; } }

@media (max-width: 767px) { :root { --section-y: 64px; } }

@media (max-width: 1023px) { :root { --gap-split: 32px; } }

Breakpoints (Tailwind @theme): sm 640, md 768, lg 1024, xl 1280. Mapeie
--color-*, --radius-*, --shadow-*, --font-* para o @theme inline do
Tailwind v4 para gerar utilitárias (bg-primary, rounded-lg, shadow-md…).

### **3.2 Escala tipográfica aplicada**

| **Papel**                      | **Token** | **Peso** | **Cor padrão** |
|--------------------------------|-----------|----------|----------------|
| Hero                           | display   | 500      | text           |
| Título de seção                | h1        | 500      | text           |
| Título split / card grande     | h2        | 500      | text           |
| Título de card/bento/item      | h3        | 600      | text           |
| Subtítulo / parágrafo de seção | body-lg   | 400      | text-secondary |
| Corpo de card                  | body      | 400      | text-secondary |
| Legal, hints, captions de form | body-sm   | 400      | text-tertiary  |
| Chip/Badge, labels de mockup   | caption   | 500      | conforme tom   |

Estilos globais de texto: títulos text-wrap: balance; parágrafos
text-wrap: pretty; font-feature-settings: "ss01","cv11" opcional;
números em mockups sempre font-variant-numeric: tabular-nums.

## **4. Limites de texto e overflow (regra por frase)**

### **4.1 Regras globais (globals.css)**

html, body { overflow-x: clip; }

*, *::before, *::after { box-sizing: border-box; min-width: 0; } /*
filhos flex/grid nunca estouram */

img, svg, video { max-width: 100%; display: block; }

h1,h2,h3,h4 { text-wrap: balance; overflow-wrap: break-word; hyphens:
manual; }

p { text-wrap: pretty; overflow-wrap: break-word; }

Princípios:

- **Títulos nunca recebem reticências.** O limite de caracteres é a defesa; balance + break-word é o fallback.

- **Corpo usa line-clamp-N** (reticências) e title com o texto completo.

- **Linha única** (nav, chips, labels, linhas de mockup) = truncate (overflow:hidden; text-overflow:ellipsis; white-space:nowrap).

- **Endereços** = shortAddress() → 0x12ab…9f3c (11 chars fixos), nunca quebram.

- **Valores** = tabular-nums; acima de 9 dígitos use formatCompact() (1.2M, 34.5K).

- **Todo mockup** = overflow: hidden; contain: layout paint; isolation: isolate.

### **4.2 Tabela de limites (espelhar em content/limits.ts)**

| **Chave LIMITS** | **Elemento**                 | **Máx. chars** | **Linhas**           | **Overflow**         |
|------------------|------------------------------|----------------|----------------------|----------------------|
| navLink          | Link do navbar               | 16             | 1                    | truncate             |
| navCta           | CTA do navbar                | 14             | 1                    | nowrap               |
| chip             | Chip / Badge                 | 24             | 1                    | truncate, max-w-full |
| heroBadge        | Badge acima do hero          | 32             | 1                    | truncate             |
| heroTitle        | Display do hero              | 56             | 3 (≥768) / 4 (<768) | balance, sem clamp   |
| heroSub          | Subtítulo do hero            | 140            | 3                    | line-clamp-3         |
| placeholder      | Placeholder de input         | 32             | 1                    | truncate             |
| legal            | Legal / helper               | 120            | 2                    | line-clamp-2         |
| sectionTitle     | H1 de seção                  | 64             | 3                    | balance              |
| sectionSub       | Subtítulo de seção           | 160            | 3                    | line-clamp-3         |
| cardTitle        | Título de card (value props) | 32             | 2                    | line-clamp-2         |
| cardBody         | Corpo de card                | 110            | 3                    | line-clamp-3         |
| splitTitle       | H2 de split                  | 60             | 4                    | balance              |
| splitBody        | Corpo de split               | 220            | 5                    | line-clamp-5         |
| splitLink        | Link inline de split         | 32             | 1                    | truncate             |
| bentoTitle       | Título de bento/feature      | 36             | 2                    | line-clamp-2         |
| bentoBody        | Corpo de bento/feature       | 100            | 3                    | line-clamp-3         |
| marqueeChip      | Chip do marquee              | 20             | 1                    | truncate             |
| faqQ             | Pergunta FAQ                 | 72             | 2                    | line-clamp-2         |
| faqA             | Resposta FAQ                 | 280            | 6                    | line-clamp-6         |
| formLabel        | Label de campo               | 40             | 1                    | truncate             |
| formError        | Mensagem de erro             | 80             | 2                    | line-clamp-2         |
| rowTitle         | Título de ListRow            | 40             | 1                    | truncate             |
| rowDesc          | Descrição de ListRow         | 120            | 2                    | line-clamp-2         |
| footerLink       | Link de footer               | 24             | 1                    | truncate             |
| videoCaption     | Legenda do vídeo             | 80             | 1                    | truncate             |

Limites **dentro dos mockups** (fixos):

| **Dado**                    | **Regra**                                  |
|-----------------------------|--------------------------------------------|
| Símbolo de token            | ≤ 6 chars, uppercase, sem truncar          |
| Nome de token / label de tx | ≤ 18 / ≤ 22 chars, truncate                |
| Endereço                    | shortAddress (11 chars)                    |
| Valor monetário             | ≤ 12 chars exibidos; acima → formatCompact |
| Delta (%)                   | ≤ 7 chars (+200.0%)                        |
| Data                        | ≤ 12 chars (24 Jun 2026)                   |
| Pill de status              | ≤ 12 chars                                 |
| Balão de chat               | ≤ 90 chars, line-clamp-4                   |
| Label de meta/goal          | ≤ 24 chars, truncate                       |

### **4.3 Componente Text (obrigatório para todo texto de conteúdo)**

<Text variant="body" limit="cardBody">{str}</Text>:

- aplica tipografia do token + line-clamp conforme LIMITS[limit].lines;

- em **dev** emite console.warn se str.length > LIMITS[limit].max;

- adiciona title={str} quando há clamp.

tests/content-limits.test.ts percorre content/site.ts e **falha o
build** se qualquer string exceder seu limite.

## **5. Biblioteca de componentes (primitives + layout)**

Todos: forwardRef, aceitam className, usam só tokens, focus-visible com
anel 2px var(--color-focus) + offset 2px.

| **Componente**     | **Variantes / Props**                                                                                                     | **Especificação**                                                                                                                                                                                 |
|--------------------|---------------------------------------------------------------------------------------------------------------------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Container          | size: default | narrow | wide                                                                                           | max-w 1200 / 720 / 1360, padding-x --gutter, centralizado                                                                                                                                         |
| Section            | tone: default | subtle, id, labelledBy                                                                                   | <section>, padding-y --section-y, bg bg/bg-subtle                                                                                                                                               |
| SectionHeader      | eyebrow?, title, subtitle?, align: center | split                                                                        | center: coluna centralizada narrow; split: título à esquerda, parágrafo à direita ≥1024, empilhado abaixo                                                                                         |
| Heading            | level 1-4, size: display | h1 | h2 | h3                                                                                | semântica separada do visual                                                                                                                                                                      |
| Text               | ver 4.3                                                                                                                   | —                                                                                                                                                                                                 |
| Button             | variant: primary | secondary | ghost | inverse, size: sm | md | lg, loading, iconLeft/Right, fullWidth, asChild/href | Pill (radius-pill), altura 36/48/56, px 24, peso 500. primary = bg primary/texto branco; secondary = bg surface-muted; ghost = transparente + hover surface-muted; inverse = bg text/texto branco |
| Chip               | tone: neutral | primary | success | tint-*, leading?                                                                  | Pill, altura 28, px 12, caption, borda hairline, bg surface (usado como eyebrow "Features", "Key benefits")                                                                                       |
| Input              | label, hint, error, leadingIcon, trailing, size                                                                           | Pill, bg surface-muted, sem borda, altura 48, px 20; label visível acima (ou sr-only no hero); maxLength onde aplicável; texto com ellipsis                                                       |
| Avatar             | size 24–72, tint, initials/glyph                                                                                          | Círculo gerado por CSS/SVG (iniciais ou glifo sobre tint-*), nunca foto                                                                                                                          |
| AvatarStack        | max=5, size=32                                                                                                            | Sobreposição −8px, anel 2px bg, contador +N                                                                                                                                                       |
| Card               | tone: outline | muted | elevated | tint-*, radius: md | lg | xl, padding                                            | outline = surface + borda hairline; elevated = shadow-md; tint-* = bg pastel; overflow:hidden sempre                                                                                             |
| IconTile           | icon, tint, size 40/56                                                                                                    | Quadrado radius-sm, ícone lucide 20/24                                                                                                                                                            |
| InlineGlyph        | glyph, tint, rotate ±8°                                                                                                   | Substitui os "stickers" do hero Muse: SVG inline 0.95em × 0.95em, radius 30%, alinhado com vertical-align: -0.12em. **Decorativo** (aria-hidden)                                                  |
| Accordion          | items[], single=true                                                                                                    | Item = <button aria-expanded> + painel; linha divisória hairline; ícone +/− à direita                                                                                                           |
| SegmentedControl   | tabs[], value, onChange                                                                                                 | role="tablist", pill container surface-muted, indicador deslizante surface + shadow-sm                                                                                                            |
| Marquee            | direction, speed, pauseOnHover                                                                                            | Duas cópias do conteúdo, translateX(-50%) em loop, máscara --mask-fade-x, overflow:hidden                                                                                                         |
| GradientBorderCard | —                                                                                                                         | Wrapper com padding:2px; background: var(--gradient-accent); radius-xl, interior surface radius calc(xl - 2px), padding 32                                                                        |
| ListRow            | icon, title, desc, href, chevron                                                                                          | Linha 88px, divisória hairline, IconTile 40 à esquerda, chevron à direita                                                                                                                         |
| Reveal             | delay, as                                                                                                                 | Fade + translateY(16px)→0 ao entrar na viewport (uma vez)                                                                                                                                         |
| ScrollHint         | href                                                                                                                      | Pill pequeno "Learn more ↓" (ghost + borda), âncora para #showcase                                                                                                                               |
| Navbar             | —                                                                                                                         | ver S01                                                                                                                                                                                           |
| MobileMenu         | —                                                                                                                         | Sheet full-width, focus trap, Esc fecha                                                                                                                                                           |
| Footer             | —                                                                                                                         | ver S14                                                                                                                                                                                           |

## **6. Mockups web3 (construídos 100% em React/SVG)**

### **6.1 Infraestrutura de escala e limites**

Cada mockup é desenhado em **tamanho de design fixo** e renderizado
dentro de MockupStage:

<MockupStage designW={300} designH={620} fit="width" radius="lg"
align="center">

…conteúdo em coordenadas de design…

</MockupStage>

- useFitScale(ref, designW) (ResizeObserver) → scale = min(1, containerW / designW).

- Conteúdo interno: width: designW; height: designH; transform: scale(var(--s)); transform-origin: top left.

- O stage tem width:100%, height: designH * scale, overflow:hidden, contain: layout paint, isolation:isolate.

- **Corte intencional:** crop="bottom" aplica --mask-fade-bottom (telas de celular "saindo" do card, como nas referências); crop="edge" deixa o mockup sangrar pela borda do card pai (que tem overflow:hidden).

- Todos os mockups: aria-hidden="true" + um <p class="sr-only"> descrevendo o que mostram (ou role="img" aria-label). São **não interativos** (pointer-events:none, exceto VideoPlayerMock e ConnectWalletModal).

- Dados vêm de content/mock-data.ts. Proibido Math.random()/Date.now() no render (hidratação).

### **6.2 Catálogo**

| **Mockup**          | **Design W×H**                   | **Conteúdo**                                                                                                                                                                                                      | **Limites / edge cases**                                                                  |
|---------------------|----------------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|-------------------------------------------------------------------------------------------|
| PhoneFrame          | 300×620                          | Bezel 10px, raio 44, dynamic-island 92×26, status bar 9:41, ícones sinal/wifi/bateria (SVG), slot childrencom overflow:hidden                                                                                     | conteúdo interno nunca ultrapassa a tela; scroll desabilitado                             |
| BrowserFrame        | 720×440                          | Barra 40px: 3 dots + pill de URL (app.brand.xyz, truncate), corpo children                                                                                                                                        | URL ≤ 28 chars                                                                            |
| WalletCard          | 268×176                          | Avatar/endereço (shortAddress), pill de rede (Ethereum), "Available balance", valor grande, ações **Receive / Send / Swap** (pills)                                                                               | valor ≤ 12 chars (formatCompact acima); rede ≤ 12 chars                                   |
| TokenList           | 268×auto (3 linhas × 56)         | Glifo circular, símbolo, nome, saldo, valor USD, delta colorido                                                                                                                                                   | nome truncate; 0 saldo → "—"                                                              |
| ActivityFeed        | 300×auto                         | 3 linhas: ícone tint, label (≤22), data, valor (+ verde / − neutro), pill de status (Confirmed/Pending/Failed)                                                                                                    | linha única, truncate; valores tabular-nums                                               |
| ChatThread          | 268×auto                         | Balões usuário (azul primary → texto branco) e assistente (surface-muted), indicador "typing" (3 dots), chip de ação ("Swap 0.5 ETH")                                                                             | balão ≤ 90 chars, line-clamp-4, max-width: 80%                                            |
| TxApprovalCard      | 268×360                          | Header com ícone shield + "Review transaction", linhas: *To* (endereço curto), *Network*, *Fee estimate*, bloco "Simulation: you send / you receive", botões **Allow**(primary) e **Deny** (secondary) full width | endereço sempre curto; valores ≤ 12 chars; aviso warning-soft opcional                    |
| KeyVaultCard        | 300×340                          | Ícone shield, título "Secure key vault", 3 campos **somente leitura e mascarados** (••••••••), botões **Enter** / **Cancel**                                                                                      | **Nunca** inputs editáveis; rótulo discreto "Demo" no canto; campos readOnly, tabIndex=-1 |
| GoalList            | 220×auto                         | 4 itens com checkbox/ícone (Staking goalselecionado), label ≤ 24, item ativo com primary-soft                                                                                                                     | label truncate                                                                            |
| IdeasCard           | 260×auto                         | 3 sugestões (ícone + título 1 linha + descrição 2 linhas), ex.: "Auto-compound rewards"                                                                                                                           | título truncate; desc clamp-2                                                             |
| StakingGoalCard     | 240×120                          | Label, barra de progresso (primary), $2,650 / $10,000, %                                                                                                                                                        | barra overflow:hidden radius-pill; % clamp 0–100                                          |
| FloatingStat        | 160×80                           | Ícone tint 28, label, valor grande, legenda ("staked of $10,000")                                                                                                                                                | tilt máx. ±4°, shadow-md                                                                  |
| PortfolioBarChart   | 280×200                          | Valor total no topo ($52,900.00), 14 barras SVG primary, eixo sem labels                                                                                                                                         | barras normalizadas 0–100%; valor tabular-nums                                            |
| TrendingCard        | 260×150                          | Título "Trending tokens", SparkLine SVG (rosa/primary), símbolo, preço, delta verde                                                                                                                               | path normalizado ao viewBox, sem overflow                                                 |
| ReportCard          | 200×220                          | Cabeçalho "REPORT", linhas esqueleto cinza, total no rodapé, ícone $ esmaecido                                                                                                                                   | só placeholders de linha                                                                  |
| ChainGrid           | 440×330                          | Grade 6×4 de tiles 56×56 (radius-md) com glifo abstrato (letra/forma) em gradiente pastel; máscara --mask-radial                                                                                                  | 24 tiles fixos; tiles das bordas desfocados (opacity .4)                                  |
| ConnectWalletModal  | 420×auto                         | Título, 4 opções de carteira genéricas (tile + nome + chevron), rodapé legal                                                                                                                                      | **interativo só visualmente**: abrir/fechar, Esc, focus trap, não conecta nada            |
| NftCard / AssetCard | 220×280                          | Arte gerada em SVG (gradiente + formas), nome ≤ 18, preço, pill de coleção                                                                                                                                        | nome truncate                                                                             |
| CreateVaultCard     | 360×220                          | Mini-form visual: rede, ativo, data de desbloqueio, botão                                                                                                                                                         | tudo readOnly                                                                             |
| InboxCard           | 340×200                          | Abas Active/Completed/Archive, 2 linhas de notificação com avatar, preview 1 linha, badge de contagem                                                                                                             | preview truncate                                                                          |
| AttestationCard     | 300×160                          | Estrelas (SVG), nota 5.0, texto curto de review (clamp-2), avatar + handle, pill "123 attestations" com coração                                                                                                   | texto ≤ 80 chars                                                                          |
| DashboardMock       | 720×440 (dentro do BrowserFrame) | Sidebar 64px (ícones), header, WalletCard + PortfolioBarChart + ActivityFeed em grid                                                                                                                              | composição só de mockups acima                                                            |
| VideoPlayerMock     | 16:9                             | Poster em gradiente (tint-sky → tint-lavender) com formas abstratas, botão play 72px, barra de progresso fake, tempo 0:00 / 2:14                                                                                  | clique alterna play/pause visual (progresso anima 12s, loop); sem <video>real           |

Edge cases de dados a cobrir em mock-data.ts (renderizar ao menos um de
cada nos mockups): nome de token longo (trunca), saldo zero, valor
enorme (1.2M), delta negativo (-3.4%, cor danger), tx Pending e Failed,
endereço no limite.

## **7. Seções da página (ordem final em page.tsx)**

Cada seção: <Section id aria-labelledby> + Reveal nos blocos
principais. Textos = Text/Heading com limit da seção 4.

### **S01 · Navbar (layout/Navbar)**

- Sticky, altura 64 (56 mobile), bg-bg/80 + backdrop-blur(12px), borda inferior hairline só após scrollY > 8.

- Esquerda: logo SVG (monograma + siteConfig.name). Centro (≥768): 4 links (navLink): *Why us*, *Who it's for*, *Features*, *Reserve*. Direita: Button primary sm "Log in".

- Mobile: botão hambúrguer 44×44 → MobileMenu (sheet, links 56px de altura, CTA no fim).

- Estados: top / scrolled / menu-open (trava scroll do body).

### **S02 · Hero (centralizado, estilo Muse)**

- Container narrow, padding-top 96 (64 mobile), min-height 640 desktop.

- Monograma 56px → Heading display com **2 InlineGlyph** (um após a 2ª palavra, um no fim; tints sky e lavender) → subtítulo body-lg (heroSub).

- Bloco de acesso (largura 320 desktop, 100% mobile): caption "Log in or create an account" (body-sm), Inputplaceholder "Wallet address or email", Button primary lg fullWidth "Continue", link ghost "or connect a wallet" (abre ConnectWalletModal), legal (legal, body-sm).

- Prova social: AvatarStack + texto "5,000+ lorem ipsum already signed up".

- ScrollHint "Learn more ↓" centralizado no rodapé do hero.

- Fundo branco liso (sem imagem).

### **S03 · Showcase (id="showcase")**

- SectionHeader center (h1 + subtítulo).

- Card gradient-showcase, radius-xl, padding 24/48, min-h 420 desktop, overflow:hidden.

- Camada de fundo: wordmark siteConfig.name em display ×2.5, opacidade 0.06, centralizado.

- BrowserFrame + DashboardMock a 80% da largura, **cortado embaixo** (crop="bottom"), 2 FloatingStatsobrepostos nas bordas (≥1024; ocultos <768, 1 visível 768–1023).

### **S04 · Problem / Value props**

- SectionHeader split: título sectionTitle + parágrafo sectionSub.

- Grid 3 colunas (--gap-card), Card outline radius-md padding 24, min-h 200: IconTile (sky/lavender/mint) → cardTitle → cardBody.

- Mobile: 1 coluna.

### **S05 · Audience marquee**

- SectionHeader center (h1 curto).

- 2 linhas de Marquee em direções opostas, 12 chips por linha (Avatar 32 + label ≤ 20), velocidade 40s/loop, pausa em hover/focus.

- prefers-reduced-motion: estático, flex-wrap centralizado, só 8 chips por linha.

### **S06 · Feature grid (finerrr → Muse) · Section tone=subtle**

- SectionHeader center com Chip "Features".

- Linha 1: 3 colunas; linha 2: 2 colunas. Card outline (surface, borda hairline, radius-lg, padding 24, overflow:hidden).

- Zona de mockup: 240px (linha 1) / 280px (linha 2, texto à esquerda + mockup à direita sangrando pela borda).

- Cards: (1) 2× FloatingStat inclinados ±4° + tile da marca; (2) PhoneFrame cortado + 3 círculos de ícone orbitando um IconTile 56; (3) pilha de 3 ActivityFeed deslocados em X com --mask-fade-bottom; (4) ReportCard sobre PhoneFrame; (5) PortfolioBarChart sobre PhoneFrame.

- Cada card: bentoTitle + bentoBody.

- Tablet: linha 1 vira 2+1 (último card ocupa 2 colunas); mobile: 1 coluna.

### **S07 · Split features (6 blocos alternados, estilo Muse)**

Grid 2 colunas 1fr/1fr, gap --gap-split, padding-y --section-y, texto
max-w 440 centrado verticalmente. Mockup em MockupStage com min-h 480.
**Mobile: texto sempre primeiro, mockup depois.**

| **#** | **Mockup**                                                            | **Texto**                                  | **Posição mockup** |
|--------|-----------------------------------------------------------------------|--------------------------------------------|--------------------|
| A      | PhoneFrame com ChatThread + snippet de navegador                      | H2 + body (splitTitle/splitBody)           | esquerda           |
| B      | PhoneFrame + AssetCard sobreposto (rotate 3°) + card mascote-abstrato | H2 + body                                  | direita            |
| C      | PhoneFrame com TxApprovalCard                                         | H2 + body                                  | esquerda           |
| D      | KeyVaultCard centralizado com shadow-lg                               | H2 + body + link "See how … ›" (splitLink) | direita            |
| E      | GoalList + IdeasCard em composição (offset)                           | H2 + body                                  | esquerda           |
| F      | ChainGrid com fade radial                                             | H2 + body                                  | direita            |

### **S08 · Key benefits bento (SmartHome → Muse) · Section tone=subtle**

- SectionHeader center + Chip "Key benefits".

- Grid 12 colunas: **tall** (cols 4, 2 linhas, min-h 640) com PhoneFrame (WalletCard + atividade) cortado em cima e texto embaixo; **wide** (cols 8) com texto + TrendingCard sobre PhoneFrame parcial; 2 cards (cols 4 + 4) com FloatingStat + checklist "To do" e FloatingStat "Total earning".

- Cards muted, borda hairline, radius-lg, padding 28, mockups ancorados na borda com --mask-fade-bottom.

- Tablet: 2 colunas (tall ocupa 1×2). Mobile: 1 coluna, ordem tall → wide → 2 cards.

### **S09 · Persona bento (ISO → Muse)**

- SectionHeader center + SegmentedControl **Personal | Business** (troca só copy e dados dos mockups; mesmos componentes).

- Grid 2 linhas: linha 1 = 7/5 colunas, linha 2 = 5/7. Cards: **cinza** (CreateVaultCard), **lavender** (NftCard/asset), **mint** (InboxCard), **cinza** (AttestationCard). Min-h 360, título+descrição no topo-esquerda, mockup ancorado embaixo/direita, cortado.

- Troca de aba: crossfade 200ms; altura do container fixa para evitar CLS.

### **S10 · Video demo**

- SectionHeader center; VideoPlayerMock max-w 960, radius-xl, shadow-lg; legenda (videoCaption) abaixo, body-sm, centralizada.

### **S11 · Reserve (FAQ + formulário em borda gradiente)**

- 2 colunas (≥1024): esquerda h1 + Accordion com **6 itens** (faqQ/faqA); direita GradientBorderCard.

- Formulário: título (≤ 48 chars, inclui "$10"), nome/sobrenome (2 col), email, handle (≤ 16 chars, contador 0/16, sufixo .brand no trailing), grupo de rádio com 2 opções em pill, Button primary "Continue to checkout" centralizado.

- Mobile: formulário primeiro, FAQ depois.

### **S12 · Learn more**

- 2 colunas: esquerda h1 "Learn more about {Brand}" + subtítulo (sticky top: 96px ≥1024); direita 3 ListRow(ícone, título, desc, chevron) com divisórias.

### **S13 · Final CTA**

- Centralizado, Container narrow: h1 (sectionTitle), subtítulo, linha Input + Button primary "Reserve my spot" (empilha <640).

- 8 tiles flutuantes (Avatar/AssetCard 56–72px, radius-md, shadow-md) posicionados em % nas laterais, animação float 6s ±6px defasada; **ocultos <768px**.

### **Global · ConnectWalletModal**

Montado uma vez em layout.tsx (portal), aberto pelo hero e pelo CTA
final. Não é uma seção de scroll.

### **S14 · Footer**

- Borda superior hairline, padding-y 48. Esquerda: logo + "From the team behind Lorem Studio" (≤ 60 chars). Direita: colunas **Sitemap** (4 links), **Legal** (Privacy Policy, Cookie Policy, Terms), **Contact** (email). Linha final: © 2026 {Brand} + "from ∞ {Brand}" (body-sm, tertiary). Links footerLink.

## **8. Responsivo**

| **Breakpoint** | **Mudanças**                                                                                                                             |
|----------------|------------------------------------------------------------------------------------------------------------------------------------------|
| **≥1280**      | Container 1200, todos os floats visíveis, split 1fr/1fr                                                                                  |
| **1024–1279**  | Igual; --gap-split 32; sticky do Learn more ativo                                                                                        |
| **768–1023**   | Navbar com links; feature grid 2+1; bento 2 colunas; split 1fr/1fr com mockups escalados; floats reduzidos                               |
| **640–767**    | Navbar hambúrguer; tudo 1 coluna; split empilha (texto → mockup); marquee mantém 2 linhas                                                |
| **<640**      | --gutter 20; hero input/botão 100%; CTA final empilhado; mockups escalam até 280px de largura mínima; floats e tiles decorativos ocultos |

Teste obrigatório em **320, 375, 768, 1024, 1440** de largura:
document.documentElement.scrollWidth <= window.innerWidth.

## **9. Estados e interações**

| **Elemento**           | **Estado**        | **Comportamento**                                                              |
|------------------------|-------------------|--------------------------------------------------------------------------------|
| Button primary         | hover             | bg primary-hover, 150ms                                                        |
|                        | active            | bg primary-pressed, scale(.98)                                                 |
|                        | focus-visible     | anel 2px focus + offset 2                                                      |
|                        | disabled          | opacity .4, cursor:not-allowed, sem hover                                      |
|                        | loading           | spinner 16px à esquerda, label mantido, aria-busy, clique bloqueado            |
| Button secondary/ghost | hover             | bg surface-muted → #EBEEF1 (via color-mix)                                    |
| Input                  | default           | bg surface-muted                                                               |
|                        | hover             | bg levemente mais escuro                                                       |
|                        | focus             | bg surface + anel 2px primary                                                  |
|                        | error             | anel danger, mensagem abaixo com ícone, aria-invalid, aria-describedby         |
|                        | disabled          | opacity .5                                                                     |
| Card interativo        | hover             | translateY(-2px) + shadow-md, 250ms                                            |
| ListRow                | hover             | bg bg-subtle, chevron translateX(2px)                                          |
| Accordion              | open/closed       | altura anima 250ms; ícone troca +/−; um aberto por vez                         |
| SegmentedControl       | troca             | indicador desliza 250ms; setas ←/→ navegam                                     |
| Marquee                | hover/focus       | pausa                                                                          |
| Navbar                 | scroll            | borda hairline surge >8px                                                     |
| VideoPlayerMock        | click             | alterna play/pause visual                                                      |
| **Form S11**           | idle → submitting | campos desabilitados, botão loading                                            |
|                        | success           | card troca por painel: ícone check success, título e texto lorem, botão "Back" |
|                        | error             | banner danger-soft no topo do form + erros inline                              |
|                        | validação         | email regex simples; handle ^[a-z0-9_]{3,16}$; campos obrigatórios         |
| Input hero / CTA final | submit            | mesmo ciclo idle → loading → success (toast inline sob o input)                |

Submissões são **simuladas** (await sleep(900)), sem backend.

## **10. Motion**

| **Elemento**             | **Gatilho**            | **Animação**                       | **Duração** | **Easing**                  |
|--------------------------|------------------------|------------------------------------|-------------|-----------------------------|
| Reveal (blocos)          | entra na viewport (1×) | opacity 0→1, y 16→0, stagger 80ms  | 500ms       | ease-standard               |
| Mockups                  | entram na viewport     | opacity + y 24→0                   | 500ms       | ease-standard               |
| Cards hover              | hover                  | y −2 + sombra                      | 250ms       | ease-standard               |
| Botões                   | hover/press            | cor / scale .98                    | 150ms       | ease-standard               |
| Marquee                  | contínuo               | translateX 0→−50%                  | 40s linear  | linear                      |
| Tiles flutuantes (S13)   | contínuo               | y ±6px                             | 6s          | ease-in-out, defasagem 0.6s |
| Accordion                | toggle                 | height auto                        | 250ms       | ease-standard               |
| SegmentedControl / bento | troca                  | indicador desliza; crossfade 200ms | 250 / 200ms | ease-standard               |
| Play (VideoPlayerMock)   | hover                  | scale 1.05                         | 250ms       | ease-emphasized             |

@media (prefers-reduced-motion: reduce): desligar Marquee, float, Reveal
vira fade simples sem translate, durações → 0.01ms.

## **11. Acessibilidade**

- lang="en", **skip-link** "Skip to content" como 1º foco, landmarks header / main / footer, um único h1 (hero), hierarquia h2 → h3 sem pular níveis.

- Ordem de foco = ordem visual. Anel de foco visível em tudo. Alvos ≥ 44×44 (--hit-min).

- Mockups: aria-hidden + resumo sr-only. Glifos/avatares decorativos: aria-hidden.

- Accordion: botão com aria-expanded + aria-controls; painel role="region". SegmentedControl: tablist/tab/tabpanel, setas, Home/End.

- Modal: role="dialog" aria-modal, aria-labelledby, focus trap, Esc fecha, devolve foco ao gatilho.

- Formulários: <label> associado, erros com aria-describedby, role="alert" no banner de erro, autocompletecorreto.

- Contraste AA mínimo (texto text-secondary sobre bg/bg-subtle; text-tertiary só em textos ≥ 14px não essenciais).

- Marquee não é anunciado como conteúdo duplicado (cópia aria-hidden).

## **12. Conteúdo lorem ipsum**

content/lorem.ts exporta:

lorem(maxChars: number, opts?: { seed?: number; mode?: 'title' |
'sentence' | 'paragraph' }): string

- Determinístico (mesmo seed → mesmo texto), banco de palavras latinas, **corta em fronteira de palavra** e **nunca excede maxChars**.

- title: capitaliza 1ª letra, sem ponto final. sentence/paragraph: termina com ponto.

- content/site.ts monta toda a copy chamando lorem() com o max de LIMITS[chave] **menos uma margem de 10%** (assim textos reais um pouco maiores ainda cabem).

**O que é lorem × o que é realista:**

| **Lorem ipsum**                                                                                  | **Realista (microcopy funcional, mantém o mockup crível)**                                                                                                                                         |
|--------------------------------------------------------------------------------------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Títulos, subtítulos, parágrafos, descrições de cards/bento/split, FAQ, legendas, texto de footer | Rótulos de UI: *Log in, Continue, Allow, Deny, Send, Receive, Swap, Enter, Cancel, Learn more*; nomes de seção curtos de nav; dados web3 dos mockups (tokens, valores, endereços fictícios, redes) |

Um flag CONTENT_MODE = 'lorem' em site.ts documenta que a copy é
provisória; trocar por copy real depois = editar só content/site.ts (os
limites continuam validando).

## **13. Ordem de execução (faça nesta sequência)**

1.  **Setup** (seção 1) + tokens.css + globals.css + @theme do Tailwind.

2.  lib/ (cn, format, use-fit-scale) e content/ (limits, lorem, site, mock-data) + teste vitest de limites.

3.  **Primitives** (seção 5), com todos os estados da seção 9.

4.  **Mockups** (seção 6): MockupStage, PhoneFrame, BrowserFrame, depois os cards na ordem do catálogo.

5.  **Layout**: Navbar, MobileMenu, Footer, ConnectWalletModal.

6.  **Seções S02 → S13** na ordem da seção 7, compondo em page.tsx.

7.  Acessibilidade + motion (seções 10 e 11).

8.  **Verificação** (seção 14). Corrija tudo que falhar antes de encerrar.

Não pare para pedir confirmação entre etapas.

## **14. Critérios de aceite (rode e comprove)**

pnpm lint && pnpm exec tsc --noEmit && pnpm test && pnpm build

pnpm exec playwright test # overflow + screenshots em
320/375/768/1024/1440

- [ ] 14 seções renderizam completas, na ordem da seção 7, com mockups.

- [ ] content-limits.test.ts verde: nenhuma string excede LIMITS.

- [ ] Playwright: **sem scroll horizontal** nas 5 larguras; nenhum elemento de texto com scrollWidth > clientWidthfora de truncate intencional; screenshots salvos em /screenshots.

- [ ] Zero hex/px de cor hardcoded fora de tokens.css e mockups/geometry.ts (lint).

- [ ] Zero requisições de rede em runtime além do próprio origin; zero arquivos de imagem raster no repo.

- [ ] Lighthouse (mobile): Acessibilidade ≥ 95, CLS < 0.1.

- [ ] Navegação 100% por teclado: menu, modal, accordion, tabs, form.

- [ ] prefers-reduced-motion respeitado.

- [ ] Toda a copy está centralizada em content/site.ts.

Ao final, responda com: árvore de arquivos gerada, saída dos comandos
acima e quaisquer desvios (se houver) deste documento, com
justificativa.

## **15. Proibido**

- Imagens raster, fotos, CDN, Google Fonts via <link>, ícones externos.

- Libs web3 reais, inputs reais de seed phrase/chave privada, localStorage para dados sensíveis.

- Logo/nome/mascote da Meta ou do Muse; copiar ilustrações das referências.

- Cores/raios/sombras/fontes fora dos tokens; serifa; botões pretos como primário; eyebrow em mono.

- Strings fora de content/site.ts; strings acima do limite; títulos com reticências.

- Math.random()/Date.now() no render; any; // @ts-ignore; TODO/FIXME.

- Seção omitida, mockup substituído por retângulo cinza, ou "placeholder" vazio.

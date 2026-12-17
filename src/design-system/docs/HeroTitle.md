# HeroTitle

**Herda de:** Muse `HeroTitle` + `Field` + `Button primary` + `ScrollCue`

| Campo | Valor |
|---|---|
| Props / variantes | HeroMark · H1 display em 2 linhas com 2 InlineGlyph · legenda · Input lg · microcopy com link · Continue (fullWidth) · ScrollHint no rodapé |
| Estados | form: idle · loading · error (aria-invalid) · success (role=status) |
| A11y | Único h1 da página; link do legal sublinhado (WCAG link-in-text-block). |
| Fazer | Altura --hero-min-h; campo e botão com --hero-field-w (460). |
| Evitar | Subtítulo, badge ou prova social (não existem na referência). |

Fonte: `src/landing/sections/Hero.tsx`. Tokens: `src/styles/tokens.css`.

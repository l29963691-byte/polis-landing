# FeatureRow

**Herda de:** Muse `FeatureRow`

| Campo | Valor |
|---|---|
| Props / variantes | 6 linhas; índice par = fundo bg + mockup à esquerda; ímpar = bg-subtle + mockup à direita. Texto: Heading h2 (lh 1.3, máx 36rem) + Text body-lg + link opcional |
| Estados | — |
| A11y | Cada linha é `<section aria-labelledby>`; mockup aria-hidden com resumo sr-only. |
| Fazer | Altura --feature-row-h (748); cena em MockupStage zoom 1.2. |
| Evitar | Inverter a alternância; mais de um link por linha. |

Fonte: `src/landing/sections/Splits.tsx`. Tokens: `src/styles/tokens.css`.

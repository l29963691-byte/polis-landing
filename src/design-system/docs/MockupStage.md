# MockupStage

**Herda de:** Infra de mockups (Guidelines §6.1)

| Campo | Valor |
|---|---|
| Props / variantes | designW, designH, visibleH, crop: none · bottom · top · edge, align, srLabel, zoom (ampliação máxima; padrão 1) |
| Estados | escala = min(1, w/designW) |
| A11y | aria-hidden + resumo sr-only; pointer-events none. |
| Fazer | Todo mockup. |
| Evitar | Mockup interativo (exceto VideoPlayerMock). |

Fonte: `src/design-system/primitives/MockupStage.tsx` (MockupStage em `src/landing/mockups/`). Tokens: `src/styles/tokens.css`.

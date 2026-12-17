# MockupStage

**Herda de:** Infra de mockups (Guidelines §6.1)

| Campo | Valor |
|---|---|
| Props / variantes | designW, designH, visibleH, crop: none · bottom · top · edge, align, srLabel, zoom (ampliação máxima; padrão 1) |
| Estados | escala = zoom · min(1, largura / (designW · zoom)): amplia até `zoom` quando cabe, reduz no mobile |
| A11y | aria-hidden + resumo sr-only; pointer-events none. |
| Fazer | Todo mockup. Cenas dos FeatureRows usam G.scene (500×474, zoom 1.2). |
| Evitar | Mockup interativo (exceto VideoPlayerMock). |

Fonte: `src/landing/mockups/MockupStage.tsx`. Tokens: `src/styles/tokens.css`.

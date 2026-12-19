# RegionGrid

**Herda de:** MediaPanel

| Campo | Valor |
|---|---|
| Props / variantes | layout: grid3x2 (≥768) · focus (<768, uma região); a selecionada ganha fr (morph por transição de grid-template) |
| Estados | container único; regiões ligadas ao entregável selecionado ganham anel |
| A11y | role="group" + aria-label; roving tabindex com setas 2D, Home/End. |
| Fazer | Manter A–F na mesma posição em todas as fases (memória espacial). |
| Evitar | Seis cards soltos ou sombras por célula. |

Fonte: `src/workspace/RegionGrid.tsx`. Tokens: `src/styles/tokens.css`.

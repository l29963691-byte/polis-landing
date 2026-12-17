# SegmentedControl

**Herda de:** Pílula + Field

| Campo | Valor |
|---|---|
| Props / variantes | items, value, onChange, label, idBase |
| Estados | default · selected (surface + texto action, indicador desliza) · focus |
| A11y | role=tablist/tab, aria-selected, roving tabindex, ←/→/Home/End; painel usa `${idBase}-panel-${id}`. |
| Fazer | Trocar visão sem trocar layout. |
| Evitar | Mais de 4 itens. |

Fonte: `src/design-system/primitives/SegmentedControl.tsx` (MockupStage em `src/landing/mockups/`). Tokens: `src/styles/tokens.css`.

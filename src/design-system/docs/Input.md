# Input

**Herda de:** Muse `Field`

| Campo | Valor |
|---|---|
| Props / variantes | label, hideLabel, hint, error, leadingIcon, trailing, size md/lg + atributos nativos |
| Estados | default (field) · hover (field-hover) · focus (surface + anel action) · error (anel ink + ícone + texto) · disabled (.5) |
| A11y | <label> associado; erro via aria-invalid + aria-describedby; hint também em describedby. |
| Fazer | Fundo field sem borda, 16px. |
| Evitar | Borda visível; erro só por cor. |

Fonte: `src/design-system/primitives/Input.tsx` (MockupStage em `src/landing/mockups/`). Tokens: `src/styles/tokens.css`.

# Button

**Herda de:** Muse `Button primary` + variantes novas

| Campo | Valor |
|---|---|
| Props / variantes | variant: primary · secondary · ghost · outline · inverse; size: sm(36) · md(48) · lg(56); loading; iconLeft/Right; fullWidth; href (vira <a>) |
| Estados | default · hover (action-hover / field-hover) · active (scale .98) · focus-visible (anel 2px action) · disabled (opacity .4) · loading (spinner, aria-busy) |
| A11y | `<button type="button">` por padrão; loading mantém o rótulo e define aria-busy; alvo ≥ 44px (sm usa min-w hit-min). |
| Fazer | Uma única primária por seção. |
| Evitar | Botão preto como primário; mais de uma primária por bloco. |

Fonte: `src/design-system/primitives/Button.tsx` (MockupStage em `src/landing/mockups/`). Tokens: `src/styles/tokens.css`.

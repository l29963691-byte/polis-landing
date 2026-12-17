# Accordion

**Herda de:** LinkListItem (divisórias hairline)

| Campo | Valor |
|---|---|
| Props / variantes | items[{q,a}], defaultOpen |
| Estados | fechado · aberto (altura anima 300ms) — um aberto por vez |
| A11y | <button aria-expanded aria-controls> dentro de h3; painel role=region aria-labelledby. |
| Fazer | FAQ curto (≤ 6 itens). |
| Evitar | Conteúdo essencial escondido por padrão. |

Fonte: `src/design-system/primitives/Accordion.tsx` (MockupStage em `src/landing/mockups/`). Tokens: `src/styles/tokens.css`.

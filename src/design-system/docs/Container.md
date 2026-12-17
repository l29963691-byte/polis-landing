# Container

**Herda de:** Layout

| Campo | Valor |
|---|---|
| Props / variantes | size: default(1200) · narrow(720) · wide(1360) · site(1440, página da referência) · media(1074 de conteúdo + gutter) |
| Estados | gutter: 20 (<640) · 24 · 64 (≥1024) |
| A11y | — |
| Fazer | `site` para navbar, FeatureRows e footer; `media` para showcase e vídeo. |
| Evitar | Larguras fixas em px no componente. |

Fonte: `src/design-system/primitives/Container.tsx`. Tokens: `src/styles/tokens.css`.

# ListRow

**Herda de:** Muse `LinkListItem`

| Campo | Valor |
|---|---|
| Props / variantes | icon, title, desc, href; variant: tile (IconTile, compacta) · plain (ícone muted, py 40, Learn more); divider |
| Estados | default · hover (bg-subtle, chevron +2px) · focus |
| A11y | Link inteiro clicável; título 1 linha, desc 2 linhas. |
| Fazer | `plain` na seção Learn more; `divider={false}` na última linha. |
| Evitar | Mais de uma ação por linha. |

Fonte: `src/design-system/primitives/ListRow.tsx`. Tokens: `src/styles/tokens.css`.

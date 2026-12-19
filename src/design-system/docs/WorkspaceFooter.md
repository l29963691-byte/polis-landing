# WorkspaceFooter

**Herda de:** FinalCTA + TopBar

| Campo | Valor |
|---|---|
| Props / variantes | sem props; ação primária derivada do estado (Carregar pauta · Avançar etapa · Ir para Fase N) |
| Estados | Processando… (spinner) · Workflow concluído (aria-disabled) |
| A11y | Primária com aria-keyshortcuts="ArrowRight Space"; ícones com aria-label no smartphone. |
| Fazer | Uma única primária por tela; contadores derivados. |
| Evitar | Desabilitar com disabled (perde o foco): use aria-disabled. |

Fonte: `src/workspace/WorkspaceFooter.tsx`. Tokens: `src/styles/tokens.css`.

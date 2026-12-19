# OperationLog

**Herda de:** LinkListItem (denso)

| Campo | Valor |
|---|---|
| Props / variantes | sem props; lê context.log |
| Estados | cada linha: #seq · evento · etapa i/n · agente · técnica · entrada → saída |
| A11y | ol rotulada; o aria-live do Workspace anuncia a última operação relevante. |
| Fazer | Uma linha por evento do workflow. |
| Evitar | Linhas sem evento correspondente. |

Fonte: `src/presenter/OperationLog.tsx`. Tokens: `src/styles/tokens.css`.

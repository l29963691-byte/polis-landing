# Region

**Herda de:** MediaPanel

| Campo | Valor |
|---|---|
| Props / variantes | id, title, question, atividade, state, feitas, running, waiting, evidence, agente, preview, selected, linked |
| Estados | skeleton (“Aguardando: …”) · pronta · executando (etapa i/n) · concluida · selecionada · prévia · erro (Tentar novamente) |
| A11y | section rotulada pelo h3; o botão do título tem aria-pressed/aria-expanded; “Ver como tabela” para a viz. |
| Fazer | Mostrar o motivo do bloqueio e a evidência ao concluir. |
| Evitar | Animar sem evento do workflow. |

Fonte: `src/workspace/Region.tsx`. Tokens: `src/styles/tokens.css`.

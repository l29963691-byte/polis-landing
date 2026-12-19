# WorkflowError

**Herda de:** SectionIntro

| Campo | Valor |
|---|---|
| Props / variantes | errors: { path, message }[] |
| Estados | um item por campo inválido |
| A11y | h1 + lista; ícone de erro decorativo (erro = tinta + ícone + texto). |
| Fazer | Mostrar o caminho exato do campo (ex.: fases.0.atividades.0.tarefas). |
| Evitar | Inventar cor de erro. |

Fonte: `src/workspace/WorkflowError.tsx`. Tokens: `src/styles/tokens.css`.

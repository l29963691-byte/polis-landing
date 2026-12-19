# PipelineStepper

**Herda de:** StatusPill + TopBar

| Campo | Valor |
|---|---|
| Props / variantes | fases do YAML; variante compacta (só número) abaixo de 1536px para fases não vistas |
| Estados | por fase: bloqueada (tracejado + cadeado) · liberada (contorno azul) · executando (anel 2px) · concluida (preenchida + check) · vista (action-soft) |
| A11y | nav + ol; fase vista com aria-current="step"; bloqueada com aria-disabled e motivo em aria-describedby. |
| Fazer | Clicar numa fase liberada só muda a visão (SELECT_PHASE). |
| Evitar | Desfazer o workflow ao trocar de fase. |

Fonte: `src/workspace/PipelineStepper.tsx`. Tokens: `src/styles/tokens.css`.

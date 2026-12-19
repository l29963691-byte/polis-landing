# SourceSpan

**Herda de:** EvidenceTag (inline)

| Campo | Valor |
|---|---|
| Props / variantes | spanId, revealed, children |
| Estados | oculto (texto puro) · ligado (sublinhado pontilhado viz-1) · ativo (action-soft + sublinhado sólido) |
| A11y | Botão inline com aria-pressed e rótulo “Trecho de origem”; foco também ativa o brushing. |
| Fazer | Ligar documento ↔ canvas nos dois sentidos. |
| Evitar | Sobrepor trechos (o schema rejeita). |

Fonte: `src/document/SourceSpan.tsx`. Tokens: `src/styles/tokens.css`.

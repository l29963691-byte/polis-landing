# NetworkViz

**Herda de:** MediaPanel + skill `cld-fluxo-integro` (paleta branco)

| Campo | Valor |
|---|---|
| Props / variantes | spec.nodes (x/y em grade 0–100 × 0–60, outcome ≤1), edges (pol + / −, via hv/vh), loops; fraction |
| Estados | faixas ortogonais brancas (contorno hairline + sombra) desenham por pathLength; seta fina no centro da faixa; selo +/− antes do destino; nós emergem; evidência pela borda (sólida/tracejada/pontilhada/tinta) |
| A11y | svg role="img" com title/desc; texto em --font-label medido no contêiner. |
| Fazer | Ontologia, atores, CLD, estoques/fluxos, grafo. Cor só no nó de resultado, nos selos de laço e no brushing. |
| Evitar | Linhas finas soltas, diagonais, faixas coloridas, mais de 15 nós sem agrupar. |

Fonte: `src/viz/NetworkViz.tsx`. Tokens: `src/styles/tokens.css`.

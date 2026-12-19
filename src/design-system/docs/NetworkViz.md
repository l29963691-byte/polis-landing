# NetworkViz

**Herda de:** MediaPanel + rampa --viz-*

| Campo | Valor |
|---|---|
| Props / variantes | spec.nodes (x/y normalizados 0–100 × 0–60), edges (pol + / −), loops; fraction |
| Estados | nós emergem; arestas desenham (pathLength); polaridade no fim; −  = tracejado cinza |
| A11y | svg role="img" com title/desc; texto em --font-label medido no contêiner. |
| Fazer | Ontologia, atores, CLD, estoques/fluxos, grafo. |
| Evitar | Mais de 15 nós sem agrupar. |

Fonte: `src/viz/NetworkViz.tsx`. Tokens: `src/styles/tokens.css`.

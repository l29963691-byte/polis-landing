# Iceberg

**Herda de:** MediaPanel + rampa --viz-* (forma de referência: iceberg facetado)

| Campo | Valor |
|---|---|
| Props / variantes | spec.layers (a 1ª é a ponta, acima da linha d'água), fraction (revela camadas); modo adaptativo pelo card: mini (<240px ou altura <150px: só forma + nome na faixa) · side (240–439px: iceberg à esquerda, rótulos à direita com guia pontilhada) · full (≥440px: rótulos alternados nos dois lados) |
| Estados | camadas descem em sequência; ponta branca (fluxo branco) e faixas na rampa viz-4 → viz-3 → viz-1; camada com trecho ativo ganha contorno azul |
| A11y | figure rotulada; achados ligados a trechos são focáveis (brushing por foco); geometria decorativa (aria-hidden); "Ver como tabela" na região |
| Fazer | Um achado curto por camada; profundidade = escurecimento da rampa azul. |
| Evitar | Turquesa/verde da referência, texto dentro da faixa fora do modo mini, mais de 4 camadas. |

Fonte: `src/viz/Iceberg.tsx`. Geometria: `src/viz/iceberg-geometry.ts`. Tokens: `src/styles/tokens.css`.

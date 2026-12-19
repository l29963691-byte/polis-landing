# Layout e esquema do JSON

## 1. Grade
- **Canvas:** largura de 1640 px e altura variável (≈ 1100 px para 8 a 12 nós). O título ocupa y < 110 e a legenda ocupa os últimos 70 px.
- **Linhas da grade:** y = 200, 460, 720 (+260 por linha). **Colunas:** x = 260, 660, 940, 1300 (ajuste conforme a largura dos nós).
- **Leitura:** da origem (à esquerda) ao resultado (à direita). O laço dominante (R1 ou o de maior ganho) fica no centro-esquerda.

## 2. Laços de 2 variáveis = anel
- Coloque as duas variáveis no anel, em pontos opostos: topo e base (vertical) ou esquerda e direita (horizontal).
- O raio do anel é metade da distância entre os centros dos nós (padrão: 130 px, com os nós a 260 px de distância).
- Anéis que dividem um nó se encaixam como elos de uma corrente (por exemplo, R1 em cima e B2 embaixo, unidos por "Produção total").
- Use `arrows` com o ângulo do ponto médio de cada metade do anel: 0° = direita, 90° = base, 180° = esquerda, 270° = topo. Use `dir: "cw"` (sentido horário) ou `"ccw"` (anti-horário) e o `sign` da ligação correspondente.
- Ponha o selo do laço (`loops[].badge`) no centro do anel. IF os nós cobrem o centro (anel horizontal), THEN desça o selo cerca de 66 px.

## 3. Laços de 3 ou mais variáveis e influências soltas = ligações ortogonais
- Use só segmentos horizontais e verticais. Cada ponto de `points` muda de direção.
- O primeiro ponto fica dentro ou na borda do nó de origem, e o último na borda do nó de destino. O nó é desenhado por cima, então a faixa parece sair dele.
- Laços longos de 2 variáveis distantes (como B4) viram um "U duplo": duas faixas paralelas a 80 px de distância, em sentidos opostos, com o selo entre elas.
- **Junções em T:** duas influências que chegam ao mesmo nó podem se fundir em uma faixa só antes de chegar. Isso é integralidade, não erro.
- Mantenha os corredores a pelo menos 40 px dos anéis vizinhos. O validador acusa ligações que atravessam nós, mas não as que atravessam anéis: confira na imagem.
- `arrow_seg`: o índice do segmento mais longo, onde a seta fica mais legível.

## 4. Esquema do JSON

```json
{
  "width": 1640, "height": 1110, "palette": "branco",
  "eyebrow": "PROJETO / SISTEMAS / V1",
  "title": "Título curto do sistema",
  "nodes": [{"id": "A", "label": "Rótulo curto", "x": 260, "y": 200, "w": 270, "kind": "outcome?"}],
  "links": [{"from": "A", "to": "B", "points": [[390,460],[460,460],[460,200],[560,200]], "sign": "+", "arrow_seg": 1}],
  "rings": [{"loop": "R1", "cx": 660, "cy": 330, "r": 130,
             "arrows": [{"angle": 0, "dir": "cw", "sign": "+"}, {"angle": 180, "dir": "cw", "sign": "+"}]}],
  "loops": [{"id": "R1", "name": "Nome curto do laço", "badge": [660, 330], "color": "#005AC0 (opcional)"}]
}
```

- `w` do nó: largura do rótulo, mais 32 px. O validador calcula e avisa.
- `kind: "outcome"`: só no nó de resultado.
- `sign`: `"+"` ou `"-"`.
- Legenda: é gerada a partir de `loops`. Use `"legend": false` para omitir.

## 5. Checklist antes de entregar
- [ ] O validador passou sem `--forcar`.
- [ ] Nenhuma seta colide com um selo +/−.
- [ ] Cada laço da origem aparece como anel ou como U duplo.
- [ ] As hipóteses e simplificações estão listadas para o usuário.

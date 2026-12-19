---
name: cld-fluxo-integro
description: Converte qualquer diagrama de laços causais (CLD, causal loop diagram), system map, mapa sistêmico, diagrama de estoques e fluxos simplificado ou mapa de feedback loops para o estilo visual "Fluxo Íntegro" (ligações grossas e ortogonais integradas aos nós, laços como anéis largos, setas finas dentro da faixa, fluxo majoritariamente branco, cor só como acento, fundo sempre branco) e entrega um PNG em alta resolução. Use sempre que o usuário enviar ou descrever um CLD, system map, loop R/B, diagrama com setas +/−, ou pedir para redesenhar, modernizar, padronizar, "deixar como a referência verde" ou converter um diagrama sistêmico, mesmo que não diga "CLD" nem "Fluxo Íntegro".
---

# CLD Fluxo Íntegro

Transforma um diagrama sistêmico (CLD ou system map) em um mapa limpo, em que nó e ligação formam uma peça só. O fundo é **sempre branco** e, no POLIS, o **fluxo também é majoritariamente branco** (paleta `branco`): faixas, anéis e nós brancos com contorno hairline e sombra suave. A cor aparece **só como acento**.

## Por que este estilo funciona
- **Faixas grossas e da mesma cor dos nós** fazem o fluxo ser lido como um caminho contínuo, e não como setas soltas.
- **Laços como anéis largos** transformam cada circuito de feedback em um objeto único, que o olho reconhece de imediato.
- **Cor só como acento** (selos de laço e o nó de resultado) evita que a cor carregue duas informações ao mesmo tempo. A polaridade fica no selo +/−.

## Fluxo de trabalho

1. **Ler o diagrama de origem.** Liste as variáveis, as ligações (origem → destino, sinal +/−) e os laços (R = reforço, B = equilíbrio).
   - Escreva os rótulos em português, de forma curta, com até 24 caracteres.
   - IF uma seta, um sinal ou uma variável estiver ilegível, THEN registre como **hipótese** e avise o usuário no final. Não invente em silêncio.
   - Confira a polaridade dos laços. Um número par de ligações negativas dá reforço (R) e um número ímpar dá equilíbrio (B). Se o rótulo original contradiz essa regra, mantenha o rótulo e aponte a inconsistência.
2. **Planejar o layout** em grade, seguindo `references/layout.md`. Leia essa referência antes de posicionar os elementos.
3. **Escrever o JSON** do diagrama no formato de `assets/exemplo-plastico.json` (veja o esquema em `references/layout.md`).
4. **Renderizar e validar:**
   ```bash
   python3 scripts/render_cld.py diagrama.json saida.png --paleta branco
   ```
   - O script recusa o desenho quando há nó sobreposto, rótulo que não cabe, ligação atravessando um nó ou selo sobre um nó. Corrija o JSON e rode de novo. Use `--forcar` só se o usuário aceitar o problema.
   - Depende de `rsvg-convert` e da fonte Inter. IF a Inter faltar, THEN use outra fonte sem serifa instalada e avise.
5. **Conferir visualmente.** Abra o PNG (com o Read) e verifique: seta e selo não colidem, nenhum texto foi cortado e nenhum anel ficou escondido.
6. **Entregar** o PNG, com uma lista curta de hipóteses e simplificações.

## Paletas (tokens)

| Token | `branco` (**padrão POLIS**) | `verde` (referência original) | `cinza` |
|---|---|---|---|
| Nó | `#FFFFFF` → `#FAFAFA` + contorno `#DADADB` 1,5 px | gradiente `#CDF0C8` → `#8CD887` | `#FFFFFF` → `#E2E6DF` |
| Ligação | `#FFFFFF` → `#FCFCFC`, 40 px + contorno `#DADADB` | `#9FDF99` → `#7DD077`, 40 px | `#E3E7E0` → `#D3D8CF`, 40 px |
| Anel | `#FFFFFF` → `#F7F7F7`, 64 px + contorno `#DADADB` | `#C2EEBD` → `#6CC867`, 64 px | `#EAEDE7` → `#C9CFC5`, 64 px |
| Seta | `#111112` (tinta Muse), 2,6 px | `#2E5B32`, traço de 2,6 px | `#4C5B4E` |
| Nó de resultado | `#1F6FCC` → `#005AC0` (azul Muse), texto `#FCFCFC` | `#5DBB63` → `#2F8A3B`, texto branco | `#4E9C9E` → `#245E60` |
| Acento dos laços | rampa Muse: `#005AC0`, `#111112`, `#4A8BDB`, `#7A7A80` | 8 matizes | 8 matizes |
| Fundo | `#FFFFFF` (sempre) | `#FFFFFF` (sempre) | `#FFFFFF` (sempre) |

As medidas fixas valem para as duas paletas:
- **Nó:** 64 px de altura, canto de 22 px, Inter 600 a 20 px.
- **Sombra:** suave, com desfoque de 5 px a 16 % de opacidade.

Use `branco` como padrão em todo diagrama do POLIS (landing, dashboard, docs). `verde` e `cinza` ficam só para quem pedir explicitamente a referência original.

No app React, o mesmo estilo é implementado por `src/viz/NetworkViz.tsx` com os tokens de `src/styles/tokens.css` (nunca hex no componente).

## Regras que não mudam
- O fundo é branco: sem painel colorido, sem textura.
- O fluxo (faixas, anéis, nós comuns) também é branco; contorno hairline + sombra suave separam o fluxo do fundo.
- Não há linha fina nem média. Toda ligação tem 40 px e todo anel, 64 px.
- As ligações são ortogonais: só segmentos horizontais e verticais, com cantos arredondados.
- A seta fica no centro da faixa. Não há ponta de seta na extremidade.
- Há no máximo um nó de resultado com cor cheia (a variável que o sistema produz).
- A cor aparece só como acento: texto dos selos (R1, B1…), legenda e o nó de resultado.

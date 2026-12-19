import type { EvidenceKind } from '@/workflow/schema';

/**
 * Dados FICTÍCIOS das visualizações (CLAUDE.md §13.4: PL 123/2025 em mock).
 * Uma entrada por atividade do YAML. `span` liga o elemento ao trecho de origem (linked brushing).
 * Coordenadas de rede em unidades do viewBox (0–100 × 0–60).
 */

export interface Item { id: string; label: string; span?: string; kind?: EvidenceKind }
export interface BarItem extends Item { value: number; low?: number }
export interface Node extends Item { x: number; y: number; group?: 'ator' | 'conceito' | 'estoque' | 'fluxo' | 'agente'; /** Nó de resultado: o único com cor cheia. */ outcome?: boolean }
export interface Edge { from: string; to: string; pol?: '+' | '-'; /** Ordem do cotovelo ortogonal. */ via?: 'hv' | 'vh' }
export interface Series { id: string; label: string; values: number[]; tone: 1 | 2 | 3 | 'ink'; band?: number }

export type VizSpec =
  | { kind: 'bars'; unit?: string; items: BarItem[]; max: number; diverging?: boolean }
  | { kind: 'lines'; from: number; to: number; unit: string; series: Series[] }
  | { kind: 'network'; nodes: Node[]; edges: Edge[]; loops?: { x: number; y: number; label: string }[] }
  | { kind: 'iceberg'; layers: { label: string; items: Item[] }[] }
  | { kind: 'list'; items: (Item & { meta?: string })[] }
  | { kind: 'matrix'; rows: string[]; cols: string[]; values: number[][]; legend: [string, string] };

export const VIZ: Record<string, VizSpec> = {
  // ───────── Fase 01 · Systems Thinking ─────────
  'p01.diagnostico': {
    kind: 'list',
    items: [
      { id: 'e1', label: 'Mobilidade urbana sustentável', meta: 'Objeto', span: 's_mobilidade', kind: 'extraido' },
      { id: 'e2', label: 'Município de Santos', meta: 'Território', span: 's_municipio', kind: 'extraido' },
      { id: 'e3', label: 'Emissões de carbono', meta: 'Problema', span: 's_emissoes', kind: 'extraido' },
      { id: 'e4', label: 'Qualidade do transporte público', meta: 'Meta', span: 's_transporte', kind: 'extraido' },
      { id: 'e5', label: 'Modais sustentáveis', meta: 'Instrumento', span: 's_modais', kind: 'extraido' },
    ],
  },
  'p01.iceberg': {
    kind: 'iceberg',
    layers: [
      { label: 'Eventos', items: [{ id: 'i1', label: 'Congestionamento diário', span: 's_transporte' }, { id: 'i2', label: 'Pico de emissões', span: 's_emissoes' }] },
      { label: 'Padrões', items: [{ id: 'i3', label: 'Uso crescente do carro', kind: 'inferido' }] },
      { label: 'Estruturas', items: [{ id: 'i4', label: 'Rede coletiva fragmentada', span: 's_coletivo', kind: 'inferido' }] },
      { label: 'Modelos mentais', items: [{ id: 'i5', label: 'Carro = status e segurança', kind: 'inferido' }] },
    ],
  },
  'p01.ontologia': {
    kind: 'network',
    nodes: [
      { id: 'mod', label: 'Modais', x: 0, y: 0, span: 's_modais', group: 'conceito' },
      { id: 'col', label: 'Coletivo', x: 100, y: 0, span: 's_coletivo', group: 'conceito' },
      { id: 'mob', label: 'Mobilidade', x: 50, y: 20, span: 's_mobilidade', group: 'conceito' },
      { id: 'bic', label: 'Bicicleta', x: 0, y: 40, span: 's_bicicleta', group: 'conceito' },
      { id: 'emi', label: 'Emissões', x: 100, y: 40, span: 's_emissoes', group: 'conceito' },
      { id: 'mun', label: 'Município', x: 50, y: 60, span: 's_municipio', group: 'conceito' },
    ],
    edges: [{ from: 'mob', to: 'mod', via: 'hv' }, { from: 'mod', to: 'bic' }, { from: 'mob', to: 'col', via: 'hv' }, { from: 'mob', to: 'emi', via: 'hv' }, { from: 'mob', to: 'mun' }],
  },
  'p01.mapa_sistemico': {
    kind: 'network',
    nodes: [
      { id: 'pref', label: 'Prefeitura', x: 0, y: 0, group: 'ator' },
      { id: 'cam', label: 'Câmara', x: 100, y: 0, group: 'ator' },
      { id: 'cid', label: 'Cidadãos', x: 50, y: 20, group: 'ator' },
      { id: 'op', label: 'Operadoras', x: 0, y: 40, span: 's_transporte', group: 'ator' },
      { id: 'cic', label: 'Ciclistas', x: 100, y: 40, span: 's_bicicleta', group: 'ator' },
      { id: 'com', label: 'Comércio', x: 50, y: 60, group: 'ator', kind: 'inferido' },
    ],
    edges: [
      { from: 'pref', to: 'cam' }, { from: 'pref', to: 'op' }, { from: 'cam', to: 'cid', via: 'vh' },
      { from: 'cid', to: 'op', via: 'hv' }, { from: 'cid', to: 'cic', via: 'hv' }, { from: 'cid', to: 'com' },
    ],
  },
  'p01.relacoes': {
    kind: 'network',
    nodes: [
      { id: 'car', label: 'Uso do carro', x: 0, y: 0, kind: 'inferido' },
      { id: 'con', label: 'Congestion.', x: 100, y: 0, span: 's_transporte' },
      { id: 'tp', label: 'TP coletivo', x: 50, y: 60, span: 's_coletivo' },
      { id: 'emi', label: 'Emissões', x: 100, y: 60, span: 's_emissoes', outcome: true },
    ],
    edges: [{ from: 'car', to: 'con', pol: '+' }, { from: 'con', to: 'emi', pol: '+' }, { from: 'con', to: 'tp', pol: '-', via: 'hv' }, { from: 'tp', to: 'car', pol: '-', via: 'hv' }],
    loops: [{ x: 22, y: 32, label: 'R1' }],
  },
  'p01.modelagem_preview': {
    kind: 'lines', from: 2025, to: 2040, unit: 'kt CO₂',
    series: [{ id: 'base', label: 'Tendência', values: [100, 112, 121, 128], tone: 'ink' }, { id: 'pl', label: 'Com a PL (prévia)', values: [100, 98, 90, 82], tone: 1, band: 8 }],
  },
  // ───────── Fase 02 · System Modeling ─────────
  'p02.fronteira': {
    kind: 'list',
    items: [
      { id: 'b1', label: 'Transporte coletivo municipal', meta: 'Dentro', span: 's_coletivo' },
      { id: 'b2', label: 'Ciclovias e calçadas', meta: 'Dentro', span: 's_bicicleta' },
      { id: 'b3', label: 'Emissões veiculares', meta: 'Dentro', span: 's_emissoes' },
      { id: 'b4', label: 'Porto e cargas', meta: 'Fora', kind: 'inferido' },
      { id: 'b5', label: 'Rodovias estaduais', meta: 'Fora', kind: 'inferido' },
    ],
  },
  'p02.cld': {
    kind: 'network',
    nodes: [
      { id: 'car', label: 'Frota de carros', x: 0, y: 0 },
      { id: 'con', label: 'Congestion.', x: 100, y: 0 },
      { id: 'inv', label: 'Investimento', x: 0, y: 30 },
      { id: 'tmp', label: 'Tempo de viagem', x: 100, y: 30 },
      { id: 'dem', label: 'Demanda TP', x: 0, y: 60, outcome: true },
      { id: 'atr', label: 'Atratividade TP', x: 100, y: 60 },
    ],
    edges: [
      { from: 'car', to: 'con', pol: '+' }, { from: 'con', to: 'tmp', pol: '+' }, { from: 'tmp', to: 'atr', pol: '-' },
      { from: 'atr', to: 'dem', pol: '+' }, { from: 'dem', to: 'inv', pol: '+' }, { from: 'inv', to: 'car', pol: '-' },
    ],
    loops: [{ x: 50, y: 30, label: 'R2' }],
  },
  'p02.estoques_fluxos': {
    kind: 'network',
    nodes: [
      { id: 'f1', label: 'Adesão', x: 0, y: 0, group: 'fluxo' },
      { id: 's1', label: 'Usuários TP', x: 100, y: 0, group: 'estoque' },
      { id: 's3', label: 'CO₂ acumulado', x: 0, y: 30, group: 'estoque', span: 's_emissoes', outcome: true },
      { id: 's2', label: 'Ciclistas', x: 0, y: 60, group: 'estoque', span: 's_bicicleta' },
      { id: 'f2', label: 'Migração', x: 100, y: 60, group: 'fluxo' },
    ],
    edges: [{ from: 'f1', to: 's1' }, { from: 's1', to: 'f2' }, { from: 'f2', to: 's2' }, { from: 's1', to: 's3', pol: '-', via: 'vh' }],
  },
  'p02.arquetipos': {
    kind: 'list',
    items: [
      { id: 'a1', label: 'Limites ao crescimento', meta: 'B1 · capacidade', kind: 'inferido' },
      { id: 'a2', label: 'Transferência do fardo', meta: 'R1 · alargar vias', kind: 'inferido' },
      { id: 'a3', label: 'Tragédia dos comuns', meta: 'espaço viário', kind: 'inferido' },
    ],
  },
  'p02.alavancagem': {
    kind: 'bars', max: 10, unit: 'pts',
    items: [
      { id: 'l1', label: 'Metas da política', value: 9 },
      { id: 'l2', label: 'Fluxos de informação', value: 7 },
      { id: 'l3', label: 'Regras (prioridade TP)', value: 8, span: 's_coletivo' },
      { id: 'l4', label: 'Estrutura física', value: 5, span: 's_bicicleta' },
      { id: 'l5', label: 'Parâmetros (tarifa)', value: 3 },
    ],
  },
  'p02.hipoteses': {
    kind: 'lines', from: 2025, to: 2040, unit: '% viagens TP',
    series: [{ id: 'h0', label: 'Sem intervenção', values: [28, 26, 24, 23], tone: 'ink' }, { id: 'h1', label: 'Hipótese PL', values: [28, 31, 36, 40], tone: 1 }],
  },
  // ───────── Fase 03 · System Dynamics ─────────
  'p03.parametrizacao': {
    kind: 'bars', max: 100, unit: '%',
    items: [
      { id: 'q1', label: 'Participação TP inicial', value: 28, kind: 'extraido' },
      { id: 'q2', label: 'Elasticidade tarifa', value: 35, kind: 'inferido' },
      { id: 'q3', label: 'Rede cicloviária', value: 42, span: 's_bicicleta' },
      { id: 'q4', label: 'Frota elétrica', value: 12, kind: 'inferido' },
    ],
  },
  'p03.modelo': {
    kind: 'network',
    nodes: [
      { id: 'pop', label: 'População', x: 50, y: 0, group: 'estoque' },
      { id: 'via', label: 'Viagens/dia', x: 50, y: 20, group: 'fluxo' },
      { id: 'tp', label: 'Usuários TP', x: 0, y: 40, group: 'estoque' },
      { id: 'car', label: 'Frota', x: 100, y: 40, group: 'estoque' },
      { id: 'co2', label: 'CO₂', x: 50, y: 60, group: 'estoque', span: 's_emissoes', outcome: true },
    ],
    edges: [
      { from: 'pop', to: 'via', pol: '+' }, { from: 'via', to: 'tp', pol: '+', via: 'hv' }, { from: 'via', to: 'car', pol: '+', via: 'hv' },
      { from: 'car', to: 'co2', pol: '+', via: 'vh' }, { from: 'tp', to: 'co2', pol: '-', via: 'vh' },
    ],
  },
  'p03.cenarios': {
    kind: 'lines', from: 2025, to: 2040, unit: 'kt CO₂',
    series: [
      { id: 'A', label: 'A · Tendência', values: [100, 110, 118, 124], tone: 'ink' },
      { id: 'B', label: 'B · PL parcial', values: [100, 101, 96, 92], tone: 2, band: 6 },
      { id: 'C', label: 'C · PL integral', values: [100, 94, 83, 72], tone: 1, band: 9 },
    ],
  },
  'p03.sensibilidade': {
    kind: 'bars', max: 30, diverging: true, unit: 'kt',
    items: [
      { id: 't1', label: 'Tarifa do TP', value: 24, low: -18 },
      { id: 't2', label: 'Rede cicloviária', value: 15, low: -9, span: 's_bicicleta' },
      { id: 't3', label: 'Frota elétrica', value: 11, low: -6 },
      { id: 't4', label: 'Crescimento pop.', value: 7, low: -8 },
    ],
  },
  'p03.loops_ativos': {
    kind: 'matrix', rows: ['R1 Carro', 'B1 Capacidade', 'B2 Tarifa'], cols: ['2025', '2030', '2035', '2040'],
    values: [[3, 2, 1, 1], [1, 2, 3, 2], [0, 1, 2, 3]], legend: ['fraco', 'dominante'],
  },
  'p03.trajetorias': {
    kind: 'lines', from: 2025, to: 2040, unit: '% viagens TP',
    series: [
      { id: 'A', label: 'A · Tendência', values: [28, 26, 24, 23], tone: 'ink' },
      { id: 'B', label: 'B · Parcial', values: [28, 30, 32, 34], tone: 2, band: 3 },
      { id: 'C', label: 'C · Integral', values: [28, 32, 37, 42], tone: 1, band: 4 },
    ],
  },
  // ───────── Fase 04 · Agent Engine ─────────
  'p04.orquestrador': {
    kind: 'network',
    nodes: [
      { id: 'o', label: 'Orquestrador', x: 50, y: 10, group: 'agente' },
      { id: 'p', label: 'Pesquisador', x: 16, y: 36, group: 'agente' },
      { id: 'v', label: 'Validador', x: 50, y: 52, group: 'agente' },
      { id: 'n', label: 'Ontólogo', x: 84, y: 36, group: 'agente' },
    ],
    edges: [{ from: 'o', to: 'p' }, { from: 'o', to: 'n' }, { from: 'p', to: 'v' }, { from: 'n', to: 'v' }],
  },
  'p04.pesquisa': {
    kind: 'list',
    items: [
      { id: 'r1', label: 'Pesquisa OD da região', meta: '2023', kind: 'extraido' },
      { id: 'r2', label: 'Inventário de emissões', meta: '2022', span: 's_emissoes', kind: 'extraido' },
      { id: 'r3', label: 'Estudo de ciclovias', meta: '2021', span: 's_bicicleta', kind: 'extraido' },
      { id: 'r4', label: 'Benchmark de 5 cidades', meta: '2024', kind: 'inferido' },
    ],
  },
  'p04.validacao': {
    kind: 'matrix', rows: ['Emissões', 'Demanda TP', 'Ciclovias'], cols: ['Fonte 1', 'Fonte 2', 'Fonte 3'],
    values: [[3, 3, 2], [3, 2, 2], [2, 1, 3]], legend: ['divergente', 'convergente'],
  },
  'p04.grafo': {
    kind: 'network',
    nodes: [
      { id: 'h', label: 'Hipótese PL', x: 50, y: 30, kind: 'validado', outcome: true },
      { id: 'e1', label: 'Inventário', x: 14, y: 12, kind: 'extraido', span: 's_emissoes' },
      { id: 'e2', label: 'Pesquisa OD', x: 86, y: 12, kind: 'extraido' },
      { id: 'e3', label: 'Ciclovias', x: 14, y: 50, kind: 'extraido', span: 's_bicicleta' },
      { id: 'e4', label: 'Cenário C', x: 86, y: 50, kind: 'simulado' },
    ],
    edges: [{ from: 'e1', to: 'h' }, { from: 'e2', to: 'h' }, { from: 'e3', to: 'h' }, { from: 'e4', to: 'h' }],
  },
  'p04.log': {
    kind: 'list',
    items: [
      { id: 'g1', label: 'Orquestrador distribuiu 4 tarefas', meta: '#01' },
      { id: 'g2', label: 'Pesquisador citou 4 fontes', meta: '#02' },
      { id: 'g3', label: 'Validador cruzou 9 pares', meta: '#03' },
      { id: 'g4', label: 'Ontólogo ligou 5 nós', meta: '#04' },
    ],
  },
  'p04.confianca': {
    kind: 'bars', max: 100, unit: '%',
    items: [
      { id: 'c1', label: 'Redução de emissões', value: 82, kind: 'validado', span: 's_emissoes' },
      { id: 'c2', label: 'Ganho de demanda TP', value: 74, kind: 'validado', span: 's_coletivo' },
      { id: 'c3', label: 'Adesão à bicicleta', value: 61, kind: 'inferido', span: 's_bicicleta' },
    ],
  },
  // ───────── Fase 05 · Application ─────────
  'p05.indicadores': {
    kind: 'bars', max: 100, unit: '%',
    items: [
      { id: 'k1', label: 'Viagens em TP', value: 37, kind: 'simulado' },
      { id: 'k2', label: 'Viagens a pé/bici', value: 22, kind: 'simulado', span: 's_bicicleta' },
      { id: 'k3', label: 'Redução de CO₂', value: 28, kind: 'simulado', span: 's_emissoes' },
      { id: 'k4', label: 'Satisfação com TP', value: 64, kind: 'inferido', span: 's_transporte' },
    ],
  },
  'p05.mapa': {
    kind: 'matrix', rows: ['Orla', 'Centro', 'Zona Noroeste'], cols: ['TP', 'Bici', 'CO₂'],
    values: [[2, 3, 2], [3, 2, 3], [1, 1, 1]], legend: ['baixo', 'alto impacto'],
  },
  'p05.simulador': {
    kind: 'lines', from: 2025, to: 2040, unit: 'kt CO₂',
    series: [{ id: 's0', label: 'Atual', values: [100, 101, 96, 92], tone: 'ink' }, { id: 's1', label: '+ faixa exclusiva', values: [100, 96, 86, 78], tone: 1, band: 5 }],
  },
  'p05.comparador': {
    kind: 'bars', max: 50, unit: 'kt evitadas',
    items: [{ id: 'x1', label: 'Cenário A', value: 0 }, { id: 'x2', label: 'Cenário B', value: 32 }, { id: 'x3', label: 'Cenário C', value: 48 }],
  },
  'p05.riscos': {
    kind: 'matrix', rows: ['Alto', 'Médio', 'Baixo'], cols: ['Rara', 'Possível', 'Provável'],
    values: [[1, 2, 3], [0, 2, 1], [0, 1, 0]], legend: ['nenhum', '3 riscos'],
  },
  'p05.relatorio': {
    kind: 'list',
    items: [
      { id: 'w1', label: '1. Contexto e problema', meta: '2 p.' },
      { id: 'w2', label: '2. Modelo e cenários', meta: '4 p.', kind: 'simulado' },
      { id: 'w3', label: '3. Evidências', meta: '3 p.', kind: 'validado' },
      { id: 'w4', label: '4. Riscos e recomendações', meta: '2 p.' },
    ],
  },
  // ───────── Fase 06 · Plenary ─────────
  'p06.sumario': {
    kind: 'list',
    items: [
      { id: 'u1', label: 'Cenário C evita 48 kt de CO₂', meta: 'Achado 1', kind: 'simulado', span: 's_emissoes' },
      { id: 'u2', label: 'TP sobe de 28% para 42%', meta: 'Achado 2', kind: 'simulado', span: 's_coletivo' },
      { id: 'u3', label: 'Tarifa é a maior alavanca', meta: 'Achado 3', kind: 'validado' },
    ],
  },
  'p06.narrativa': {
    kind: 'list',
    items: [
      { id: 'n1', label: 'Hoje: a cidade trava', meta: 'Cena 1', span: 's_transporte' },
      { id: 'n2', label: 'Por quê: o carro se reforça', meta: 'Cena 2' },
      { id: 'n3', label: 'E se: prioridade ao coletivo', meta: 'Cena 3', span: 's_coletivo' },
      { id: 'n4', label: '2040: menos CO₂', meta: 'Cena 4', span: 's_emissoes' },
    ],
  },
  'p06.cenarios_votacao': {
    kind: 'lines', from: 2025, to: 2040, unit: 'kt CO₂',
    series: [{ id: 'A', label: 'Rejeitar', values: [100, 110, 118, 124], tone: 'ink' }, { id: 'C', label: 'Aprovar', values: [100, 94, 83, 72], tone: 1, band: 9 }],
  },
  'p06.impacto_atores': {
    kind: 'matrix', rows: ['Cidadãos', 'Operadoras', 'Comércio', 'Ciclistas'], cols: ['A', 'B', 'C'],
    values: [[0, 2, 3], [1, 2, 2], [1, 1, 2], [0, 2, 3]], legend: ['perde', 'ganha'],
  },
  'p06.recomendacoes': {
    kind: 'list',
    items: [
      { id: 'c1', label: 'Aprovar com faixa exclusiva', meta: 'Prioridade 1', kind: 'validado', span: 's_coletivo' },
      { id: 'c2', label: 'Revisar tarifa em 2027', meta: 'Prioridade 2', kind: 'validado' },
      { id: 'c3', label: 'Expandir ciclovias da orla', meta: 'Prioridade 3', kind: 'inferido', span: 's_bicicleta' },
    ],
  },
  'p06.modo_plenario': {
    kind: 'list',
    items: [
      { id: 'd1', label: 'Abertura · o problema', meta: '1 min' },
      { id: 'd2', label: 'Cenários em votação', meta: '3 min', kind: 'simulado' },
      { id: 'd3', label: 'Recomendação', meta: '1 min', kind: 'validado' },
    ],
  },
};

/** Nº de elementos revelados para uma fração de progresso (0–1). Sempre ≥1 quando há progresso. */
export const revealCount = (n: number, fraction: number) => (fraction <= 0 ? 0 : Math.max(1, Math.ceil(n * Math.min(1, fraction))));

import { faseLabel, indexWorkflow, topoOrder, type WorkflowIndex } from './derive';
import type { Atividade, Fase, RegiaoId, Workflow } from './schema';

/**
 * Motor puro do workflow (sem React, sem XState). A máquina (machine.ts) só orquestra
 * o tempo; toda regra de dependência e acúmulo mora aqui e é testada em isolamento.
 */

export type PautaStatus = 'vazia' | 'entrando' | 'carregada';
export type ActivityStatus = 'pendente' | 'pronta' | 'executando' | 'concluida' | 'bloqueada' | 'erro';
export type PhaseStatus = 'bloqueada' | 'liberada' | 'executando' | 'concluida';
export type DeliverableStatus = 'oculto' | 'emergindo' | 'disponivel' | 'selecionado';
export type LogEvent = 'LOAD_PAUTA' | 'STEP' | 'RUN_PHASE' | 'ACTIVITY_DONE' | 'PHASE_DONE' | 'ADVANCE_PHASE' | 'ERROR' | 'RETRY' | 'RESET';

export interface LogEntry {
  seq: number;
  evento: LogEvent;
  fase?: string;
  atividade?: string;
  agente?: string;
  tecnica?: string;
  etapa?: { i: number; n: number; nome: string };
  entrada?: string;
  saida?: string;
  texto: string;
}

export interface View {
  phase: string;
  region: RegiaoId | null;
  deliverable: string | null;
}

export interface RunState {
  pauta: PautaStatus;
  /** Etapas concluídas por atividade. */
  feitas: Record<string, number>;
  /** Atividade com etapa em execução agora (no máximo uma). */
  running: string | null;
  /** Atividades em erro. */
  erros: string[];
  /** Falhas simuladas pendentes (demo de erro: ?falha=<atividade>). */
  falhas: string[];
  entregaveis: Record<string, Exclude<DeliverableStatus, 'selecionado'>>;
  log: LogEntry[];
  seq: number;
  view: View;
  history: View[];
}

export interface Model {
  wf: Workflow;
  ix: WorkflowIndex;
  order: Map<string, Atividade[]>;
}

export function createModel(wf: Workflow): Model {
  return { wf, ix: indexWorkflow(wf), order: new Map(wf.fases.map((f) => [f.id, topoOrder(f)])) };
}

export function initialState(m: Model, falhas: string[] = []): RunState {
  const first = m.wf.fases[0];
  return {
    pauta: 'vazia',
    feitas: Object.fromEntries(m.wf.fases.flatMap((f) => f.atividades.map((a) => [a.id, 0]))),
    running: null,
    erros: [],
    falhas: falhas.filter((f) => m.ix.atividade.has(f)),
    entregaveis: Object.fromEntries(m.wf.fases.flatMap((f) => f.entregaveis.map((e) => [e.id, 'oculto' as const]))),
    log: [],
    seq: 0,
    view: { phase: first?.id ?? '', region: null, deliverable: null },
    history: [],
  };
}

// ───────────────────────── Seletores ─────────────────────────

export const isDone = (m: Model, s: RunState, id: string) => (s.feitas[id] ?? 0) >= (m.ix.atividade.get(id)?.etapas.length ?? Infinity);

export function phaseDone(m: Model, s: RunState, faseId: string): boolean {
  const f = m.wf.fases.find((x) => x.id === faseId);
  return !!f && f.atividades.every((a) => isDone(m, s, a.id));
}

export function phaseStatus(m: Model, s: RunState, faseId: string): PhaseStatus {
  const i = m.wf.fases.findIndex((f) => f.id === faseId);
  const f = m.wf.fases[i];
  if (!f || s.pauta !== 'carregada') return 'bloqueada';
  const prev = m.wf.fases[i - 1];
  if (prev && !phaseDone(m, s, prev.id)) return 'bloqueada';
  if (phaseDone(m, s, faseId)) return 'concluida';
  if (f.atividades.some((a) => (s.feitas[a.id] ?? 0) > 0 || s.running === a.id)) return 'executando';
  return 'liberada';
}

const available = (s: RunState, id: string) => (id === 'pauta' ? s.pauta === 'carregada' : (s.entregaveis[id] ?? 'oculto') !== 'oculto');

/** O que falta para a atividade ficar pronta (nomes legíveis). Vazio = pronta. */
export function waitingFor(m: Model, s: RunState, id: string): string[] {
  const a = m.ix.atividade.get(id);
  const f = m.ix.faseDe.get(id);
  if (!a || !f) return [];
  const out: string[] = [];
  const st = phaseStatus(m, s, f.id);
  if (st === 'bloqueada') {
    const i = m.wf.fases.indexOf(f);
    const prev = m.wf.fases[i - 1];
    out.push(s.pauta !== 'carregada' ? 'Pauta' : prev ? `${faseLabel(prev)} · ${prev.nome}` : 'Pauta');
    return out;
  }
  for (const d of a.depende_de) {
    if (s.erros.includes(d)) out.push(`${m.ix.regiaoNome(d)} (erro)`);
    else if (!isDone(m, s, d)) out.push(m.ix.regiaoNome(d));
  }
  for (const c of a.consome) if (!available(s, c)) out.push(c === 'pauta' ? 'Pauta' : m.ix.entregavel.get(c)?.nome ?? c);
  return out;
}

/** Erro propaga: a atividade com erro e suas dependentes (transitivas, na fase) ficam bloqueadas. */
function blockedByError(m: Model, s: RunState, id: string, seen = new Set<string>()): boolean {
  if (seen.has(id)) return false;
  seen.add(id);
  const a = m.ix.atividade.get(id);
  return !!a && a.depende_de.some((d) => s.erros.includes(d) || blockedByError(m, s, d, seen));
}

export function activityStatus(m: Model, s: RunState, id: string): ActivityStatus {
  if (s.erros.includes(id)) return 'erro';
  if (isDone(m, s, id)) return 'concluida';
  if (s.running === id || (s.feitas[id] ?? 0) > 0) return 'executando';
  const f = m.ix.faseDe.get(id);
  if (!f || phaseStatus(m, s, f.id) === 'bloqueada' || blockedByError(m, s, id)) return 'bloqueada';
  return waitingFor(m, s, id).length === 0 ? 'pronta' : 'pendente';
}

/** Fase ativa: a primeira liberada e não concluída. */
export function activePhase(m: Model, s: RunState): Fase | undefined {
  return m.wf.fases.find((f) => {
    const st = phaseStatus(m, s, f.id);
    return st === 'liberada' || st === 'executando';
  });
}

/** Próxima atividade para STEP: a em andamento, senão a primeira pronta (topológica, A→F). */
export function nextActivity(m: Model, s: RunState): Atividade | undefined {
  const f = activePhase(m, s);
  if (!f) return undefined;
  const order = m.order.get(f.id) ?? [];
  const inProgress = order.find((a) => !s.erros.includes(a.id) && (s.feitas[a.id] ?? 0) > 0 && !isDone(m, s, a.id));
  return inProgress ?? order.find((a) => activityStatus(m, s, a.id) === 'pronta');
}

export const canStep = (m: Model, s: RunState) => s.pauta === 'carregada' && s.running === null && !!nextActivity(m, s);

/** Uma fase pode ser vista se não está bloqueada. */
export const canView = (m: Model, s: RunState, faseId: string) => phaseStatus(m, s, faseId) !== 'bloqueada';

export function canAdvance(m: Model, s: RunState): boolean {
  const i = m.wf.fases.findIndex((f) => f.id === s.view.phase);
  const next = m.wf.fases[i + 1];
  return s.running === null && phaseDone(m, s, s.view.phase) && !!next && canView(m, s, next.id);
}

export function progress(m: Model, s: RunState) {
  let total = 0;
  let feitas = 0;
  for (const f of m.wf.fases) for (const a of f.atividades) {
    total += a.tarefas;
    if (isDone(m, s, a.id)) feitas += a.tarefas;
  }
  return { feitas, total, pct: total ? Math.round((feitas / total) * 100) : 0 };
}

export function deliverableStatus(s: RunState, id: string): DeliverableStatus {
  const st = s.entregaveis[id] ?? 'oculto';
  return st !== 'oculto' && s.view.deliverable === id ? 'selecionado' : st;
}

// ───────────────────────── Transições ─────────────────────────

function log(s: RunState, e: Omit<LogEntry, 'seq'>): RunState {
  const seq = s.seq + 1;
  return { ...s, seq, log: [...s.log, { ...e, seq }] };
}

/** Promove `emergindo` → `disponivel` (o "voo" já ocorreu). */
const settle = (s: RunState): RunState =>
  Object.values(s.entregaveis).includes('emergindo')
    ? { ...s, entregaveis: Object.fromEntries(Object.entries(s.entregaveis).map(([k, v]) => [k, v === 'emergindo' ? 'disponivel' : v])) }
    : s;

export function loadPauta(m: Model, s: RunState): RunState {
  const p = m.wf.pauta;
  return log({ ...s, pauta: 'carregada' }, { evento: 'LOAD_PAUTA', texto: `Pauta ${p.id} carregada`, entrada: p.orgao, saida: p.titulo, fase: m.wf.fases[0]?.id });
}

export function describeIO(m: Model, a: Atividade) {
  const entrada = a.consome.length
    ? a.consome.map((c) => (c === 'pauta' ? `Pauta ${m.wf.pauta.id}` : m.ix.entregavel.get(c)?.nome ?? c)).join(', ')
    : a.depende_de.map((d) => m.ix.regiaoNome(d)).join(', ') || '—';
  const saida = m.ix.saidas(a.id).map((e) => e.nome).join(', ') || m.ix.regiaoNome(a.id);
  return { entrada, saida };
}

/** STEP: inicia a próxima etapa (vai a `executando`). A conclusão vem em finishEtapa. */
export function startEtapa(m: Model, s0: RunState): RunState {
  const s = settle(s0);
  const a = canStep(m, s) ? nextActivity(m, s) : undefined;
  if (!a) return s;
  const f = m.ix.faseDe.get(a.id);
  const i = (s.feitas[a.id] ?? 0) + 1;
  const nome = a.etapas[i - 1] ?? '';
  const view = f && s.view.phase !== f.id ? { ...s.view, phase: f.id } : s.view;
  return log(
    { ...s, running: a.id, view },
    { evento: 'STEP', fase: f?.id, atividade: a.id, agente: m.wf.agentes[a.agente]?.nome ?? a.agente, tecnica: a.tecnica, etapa: { i, n: a.etapas.length, nome }, ...describeIO(m, a), texto: nome },
  );
}

/** Fim do tempo da etapa: acumula, produz entregáveis e libera a fase seguinte. Nunca remove resultados. */
export function finishEtapa(m: Model, s: RunState): RunState {
  const id = s.running;
  const a = id ? m.ix.atividade.get(id) : undefined;
  if (!id || !a) return s;
  const f = m.ix.faseDe.get(id);
  const agente = m.wf.agentes[a.agente]?.nome ?? a.agente;

  if (s.falhas.includes(id)) {
    return log(
      { ...s, running: null, falhas: s.falhas.filter((x) => x !== id), erros: [...s.erros, id] },
      { evento: 'ERROR', fase: f?.id, atividade: id, agente, tecnica: a.tecnica, texto: `Falha em ${m.ix.regiaoNome(id)}` },
    );
  }

  let next: RunState = { ...s, running: null, feitas: { ...s.feitas, [id]: (s.feitas[id] ?? 0) + 1 } };
  if (!isDone(m, next, id)) return next;

  next = log(next, { evento: 'ACTIVITY_DONE', fase: f?.id, atividade: id, agente, tecnica: a.tecnica, ...describeIO(m, a), texto: `${m.ix.regiaoNome(id)} concluída` });
  for (const e of f?.entregaveis ?? []) {
    if (next.entregaveis[e.id] === 'oculto' && e.produzido_por.every((p) => isDone(m, next, p))) {
      next = { ...next, entregaveis: { ...next.entregaveis, [e.id]: 'emergindo' } };
      next = log(next, { evento: 'ACTIVITY_DONE', fase: f?.id, atividade: id, saida: e.nome, texto: `Entregável ${e.nome} disponível` });
    }
  }
  if (f && phaseDone(m, next, f.id)) {
    const lib = f.libera ? m.wf.fases.find((x) => x.id === f.libera) : undefined;
    next = log(next, { evento: 'PHASE_DONE', fase: f.id, texto: lib ? `${faseLabel(f)} concluída · ${faseLabel(lib)} liberada` : `${faseLabel(f)} concluída · workflow completo` });
  }
  return next;
}

export function retry(m: Model, s: RunState, id: string): RunState {
  if (!s.erros.includes(id)) return s;
  return log({ ...s, erros: s.erros.filter((x) => x !== id) }, { evento: 'RETRY', atividade: id, fase: m.ix.faseDe.get(id)?.id, texto: `Nova tentativa: ${m.ix.regiaoNome(id)}` });
}

// ───────────────────────── Visão (não altera o workflow) ─────────────────────────

const pushView = (s: RunState, view: View): RunState =>
  view.phase === s.view.phase && view.region === s.view.region && view.deliverable === s.view.deliverable
    ? s
    : { ...s, view, history: [...s.history, s.view].slice(-30) };

export function advancePhase(m: Model, s: RunState): RunState {
  if (!canAdvance(m, s)) return s;
  const i = m.wf.fases.findIndex((f) => f.id === s.view.phase);
  const next = m.wf.fases[i + 1];
  if (!next) return s;
  return log(pushView(settle(s), { phase: next.id, region: null, deliverable: null }), { evento: 'ADVANCE_PHASE', fase: next.id, texto: `Visão: ${faseLabel(next)} · ${next.nome}` });
}

export function selectPhase(m: Model, s: RunState, faseId: string): RunState {
  if (!canView(m, s, faseId) && faseId !== m.wf.fases[0]?.id) return s;
  return pushView(s, { phase: faseId, region: null, deliverable: null });
}

export function selectRegion(s: RunState, region: RegiaoId | null): RunState {
  return pushView(s, { ...s.view, region: s.view.region === region ? null : region });
}

export function selectDeliverable(m: Model, s: RunState, id: string | null): RunState {
  if (id === null) return pushView(s, { ...s.view, deliverable: null });
  if ((s.entregaveis[id] ?? 'oculto') === 'oculto') return s;
  const f = m.ix.faseDoEntregavel.get(id);
  return pushView(s, { phase: f?.id ?? s.view.phase, region: null, deliverable: s.view.deliverable === id ? null : id });
}

export function viewBack(s: RunState): RunState {
  const prev = s.history[s.history.length - 1];
  return prev ? { ...s, view: prev, history: s.history.slice(0, -1) } : s;
}

// ───────────────────────── Ação primária ─────────────────────────

export type PrimaryAction =
  | { type: 'LOAD_PAUTA'; label: string; disabled?: false }
  | { type: 'STEP'; label: string; disabled?: false }
  | { type: 'ADVANCE_PHASE'; label: string; disabled?: false }
  | { type: 'NONE'; label: string; disabled: true; loading?: boolean };

/** "Avançar etapa" é a única primária da tela; o rótulo e o evento seguem o estado. */
export function primaryAction(m: Model, s: RunState): PrimaryAction {
  if (s.pauta === 'vazia') return { type: 'LOAD_PAUTA', label: 'Carregar pauta' };
  if (s.pauta === 'entrando') return { type: 'NONE', label: 'Carregando pauta…', disabled: true, loading: true };
  if (s.running) return { type: 'NONE', label: 'Processando…', disabled: true, loading: true };
  if (canAdvance(m, s)) {
    const i = m.wf.fases.findIndex((f) => f.id === s.view.phase);
    const next = m.wf.fases[i + 1];
    return { type: 'ADVANCE_PHASE', label: next ? `Ir para ${faseLabel(next)}` : 'Avançar fase' };
  }
  if (canStep(m, s)) return { type: 'STEP', label: 'Avançar etapa' };
  if (s.erros.length) return { type: 'NONE', label: 'Aguardando nova tentativa', disabled: true };
  return { type: 'NONE', label: 'Workflow concluído', disabled: true };
}

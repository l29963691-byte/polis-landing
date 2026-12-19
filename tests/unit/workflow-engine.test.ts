import { describe, expect, it, vi } from 'vitest';
import { createActor } from 'xstate';
import raw from '@/workflow/polis.workflow.yaml?raw';
import { parseWorkflow, type Workflow } from '@/workflow/schema';
import { counters, topoOrder } from '@/workflow/derive';
import * as E from '@/workflow/engine';
import { workspaceMachine } from '@/workflow/machine';

const parsed = parseWorkflow(raw);
if (!parsed.ok) throw new Error(JSON.stringify(parsed.errors));
const wf: Workflow = parsed.workflow;
const m = E.createModel(wf);

/** Executa um STEP completo (início + fim da etapa). */
const step = (s: E.RunState) => E.finishEtapa(m, E.startEtapa(m, s));
const loaded = () => E.loadPauta(m, E.initialState(m));

function runPhase(s: E.RunState, faseId: string) {
  let x = s;
  for (let i = 0; i < 100 && !E.phaseDone(m, x, faseId); i++) x = step(x);
  return x;
}

describe('schema (zod)', () => {
  it('aceita o YAML do repositório', () => expect(parsed.ok).toBe(true));
  it('falha com o caminho do campo inválido', () => {
    const bad = raw.replace('tarefas: 2, duracao_ms: 2400, viz: DocumentExtraction', 'tarefas: -1, duracao_ms: 2400, viz: DocumentExtraction');
    const r = parseWorkflow(bad);
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.errors.map((e) => e.path)).toContain('fases.0.atividades.0.tarefas');
  });
  it('rejeita consome de fase posterior', () => {
    const bad = raw.replace('consome: [p01.d1, p01.d2]', 'consome: [p03.d1]');
    const r = parseWorkflow(bad);
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.errors[0]?.path).toBe('fases.1.atividades.0.consome.0');
  });
  it('rejeita destaque que não existe no parágrafo', () => {
    const r = parseWorkflow(raw.replace('texto: "emissões de carbono"', 'texto: "emissões de metano"'));
    expect(r.ok).toBe(false);
  });
  it('YAML malformado vira erro, não exceção', () => expect(parseWorkflow('a: [').ok).toBe(false));
});

describe('derive', () => {
  it('contadores vêm do YAML', () => expect(counters(wf)).toEqual({ fases: 6, atividades: 36, tarefas: 48, entregaveis: 12 }));
  it('ordem topológica respeita depende_de e desempata A→F', () => {
    const ids = topoOrder(wf.fases[0]!).map((a) => a.regiao).join('');
    expect(ids).toBe('ABCDEF');
    for (const f of wf.fases) {
      const pos = new Map(topoOrder(f).map((a, i) => [a.id, i]));
      for (const a of f.atividades) for (const d of a.depende_de) expect(pos.get(d)!).toBeLessThan(pos.get(a.id)!);
    }
  });
});

describe('engine', () => {
  it('antes da pauta tudo está bloqueado e nada executa', () => {
    const s = E.initialState(m);
    expect(E.canStep(m, s)).toBe(false);
    expect(E.phaseStatus(m, s, 'p01')).toBe('bloqueada');
    expect(E.primaryAction(m, s).type).toBe('LOAD_PAUTA');
  });

  it('só a atividade sem dependências fica pronta; o motivo do bloqueio é visível', () => {
    const s = loaded();
    expect(E.activityStatus(m, s, 'p01.diagnostico')).toBe('pronta');
    expect(E.activityStatus(m, s, 'p01.iceberg')).toBe('pendente');
    expect(E.waitingFor(m, s, 'p01.iceberg')).toEqual(['Diagnóstico']);
    expect(E.activityStatus(m, s, 'p02.fronteira')).toBe('bloqueada');
  });

  it('STEP avança exatamente uma etapa', () => {
    const s0 = loaded();
    const s1 = E.startEtapa(m, s0);
    expect(s1.running).toBe('p01.diagnostico');
    expect(E.activityStatus(m, s1, 'p01.diagnostico')).toBe('executando');
    const s2 = E.finishEtapa(m, s1);
    expect(s2.feitas['p01.diagnostico']).toBe(1);
    expect(s2.log.filter((l) => l.evento === 'STEP')).toHaveLength(1);
    // Em andamento: o próximo STEP continua a mesma atividade.
    expect(E.nextActivity(m, s2)?.id).toBe('p01.diagnostico');
  });

  it('fase concluída libera a próxima e produz entregáveis', () => {
    const s = runPhase(loaded(), 'p01');
    expect(E.phaseStatus(m, s, 'p01')).toBe('concluida');
    expect(E.phaseStatus(m, s, 'p02')).toBe('liberada');
    expect(s.entregaveis['p01.d1']).not.toBe('oculto');
    expect(s.entregaveis['p01.d2']).not.toBe('oculto');
    expect(s.log.some((l) => l.evento === 'PHASE_DONE' && l.fase === 'p01')).toBe(true);
    expect(E.primaryAction(m, s).type).toBe('ADVANCE_PHASE');
  });

  it('consome entre fases: sem o entregável, a atividade não fica pronta', () => {
    const s = runPhase(loaded(), 'p01');
    const semD2 = { ...s, entregaveis: { ...s.entregaveis, 'p01.d2': 'oculto' as const } };
    expect(E.activityStatus(m, semD2, 'p02.fronteira')).toBe('pendente');
    expect(E.waitingFor(m, semD2, 'p02.fronteira')).toEqual(['Mapa de Atores e Relações Causais']);
    expect(E.activityStatus(m, s, 'p02.fronteira')).toBe('pronta');
  });

  it('acúmulo: o workflow completo nunca remove entregáveis e chega a 100%', () => {
    let s = loaded();
    let visiveis = 0;
    for (let i = 0; i < 400 && E.canStep(m, s); i++) {
      s = step(s);
      const n = Object.values(s.entregaveis).filter((v) => v !== 'oculto').length;
      expect(n).toBeGreaterThanOrEqual(visiveis);
      visiveis = n;
    }
    expect(visiveis).toBe(12);
    expect(E.progress(m, s)).toEqual({ feitas: 48, total: 48, pct: 100 });
    expect(E.primaryAction(m, s).label).toMatch(/Ir para|concluído/);
  });

  it('VIEW_BACK só muda a visão', () => {
    const s = runPhase(loaded(), 'p01');
    const a = E.selectRegion(s, 'C');
    const b = E.viewBack(a);
    expect(b.view.region).toBeNull();
    expect(b.feitas).toEqual(a.feitas);
    expect(b.entregaveis).toEqual(a.entregaveis);
  });

  it('erro bloqueia só a atividade e as dependentes; RETRY recupera', () => {
    let s = E.loadPauta(m, E.initialState(m, ['p01.ontologia']));
    for (let i = 0; i < 20 && !s.erros.length; i++) s = step(s);
    expect(E.activityStatus(m, s, 'p01.ontologia')).toBe('erro');
    expect(E.activityStatus(m, s, 'p01.relacoes')).toBe('bloqueada');
    expect(E.activityStatus(m, s, 'p01.iceberg')).not.toBe('bloqueada');
    s = E.retry(m, s, 'p01.ontologia');
    expect(E.activityStatus(m, s, 'p01.ontologia')).toBe('pronta');
  });
});

describe('machine (XState)', () => {
  it('cada evento gera uma operação; SET_SPEED não reinicia', async () => {
    vi.useFakeTimers();
    const actor = createActor(workspaceMachine, { input: { model: m, speed: 1 } }).start();
    actor.send({ type: 'LOAD_PAUTA' });
    expect(actor.getSnapshot().value).toBe('entrando');
    await vi.advanceTimersByTimeAsync(1000);
    expect(actor.getSnapshot().context.pauta).toBe('carregada');
    actor.send({ type: 'STEP' });
    expect(actor.getSnapshot().value).toBe('executando');
    actor.send({ type: 'SET_SPEED', speed: 2 });
    await vi.advanceTimersByTimeAsync(2000);
    const c = actor.getSnapshot().context;
    expect(actor.getSnapshot().value).toBe('ocioso');
    expect(c.feitas['p01.diagnostico']).toBe(1);
    expect(c.speed).toBe(2);
    actor.send({ type: 'RUN_PHASE' });
    await vi.advanceTimersByTimeAsync(60_000);
    expect(E.phaseDone(m, actor.getSnapshot().context, 'p01')).toBe(true);
    expect(actor.getSnapshot().context.auto).toBe(false);
    expect(E.phaseStatus(m, actor.getSnapshot().context, 'p02')).toBe('liberada');
    expect(actor.getSnapshot().context.feitas['p02.fronteira']).toBe(0);
    actor.send({ type: 'RESET' });
    expect(actor.getSnapshot().context.pauta).toBe('vazia');
    actor.stop();
    vi.useRealTimers();
  });
});

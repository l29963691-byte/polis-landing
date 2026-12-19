import type { Atividade, Fase, Workflow } from './schema';

/** Contadores derivados do YAML (CLAUDE.md §2.4). Nunca digitar estes números. */
export function counters(wf: Workflow) {
  const atividades = wf.fases.flatMap((f) => f.atividades);
  return {
    fases: wf.fases.length,
    atividades: atividades.length,
    tarefas: atividades.reduce((s, a) => s + a.tarefas, 0),
    entregaveis: wf.fases.reduce((s, f) => s + f.entregaveis.length, 0),
  };
}

/** Ordem topológica da fase; desempate pela região A→F (CLAUDE.md §5). */
export function topoOrder(fase: Fase): Atividade[] {
  const done = new Set<string>();
  const out: Atividade[] = [];
  const pending = [...fase.atividades].sort((a, b) => a.regiao.localeCompare(b.regiao));
  while (pending.length) {
    const i = pending.findIndex((a) => a.depende_de.every((d) => done.has(d)));
    if (i < 0) break; // ciclo: o schema já rejeita
    const [a] = pending.splice(i, 1);
    if (!a) break;
    out.push(a);
    done.add(a.id);
  }
  return out;
}

/** Índices auxiliares: atividade → fase, entregável → fase, nomes legíveis. */
export function indexWorkflow(wf: Workflow) {
  const atividade = new Map<string, Atividade>();
  const faseDe = new Map<string, Fase>();
  const entregavel = new Map<string, Workflow['fases'][number]['entregaveis'][number]>();
  const faseDoEntregavel = new Map<string, Fase>();
  for (const f of wf.fases) {
    for (const a of f.atividades) { atividade.set(a.id, a); faseDe.set(a.id, f); }
    for (const e of f.entregaveis) { entregavel.set(e.id, e); faseDoEntregavel.set(e.id, f); }
  }
  /** Entregáveis para os quais a atividade contribui. */
  const saidas = (id: string) => (faseDe.get(id)?.entregaveis ?? []).filter((e) => e.produzido_por.includes(id));
  const regiaoNome = (id: string) => {
    const a = atividade.get(id);
    const f = faseDe.get(id);
    return a && f ? f.regioes[a.regiao].nome : id;
  };
  return { atividade, faseDe, entregavel, faseDoEntregavel, saidas, regiaoNome };
}

export type WorkflowIndex = ReturnType<typeof indexWorkflow>;

/** "Fase 01". */
export const faseLabel = (f: Pick<Fase, 'ordem'>) => `Fase ${String(f.ordem).padStart(2, '0')}`;

import { load } from 'js-yaml';
import { z } from 'zod';

/** Schema do `polis.workflow.yaml` (CLAUDE.md §5). Validado no boot; falha = tela de erro com o caminho. */

const REGIOES = ['A', 'B', 'C', 'D', 'E', 'F'] as const;
export type RegiaoId = (typeof REGIOES)[number];
export const REGIAO_IDS: readonly RegiaoId[] = REGIOES;

const evidencia = z.enum(['extraido', 'inferido', 'simulado', 'validado']);
export type EvidenceKind = z.infer<typeof evidencia>;

const dataIso = z.union([z.string(), z.date()]).transform((v) => (typeof v === 'string' ? v : v.toISOString().slice(0, 10)));

const paragrafo = z.object({ id: z.string(), rotulo: z.string(), texto: z.string().min(1) });
const destaque = z.object({ id: z.string(), paragrafo: z.string(), texto: z.string().min(1), tipo: evidencia });

const regiao = z.object({ nome: z.string().min(1), pergunta: z.string().min(1), modo: z.literal('preview').optional() });

const atividade = z.object({
  id: z.string(),
  regiao: z.enum(REGIOES),
  agente: z.string(),
  tecnica: z.string().min(1),
  depende_de: z.array(z.string()),
  consome: z.array(z.string()),
  tarefas: z.number().int().positive(),
  duracao_ms: z.number().int().positive(),
  viz: z.string(),
  motion: z.string(),
  trechos: z.array(z.string()).optional(),
  etapas: z.array(z.string().min(1)).min(1),
  modo: z.literal('preview').optional(),
});

const entregavel = z.object({ id: z.string(), nome: z.string().min(1), tipo: evidencia, produzido_por: z.array(z.string()).min(1) });

const fase = z.object({
  id: z.string(),
  ordem: z.number().int().positive(),
  nome: z.string().min(1),
  subtitulo: z.string(),
  objetivo: z.string(),
  libera: z.string().nullable(),
  regioes: z.object({ A: regiao, B: regiao, C: regiao, D: regiao, E: regiao, F: regiao }),
  atividades: z.array(atividade).length(6),
  entregaveis: z.array(entregavel).min(1),
});

export const workflowSchema = z
  .object({
    version: z.literal(1),
    meta: z.object({ id: z.string(), nome: z.string(), descricao: z.string() }),
    pauta: z.object({
      id: z.string(),
      orgao: z.string(),
      data: dataIso,
      titulo: z.string().min(1),
      paragrafos: z.array(paragrafo).min(1),
      destaques: z.array(destaque).default([]),
    }),
    evidencias: z.record(evidencia, z.object({ rotulo: z.string() })),
    agentes: z.record(z.string(), z.object({ nome: z.string(), papel: z.string() })),
    fases: z.array(fase).min(1),
    apresentacao: z.object({ run_mode_padrao: z.string(), velocidade_padrao: z.number().positive() }).passthrough(),
  })
  .superRefine((wf, ctx) => {
    const paras = new Map(wf.pauta.paragrafos.map((p) => [p.id, p.texto]));
    // Destaques: texto existe no parágrafo e não se sobrepõe a outro.
    const ranges = new Map<string, [number, number][]>();
    wf.pauta.destaques.forEach((d, i) => {
      const txt = paras.get(d.paragrafo);
      const at = txt?.indexOf(d.texto) ?? -1;
      if (at < 0) return ctx.addIssue({ code: 'custom', path: ['pauta', 'destaques', i, 'texto'], message: `"${d.texto}" não existe em ${d.paragrafo}` });
      const list = ranges.get(d.paragrafo) ?? [];
      if (list.some(([a, b]) => at < b && a < at + d.texto.length)) ctx.addIssue({ code: 'custom', path: ['pauta', 'destaques', i], message: 'destaque sobreposto' });
      list.push([at, at + d.texto.length]);
      ranges.set(d.paragrafo, list);
    });

    const produzidos = new Set<string>(['pauta']);
    wf.fases.forEach((f, fi) => {
      const ids = new Set(f.atividades.map((a) => a.id));
      const regioes = f.atividades.map((a) => a.regiao).sort().join('');
      if (regioes !== 'ABCDEF') ctx.addIssue({ code: 'custom', path: ['fases', fi, 'atividades'], message: 'cada região A–F precisa de exatamente uma atividade' });
      f.atividades.forEach((a, ai) => {
        const base = ['fases', fi, 'atividades', ai];
        if (!(a.agente in wf.agentes)) ctx.addIssue({ code: 'custom', path: [...base, 'agente'], message: `agente desconhecido: ${a.agente}` });
        a.depende_de.forEach((d, di) => {
          if (!ids.has(d)) ctx.addIssue({ code: 'custom', path: [...base, 'depende_de', di], message: `dependência fora da fase: ${d}` });
        });
        a.consome.forEach((c, ci) => {
          if (!produzidos.has(c)) ctx.addIssue({ code: 'custom', path: [...base, 'consome', ci], message: `entregável inexistente ou de fase posterior: ${c}` });
        });
        a.trechos?.forEach((t, ti) => {
          if (!paras.has(t)) ctx.addIssue({ code: 'custom', path: [...base, 'trechos', ti], message: `parágrafo inexistente: ${t}` });
        });
      });
      f.entregaveis.forEach((e, ei) => {
        e.produzido_por.forEach((p, pi) => {
          if (!ids.has(p)) ctx.addIssue({ code: 'custom', path: ['fases', fi, 'entregaveis', ei, 'produzido_por', pi], message: `atividade inexistente: ${p}` });
        });
      });
      if (hasCycle(f.atividades)) ctx.addIssue({ code: 'custom', path: ['fases', fi, 'atividades'], message: 'ciclo em depende_de' });
      f.entregaveis.forEach((e) => produzidos.add(e.id));
      const next = wf.fases[fi + 1];
      if (f.libera !== (next?.id ?? null)) ctx.addIssue({ code: 'custom', path: ['fases', fi, 'libera'], message: `libera deve ser ${next?.id ?? 'null'}` });
    });
  });

function hasCycle(atvs: { id: string; depende_de: string[] }[]): boolean {
  const deps = new Map(atvs.map((a) => [a.id, a.depende_de]));
  const state = new Map<string, 1 | 2>();
  const visit = (id: string): boolean => {
    if (state.get(id) === 2) return false;
    if (state.get(id) === 1) return true;
    state.set(id, 1);
    const cyc = (deps.get(id) ?? []).some(visit);
    state.set(id, 2);
    return cyc;
  };
  return atvs.some((a) => visit(a.id));
}

export type Workflow = z.infer<typeof workflowSchema>;
export type Fase = Workflow['fases'][number];
export type Atividade = Fase['atividades'][number];
export type Entregavel = Fase['entregaveis'][number];
export type Destaque = Workflow['pauta']['destaques'][number];

export type ParseResult = { ok: true; workflow: Workflow } | { ok: false; errors: { path: string; message: string }[] };

/** YAML cru → Workflow validado. Nunca lança: devolve os caminhos inválidos. */
export function parseWorkflow(raw: string): ParseResult {
  let data: unknown;
  try {
    data = load(raw);
  } catch (e) {
    return { ok: false, errors: [{ path: '(yaml)', message: e instanceof Error ? e.message : String(e) }] };
  }
  const r = workflowSchema.safeParse(data);
  if (r.success) return { ok: true, workflow: r.data };
  return { ok: false, errors: r.error.issues.map((i) => ({ path: i.path.join('.') || '(raiz)', message: i.message })) };
}

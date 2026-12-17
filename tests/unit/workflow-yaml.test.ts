import { describe, expect, it } from 'vitest';
import { load } from 'js-yaml';
import raw from '@/workflow/polis.workflow.yaml?raw';

interface Atividade { id: string; tarefas: number; depende_de: string[]; regiao: string }
interface Fase { id: string; atividades: Atividade[]; entregaveis: { id: string; produzido_por: string[] }[] }

const doc = load(raw) as { fases: Fase[] };
const atividades = doc.fases.flatMap((f) => f.atividades);

describe('polis.workflow.yaml', () => {
  it('6 fases · 36 atividades · 48 tarefas · 12 entregáveis', () => {
    expect(doc.fases).toHaveLength(6);
    expect(atividades).toHaveLength(36);
    expect(atividades.reduce((a, x) => a + x.tarefas, 0)).toBe(48);
    expect(doc.fases.flatMap((f) => f.entregaveis)).toHaveLength(12);
  });
  it('cada fase tem regiões A–F e dependências internas válidas', () => {
    for (const f of doc.fases) {
      expect(f.atividades.map((a) => a.regiao).sort().join('')).toBe('ABCDEF');
      const ids = new Set(f.atividades.map((a) => a.id));
      for (const a of f.atividades) for (const d of a.depende_de) expect(ids.has(d)).toBe(true);
      for (const e of f.entregaveis) for (const p of e.produzido_por) expect(ids.has(p)).toBe(true);
    }
  });
});

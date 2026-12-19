import { Chip } from '@/design-system/primitives/Chip';
import { faseLabel } from '@/workflow/derive';
import * as E from '@/workflow/engine';
import { useWorkspace } from './context';

/** SectionIntro compacto: fase vista + técnica/agente/etapa da região selecionada ou da atividade em foco. */
export function TechniqueHeader() {
  const { c, m } = useWorkspace();
  const fase = m.wf.fases.find((f) => f.id === c.view.phase);
  if (!fase) return null;
  const sel = c.view.region ? fase.atividades.find((a) => a.regiao === c.view.region) : undefined;
  const focus = sel ?? (c.running ? m.ix.atividade.get(c.running) : undefined) ?? (E.activePhase(m, c)?.id === fase.id ? E.nextActivity(m, c) : undefined);
  const st = E.phaseStatus(m, c, fase.id);
  const feitas = focus ? c.feitas[focus.id] ?? 0 : 0;
  const n = focus?.etapas.length ?? 0;
  const i = focus && c.running === focus.id ? feitas + 1 : Math.max(1, feitas);

  return (
    <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
      <div className="min-w-0">
        <p className="text-label font-[var(--weight-title)] text-muted">{`${faseLabel(fase)} · ${fase.subtitulo}`}</p>
        <h2 className="truncate text-title text-text">{fase.nome}</h2>
        <p className="line-clamp-1 text-cta text-muted" title={fase.objetivo}>{fase.objetivo}</p>
      </div>
      {focus && st !== 'bloqueada' ? (
        <dl className="flex min-w-0 flex-wrap items-center gap-2 lg:justify-end" aria-label="Técnica em foco">
          <dt className="sr-only">Técnica</dt>
          <dd className="min-w-0"><Chip tone="field" title={focus.tecnica} className="max-w-72">{focus.tecnica}</Chip></dd>
          <dt className="sr-only">Agente</dt>
          <dd><Chip>{m.wf.agentes[focus.agente]?.nome ?? focus.agente}</Chip></dd>
          <dt className="sr-only">Etapa</dt>
          <dd><Chip tone="action">{E.isDone(m, c, focus.id) ? `${n}/${n} etapas` : `Etapa ${i}/${n} · ${focus.etapas[i - 1] ?? ''}`}</Chip></dd>
        </dl>
      ) : null}
    </div>
  );
}

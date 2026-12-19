import { Activity } from 'lucide-react';
import { cn } from '@/lib/cn';
import type { LogEntry, LogEvent } from '@/workflow/engine';
import { useWorkspace } from '@/workspace/context';

const EVENT_LABEL: Record<LogEvent, string> = {
  LOAD_PAUTA: 'Pauta', STEP: 'Etapa', RUN_PHASE: 'Auto', ACTIVITY_DONE: 'Concluída', PHASE_DONE: 'Fase',
  ADVANCE_PHASE: 'Visão', ERROR: 'Erro', RETRY: 'Retry', RESET: 'Reset',
};

function Row({ l }: { l: LogEntry }) {
  return (
    <li className="flex gap-3 border-b border-line py-2.5 last:border-b-0" data-event={l.evento}>
      <span className="tabular w-7 shrink-0 text-label text-muted">{`#${String(l.seq).padStart(2, '0')}`}</span>
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="flex min-w-0 items-center gap-2">
          <span className={cn('inline-flex h-5 shrink-0 items-center rounded-pill px-2 text-label font-[var(--weight-title)]', l.evento === 'ERROR' ? 'bg-ink text-bg' : l.evento === 'PHASE_DONE' || l.evento === 'ACTIVITY_DONE' ? 'bg-action text-on-action' : 'bg-field text-text')}>
            {EVENT_LABEL[l.evento]}
          </span>
          <span className="truncate text-cta text-text" title={l.texto}>
            {l.etapa ? `${l.etapa.i}/${l.etapa.n} · ${l.texto}` : l.texto}
          </span>
        </span>
        {l.agente && <span className="truncate text-label text-muted" title={l.tecnica}>{`${l.agente} · ${l.tecnica ?? ''}`}</span>}
        {l.entrada && l.saida && <span className="truncate text-label text-muted" title={`${l.entrada} → ${l.saida}`}>{`${l.entrada} → ${l.saida}`}</span>}
      </span>
    </li>
  );
}

/** Trilha de operações: cada clique = uma linha (agente · técnica · entrada → saída). Mais recente primeiro. */
export function OperationLog() {
  const { c } = useWorkspace();
  const rows = [...c.log].reverse();
  return (
    <section aria-labelledby="log-title" className="flex min-h-0 flex-col gap-3">
      <h2 id="log-title" className="flex items-center gap-2 text-body font-[var(--weight-title)] text-text">
        <Activity aria-hidden className="size-4 text-muted" />
        <span>Operações</span>
        <span className="tabular text-muted" data-testid="log-count">{`(${c.log.length})`}</span>
      </h2>
      {rows.length ? (
        <ol aria-label="Operações dos agentes" className="flex flex-col">{rows.map((l) => <Row key={l.seq} l={l} />)}</ol>
      ) : (
        <p className="text-cta text-muted">Nenhuma operação ainda.</p>
      )}
    </section>
  );
}

import { Check, Lock } from 'lucide-react';
import { cn } from '@/lib/cn';
import { faseLabel } from '@/workflow/derive';
import * as E from '@/workflow/engine';
import { useWorkspace } from './context';

/**
 * Stepper das 6 fases. Fase vista = aria-current="step". Bloqueada = aria-disabled + motivo.
 * Variante `compact` (<1280) mostra só o número da fase.
 */
export function PipelineStepper({ className }: { className?: string }) {
  const { c, m, send } = useWorkspace();
  return (
    <nav aria-label="Fases do workflow" className={cn('min-w-0', className)}>
      <ol className="flex items-center gap-1">
        {m.wf.fases.map((f, i) => {
          const st = E.phaseStatus(m, c, f.id);
          const current = c.view.phase === f.id;
          const locked = st === 'bloqueada';
          const reason = `motivo-${f.id}`;
          return (
            <li key={f.id} className="flex min-w-0 items-center gap-1">
              {i > 0 && <span aria-hidden className={cn('hidden h-px w-3 shrink-0 xl:block', st === 'bloqueada' ? 'bg-line' : 'bg-action')} />}
              <button
                type="button"
                aria-current={current ? 'step' : undefined}
                aria-disabled={locked || undefined}
                aria-describedby={locked ? reason : undefined}
                onClick={() => !locked && send({ type: 'SELECT_PHASE', id: f.id })}
                title={`${faseLabel(f)} · ${f.nome}`}
                className={cn(
                  'relative flex h-9 min-w-9 items-center gap-1.5 rounded-pill px-1 text-label font-[var(--weight-title)] transition-colors duration-[var(--dur-fast)]',
                  current ? 'xl:pr-3' : '2xl:pr-3',
                  current ? 'bg-action-soft text-action' : 'text-muted hover:bg-field hover:text-text',
                  locked && 'cursor-not-allowed hover:bg-transparent hover:text-muted',
                )}
              >
                <span
                  aria-hidden
                  className={cn(
                    'tabular flex size-7 shrink-0 items-center justify-center rounded-pill',
                    st === 'concluida' && 'bg-action text-on-action',
                    st === 'executando' && 'border-2 border-action text-action',
                    st === 'liberada' && 'border border-action text-action',
                    locked && 'border border-dashed border-gray text-muted',
                  )}
                >
                  {st === 'concluida' ? <Check className="size-3.5" /> : locked ? <Lock className="size-3" /> : String(f.ordem).padStart(2, '0')}
                </span>
                <span className={cn('hidden max-w-36 truncate', current ? 'xl:inline' : '2xl:inline')}>{f.nome}</span>
                <span className="sr-only">{`${faseLabel(f)}: ${f.nome}, ${st}`}</span>
              </button>
              {locked && <span id={reason} className="sr-only">{`Aguardando: ${E.waitingFor(m, c, f.atividades[0]?.id ?? '').join(', ')}`}</span>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

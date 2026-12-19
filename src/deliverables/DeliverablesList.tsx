import { motion } from 'motion/react';
import { ChevronRight, Package } from 'lucide-react';
import { EvidenceTag } from '@/design-system/primitives/EvidenceTag';
import { dur, ease } from '@/design-system/tokens';
import { cn } from '@/lib/cn';
import { faseLabel } from '@/workflow/derive';
import * as E from '@/workflow/engine';
import type { Entregavel, Fase } from '@/workflow/schema';
import { useWorkspace } from '@/workspace/context';

/** LinkListItem do entregável: emergindo (entra + pulso) · disponível · selecionado. */
export function DeliverableCard({ e, fase, status, onSelect }: { e: Entregavel; fase: Fase; status: E.DeliverableStatus; onSelect: () => void }) {
  const selected = status === 'selecionado';
  return (
    <motion.li
      layout
      initial={{ opacity: 0, x: -16, scale: 0.96 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      transition={{ duration: dur.slow * 0.9, ease: ease.standard }}
    >
      <button
        type="button"
        onClick={onSelect}
        aria-pressed={selected}
        data-deliverable={e.id}
        className={cn(
          'group flex w-full items-center gap-3 rounded-field px-3 py-2.5 text-left transition-colors duration-[var(--dur-fast)]',
          selected ? 'bg-action-soft' : 'hover:bg-bg-subtle',
          status === 'emergindo' && 'ring-2 ring-action',
        )}
      >
        <span className="flex min-w-0 flex-1 flex-col gap-0.5">
          <span className={cn('truncate text-cta font-[var(--weight-title)]', selected ? 'text-action' : 'text-text')} title={e.nome}>{e.nome}</span>
          <span className="truncate text-label text-muted">{`${faseLabel(fase)} · ${fase.nome}`}</span>
        </span>
        <EvidenceTag kind={e.tipo} />
        <ChevronRight aria-hidden className="size-4 shrink-0 text-muted transition-transform duration-[var(--dur-fast)] group-hover:translate-x-0.5" />
      </button>
    </motion.li>
  );
}

/** Entregáveis = resultado persistente. Nunca some um item já disponível (acúmulo). */
export function DeliverablesList() {
  const { c, m, send } = useWorkspace();
  const all = m.wf.fases.flatMap((f) => f.entregaveis.map((e) => ({ e, f })));
  const shown = all.filter(({ e }) => E.deliverableStatus(c, e.id) !== 'oculto');
  return (
    <section aria-labelledby="dlv-title" className="flex flex-col gap-3">
      <h2 id="dlv-title" className="flex items-center gap-2 text-body font-[var(--weight-title)] text-text">
        <Package aria-hidden className="size-4 text-muted" />
        <span>Entregáveis</span>
        <span className="tabular text-muted" data-testid="deliverables-count">{`(${shown.length}/${all.length})`}</span>
      </h2>
      {shown.length ? (
        <ul className="flex flex-col gap-1">
          {shown.map(({ e, f }) => (
            <DeliverableCard key={e.id} e={e} fase={f} status={E.deliverableStatus(c, e.id)} onSelect={() => send({ type: 'SELECT_DELIVERABLE', id: e.id })} />
          ))}
        </ul>
      ) : (
        <p className="rounded-panel bg-field p-4 text-cta text-muted">Os entregáveis surgem aqui quando as atividades terminam.</p>
      )}
    </section>
  );
}

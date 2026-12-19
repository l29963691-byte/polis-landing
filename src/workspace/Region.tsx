import { AnimatePresence, motion } from 'motion/react';
import { forwardRef, useState } from 'react';
import { Table2 } from 'lucide-react';
import { Button } from '@/design-system/primitives/Button';
import { EvidenceTag } from '@/design-system/primitives/EvidenceTag';
import { Skeleton } from '@/design-system/primitives/Skeleton';
import { StatusPill } from '@/design-system/primitives/StatusPill';
import { dur } from '@/design-system/tokens';
import { cn } from '@/lib/cn';
import { RegionViz, VizTable } from '@/viz/RegionViz';
import type { ActivityStatus } from '@/workflow/engine';
import type { Atividade, EvidenceKind, RegiaoId } from '@/workflow/schema';

export interface RegionProps {
  id: RegiaoId;
  title: string;
  question: string;
  atividade: Atividade;
  state: ActivityStatus;
  /** Etapas concluídas e se há uma em execução agora. */
  feitas: number;
  running: boolean;
  waiting: string[];
  evidence?: EvidenceKind;
  agente: string;
  preview?: boolean;
  selected: boolean;
  /** Região produtora do entregável selecionado. */
  linked: boolean;
  tabIndex: number;
  onSelect: () => void;
  onRetry: () => void;
  onFocusIndex: () => void;
}

const LABEL: Record<ActivityStatus, string> = {
  pendente: 'Pendente',
  pronta: 'Pronta',
  executando: 'Processando…',
  concluida: 'Concluída',
  bloqueada: 'Bloqueada',
  erro: 'Erro',
};

/** Uma célula da RegionGrid. Estados: skeleton · running · done · selected · preview · error. */
export const Region = forwardRef<HTMLButtonElement, RegionProps>(function Region(p, ref) {
  const [table, setTable] = useState(false);
  const n = p.atividade.etapas.length;
  const fraction = p.state === 'concluida' ? 1 : (p.feitas + (p.running ? 0.5 : 0)) / n;
  const showViz = fraction > 0 && p.state !== 'erro';
  const pill = p.state === 'executando' && !p.running ? { state: 'pronta' as const, label: `Etapa ${p.feitas}/${n}` } : { state: p.state, label: p.state === 'executando' ? `Etapa ${p.feitas + 1}/${n}` : LABEL[p.state] };
  const headingId = `region-${p.id}-title`;

  return (
    <section
      aria-labelledby={headingId}
      data-region={p.id}
      data-state={p.state}
      data-linked={p.linked || undefined}
      className={cn(
        '@container relative flex min-h-0 min-w-0 flex-col gap-3 overflow-hidden bg-surface p-4 transition-colors duration-[var(--dur-base)]',
        p.selected && 'bg-gradient-panel',
        p.linked && 'bg-action-soft',
      )}
    >
      {(p.selected || p.linked) && <span aria-hidden className="pointer-events-none absolute inset-0 ring-2 ring-action ring-inset" />}
      <div className="flex min-w-0 items-start gap-3">
        <h3 id={headingId} className="min-w-0 flex-1">
        <button
          ref={ref}
          type="button"
          tabIndex={p.tabIndex}
          aria-pressed={p.selected}
          aria-expanded={p.selected}
          onClick={p.onSelect}
          onFocus={p.onFocusIndex}
          className="group flex w-full min-w-0 items-start gap-3 rounded-field text-left"
        >
          <span
            aria-hidden
            className={cn(
              'flex size-7 shrink-0 items-center justify-center rounded-pill text-label font-[var(--weight-title)]',
              p.selected ? 'bg-action text-on-action' : 'bg-field text-text group-hover:bg-field-hover',
            )}
          >
            {p.id}
          </span>
          <span className="flex min-w-0 flex-col">
            <span className="truncate text-body font-[var(--weight-title)] text-text" title={p.title}>{p.title}</span>
            <span className="truncate text-label text-muted" title={p.question}>{p.question}</span>
          </span>
        </button>
        </h3>
        <div className="flex shrink-0 flex-col items-end gap-1">
          <StatusPill state={pill.state} label={pill.label} />
          {p.preview && <span className="text-label text-muted">Prévia</span>}
        </div>
      </div>

      <div className="relative min-h-0 flex-1">
        <AnimatePresence mode="wait" initial={false}>
          {p.state === 'erro' ? (
            <motion.div key="erro" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex size-full flex-col items-start justify-center gap-3">
              <p className="text-cta text-text">A atividade falhou. Só ela e as dependentes ficaram bloqueadas.</p>
              <Button variant="secondary" size="sm" onClick={p.onRetry}>Tentar novamente</Button>
            </motion.div>
          ) : showViz ? (
            <motion.div key="viz" className="size-full" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: dur.fast * 1.3 }}>
              {table && p.state === 'concluida' ? (
                <VizTable atividadeId={p.atividade.id} caption={`${p.title}: dados em tabela`} />
              ) : (
                <RegionViz atividadeId={p.atividade.id} fraction={fraction} label={`${p.title}: ${p.atividade.tecnica}`} />
              )}
            </motion.div>
          ) : (
            <motion.div key="skel" className="flex size-full flex-col justify-center gap-2.5" exit={{ opacity: 0 }} transition={{ duration: dur.fast * 1.3 }}>
              <Skeleton className="w-3/4" />
              <Skeleton className="w-1/2" />
              <Skeleton shape="block" className="h-12 w-full" />
              <p className="mt-1 truncate text-label text-muted">
                {p.state === 'pronta' ? 'Pronta para executar' : p.waiting.length ? `Aguardando: ${p.waiting.join(', ')}` : 'Aguardando'}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex min-h-6 min-w-0 items-center gap-2">
        <span className="min-w-0 flex-1 truncate text-label text-muted" title={p.atividade.tecnica}>{p.state === 'concluida' ? p.agente : p.atividade.tecnica}</span>
        {p.state === 'concluida' && p.evidence && <EvidenceTag kind={p.evidence} />}
        {p.state === 'concluida' && (
          <button
            type="button"
            onClick={() => setTable((t) => !t)}
            aria-pressed={table}
            className="inline-flex h-6 shrink-0 items-center gap-1 rounded-pill px-2 text-label text-muted hover:bg-field hover:text-text"
          >
            <Table2 aria-hidden className="size-3.5" />
            <span className="hidden @2xs:inline">{table ? 'Ver gráfico' : 'Ver como tabela'}</span>
            <span className="sr-only @2xs:hidden">{table ? 'Ver gráfico' : 'Ver como tabela'}</span>
          </button>
        )}
      </div>
    </section>
  );
});

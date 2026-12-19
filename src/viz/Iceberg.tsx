import { motion } from 'motion/react';
import { useBrushHandlers } from '@/document/useLinkedBrushing';
import { cn } from '@/lib/cn';
import { dur, ease } from '@/design-system/tokens';
import { revealCount, type Item, type VizSpec } from './data';

type Spec = Extract<VizSpec, { kind: 'iceberg' }>;

/** Profundidade = largura + rampa azul; a linha d'água separa o visível (eventos) do estrutural. */
const LAYER = ['w-[82%] bg-surface ring-1 ring-line', 'w-[88%] bg-viz-4', 'w-[94%] bg-viz-3', 'w-full bg-viz-2'] as const;

function Chip({ it }: { it: Item }) {
  const { active, handlers } = useBrushHandlers(it.span, 'canvas');
  return (
    <span
      data-span={it.span}
      {...handlers}
      tabIndex={it.span ? 0 : undefined}
      title={it.label}
      className={cn(
        'inline-flex h-6 min-w-0 max-w-fit flex-1 items-center rounded-pill bg-surface px-2.5 text-label text-text',
        it.kind === 'inferido' && 'border border-dashed border-viz-2',
        active && 'ring-2 ring-inset ring-action text-action',
        it.span && 'cursor-pointer',
      )}
    >
      <span className="truncate">{it.label}</span>
    </span>
  );
}

/** Modelo do Iceberg: Eventos > Padrões > Estruturas > Modelos mentais. */
export function Iceberg({ spec, fraction, label }: { spec: Spec; fraction: number; label: string }) {
  const layers = spec.layers.slice(0, revealCount(spec.layers.length, fraction));
  return (
    <figure aria-label={label} className="flex size-full flex-col items-center justify-center gap-1.5">
      {layers.map((l, i) => (
        <motion.div
          key={l.label}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: dur.base * 0.8, delay: i * 0.04, ease: ease.standard }}
          className={cn('flex min-h-9 items-center gap-2 overflow-hidden rounded-field px-2.5 py-1', LAYER[i] ?? LAYER[3], i === 1 && 'border-t border-dashed border-viz-1')}
        >
          <span className="w-20 shrink-0 truncate text-label font-[var(--weight-title)] text-text @xs:w-28" title={l.label}>{l.label}</span>
          <span className="flex min-w-0 flex-1 flex-nowrap gap-1">{l.items.map((it) => <Chip key={it.id} it={it} />)}</span>
        </motion.div>
      ))}
    </figure>
  );
}

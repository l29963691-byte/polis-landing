import { motion } from 'motion/react';
import { useBrushHandlers } from '@/document/useLinkedBrushing';
import { cn } from '@/lib/cn';
import { dur, ease } from '@/design-system/tokens';
import { KIND_CLASS } from './encoding';
import { revealCount, type BarItem, type VizSpec } from './data';

type Spec = Extract<VizSpec, { kind: 'bars' }>;

function Row({ it, spec, i }: { it: BarItem; spec: Spec; i: number }) {
  const { active, handlers } = useBrushHandlers(it.span, 'canvas');
  const pct = (v: number) => `${(Math.abs(v) / spec.max) * (spec.diverging ? 50 : 100)}%`;
  const fill = KIND_CLASS[it.kind ?? (it.span ? 'extraido' : 'neutro')];
  return (
    <li
      data-span={it.span}
      {...handlers}
      tabIndex={it.span ? 0 : undefined}
      className={cn('grid grid-cols-[minmax(0,6.5rem)_1fr_auto] @sm:grid-cols-[minmax(0,9rem)_1fr_auto] items-center gap-3 rounded-field px-1 py-0.5', active && 'bg-action-soft', it.span && 'cursor-pointer')}
    >
      <span className={cn('truncate text-label', active ? 'text-action' : 'text-text')} title={it.label}>{it.label}</span>
      <span className="relative h-3 rounded-pill bg-field">
        {spec.diverging && <span aria-hidden className="absolute inset-y-[-2px] left-1/2 w-px bg-line-strong" />}
        {spec.diverging && it.low !== undefined && (
          <motion.span
            className="absolute inset-y-0 right-1/2 rounded-l-pill bg-ink"
            initial={{ width: 0 }} animate={{ width: pct(it.low) }} transition={{ duration: dur.slow, delay: i * 0.06, ease: ease.decel }}
          />
        )}
        <motion.span
          className={cn('absolute inset-y-0 rounded-pill', spec.diverging ? 'left-1/2 rounded-l-none' : 'left-0', fill)}
          initial={{ width: 0 }} animate={{ width: pct(it.value) }} transition={{ duration: dur.slow, delay: i * 0.06, ease: ease.decel }}
        />
      </span>
      <span className="tabular w-10 text-right @sm:w-14 text-label text-muted">
        {spec.diverging && it.low !== undefined ? `${it.low}/+${it.value}` : it.value}
      </span>
    </li>
  );
}

/** Barras horizontais sempre do zero (honestidade gráfica). `diverging` = tornado de sensibilidade. */
export function BarsViz({ spec, fraction, label }: { spec: Spec; fraction: number; label: string }) {
  const items = spec.items.slice(0, revealCount(spec.items.length, fraction));
  return (
    <figure className="flex size-full flex-col justify-center gap-2" aria-label={label}>
      <ul className="flex flex-col gap-2">
        {items.map((it, i) => <Row key={it.id} it={it} spec={spec} i={i} />)}
      </ul>
      {spec.unit && <figcaption className="text-right text-label text-muted">{spec.diverging ? `variação em ${spec.unit} (− / +)` : spec.unit}</figcaption>}
    </figure>
  );
}

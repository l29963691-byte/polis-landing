import { motion } from 'motion/react';
import { useBrush, useBrushHandlers } from '@/document/useLinkedBrushing';
import { dur, ease } from '@/design-system/tokens';
import { cn } from '@/lib/cn';
import { useSize } from '@/lib/use-size';
import { revealCount, type Item, type VizSpec } from './data';
import { icebergGeometry, pointsAttr, type Band } from './iceberg-geometry';

type Spec = Extract<VizSpec, { kind: 'iceberg' }>;

/** Profundidade = rampa azul Muse (ponta branca: fluxo majoritariamente branco). */
const FILL = ['var(--color-surface)', 'var(--viz-4)', 'var(--viz-3)', 'var(--viz-1)'] as const;
const INK = ['text-text', 'text-text', 'text-text', 'text-on-action'] as const;

function Finding({ it, last }: { it: Item; last: boolean }) {
  const { active, handlers } = useBrushHandlers(it.span, 'canvas');
  return (
    <>
      <span
        data-span={it.span}
        {...handlers}
        tabIndex={it.span ? 0 : undefined}
        title={it.label}
        className={cn(
          'rounded-hair',
          it.span && 'cursor-pointer underline decoration-viz-2 decoration-dotted underline-offset-2',
          it.kind === 'inferido' && 'italic',
          active && 'bg-action-soft text-action decoration-solid',
        )}
      >
        {it.label}
      </span>
      {!last && <span aria-hidden> · </span>}
    </>
  );
}

/** Modelo do Iceberg: Eventos (ponta) > Padrões > Estruturas > Modelos mentais. Adaptativo: mini · side · full. */
export function Iceberg({ spec, fraction, label }: { spec: Spec; fraction: number; label: string }) {
  const [ref, { w, h }] = useSize<HTMLDivElement>();
  const brushed = useBrush((s) => s.span);
  const shown = revealCount(spec.layers.length, fraction);
  const g = w > 0 ? icebergGeometry(w, h, spec.layers.length) : null;
  const shapes: (Band & { i: number })[] = g ? [{ ...g.tip, i: 0 }, ...g.bands.map((b, k) => ({ ...b, i: k + 1 }))] : [];
  const labelX = g ? (g.mode === 'side' ? g.box.x + g.box.w + 20 : 0) : 0;

  return (
    <figure ref={ref} aria-label={label} className="relative size-full" data-viz="iceberg" data-mode={g?.mode}>
      {g && (
        <svg width={w} height={h} className="absolute inset-0 block overflow-visible" aria-hidden>
          <line x1={0} x2={w} y1={g.waterY} y2={g.waterY} stroke="var(--viz-3)" strokeDasharray="4 4" />
          {shapes.slice(0, shown).map((s) => {
            const hot = !!brushed && spec.layers[s.i]?.items.some((it) => it.span === brushed);
            const right = g.mode === 'side' || (g.mode === 'full' && s.i % 2 === 0);
            const lx1 = right ? s.xr + 4 : s.xl - 4;
            const lx2 = g.mode === 'side' ? labelX - 6 : right ? g.box.x + g.box.w + 20 : g.box.x - 20;
            return (
              <motion.g
                key={s.i}
                data-layer={spec.layers[s.i]?.label}
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: dur.base, delay: s.i * 0.06, ease: ease.decel }}
              >
                <polygon points={pointsAttr(s.poly)} fill={FILL[Math.min(s.i, 3)]} stroke={hot ? 'var(--color-action)' : s.i === 0 ? 'var(--color-border-strong)' : 'none'} strokeWidth={hot ? 2.5 : 1} strokeLinejoin="round" />
                <polygon points={pointsAttr(s.facet)} fill={s.i === 0 ? 'var(--color-field)' : 'var(--color-surface)'} opacity={s.i === 0 ? 1 : 0.18} />
                {g.mode !== 'mini' && (
                  <>
                    <line x1={lx1} x2={lx2} y1={s.cy} y2={s.cy} stroke="var(--color-border-strong)" strokeDasharray="1 3" />
                    <circle cx={lx2} cy={s.cy} r={2.5} fill={hot ? 'var(--color-action)' : 'var(--viz-gray)'} />
                  </>
                )}
              </motion.g>
            );
          })}
        </svg>
      )}
      {g && spec.layers.slice(0, shown).map((l, i) => {
        const s = shapes[i];
        if (!s) return null;
        if (g.mode === 'mini') {
          return (
            <span key={l.label} className={cn('absolute -translate-x-1/2 -translate-y-1/2 truncate text-label font-[var(--weight-title)]', INK[Math.min(i, 3)])}
              style={{ left: (s.xl + s.xr) / 2, top: s.cy, maxWidth: Math.max(40, s.xr - s.xl - 8) }} title={l.label}>
              {l.label}
            </span>
          );
        }
        const right = g.mode === 'side' || i % 2 === 0;
        const style = g.mode === 'side'
          ? { left: labelX, right: 0, top: s.cy }
          : right ? { left: g.box.x + g.box.w + 28, right: 0, top: s.cy } : { left: 0, width: g.box.x - 28, top: s.cy };
        return (
          <div key={l.label} className={cn('absolute flex -translate-y-1/2 flex-col', !right && 'items-end text-right')} style={style}>
            <span className="truncate text-label font-[var(--weight-title)] text-text" title={l.label}>{l.label}</span>
            <span className="line-clamp-1 text-label text-muted">{l.items.map((it, k) => <Finding key={it.id} it={it} last={k === l.items.length - 1} />)}</span>
          </div>
        );
      })}
    </figure>
  );
}

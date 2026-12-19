import { area, line, scaleLinear } from 'd3';
import { motion } from 'motion/react';
import { dur, ease } from '@/design-system/tokens';
import { useSize } from '@/lib/use-size';
import { SERIES_STYLE, VB } from './encoding';
import { revealCount, type VizSpec } from './data';

type Spec = Extract<VizSpec, { kind: 'lines' }>;

/** Trajetórias / cenários (Scenarios): desenho progressivo, faixa de incerteza, legenda com tracejado. */
export function LinesViz({ spec, fraction, label }: { spec: Spec; fraction: number; label: string }) {
  const [ref, { w, h }] = useSize<HTMLDivElement>();
  const M = VB.margin;
  const series = spec.series.slice(0, revealCount(spec.series.length, fraction));
  const n = spec.series[0]?.values.length ?? 2;
  const all = spec.series.flatMap((s) => s.values.flatMap((v) => [v - (s.band ?? 0), v + (s.band ?? 0)]));
  const lo = Math.min(...all);
  const hi = Math.max(...all);
  const x = scaleLinear().domain([0, n - 1]).range([M.l, Math.max(M.l + 1, w - M.r)]);
  const y = scaleLinear().domain([lo - (hi - lo) * 0.08, hi + (hi - lo) * 0.08]).nice(3).range([Math.max(M.t + 1, h - M.b), M.t]);
  const years = Array.from({ length: n }, (_, i) => Math.round(spec.from + ((spec.to - spec.from) * i) / (n - 1)));
  const mk = line<number>().x((_, i) => x(i)).y((v) => y(v));

  return (
    <div className="flex size-full flex-col gap-2">
      <div ref={ref} className="min-h-0 flex-1">
        {w > 0 && (
          <svg width={w} height={h} role="img" aria-label={label} className="block">
            <title>{label}</title>
            <desc>{series.map((s) => `${s.label}: ${s.values.join(' → ')} ${spec.unit}`).join('; ')}</desc>
            {y.ticks(3).map((t) => (
              <g key={t}>
                <line x1={M.l} x2={w - M.r} y1={y(t)} y2={y(t)} stroke="var(--color-border)" />
                <text x={M.l - 6} y={y(t)} dy="0.35em" textAnchor="end" className="tabular text-label" fill="var(--color-text-muted)">{t}</text>
              </g>
            ))}
            {years.map((yr, i) => (
              <text key={yr} x={x(i)} y={h - 4} textAnchor={i === 0 ? 'start' : i === n - 1 ? 'end' : 'middle'} className="tabular text-label" fill="var(--color-text-muted)">{yr}</text>
            ))}
            {series.map((s, si) => {
              const st = SERIES_STYLE[s.tone];
              const b = s.band ?? 0;
              const band = b ? area<number>().x((_, i) => x(i)).y0((v, i) => y(v - b * (i / (n - 1)))).y1((v, i) => y(v + b * (i / (n - 1))))(s.values) : null;
              return (
                <g key={s.id}>
                  {band && <motion.path d={band} fill="var(--viz-4)" initial={{ opacity: 0 }} animate={{ opacity: 0.6 }} transition={{ duration: dur.slow, delay: si * 0.2 }} />}
                  <motion.path
                    d={mk(s.values) ?? ''}
                    fill="none"
                    stroke={st.stroke}
                    strokeWidth={2}
                    strokeDasharray={st.dash}
                    strokeLinecap="round"
                    initial={st.dash ? { opacity: 0 } : { pathLength: 0 }}
                    animate={st.dash ? { opacity: 1 } : { pathLength: 1 }}
                    transition={{ duration: dur.slow * 1.6, delay: si * 0.2, ease: ease.standard }}
                  />
                  <circle cx={x(n - 1)} cy={y(s.values[n - 1] ?? 0)} r={3} fill={st.stroke} />
                </g>
              );
            })}
          </svg>
        )}
      </div>
      <ul className="flex flex-wrap gap-x-4 gap-y-1 text-label text-muted">
        {series.map((s) => (
          <li key={s.id} className="flex min-w-0 items-center gap-1.5">
            <span aria-hidden className={`h-0.5 w-4 shrink-0 rounded-pill ${SERIES_STYLE[s.tone].swatch}`} />
            <span className="truncate">{s.label}</span>
          </li>
        ))}
        <li className="ml-auto shrink-0">{spec.unit}</li>
      </ul>
    </div>
  );
}

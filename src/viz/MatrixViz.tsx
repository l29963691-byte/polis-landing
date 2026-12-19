import { motion } from 'motion/react';
import { cn } from '@/lib/cn';
import { dur } from '@/design-system/tokens';
import { RAMP_CLASS } from './encoding';
import { revealCount, type VizSpec } from './data';

type Spec = Extract<VizSpec, { kind: 'matrix' }>;

/** Matriz (evidências, riscos, território, impacto por ator): rampa azul + número na célula. */
export function MatrixViz({ spec, fraction, label }: { spec: Spec; fraction: number; label: string }) {
  const rows = revealCount(spec.rows.length, fraction);
  return (
    <figure className="flex size-full flex-col justify-center gap-2">
      <table className="w-full table-fixed border-separate border-spacing-1 text-label" aria-label={label}>
        <thead>
          <tr>
            <th scope="col" className="w-[34%]"><span className="sr-only">Linha</span></th>
            {spec.cols.map((c) => <th key={c} scope="col" className="truncate font-[var(--weight-title)] text-muted">{c}</th>)}
          </tr>
        </thead>
        <tbody>
          {spec.rows.slice(0, rows).map((r, ri) => (
            <tr key={r}>
              <th scope="row" className="truncate text-left font-[var(--weight-body)] text-text" title={r}>{r}</th>
              {spec.cols.map((c, ci) => {
                const v = spec.values[ri]?.[ci] ?? 0;
                return (
                  <td key={c} className="p-0">
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: dur.base, delay: (ri * spec.cols.length + ci) * 0.03 }}
                      className={cn('tabular flex h-7 items-center justify-center rounded-hair', RAMP_CLASS[Math.max(0, Math.min(3, v))])}
                    >
                      {v}
                    </motion.span>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <figcaption className="flex items-center justify-end gap-1.5 text-label text-muted">
        <span>{spec.legend[0]}</span>
        {RAMP_CLASS.map((c, i) => <span key={i} aria-hidden className={cn('size-3 rounded-hair', c)} />)}
        <span>{spec.legend[1]}</span>
      </figcaption>
    </figure>
  );
}

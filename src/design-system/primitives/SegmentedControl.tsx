import { useId, useRef, type KeyboardEvent } from 'react';
import { motion } from 'motion/react';
import { cn } from '@/lib/cn';
import { dur, ease } from '../tokens';

export interface SegmentItem<T extends string> { id: T; label: string }

/**
 * Tabs segmentadas (pílula em --color-field). Selecionado = action-soft + texto action.
 * role=tablist; ←/→/Home/End navegam. Os painéis usam `tabPanelId(id)`.
 */
export function SegmentedControl<T extends string>({
  items, value, onChange, label, idBase, className,
}: { items: readonly SegmentItem<T>[]; value: T; onChange: (v: T) => void; label: string; idBase?: string; className?: string }) {
  const auto = useId();
  const base = idBase ?? auto;
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const idx = items.findIndex((i) => i.id === value);

  const onKey = (e: KeyboardEvent) => {
    const map: Record<string, number> = { ArrowRight: idx + 1, ArrowLeft: idx - 1, Home: 0, End: items.length - 1 };
    if (!(e.key in map)) return;
    e.preventDefault();
    const n = ((map[e.key] ?? 0) + items.length) % items.length;
    const next = items[n];
    if (next) { onChange(next.id); refs.current[n]?.focus(); }
  };

  return (
    <div role="tablist" aria-label={label} onKeyDown={onKey} className={cn('inline-flex rounded-pill bg-field p-1', className)}>
      {items.map((it, i) => {
        const selected = it.id === value;
        return (
          <button
            key={it.id}
            ref={(el) => { refs.current[i] = el; }}
            id={`${base}-tab-${it.id}`}
            role="tab"
            type="button"
            aria-selected={selected}
            aria-controls={`${base}-panel-${it.id}`}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(it.id)}
            className={cn(
              'relative h-[var(--control-h-sm)] min-w-24 rounded-pill px-5 text-cta font-[var(--weight-title)] transition-colors duration-[var(--dur-fast)]',
              selected ? 'text-action' : 'text-muted hover:text-text',
            )}
          >
            {selected && (
              <motion.span
                layoutId={`${base}-indicator`}
                aria-hidden
                className="absolute inset-0 rounded-pill bg-surface shadow-sm"
                transition={{ duration: dur.base, ease: ease.standard }}
              />
            )}
            <span className="relative truncate">{it.label}</span>
          </button>
        );
      })}
    </div>
  );
}

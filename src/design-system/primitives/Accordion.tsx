import { useId, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Minus, Plus } from 'lucide-react';
import { cn } from '@/lib/cn';
import { dur, ease } from '../tokens';

export interface AccordionItem { q: string; a: string }

/** Um item aberto por vez (single). Botão com aria-expanded/controls; painel role=region. */
export function Accordion({ items, defaultOpen = 0, className }: { items: AccordionItem[]; defaultOpen?: number | null; className?: string }) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  const base = useId();
  return (
    <div className={cn('border-t border-line', className)}>
      {items.map((it, i) => {
        const isOpen = open === i;
        const btnId = `${base}-b${i}`;
        const panelId = `${base}-p${i}`;
        return (
          <div key={btnId} className="border-b border-line">
            <h3 className="text-body">
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex min-h-[var(--control-h-lg)] w-full items-center justify-between gap-4 py-4 text-left font-[var(--weight-title)] text-text"
              >
                <span className="line-clamp-2" title={it.q}>{it.q}</span>
                <span aria-hidden className="inline-flex size-8 shrink-0 items-center justify-center rounded-pill bg-field">
                  {isOpen ? <Minus className="size-4" /> : <Plus className="size-4" />}
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: dur.base, ease: ease.standard }}
                  className="overflow-hidden"
                >
                  <p className="pb-5 pr-12 text-body text-muted line-clamp-6" title={it.a}>{it.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

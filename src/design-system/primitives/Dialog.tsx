import { useEffect, useId, useRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { cn } from '@/lib/cn';

const FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]),select,textarea,[tabindex]:not([tabindex="-1"])';

/**
 * Overlay (elevação permitida só aqui). role=dialog aria-modal, focus trap, Esc fecha,
 * devolve o foco ao gatilho, trava o scroll do body.
 */
export function Dialog({ open, onClose, title, closeLabel, children, variant = 'center', className }: {
  open: boolean; onClose: () => void; title: string; closeLabel: string; children: ReactNode; variant?: 'center' | 'sheet'; className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const titleId = useId();
  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const first = ref.current?.querySelector<HTMLElement>(FOCUSABLE);
    first?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { e.preventDefault(); onClose(); return; }
      if (e.key !== 'Tab' || !ref.current) return;
      const els = Array.from(ref.current.querySelectorAll<HTMLElement>(FOCUSABLE));
      const a = els[0];
      const b = els[els.length - 1];
      if (!a || !b) return;
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); b.focus(); }
      else if (!e.shiftKey && document.activeElement === b) { e.preventDefault(); a.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
      prev?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;
  return createPortal(
    <div className="fixed inset-0 z-[var(--z-modal)] flex items-end justify-center sm:items-center" >
      <div aria-hidden className="absolute inset-0 bg-[var(--color-overlay)]" onClick={onClose} />
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={cn(
          'relative w-full overflow-hidden bg-surface shadow-overlay',
          variant === 'sheet' ? 'h-full sm:h-auto' : 'max-h-[90dvh] overflow-y-auto rounded-t-media sm:max-w-[26.25rem] sm:rounded-media',
          className,
        )}
      >
        <div className="flex items-center justify-between gap-4 px-6 pt-5">
          <h2 id={titleId} className="truncate text-title">{title}</h2>
          <button type="button" onClick={onClose} aria-label={closeLabel} className="inline-flex size-11 shrink-0 items-center justify-center rounded-pill hover:bg-field">
            <X aria-hidden className="size-5" />
          </button>
        </div>
        <div className="px-6 pb-6 pt-2">{children}</div>
      </div>
    </div>,
    document.body,
  );
}

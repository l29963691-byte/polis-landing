import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { useReducedMotion } from '@/lib/use-media';

/**
 * Duas cópias do conteúdo em loop (translateX 0 → -50%). Cópia é aria-hidden.
 * Pausa em hover/focus. Com reduced-motion: estático, flex-wrap, só `staticCount` itens.
 */
export function Marquee({ items, direction = 'left', durationS = 40, staticCount = 8, label, className }: {
  items: ReactNode[]; direction?: 'left' | 'right'; durationS?: number; staticCount?: number; label: string; className?: string;
}) {
  const reduced = useReducedMotion();
  if (reduced) {
    return (
      <ul aria-label={label} className={cn('flex flex-wrap justify-center gap-3', className)}>
        {items.slice(0, staticCount).map((it, i) => <li key={i}>{it}</li>)}
      </ul>
    );
  }
  return (
    <div className={cn('group mask-fade-x overflow-hidden', className)} tabIndex={0} aria-label={label} role="region">
      <div
        className="flex w-max gap-3 group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]"
        style={{ animation: `marquee ${durationS}s linear infinite`, animationDirection: direction === 'right' ? 'reverse' : 'normal' }}
      >
        <ul className="flex shrink-0 gap-3">{items.map((it, i) => <li key={i}>{it}</li>)}</ul>
        <ul aria-hidden className="flex shrink-0 gap-3">{items.map((it, i) => <li key={i}>{it}</li>)}</ul>
      </div>
    </div>
  );
}

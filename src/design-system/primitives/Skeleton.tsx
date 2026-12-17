import { cn } from '@/lib/cn';

/** Bloco --color-field com shimmer sutil (desligado em reduced-motion via CSS global). */
export function Skeleton({ shape = 'line', className }: { shape?: 'line' | 'block' | 'circle'; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        'block bg-field',
        shape === 'line' && 'h-2.5 rounded-pill',
        shape === 'block' && 'rounded-field',
        shape === 'circle' && 'rounded-pill',
        className,
      )}
      style={{
        backgroundImage: 'linear-gradient(90deg, transparent, var(--color-surface), transparent)',
        backgroundSize: '200% 100%',
        animation: 'shimmer 1.8s var(--ease-standard) infinite',
      }}
    />
  );
}

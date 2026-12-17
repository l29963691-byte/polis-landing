import type { ComponentProps } from 'react';
import { cn } from '@/lib/cn';

/** Borda de 2px em --gradient-accent (rampa azul Muse); interior surface. */
export function GradientBorderCard({ className, children, ...rest }: ComponentProps<'div'>) {
  return (
    <div className={cn('rounded-xl p-0.5', className)} style={{ background: 'var(--gradient-accent)' }} {...rest}>
      <div className="h-full rounded-[calc(var(--radius-xl)-2px)] bg-surface p-6 sm:p-8">{children}</div>
    </div>
  );
}

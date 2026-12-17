import type { ComponentProps, ReactNode } from 'react';
import { cn } from '@/lib/cn';

const TONE = {
  neutral: 'bg-surface text-text border-line',
  action: 'bg-action-soft text-action border-transparent',
  field: 'bg-field text-text border-transparent',
} as const;

export interface ChipProps extends ComponentProps<'span'> {
  tone?: keyof typeof TONE;
  leading?: ReactNode;
}

/** Pílula de 28px, caption 500, borda hairline. Usado como eyebrow ("Features"). */
export function Chip({ tone = 'neutral', leading, className, children, ...rest }: ChipProps) {
  return (
    <span
      className={cn('inline-flex h-7 max-w-full items-center gap-1.5 rounded-pill border px-3 text-label font-[var(--weight-title)]', TONE[tone], className)}
      {...rest}
    >
      {leading}
      <span className="truncate">{children}</span>
    </span>
  );
}

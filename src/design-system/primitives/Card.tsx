import type { ComponentProps } from 'react';
import { cn } from '@/lib/cn';

const TONE = {
  outline: 'bg-surface border border-line',
  muted: 'bg-field border border-line',
  soft: 'bg-action-soft border border-line',
  panel: 'bg-gradient-panel border border-line',
  elevated: 'bg-surface shadow-float',
} as const;

const RADIUS = { md: 'rounded-panel', lg: 'rounded-media', xl: 'rounded-xl' } as const;

export interface CardProps extends ComponentProps<'div'> {
  tone?: keyof typeof TONE;
  radius?: keyof typeof RADIUS;
  interactive?: boolean;
}

/** Contêiner de raio grande, plano (hairline). overflow:hidden sempre. */
export function Card({ tone = 'outline', radius = 'lg', interactive, className, ...rest }: CardProps) {
  return (
    <div
      className={cn(
        'relative overflow-hidden',
        TONE[tone],
        RADIUS[radius],
        interactive && 'transition-[transform,box-shadow] duration-[var(--dur-base)] ease-standard hover:-translate-y-0.5 hover:shadow-float',
        className,
      )}
      {...rest}
    />
  );
}

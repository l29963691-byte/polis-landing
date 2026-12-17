import type { ComponentProps } from 'react';
import { cn } from '@/lib/cn';

export interface SectionProps extends ComponentProps<'section'> {
  tone?: 'default' | 'subtle';
  labelledBy?: string;
}

/** <section> com padding vertical --section-y. tone=subtle alterna o fundo. */
export function Section({ tone = 'default', labelledBy, className, ...rest }: SectionProps) {
  return (
    <section
      aria-labelledby={labelledBy}
      className={cn('py-[var(--section-y)]', tone === 'subtle' ? 'bg-bg-subtle' : 'bg-bg', className)}
      {...rest}
    />
  );
}

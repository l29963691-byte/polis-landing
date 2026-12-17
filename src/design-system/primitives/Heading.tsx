import type { ComponentProps } from 'react';
import { cn } from '@/lib/cn';

const SIZE = {
  display: 'text-display tracking-[-0.025em]',
  h1: 'text-h3 tracking-[-0.02em]',
  h2: 'text-h3 tracking-[-0.015em]',
  h3: 'text-title',
  h4: 'text-body',
} as const;

export interface HeadingProps extends ComponentProps<'h2'> {
  level?: 1 | 2 | 3 | 4;
  size?: keyof typeof SIZE;
}

/** Semântica (level) separada do visual (size). Peso 500, nunca bold. */
export function Heading({ level = 2, size = 'h2', className, ...rest }: HeadingProps) {
  const Tag = `h${level}` as 'h2';
  return <Tag className={cn('font-[var(--weight-title)] text-text', SIZE[size], className)} {...rest} />;
}

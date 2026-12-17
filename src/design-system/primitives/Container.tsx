import type { ComponentProps } from 'react';
import { cn } from '@/lib/cn';

const SIZE = {
  default: 'max-w-[var(--container)]',
  narrow: 'max-w-[var(--container-narrow)]',
  wide: 'max-w-[var(--container-wide)]',
  site: 'max-w-[var(--container-site)]',
  media: 'max-w-[calc(var(--container-media)+2*var(--gutter))]',
} as const;

export interface ContainerProps extends ComponentProps<'div'> { size?: keyof typeof SIZE }

/** Centraliza o conteúdo com gutter lateral (--gutter). */
export function Container({ size = 'default', className, ...rest }: ContainerProps) {
  return <div className={cn('mx-auto w-full px-[var(--gutter)]', SIZE[size], className)} {...rest} />;
}

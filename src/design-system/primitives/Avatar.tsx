import type { ComponentProps } from 'react';
import { cn } from '@/lib/cn';

export type Tint = 'soft' | 'viz4' | 'viz3' | 'field' | 'action';
export const TINT: Record<Tint, string> = {
  soft: 'bg-action-soft text-action',
  viz4: 'bg-viz-4 text-text',
  viz3: 'bg-viz-3 text-text',
  field: 'bg-field text-text',
  action: 'bg-action text-on-action',
};
export const TINT_ORDER: Tint[] = ['soft', 'viz4', 'field', 'viz3'];

export interface AvatarProps extends ComponentProps<'span'> {
  initials: string;
  size?: 24 | 28 | 32 | 40 | 56 | 72;
  tint?: Tint;
}

const SIZE: Record<NonNullable<AvatarProps['size']>, string> = {
  24: 'size-6 text-label',
  28: 'size-7 text-label',
  32: 'size-8 text-label',
  40: 'size-10 text-cta',
  56: 'size-14 text-body',
  72: 'size-18 text-title',
};

/** Círculo gerado por CSS com iniciais. Nunca foto. Decorativo por padrão. */
export function Avatar({ initials, size = 32, tint = 'soft', className, ...rest }: AvatarProps) {
  return (
    <span
      aria-hidden
      className={cn('inline-flex shrink-0 items-center justify-center rounded-pill font-[var(--weight-title)] uppercase', SIZE[size], TINT[tint], className)}
      {...rest}
    >
      {initials.slice(0, 2)}
    </span>
  );
}

export function AvatarStack({ items, max = 5, size = 32, className }: { items: string[]; max?: number; size?: AvatarProps['size']; className?: string }) {
  const shown = items.slice(0, max);
  const extra = items.length - shown.length;
  return (
    <span aria-hidden className={cn('inline-flex items-center', className)}>
      {shown.map((s, i) => (
        <Avatar key={s} initials={s} size={size} tint={TINT_ORDER[i % TINT_ORDER.length]} className={cn('ring-2 ring-bg', i > 0 && '-ml-2')} />
      ))}
      {extra > 0 && <Avatar initials={`+${extra}`} size={size} tint="field" className="-ml-2 ring-2 ring-bg" />}
    </span>
  );
}

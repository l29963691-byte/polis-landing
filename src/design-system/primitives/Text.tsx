import type { ComponentProps, ElementType } from 'react';
import { cn } from '@/lib/cn';
import { LIMITS, type LimitKey } from '@/landing/content/limits';

const VARIANT = {
  'body-lg': 'text-body-lg',
  body: 'text-body',
  'body-sm': 'text-cta',
  caption: 'text-label font-[var(--weight-title)]',
} as const;

const TONE = { default: 'text-text', muted: 'text-muted', action: 'text-action', inherit: '' } as const;

const CLAMP: Record<number, string> = {
  1: 'truncate',
  2: 'line-clamp-2',
  3: 'line-clamp-3',
  4: 'line-clamp-4',
  5: 'line-clamp-5',
  6: 'line-clamp-6',
};

export interface TextProps extends Omit<ComponentProps<'p'>, 'children'> {
  children: string;
  variant?: keyof typeof VARIANT;
  tone?: keyof typeof TONE;
  limit?: LimitKey;
  as?: ElementType;
}

/**
 * Todo texto de conteúdo passa por aqui: tipografia do token + clamp do LIMITS.
 * Em dev, avisa quando o texto excede o limite. Adiciona title quando há clamp.
 */
export function Text({ children, variant = 'body', tone = 'muted', limit, as: Tag = 'p', className, ...rest }: TextProps) {
  const lim = limit ? LIMITS[limit] : undefined;
  if (import.meta.env.DEV && lim && children.length > lim.max) {
    console.warn(`[Text] "${children.slice(0, 24)}…" excede ${limit} (${children.length}/${lim.max})`);
  }
  const clampCls = lim && lim.overflow !== 'balance' ? (lim.overflow === 'nowrap' ? 'whitespace-nowrap' : CLAMP[lim.lines]) : undefined;
  return (
    <Tag className={cn(VARIANT[variant], TONE[tone], clampCls, className)} title={clampCls ? children : undefined} {...rest}>
      {children}
    </Tag>
  );
}

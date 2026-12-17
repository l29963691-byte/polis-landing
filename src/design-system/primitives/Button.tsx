import type { ComponentProps, ReactNode } from 'react';
import { cn } from '@/lib/cn';

const VARIANT = {
  primary: 'bg-action text-on-action hover:bg-action-hover active:bg-action-pressed',
  secondary: 'bg-field text-text hover:bg-field-hover',
  ghost: 'bg-transparent text-text hover:bg-field',
  outline: 'bg-transparent text-text border border-line hover:bg-field',
  inverse: 'bg-surface text-action hover:bg-action-soft',
} as const;

const SIZE = {
  sm: 'h-[var(--control-h-sm)] px-4 min-w-[var(--hit-min)]',
  md: 'h-[var(--control-h-md)] px-6',
  lg: 'h-[var(--control-h-lg)] px-6',
} as const;

export type ButtonVariant = keyof typeof VARIANT;

interface BaseProps {
  variant?: ButtonVariant;
  size?: keyof typeof SIZE;
  loading?: boolean;
  iconLeft?: ReactNode;
  iconRight?: ReactNode;
  fullWidth?: boolean;
}

export type ButtonProps = BaseProps & ComponentProps<'button'> & { href?: undefined };
export type LinkButtonProps = BaseProps & ComponentProps<'a'> & { href: string };

export function Spinner({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn('inline-block size-4 rounded-pill border-2 border-current border-r-transparent animate-[spin_0.8s_linear_infinite]', className)}
    />
  );
}

function classes({ variant = 'primary', size = 'md', fullWidth, loading }: BaseProps, className?: string) {
  return cn(
    'inline-flex select-none items-center justify-center gap-2 rounded-pill text-cta font-[var(--weight-title)] whitespace-nowrap',
    'transition-[background-color,transform,color] duration-[var(--dur-fast)] ease-standard active:scale-[.98]',
    'disabled:cursor-not-allowed disabled:opacity-40 disabled:active:scale-100 aria-disabled:pointer-events-none',
    VARIANT[variant],
    SIZE[size],
    fullWidth && 'w-full',
    loading && 'pointer-events-none',
    className,
  );
}

/** Pílula; uma única primária por seção (DNA Muse #4). Também renderiza <a> se receber href. */
export function Button(props: ButtonProps | LinkButtonProps) {
  const { variant, size, loading, iconLeft, iconRight, fullWidth, className, children, ...rest } = props;
  const cls = classes({ variant, size, fullWidth, loading }, className);
  const content = (
    <>
      {loading ? <Spinner /> : iconLeft}
      <span className="truncate">{children}</span>
      {iconRight}
    </>
  );
  if ('href' in rest && typeof rest.href === 'string') {
    return <a className={cls} {...(rest as ComponentProps<'a'>)}>{content}</a>;
  }
  const btn = rest as ComponentProps<'button'>;
  return (
    <button type={btn.type ?? 'button'} className={cls} aria-busy={loading || undefined} {...btn} disabled={btn.disabled}>
      {content}
    </button>
  );
}

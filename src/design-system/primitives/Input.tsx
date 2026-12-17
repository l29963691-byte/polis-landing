import { useId, type ComponentProps, type ReactNode } from 'react';
import { CircleAlert } from 'lucide-react';
import { cn } from '@/lib/cn';

export interface InputProps extends Omit<ComponentProps<'input'>, 'size'> {
  label: string;
  hideLabel?: boolean;
  hint?: string;
  error?: string;
  leadingIcon?: ReactNode;
  trailing?: ReactNode;
  size?: 'md' | 'lg';
}

/**
 * Field Muse: fundo --color-field, sem borda, 16px, pílula.
 * Estados: default, hover, focus (anel action), error (anel ink + ícone + texto), disabled.
 */
export function Input({ label, hideLabel, hint, error, leadingIcon, trailing, size = 'md', className, id, ...rest }: InputProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const hintId = `${inputId}-hint`;
  const errId = `${inputId}-err`;
  const describedBy = [error ? errId : null, hint ? hintId : null].filter(Boolean).join(' ') || undefined;
  return (
    <div className={cn('flex w-full flex-col gap-1.5', className)}>
      <label htmlFor={inputId} className={cn('truncate text-cta font-[var(--weight-title)] text-text', hideLabel && 'sr-only')}>
        {label}
      </label>
      <div
        className={cn(
          'flex items-center gap-2 rounded-pill bg-field px-5 text-body transition-colors duration-[var(--dur-fast)]',
          'hover:bg-field-hover focus-within:bg-surface focus-within:ring-2 focus-within:ring-action',
          error && 'ring-2 ring-ink',
          rest.disabled && 'opacity-50',
          size === 'lg' ? 'h-[var(--control-h-lg)]' : 'h-[var(--control-h-md)]',
        )}
      >
        {leadingIcon && <span aria-hidden className="text-muted">{leadingIcon}</span>}
        <input
          id={inputId}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className="h-full w-full truncate bg-transparent text-text outline-none placeholder:text-muted"
          {...rest}
        />
        {trailing}
      </div>
      {error ? (
        <p id={errId} className="flex items-start gap-1.5 text-cta text-text line-clamp-2">
          <CircleAlert aria-hidden className="mt-0.5 size-4 shrink-0" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={hintId} className="text-label text-muted line-clamp-2">{hint}</p>
      ) : null}
    </div>
  );
}

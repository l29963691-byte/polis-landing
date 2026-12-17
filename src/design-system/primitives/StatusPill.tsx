import { ArrowRight, Check, Circle, CircleAlert, Lock } from 'lucide-react';
import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { Spinner } from './Button';

export type StatusState = 'pendente' | 'pronta' | 'executando' | 'concluida' | 'bloqueada' | 'erro';

/** CLAUDE.md §4.3 — forma + preenchimento + ícone + texto; nunca só cor. */
const STYLE: Record<StatusState, string> = {
  pendente: 'border border-gray text-muted bg-transparent',
  pronta: 'border border-action text-action bg-transparent',
  executando: 'border border-action text-action bg-action-soft',
  concluida: 'border border-action bg-action text-on-action',
  bloqueada: 'border border-dashed border-gray text-muted bg-transparent',
  erro: 'border border-ink bg-ink text-bg',
};

const ICON: Record<StatusState, ReactNode> = {
  pendente: <Circle className="size-3.5" />,
  pronta: <ArrowRight className="size-3.5" />,
  executando: <Spinner className="size-3.5" />,
  concluida: <Check className="size-3.5" />,
  bloqueada: <Lock className="size-3.5" />,
  erro: <CircleAlert className="size-3.5" />,
};

export function StatusPill({ state, label, className }: { state: StatusState; label: string; className?: string }) {
  return (
    <span className={cn('inline-flex h-6 max-w-full items-center gap-1 rounded-pill px-2.5 text-label font-[var(--weight-title)]', STYLE[state], className)}>
      <span aria-hidden className="shrink-0">{ICON[state]}</span>
      <span className="truncate">{label}</span>
    </span>
  );
}

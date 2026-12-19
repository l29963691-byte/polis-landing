import { BarChart3, CheckCheck, FileText, GitBranch } from 'lucide-react';
import type { ComponentProps, ReactNode } from 'react';
import { cn } from '@/lib/cn';

export type EvidenceKind = 'extraido' | 'inferido' | 'simulado' | 'validado';

/** CLAUDE.md §4.3: tipo de evidência = marca + borda + ícone + texto (nunca só cor). */
const STYLE: Record<EvidenceKind, string> = {
  extraido: 'border border-viz-1 bg-viz-1 text-on-action',
  inferido: 'border border-dashed border-viz-2 text-action bg-transparent',
  simulado: 'border border-viz-3 text-text hatch-dots',
  validado: 'border border-ink bg-ink text-bg',
};

const ICON: Record<EvidenceKind, ReactNode> = {
  extraido: <FileText className="size-3" />,
  inferido: <GitBranch className="size-3" />,
  simulado: <BarChart3 className="size-3" />,
  validado: <CheckCheck className="size-3" />,
};

export const EVIDENCE_LABEL: Record<EvidenceKind, string> = { extraido: 'Extraído', inferido: 'Inferido', simulado: 'Simulado', validado: 'Validado' };

export interface EvidenceTagProps extends Omit<ComponentProps<'span'>, 'children'> {
  kind: EvidenceKind;
  label?: string;
}

/** Pílula de 20px que marca a origem do dado. Herda StatusPill. */
export function EvidenceTag({ kind, label, className, ...rest }: EvidenceTagProps) {
  return (
    <span className={cn('inline-flex h-5 max-w-full shrink-0 items-center gap-1 rounded-pill px-2 text-label font-[var(--weight-title)]', STYLE[kind], className)} {...rest}>
      <span aria-hidden className="shrink-0">{ICON[kind]}</span>
      <span className="truncate">{label ?? EVIDENCE_LABEL[kind]}</span>
    </span>
  );
}

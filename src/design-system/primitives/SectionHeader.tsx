import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { Heading } from './Heading';
import { Text } from './Text';

export interface SectionHeaderProps {
  id: string;
  title: string;
  subtitle?: string;
  eyebrow?: ReactNode;
  align?: 'center' | 'split';
  className?: string;
}

/** center: coluna centralizada estreita. split: título à esquerda, parágrafo à direita (≥1024). */
export function SectionHeader({ id, title, subtitle, eyebrow, align = 'center', className }: SectionHeaderProps) {
  if (align === 'split') {
    return (
      <div className={cn('grid gap-4 lg:grid-cols-2 lg:items-end lg:gap-[var(--gap-split)]', className)}>
        <div className="flex flex-col items-start gap-4">
          {eyebrow}
          <Heading id={id} level={2} size="h1">{title}</Heading>
        </div>
        {subtitle && <Text variant="body-lg" limit="sectionSub">{subtitle}</Text>}
      </div>
    );
  }
  return (
    <div className={cn('mx-auto flex max-w-[var(--container-narrow)] flex-col items-center gap-4 text-center', className)}>
      {eyebrow}
      <Heading id={id} level={2} size="h1">{title}</Heading>
      {subtitle && <Text variant="body-lg" limit="sectionSub">{subtitle}</Text>}
    </div>
  );
}

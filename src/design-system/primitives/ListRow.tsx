import type { LucideIcon } from 'lucide-react';
import { ChevronRight } from 'lucide-react';
import { cn } from '@/lib/cn';
import { IconTile } from './IconTile';

export interface ListRowProps {
  icon: LucideIcon;
  title: string;
  desc: string;
  href: string;
  /** tile: ícone em IconTile, linha compacta. plain: ícone muted solto, linha arejada (Learn more da referência). */
  variant?: 'tile' | 'plain';
  /** Divisória hairline embaixo. Desligue na última linha de uma lista. */
  divider?: boolean;
}

/** LinkListItem Muse: ícone + título 500 + descrição muted + chevron, divisória hairline. */
export function ListRow({ icon: Icon, title, desc, href, variant = 'tile', divider = true }: ListRowProps) {
  const plain = variant === 'plain';
  return (
    <a
      href={href}
      className={cn(
        'group flex gap-4 px-2 transition-colors duration-[var(--dur-fast)] hover:bg-bg-subtle',
        plain ? 'items-start py-10' : 'min-h-22 items-center py-4',
        divider && 'border-b border-line',
      )}
    >
      {plain ? <Icon aria-hidden className="mt-0.5 size-5 shrink-0 text-muted" strokeWidth={1.75} /> : <IconTile icon={Icon} />}
      <span className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="truncate text-body font-[var(--weight-title)] text-text" title={title}>{title}</span>
        <span className="line-clamp-2 text-cta text-muted" title={desc}>{desc}</span>
      </span>
      <ChevronRight aria-hidden className="size-5 shrink-0 self-center text-muted transition-transform duration-[var(--dur-fast)] group-hover:translate-x-0.5" />
    </a>
  );
}

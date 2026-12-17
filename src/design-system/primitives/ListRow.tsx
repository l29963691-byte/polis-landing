import type { LucideIcon } from 'lucide-react';
import { ChevronRight } from 'lucide-react';
import { IconTile } from './IconTile';

/** LinkListItem Muse: ícone + título 500 + descrição muted + chevron, divisória hairline. */
export function ListRow({ icon, title, desc, href }: { icon: LucideIcon; title: string; desc: string; href: string }) {
  return (
    <a
      href={href}
      className="group flex min-h-22 items-center gap-4 border-b border-line px-2 py-4 transition-colors duration-[var(--dur-fast)] hover:bg-bg-subtle"
    >
      <IconTile icon={icon} />
      <span className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="truncate text-body font-[var(--weight-title)] text-text" title={title}>{title}</span>
        <span className="line-clamp-2 text-cta text-muted" title={desc}>{desc}</span>
      </span>
      <ChevronRight aria-hidden className="size-5 shrink-0 text-muted transition-transform duration-[var(--dur-fast)] group-hover:translate-x-0.5" />
    </a>
  );
}

import { ArrowDown } from 'lucide-react';

/** ScrollCue Muse: pílula discreta "Learn more ↓". */
export function ScrollHint({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      className="inline-flex h-[var(--control-h-sm)] items-center gap-1.5 rounded-pill border border-line px-4 text-cta font-[var(--weight-title)] text-muted transition-colors duration-[var(--dur-fast)] hover:bg-field hover:text-text"
    >
      {label}
      <ArrowDown aria-hidden className="size-4" />
    </a>
  );
}

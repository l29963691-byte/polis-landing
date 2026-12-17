import { cn } from '@/lib/cn';
import { siteConfig } from '../content/site';

/** Monograma SVG + nome (placeholder de marca, siteConfig.name). */
export function Monogram({ size = 32, className }: { size?: number; className?: string }) {
  return (
    <svg aria-hidden width={size} height={size} viewBox="0 0 32 32" className={className}>
      <rect width="32" height="32" rx="10" fill="var(--color-action)" />
      <path d="M10 22V10h6.5a4 4 0 0 1 0 8H10" fill="none" stroke="var(--color-on-action)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="22" cy="22" r="2" fill="var(--color-on-action)" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <a href="#top" className={cn('inline-flex items-center gap-2 rounded-field', className)} aria-label={`${siteConfig.name} home`}>
      <Monogram />
      <span className="text-title tracking-[-0.01em]">{siteConfig.name}</span>
    </a>
  );
}

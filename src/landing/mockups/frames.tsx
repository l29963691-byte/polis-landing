import type { CSSProperties, ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { siteConfig } from '../content/site';
import { G } from './geometry';

function StatusIcons() {
  return (
    <svg width="54" height="12" viewBox="0 0 54 12" fill="currentColor" aria-hidden>
      <rect x="0" y="8" width="3" height="4" rx="1" />
      <rect x="5" y="6" width="3" height="6" rx="1" />
      <rect x="10" y="3" width="3" height="9" rx="1" />
      <rect x="15" y="0" width="3" height="12" rx="1" />
      <path d="M27 3.5a8 8 0 0 1 9 0l-1.3 1.5a6 6 0 0 0-6.4 0zM29.3 6.2a4.5 4.5 0 0 1 4.4 0L31.5 9z" />
      <rect x="40" y="1" width="12" height="10" rx="3" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <rect x="42" y="3" width="7" height="6" rx="1.5" />
    </svg>
  );
}

/** Moldura de celular 300×620: bezel 10, raio 44, dynamic island, status 9:41. */
export function PhoneFrame({ children, className, style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  const { w, h, bezel, radius, island } = G.phone;
  return (
    <div className={cn('relative bg-ink', className)} style={{ width: w, height: h, borderRadius: radius, padding: bezel, ...style }}>
      <div className="relative h-full w-full overflow-hidden bg-bg" style={{ borderRadius: radius - bezel }}>
        <div className="flex h-11 items-center justify-between px-6 text-label font-[var(--weight-title)] text-text">
          <span className="tabular">9:41</span>
          <StatusIcons />
        </div>
        <div aria-hidden className="absolute left-1/2 top-2.5 -translate-x-1/2 rounded-pill bg-ink" style={{ width: island.w, height: island.h }} />
        <div className="h-[calc(100%-2.75rem)] overflow-hidden">{children}</div>
      </div>
    </div>
  );
}

/** Moldura de navegador 720×440: 3 dots + pílula de URL. */
export function BrowserFrame({ children, url = siteConfig.domain, className }: { children: ReactNode; url?: string; className?: string }) {
  const { w, h, bar } = G.browser;
  return (
    <div className={cn('overflow-hidden rounded-media border border-line bg-surface', className)} style={{ width: w, height: h }}>
      <div className="flex items-center gap-3 border-b border-line bg-bg px-4" style={{ height: bar }}>
        <span className="flex gap-1.5">
          {[0, 1, 2].map((i) => <span key={i} className="size-2.5 rounded-pill bg-field-hover" />)}
        </span>
        <span className="mx-auto flex h-6 w-60 items-center justify-center truncate rounded-pill bg-field px-3 text-label text-muted">{url.slice(0, 28)}</span>
        <span className="w-10" />
      </div>
      <div style={{ height: h - bar }} className="overflow-hidden">{children}</div>
    </div>
  );
}

import { ArrowLeftRight, Globe } from 'lucide-react';
import { cn } from '@/lib/cn';
import { Avatar } from '@/design-system/primitives';
import * as M from '../content/mock-data';
import { G } from './geometry';

const box = (g: { w: number; h: number }) => ({ width: g.w, height: g.h });

export function ChatThread({ className }: { className?: string }) {
  return (
    <div className={cn('flex flex-col gap-3 p-4', className)} style={box(G.chat)}>
      <div className="flex items-center gap-2 border-b border-line pb-3">
        <Avatar initials="AI" size={28} tint="action" />
        <span className="text-cta font-[var(--weight-title)]">Assistant</span>
        <span className="ml-auto size-2 rounded-pill bg-action" />
      </div>
      {M.chat.map((m, i) => (
        <p
          key={i}
          className={cn(
            'max-w-[85%] rounded-panel px-3 py-2 text-cta line-clamp-4',
            m.from === 'user' ? 'self-end rounded-br-md bg-action text-on-action' : 'self-start rounded-bl-md bg-field text-text',
          )}
        >
          {m.text.slice(0, 90)}
        </p>
      ))}
      <span className="inline-flex items-center gap-1.5 self-start rounded-pill border border-action px-3 py-1 text-label font-[var(--weight-title)] text-action">
        <ArrowLeftRight className="size-3.5" /> {M.chatAction}
      </span>
      <span className="flex gap-1 self-start rounded-panel bg-field px-3 py-2.5">
        {[0, 1, 2].map((i) => (
          <span key={i} className="size-1.5 rounded-pill bg-gray" style={{ animation: `typing 1.2s ${i * 0.15}s infinite` }} />
        ))}
      </span>
    </div>
  );
}

export function BrowserSnippet({ className }: { className?: string }) {
  return (
    <div className={cn('w-56 overflow-hidden rounded-panel border border-line bg-surface shadow-float', className)}>
      <div className="flex items-center gap-1.5 border-b border-line px-3 py-2">
        <Globe className="size-3.5 text-muted" />
        <span className="truncate text-label text-muted">dex.lorem.xyz/swap</span>
      </div>
      <div className="flex flex-col gap-2 p-3">
        <span className="h-2 w-3/4 rounded-pill bg-field" />
        <span className="h-2 w-1/2 rounded-pill bg-field" />
        <span className="mt-1 h-7 w-full rounded-pill bg-action-soft" />
      </div>
    </div>
  );
}

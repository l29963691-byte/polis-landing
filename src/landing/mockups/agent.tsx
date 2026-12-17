import { ArrowLeftRight, Check, ChevronRight, Circle, Globe, Lightbulb, Repeat, ShieldCheck, SplitSquareHorizontal } from 'lucide-react';
import { cn } from '@/lib/cn';
import { shortAddress } from '@/lib/format';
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

function Row({ k, v, mono }: { k: string; v: string; mono?: boolean }) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-line py-2 last:border-0">
      <span className="text-label text-muted">{k}</span>
      <span className={cn('truncate text-cta', mono && 'font-mono text-label')}>{v}</span>
    </div>
  );
}

export function TxApprovalCard({ className }: { className?: string }) {
  const t = M.txApproval;
  return (
    <div className={cn('flex flex-col gap-3 rounded-media border border-line bg-surface p-4', className)} style={box(G.txApproval)}>
      <div className="flex items-center gap-2">
        <span className="flex size-8 items-center justify-center rounded-field bg-action-soft text-action"><ShieldCheck className="size-4" /></span>
        <span className="text-cta font-[var(--weight-title)]">{t.title}</span>
      </div>
      <div>
        <Row k="To" v={shortAddress(t.to)} mono />
        <Row k="Network" v={t.network} />
        <Row k="Fee estimate" v={t.fee} />
      </div>
      <div className="rounded-panel bg-field p-3">
        <p className="text-label text-muted">Simulation</p>
        <div className="mt-1 flex items-center justify-between text-cta">
          <span>You send</span><span className="tabular font-[var(--weight-title)]">−{t.send}</span>
        </div>
        <div className="flex items-center justify-between text-cta">
          <span>You receive</span><span className="tabular font-[var(--weight-title)] text-action">+{t.receive}</span>
        </div>
      </div>
      <div className="mt-auto flex flex-col gap-2">
        <span className="flex h-10 items-center justify-center rounded-pill bg-action text-cta font-[var(--weight-title)] text-on-action">{t.allow}</span>
        <span className="flex h-10 items-center justify-center rounded-pill bg-field text-cta font-[var(--weight-title)]">{t.deny}</span>
      </div>
    </div>
  );
}

/** Campos somente leitura e mascarados — nunca um input real de chave. */
export function KeyVaultCard({ className }: { className?: string }) {
  const v = M.vault;
  return (
    <div className={cn('flex flex-col gap-3 rounded-media border border-line bg-surface p-5 shadow-overlay', className)} style={box(G.vault)}>
      <span className="flex size-10 items-center justify-center self-center rounded-field bg-action-soft text-action"><ShieldCheck className="size-5" /></span>
      <p className="text-center text-cta font-[var(--weight-title)]">{v.title}</p>
      {v.fields.map((f, i) => (
        <div key={f} aria-label={f} className="flex h-9 items-center rounded-pill bg-field px-4 text-cta text-muted">
          {i === v.fields.length - 1 ? <span className="font-mono tracking-[0.2em]">••••••••••</span> : <span className="truncate">{f}</span>}
        </div>
      ))}
      <div className="mt-auto flex flex-col items-stretch gap-1">
        <span className="flex h-9 items-center justify-center rounded-pill bg-action text-cta font-[var(--weight-title)] text-on-action">{v.enter}</span>
        <span className="flex h-8 items-center justify-center text-label font-[var(--weight-title)]">{v.cancel}</span>
      </div>
    </div>
  );
}

export function GoalList({ className }: { className?: string }) {
  return (
    <div className={cn('flex flex-col gap-1 rounded-media border border-line bg-surface p-3', className)} style={box(G.goals)}>
      <p className="px-2 pb-1 text-cta font-[var(--weight-title)]">Goals</p>
      {M.goals.map((g) => (
        <div key={g.label} className={cn('flex h-11 items-center gap-2 rounded-field px-2', g.active && 'bg-action-soft text-action')}>
          {g.done ? (
            <span className="flex size-5 items-center justify-center rounded-pill bg-action text-on-action"><Check className="size-3" /></span>
          ) : (
            <Circle className={cn('size-5', g.active ? 'text-action' : 'text-gray')} />
          )}
          <span className={cn('truncate text-cta', g.done && 'text-muted line-through')}>{g.label.slice(0, 24)}</span>
        </div>
      ))}
    </div>
  );
}

export function IdeasCard({ className }: { className?: string }) {
  const icons = [Repeat, Lightbulb, SplitSquareHorizontal];
  return (
    <div className={cn('flex flex-col gap-2 rounded-media border border-line bg-surface p-4 shadow-float', className)} style={box(G.ideas)}>
      <p className="text-cta font-[var(--weight-title)]">Ideas</p>
      {M.ideas.map((it, i) => {
        const Icon = icons[i] ?? Lightbulb;
        return (
          <div key={it.title} className="flex gap-2.5 border-t border-line pt-2.5">
            <span className="flex size-7 shrink-0 items-center justify-center rounded-field bg-action-soft text-action"><Icon className="size-3.5" /></span>
            <div className="min-w-0">
              <p className="truncate text-cta font-[var(--weight-title)]">{it.title}</p>
              <p className="line-clamp-2 text-label text-muted">{it.desc}</p>
            </div>
            <ChevronRight className="ml-auto size-4 shrink-0 self-center text-muted" />
          </div>
        );
      })}
    </div>
  );
}

import type { CSSProperties } from 'react';
import { ArrowDownLeft, ArrowLeftRight, ArrowUpRight, DollarSign, PiggyBank, TrendingDown, TrendingUp, Wallet } from 'lucide-react';
import { cn } from '@/lib/cn';
import { formatAmount, formatDelta, formatUsd, shortAddress } from '@/lib/format';
import { Avatar, StatusPill, type StatusState } from '@/design-system/primitives';
import * as M from '../content/mock-data';
import { G } from './geometry';

const box = (g: { w: number; h: number }) => ({ width: g.w, height: g.h });

/** Delta: positivo = azul + seta ↑; negativo = tinta + seta ↓ (sem vermelho, CLAUDE.md §4.3). */
export function Delta({ value, className }: { value: number; className?: string }) {
  const up = value >= 0;
  const Icon = up ? TrendingUp : TrendingDown;
  return (
    <span className={cn('inline-flex items-center gap-0.5 text-label font-[var(--weight-title)] tabular', up ? 'text-action' : 'text-text', className)}>
      <Icon aria-hidden className="size-3" />
      {formatDelta(value)}
    </span>
  );
}

const TX_STATE: Record<M.TxStatus, StatusState> = { Confirmed: 'concluida', Pending: 'executando', Failed: 'erro' };

export function WalletCard({ className }: { className?: string }) {
  const w = M.wallet;
  return (
    <div className={cn('flex flex-col justify-between rounded-media border border-line bg-surface p-4', className)} style={box(G.wallet)}>
      <div className="flex items-center gap-2">
        <Avatar initials="0x" size={28} tint="viz4" />
        <span className="font-mono text-label text-text">{shortAddress(w.address)}</span>
        <span className="ml-auto truncate rounded-pill bg-field px-2 py-0.5 text-label text-muted">{w.network}</span>
      </div>
      <div>
        <p className="text-label text-muted">{w.balanceLabel}</p>
        <p className="tabular text-h3 leading-none tracking-[-0.02em]">{formatUsd(w.balance)}</p>
      </div>
      <div className="grid grid-cols-3 gap-1.5">
        {w.actions.map((a, i) => {
          const Icon = [ArrowDownLeft, ArrowUpRight, ArrowLeftRight][i] ?? ArrowUpRight;
          return (
            <span key={a} className={cn('flex h-8 items-center justify-center gap-1 rounded-pill text-label font-[var(--weight-title)]', i === 1 ? 'bg-action text-on-action' : 'bg-field text-text')}>
              <Icon className="size-3.5" />{a}
            </span>
          );
        })}
      </div>
    </div>
  );
}

export function TokenList({ className }: { className?: string }) {
  return (
    <div className={cn('rounded-media border border-line bg-surface px-3', className)} style={box(G.tokenList)}>
      {M.tokens.map((t, i) => (
        <div key={t.symbol} className={cn('flex items-center gap-2.5', i > 0 && 'border-t border-line')} style={{ height: G.tokenList.row - 2 }}>
          <Avatar initials={t.symbol.slice(0, 2)} size={32} tint={(['soft', 'viz4', 'field'] as const)[i]} />
          <div className="min-w-0 flex-1">
            <p className="text-cta font-[var(--weight-title)]">{t.symbol}</p>
            <p className="truncate text-label text-muted" title={t.name}>{t.name.slice(0, 18)}</p>
          </div>
          <div className="text-right">
            <p className="tabular text-cta">{t.balance === 0 ? '—' : formatAmount(t.balance)}</p>
            <div className="flex items-center justify-end gap-1.5">
              <span className="tabular text-label text-muted">{formatUsd(t.usd)}</span>
              <Delta value={t.delta} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function ActivityFeed({ className, rows = 3, style }: { className?: string; rows?: number; style?: CSSProperties }) {
  return (
    <div className={cn('rounded-media border border-line bg-surface px-3', className)} style={{ ...box(G.activity), ...style }}>
      {M.activity.slice(0, rows).map((a, i) => (
        <div key={a.label} className={cn('flex items-center gap-2.5', i > 0 && 'border-t border-line')} style={{ height: G.activity.row + 2 }}>
          <span className={cn('flex size-8 shrink-0 items-center justify-center rounded-field', a.amount > 0 ? 'bg-action-soft text-action' : 'bg-field text-text')}>
            {a.amount > 0 ? <ArrowDownLeft className="size-4" /> : <ArrowUpRight className="size-4" />}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-cta font-[var(--weight-title)]">{a.label.slice(0, 22)}</p>
            <p className="text-label text-muted">{a.date}</p>
          </div>
          <div className="flex flex-col items-end gap-1">
            <span className={cn('tabular text-cta font-[var(--weight-title)]', a.amount > 0 ? 'text-action' : 'text-text')}>
              {a.amount > 0 ? '+' : '−'}{formatUsd(Math.abs(a.amount))}
            </span>
            <StatusPill state={TX_STATE[a.status]} label={a.status} className="h-5 px-2" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function FloatingStat({ index = 0, className }: { index?: number; className?: string }) {
  const s = M.floatingStats[index] ?? M.floatingStats[0]!;
  const Icon = [PiggyBank, DollarSign, TrendingUp][index] ?? PiggyBank;
  return (
    <div className={cn('flex flex-col justify-between rounded-panel border border-line bg-surface p-3 shadow-float', className)} style={box(G.floatingStat)}>
      <div className="flex items-center gap-1.5">
        <span className="flex size-7 items-center justify-center rounded-field bg-action-soft text-action"><Icon className="size-3.5" /></span>
        <span className="truncate text-label text-muted">{s.label}</span>
      </div>
      <div>
        <p className="tabular text-title leading-tight">{s.value}</p>
        <p className="truncate text-label text-muted">{s.caption}</p>
      </div>
    </div>
  );
}

export function StakingGoalCard({ className }: { className?: string }) {
  const g = M.stakingGoal;
  const pct = Math.round((g.current / g.target) * 100);
  return (
    <div className={cn('flex flex-col justify-between rounded-panel border border-line bg-surface p-4', className)} style={box(G.stakingGoal)}>
      <div className="flex items-center justify-between">
        <span className="truncate text-cta font-[var(--weight-title)]">{g.label}</span>
        <span className="tabular text-label text-action">{pct}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-pill bg-field">
        <div className="h-full rounded-pill bg-action" style={{ width: `${pct}%` }} />
      </div>
      <p className="tabular text-label text-muted">
        <span className="text-text">{formatUsd(g.current, { decimals: 0 })}</span> / {formatUsd(g.target, { decimals: 0 })}
      </p>
    </div>
  );
}

export function PortfolioBarChart({ className, style }: { className?: string; style?: CSSProperties }) {
  const { w, h } = G.portfolio;
  const max = Math.max(...M.portfolioBars);
  const chartH = 120;
  const bw = 12;
  const gap = (w - 32 - bw * M.portfolioBars.length) / (M.portfolioBars.length - 1);
  return (
    <div className={cn('rounded-media border border-line bg-surface p-4', className)} style={{ width: w, height: h, ...style }}>
      <p className="text-label text-muted">Portfolio value</p>
      <p className="tabular text-title">{formatUsd(M.portfolioTotal)}</p>
      <svg width={w - 32} height={chartH} className="mt-3" aria-hidden>
        {M.portfolioBars.map((v, i) => {
          const bh = (v / max) * chartH;
          const last = i === M.portfolioBars.length - 1;
          return <rect key={i} x={i * (bw + gap)} y={chartH - bh} width={bw} height={bh} rx={4} fill={last ? 'var(--viz-1)' : 'var(--viz-4)'} />;
        })}
      </svg>
    </div>
  );
}

export function SparkLine({ points, width, height }: { points: number[]; width: number; height: number }) {
  const min = Math.min(...points);
  const max = Math.max(...points);
  const d = points
    .map((p, i) => `${i === 0 ? 'M' : 'L'}${((i / (points.length - 1)) * width).toFixed(1)},${(height - ((p - min) / (max - min || 1)) * height).toFixed(1)}`)
    .join(' ');
  return (
    <svg width={width} height={height} viewBox={`0 -2 ${width} ${height + 4}`} aria-hidden>
      <path d={`${d} L${width},${height} L0,${height} Z`} fill="var(--color-action-soft)" />
      <path d={d} fill="none" stroke="var(--viz-1)" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function TrendingCard({ className }: { className?: string }) {
  const t = M.trending;
  return (
    <div className={cn('flex flex-col gap-2 rounded-media border border-line bg-surface p-4', className)} style={box(G.trending)}>
      <p className="text-cta font-[var(--weight-title)]">{t.title}</p>
      <SparkLine points={t.points} width={G.trending.w - 32} height={48} />
      <div className="flex items-center gap-2">
        <Avatar initials={t.symbol.slice(0, 2)} size={24} tint="viz4" />
        <span className="text-cta font-[var(--weight-title)]">{t.symbol}</span>
        <span className="tabular ml-auto text-cta">${t.price}</span>
        <Delta value={t.delta} />
      </div>
    </div>
  );
}

export function ReportCard({ className }: { className?: string }) {
  return (
    <div className={cn('relative flex flex-col gap-3 overflow-hidden rounded-panel border border-line bg-surface p-4', className)} style={box(G.report)}>
      <p className="text-label font-[var(--weight-title)] tracking-[0.12em] text-muted">{M.report.title}</p>
      {[100, 80, 92, 64, 86].map((w, i) => <span key={i} className="block h-2 rounded-pill bg-field" style={{ width: `${w}%` }} />)}
      <div className="mt-auto flex items-center justify-between border-t border-line pt-3">
        <span className="text-label text-muted">Total</span>
        <span className="tabular text-cta font-[var(--weight-title)]">{M.report.total}</span>
      </div>
      <DollarSign aria-hidden className="absolute -right-3 top-6 size-20 text-field" strokeWidth={1.5} />
    </div>
  );
}

export function BrandTile({ className }: { className?: string }) {
  return (
    <span className={cn('flex size-14 items-center justify-center rounded-panel bg-action text-on-action shadow-float', className)}>
      <Wallet className="size-6" />
    </span>
  );
}

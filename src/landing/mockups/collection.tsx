import { Calendar, Coins, Heart, Network, Star } from 'lucide-react';
import { cn } from '@/lib/cn';
import { Avatar } from '@/design-system/primitives';
import * as M from '../content/mock-data';
import { ART, G } from './geometry';

const box = (g: { w: number; h: number }) => ({ width: g.w, height: g.h });

/** Glifo de rede: forma da rampa sobre o tile (sem logos reais). `tone` define a cor do traço. */
function Glyph({ i, shape, onDark }: { i: number; shape: number; onDark: boolean }) {
  const a = onDark ? 'var(--color-surface)' : ART[i % 2 === 0 ? 0 : 1]!;
  const b = onDark ? ART[2] : ART[(i + 2) % 4]!;
  return (
    <svg viewBox="0 0 40 40" className="size-8" aria-hidden>
      {shape === 0 && <><circle cx="20" cy="20" r="12" fill={a} /><circle cx="20" cy="20" r="5" fill={b} /></>}
      {shape === 1 && <rect x="10" y="10" width="20" height="20" rx="6" fill={a} transform="rotate(45 20 20)" />}
      {shape === 2 && <path d="M20 7l13 24H7z" fill={a} />}
      {shape === 3 && <><path d="M9 26a11 11 0 0 1 22 0" stroke={a} strokeWidth="4.5" fill="none" strokeLinecap="round" /><circle cx="20" cy="26" r="3.5" fill={b} /></>}
      {shape === 4 && <><rect x="8" y="12" width="10" height="16" rx="3" fill={a} /><rect x="22" y="8" width="10" height="20" rx="3" fill={b} /></>}
      {shape === 5 && <path d="M10 20h20M20 10v20" stroke={a} strokeWidth="5" strokeLinecap="round" />}
    </svg>
  );
}

/** Fundos dos tiles (ícones de app): só tokens da família. `true` = fundo escuro (glifo claro). */
const TILE_BG: readonly [string, boolean][] = [
  ['bg-surface', false], ['bg-action', true], ['bg-ink', true], ['bg-action-soft', false], ['bg-viz-4', false], ['bg-viz-2', true],
];

/**
 * Grade 6×6 de redes no estilo grade de apps da referência:
 * miolo 4×4 nítido; anel externo desfocado e esmaecido; cantos ainda mais.
 */
export function ChainGrid({ className }: { className?: string }) {
  const { w, h, tile, cols, rows } = G.chainGrid;
  const gapX = (w - tile * cols) / (cols - 1);
  const gapY = (h - tile * rows) / (rows - 1);
  return (
    <div className={cn('grid', className)} style={{ width: w, height: h, gridTemplateColumns: `repeat(${cols}, ${tile}px)`, gap: `${gapY}px ${gapX}px` }}>
      {M.chains.map((c, i) => {
        const r = Math.floor(i / cols);
        const col = i % cols;
        const edgeR = r === 0 || r === rows - 1;
        const edgeC = col === 0 || col === cols - 1;
        const [bg, dark] = TILE_BG[(r * 4 + col * 5) % TILE_BG.length]!;
        return (
          <span
            key={c}
            className={cn(
              'flex items-center justify-center rounded-[var(--radius-tile)] shadow-sm ring-1 ring-line',
              bg,
              edgeR && edgeC ? 'opacity-40 blur-sm' : edgeR || edgeC ? 'opacity-60 blur-xs' : '',
            )}
            style={{ width: tile, height: tile }}
          >
            <Glyph i={i} shape={(r * 5 + col * 7) % 6} onDark={dark} />
          </span>
        );
      })}
    </div>
  );
}

/** Arte gerada em SVG (gradiente + formas). */
export function AssetArt({ seed = 0, className }: { seed?: number; className?: string }) {
  const id = `art-${seed}`;
  return (
    <svg viewBox="0 0 200 160" className={className} preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={ART[3]} />
          <stop offset="1" stopColor={ART[(seed + 1) % 3]} />
        </linearGradient>
      </defs>
      <rect width="200" height="160" fill={`url(#${id})`} />
      <circle cx={70 + seed * 20} cy="70" r="38" fill={ART[0]} opacity=".85" />
      <rect x="110" y="60" width="56" height="56" rx="16" fill={ART[2]} transform="rotate(12 138 88)" />
      <circle cx="60" cy="60" r="10" fill={ART[3]} />
    </svg>
  );
}

export function NftCard({ variant = 'personal', className }: { variant?: 'personal' | 'business'; className?: string }) {
  const a = M.assets[variant];
  return (
    <div className={cn('flex flex-col overflow-hidden rounded-media border border-line bg-surface p-3 shadow-float', className)} style={box(G.nft)}>
      <AssetArt seed={variant === 'personal' ? 0 : 1} className="h-40 w-full overflow-hidden rounded-panel" />
      <div className="mt-3 flex items-center gap-2">
        <span className="truncate text-cta font-[var(--weight-title)]">{a.name.slice(0, 18)}</span>
      </div>
      <div className="mt-auto flex items-center justify-between">
        <span className="truncate rounded-pill bg-field px-2 py-0.5 text-label text-muted">{a.collection}</span>
        <span className="tabular text-cta font-[var(--weight-title)]">{a.price}</span>
      </div>
    </div>
  );
}

export function CreateVaultCard({ variant = 'personal', className }: { variant?: 'personal' | 'business'; className?: string }) {
  const v = M.createVault[variant];
  const fields = [
    { icon: Network, k: 'Network', v: v.network },
    { icon: Coins, k: 'Asset', v: v.asset },
    { icon: Calendar, k: 'Unlock date', v: v.unlock },
  ];
  return (
    <div className={cn('flex flex-col gap-2.5 rounded-media border border-line bg-surface p-4', className)} style={box(G.createVault)}>
      <div className="grid grid-cols-3 gap-2">
        {fields.map((f) => (
          <div key={f.k} className="rounded-field bg-field p-2.5">
            <f.icon className="size-4 text-action" />
            <p className="mt-1.5 text-label text-muted">{f.k}</p>
            <p className="truncate text-cta font-[var(--weight-title)]">{f.v}</p>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between rounded-field bg-field px-3 py-2">
        <span className="text-label text-muted">Lock amount</span>
        <span className="tabular text-cta">{variant === 'personal' ? '2.50 ETH' : '25,000 USDC'}</span>
      </div>
      <span className="mt-auto flex h-10 items-center justify-center rounded-pill bg-action text-cta font-[var(--weight-title)] text-on-action">{v.cta}</span>
    </div>
  );
}

export function InboxCard({ className }: { className?: string }) {
  return (
    <div className={cn('flex flex-col gap-2 rounded-media border border-line bg-surface p-4', className)} style={box(G.inbox)}>
      <div className="flex gap-1 rounded-pill bg-field p-1">
        {M.inbox.tabs.map((t, i) => (
          <span key={t} className={cn('flex h-7 flex-1 items-center justify-center gap-1 rounded-pill text-label font-[var(--weight-title)]', i === 0 ? 'bg-surface text-action shadow-sm' : 'text-muted')}>
            {t}
            {i === 0 && <span className="rounded-pill bg-action px-1.5 text-on-action">{M.inbox.count}</span>}
          </span>
        ))}
      </div>
      {M.inbox.rows.map((r, i) => (
        <div key={r.title} className={cn('flex items-center gap-2.5 py-1.5', i > 0 && 'border-t border-line')}>
          <Avatar initials={r.who} size={32} tint={i === 0 ? 'soft' : 'viz4'} />
          <div className="min-w-0">
            <p className="truncate text-cta font-[var(--weight-title)]">{r.title}</p>
            <p className="truncate text-label text-muted">{r.preview}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export function AttestationCard({ className }: { className?: string }) {
  const a = M.attestation;
  return (
    <div className={cn('flex flex-col gap-2 rounded-media border border-line bg-surface p-4', className)} style={box(G.attestation)}>
      <div className="flex items-center gap-1">
        {[0, 1, 2, 3, 4].map((i) => <Star key={i} className="size-4 fill-action text-action" />)}
        <span className="tabular ml-1 text-cta font-[var(--weight-title)]">{a.score}</span>
      </div>
      <p className="line-clamp-2 text-cta">{a.text.slice(0, 80)}</p>
      <div className="mt-auto flex items-center gap-2">
        <Avatar initials="LO" size={24} tint="viz4" />
        <span className="truncate text-label text-muted">{a.handle}</span>
        <span className="ml-auto inline-flex items-center gap-1 rounded-pill bg-action-soft px-2 py-0.5 text-label text-action">
          <Heart className="size-3 fill-action" />{a.count}
        </span>
      </div>
    </div>
  );
}

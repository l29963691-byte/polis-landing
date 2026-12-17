import type { CSSProperties, ReactNode } from 'react';
import { ArrowUp, Coins, FileText, Globe, Mic, Plus } from 'lucide-react';
import { cn } from '@/lib/cn';
import { Avatar } from '@/design-system/primitives';
import { siteConfig } from '../content/site';
import { ChainGrid } from './collection';
import { GoalList, IdeasCard, KeyVaultCard, TxApprovalCard } from './agent';
import { ART, G } from './geometry';

/**
 * Cenas dos 6 FeatureRows (design 500×474, zoom 1.2). Telas sem bezel, como na referência:
 * cartão branco de raio grande, avatar do agente no topo, compositor no rodapé.
 */

/** Tela de conversa: superfície clara, raio de mídia grande, avatar sobreposto à borda superior. */
export function ScreenCard({ children, status, composer = 'Message', className, style, h = G.screen.h }: {
  children?: ReactNode; status: string; composer?: string; className?: string; style?: CSSProperties; h?: number;
}) {
  return (
    <div className={cn('absolute', className)} style={{ width: G.screen.w, height: h, ...style }}>
      <div className="relative h-full w-full rounded-[var(--radius-xl)] border border-line bg-surface shadow-float">
        <div className="absolute inset-x-0 -top-5 flex flex-col items-center">
          <Avatar initials="AI" size={40} tint="viz4" />
          <span className="mt-1 text-label font-[var(--weight-title)]">{siteConfig.name}</span>
          <span className="mt-0.5 rounded-pill bg-surface px-2 py-0.5 text-label text-muted shadow-sm">{status}</span>
        </div>
        <div className="absolute inset-x-0 top-24 bottom-16">{children}</div>
        <div className="absolute inset-x-3 bottom-3 flex h-10 items-center gap-2 rounded-pill bg-surface px-3 text-label text-muted shadow-sm">
          <Plus className="size-3.5" /> <span className="flex-1 truncate">{composer}</span> <Mic className="size-3.5" />
        </div>
      </div>
    </div>
  );
}

function Bubble({ children, from = 'agent', className, style }: { children: ReactNode; from?: 'agent' | 'user'; className?: string; style?: CSSProperties }) {
  return (
    <p
      className={cn(
        'absolute line-clamp-3 rounded-panel px-3 py-2 text-label',
        from === 'user' ? 'bg-action-soft text-text' : 'border border-line bg-surface text-text shadow-sm',
        className,
      )}
      style={style}
    >
      {children}
    </p>
  );
}

const SCENE = { position: 'relative', width: G.scene.w, height: G.scene.h } as const;

/** 1 · Agente com computador próprio: chat + cartão "Browser" escolhendo rota + moedas flutuando. */
export function SceneCloud() {
  return (
    <div style={SCENE}>
      <ScreenCard status="Routing swap…" className="left-[130px] top-2.5" />
      <Bubble className="left-[100px] top-[110px] w-[200px]">Gas just dropped on the L2 you track: 0.4 gwei. Bridge now?</Bubble>
      <Bubble from="user" className="left-[238px] top-[172px]">Yes, bridge 0.5</Bubble>
      <Bubble from="user" className="left-[226px] top-[208px]">Then stake it</Bubble>
      <div className="absolute left-[94px] top-[250px] w-[200px] rounded-panel border border-line bg-surface p-3 shadow-float">
        <div className="flex items-center gap-2">
          <span className="flex size-6 items-center justify-center rounded-pill bg-action-soft text-action"><Globe className="size-3.5" /></span>
          <span className="flex flex-col"><span className="text-label font-[var(--weight-title)]">Browser</span><span className="text-label text-muted">Selecting route…</span></span>
        </div>
        <div className="mt-3 grid grid-cols-10 gap-1">
          {Array.from({ length: 40 }, (_, i) => (
            <span key={i} className={cn('aspect-square rounded-[3px]', i === 23 || i === 24 ? 'bg-action' : 'bg-viz-4')} />
          ))}
        </div>
        <span className="mt-3 flex h-7 items-center justify-center rounded-pill bg-field text-label font-[var(--weight-title)]">Open browser</span>
      </div>
      {[
        { x: 322, y: 196, s: 20 }, { x: 346, y: 232, s: 14 }, { x: 330, y: 268, s: 24 },
        { x: 312, y: 306, s: 16 }, { x: 348, y: 330, s: 20 }, { x: 318, y: 364, s: 38 },
      ].map((c, i) => (
        <span key={`${c.x}-${c.y}`} aria-hidden className="absolute flex items-center justify-center rounded-pill text-on-action shadow-sm" style={{ left: c.x, top: c.y, width: c.s, height: c.s, background: ART[i % 3] }}>
          <Coins style={{ width: c.s * 0.55, height: c.s * 0.55 }} />
        </span>
      ))}
    </div>
  );
}

/** Companheiro abstrato (orbe com olhos) — sem mascote de terceiros. */
function Companion({ size = 150 }: { size?: number }) {
  return (
    <svg viewBox="0 0 120 120" width={size} height={size} aria-hidden>
      <defs>
        <radialGradient id="companion-g" cx=".35" cy=".3" r=".8">
          <stop offset="0" stopColor={ART[3]} />
          <stop offset="1" stopColor={ART[1]} />
        </radialGradient>
      </defs>
      <path d="M60 10c26 0 40 22 40 50v40H20V60c0-28 14-50 40-50z" fill="url(#companion-g)" />
      <ellipse cx="60" cy="58" rx="28" ry="22" fill={ART[3]} />
      <circle cx="50" cy="56" r="4" fill="var(--viz-ink)" />
      <circle cx="70" cy="56" r="4" fill="var(--viz-ink)" />
      <path d="M54 66q6 4 12 0" stroke="var(--viz-ink)" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    </svg>
  );
}

/** 2 · Pessoal e capaz: tela da frente com documento + tela de trás com o companheiro. */
export function ScenePersonal() {
  return (
    <div style={SCENE}>
      <div className="absolute left-[270px] top-[74px] h-[320px] w-[190px] overflow-hidden rounded-[var(--radius-xl)] border border-line bg-surface shadow-float">
        <div className="flex h-[150px] items-end justify-center bg-gradient-panel"><Companion size={130} /></div>
        <Bubble className="left-3 top-[162px] w-[166px]">Found the vault you liked. APY is back above 5%.</Bubble>
        <Bubble from="user" className="right-3 top-[222px]">Nice!</Bubble>
        <Bubble from="user" className="right-3 top-[260px]">Deposit 200 USDC?</Bubble>
      </div>
      <ScreenCard status="Done" composer="Send it" className="left-[110px] top-6" h={420} />
      <Bubble className="left-[80px] top-[116px] w-[200px]">Filled out the airdrop claim from your inbox: it was due today.</Bubble>
      <div className="absolute left-[76px] top-[174px] w-[220px] rounded-panel border border-line bg-surface p-3 shadow-float">
        <p className="text-label text-muted">claim.lorem.xyz</p>
        <p className="text-label font-[var(--weight-title)]">Airdrop claim · Season 3</p>
        <div className="mt-2 flex flex-col gap-1.5">
          {[80, 64, 72].map((w) => <span key={w} className="h-1.5 rounded-pill bg-field" style={{ width: `${w}%` }} />)}
        </div>
        <div className="mt-3 flex items-center gap-2 border-t border-line pt-2">
          <span className="flex size-7 items-center justify-center rounded-field bg-ink text-on-action"><FileText className="size-3.5" /></span>
          <span className="flex flex-col"><span className="text-label font-[var(--weight-title)]">Signed claim</span><span className="text-label text-muted">PDF</span></span>
        </div>
      </div>
      <Bubble from="user" className="left-[200px] top-[308px]">Omg, forgot!</Bubble>
      <span className="absolute left-[126px] top-[348px] flex gap-1 rounded-panel border border-line bg-surface px-3 py-2.5 shadow-sm">
        {[0, 1, 2].map((i) => <span key={i} className="size-1.5 rounded-pill bg-gray" />)}
      </span>
      <div className="absolute left-[80px] top-[390px] flex h-11 w-[240px] items-center gap-2 rounded-pill border border-line bg-surface px-3 text-label shadow-float">
        <Plus className="size-3.5 text-muted" /> <span className="flex-1">Send it</span>
        <span className="flex size-7 items-center justify-center rounded-pill bg-action-soft text-action"><ArrowUp className="size-3.5" /></span>
      </div>
    </div>
  );
}

/** 3 · Controle: chat + aprovação de transação (Allow/Deny) sobreposta. */
export function SceneControl() {
  return (
    <div style={SCENE}>
      <ScreenCard status="Placing order…" className="left-[150px] top-2.5" />
      <Bubble className="left-[160px] top-[92px] w-[200px]">Found a better route for your swap. Fee is $1.20.</Bubble>
      <TxApprovalCard className="absolute left-[90px] top-[156px] origin-top-left scale-[.85] shadow-float" />
    </div>
  );
}

/** 4 · Confiança: cofre de chaves somente leitura, sozinho. */
export function SceneTrust() {
  return (
    <div style={SCENE} className="flex items-center justify-center">
      <KeyVaultCard />
    </div>
  );
}

/** 5 · Proativo: lista de metas atrás, cartão de ideias à frente. */
export function SceneGoals() {
  return (
    <div style={SCENE}>
      <GoalList className="absolute left-[40px] top-[140px] shadow-float" />
      <IdeasCard className="absolute left-[220px] top-[90px]" />
    </div>
  );
}

/** 6 · Conecta redes: grade 6×6 com o anel externo desfocado. */
export function SceneConnect() {
  return (
    <div style={SCENE} className="flex items-center justify-center">
      <ChainGrid />
    </div>
  );
}

export const FEATURE_SCENES = [SceneCloud, ScenePersonal, SceneControl, SceneTrust, SceneGoals, SceneConnect] as const;

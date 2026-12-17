import type { CSSProperties, ReactNode } from 'react';
import { ArrowUp, AudioLines, Check, ChevronRight, FileText, Globe, Lock, Mic, Monitor, MoreHorizontal, Phone, Plus, Shield, Wallet } from 'lucide-react';
import { cn } from '@/lib/cn';
import { siteConfig } from '../content/site';
import { scenes as D } from '../content/mock-data';
import { AssetArt, ChainGrid } from './collection';
import { ART, G } from './geometry';

/**
 * Cenas dos 6 FeatureRows (design 500×474, zoom 1.2). Telas sem bezel, como na referência:
 * cartão claro de raio grande, avatar do agente sobre a borda, bolhas e cartões que vazam a tela.
 * Coordenadas: G.scenes (geometry.ts). Textos: scenes (mock-data.ts).
 */

type Pos = { x?: number; y?: number; w?: number; h?: number };
const at = (p: Pos, extra?: CSSProperties): CSSProperties => ({ position: 'absolute', left: p.x, top: p.y, width: p.w, height: p.h, ...extra });
const SCENE: CSSProperties = { position: 'relative', width: G.scene.w, height: G.scene.h };

/* ---------- Peças comuns ---------- */

/** Companheiro abstrato (orbe com rosto). Substitui o mascote da referência; nunca copiar o original. */
export function Companion({ size = 150, id = 'companion' }: { size?: number; id?: string }) {
  return (
    <svg viewBox="0 0 120 120" width={size} height={size} aria-hidden>
      <defs>
        <radialGradient id={`${id}-g`} cx=".35" cy=".3" r=".85">
          <stop offset="0" stopColor={ART[3]} />
          <stop offset="1" stopColor={ART[1]} />
        </radialGradient>
      </defs>
      <path d="M60 12c25 0 38 21 38 48v42H22V60c0-27 13-48 38-48z" fill={`url(#${id}-g)`} />
      <ellipse cx="60" cy="58" rx="27" ry="21" fill={ART[3]} />
      <circle cx="50" cy="56" r="3.8" fill="var(--viz-ink)" />
      <circle cx="70" cy="56" r="3.8" fill="var(--viz-ink)" />
      <path d="M54 66q6 4.5 12 0" stroke="var(--viz-ink)" strokeWidth="2.4" fill="none" strokeLinecap="round" />
    </svg>
  );
}

/** Avatar do agente: orbe mini em disco claro com sombra sutil. */
function AgentAvatar() {
  return (
    <span className="flex size-9 items-end justify-center overflow-hidden rounded-pill bg-gradient-panel shadow-sm ring-1 ring-line">
      <Companion size={34} id="agent-avatar" />
    </span>
  );
}

/** Pílula de status do agente: ponto azul + texto muted. */
function AgentStatus({ label }: { label: string }) {
  return (
    <span className="mt-1 inline-flex items-center gap-1 rounded-pill bg-surface px-2 py-0.5 text-label text-muted shadow-sm ring-1 ring-line">
      <span className="size-1.5 rounded-pill bg-action" />{label}
    </span>
  );
}

/** Tela de conversa: superfície clara, raio xl, avatar e status sobre a borda superior. */
export function ScreenCard({ pos, h = G.screen.h, status, composer, children }: { pos: Pos; h?: number; status: string; composer?: string; children?: ReactNode }) {
  return (
    <div style={at({ ...pos, w: G.screen.w, h })}>
      <div className="relative h-full w-full rounded-[var(--radius-xl)] bg-surface shadow-float ring-1 ring-line">
        <div className="absolute inset-x-0 -top-4 flex flex-col items-center">
          <AgentAvatar />
          <span className="mt-1 text-label font-[var(--weight-title)] text-text">{siteConfig.name}</span>
          <AgentStatus label={status} />
        </div>
        {children}
        {composer && <Composer label={composer} className="absolute inset-x-3 bottom-3" />}
      </div>
    </div>
  );
}

/** Compositor: pílula clara com +, placeholder e microfone; variante send com botão azul suave. */
function Composer({ label, send, className, style }: { label: string; send?: boolean; className?: string; style?: CSSProperties }) {
  return (
    <div className={cn('flex h-10 items-center gap-2 rounded-pill bg-surface px-3 text-label shadow-float ring-1 ring-line', className)} style={style}>
      <Plus className="size-3.5 text-muted" />
      <span className={cn('flex-1 truncate', send ? 'text-text' : 'text-muted')}>{label}</span>
      {send ? (
        <span className="flex size-7 items-center justify-center rounded-pill bg-action-soft text-action"><ArrowUp className="size-3.5" /></span>
      ) : (
        <span className="flex items-center gap-2 text-muted"><Mic className="size-3.5" /><AudioLines className="size-3.5" /></span>
      )}
    </div>
  );
}

/** Bolha: agente = branca com hairline e canto inferior esquerdo reto; usuário = action-soft, canto inferior direito reto. */
function Bubble({ children, from = 'agent', style }: { children: ReactNode; from?: 'agent' | 'user'; style: CSSProperties }) {
  return (
    <p
      style={style}
      className={cn(
        'line-clamp-3 rounded-panel px-3 py-2 text-label leading-snug text-text',
        from === 'user' ? 'rounded-br-[var(--radius-field)] bg-action-soft' : 'rounded-bl-[var(--radius-field)] bg-surface shadow-sm ring-1 ring-line',
      )}
    >
      {children}
    </p>
  );
}

function TypingDots({ style }: { style: CSSProperties }) {
  return (
    <span style={style} className="flex gap-1 rounded-panel bg-surface px-3 py-2.5 shadow-sm ring-1 ring-line">
      {[0, 1, 2].map((i) => <span key={i} className="size-1.5 rounded-pill bg-gray" style={{ animation: `typing 1.2s ${i * 0.15}s infinite` }} />)}
    </span>
  );
}

/* ---------- 1 · Computador próprio ---------- */

/** Moeda genérica (sem logo de rede): disco da rampa, anel interno e losango. */
function Coin({ s, i }: { s: number; i: number }) {
  return (
    <svg viewBox="0 0 40 40" width={s} height={s} aria-hidden>
      <circle cx="20" cy="20" r="19" fill={ART[i % 3]} />
      <circle cx="20" cy="20" r="13.5" fill="none" stroke="var(--color-surface)" strokeOpacity=".5" strokeWidth="2" />
      <path d="M20 12l6 8-6 8-6-8z" fill="var(--color-surface)" />
    </svg>
  );
}

/** Pilha de moedas: elipses empilhadas (no lugar do balde da referência). */
function CoinStack({ pos }: { pos: Pos }) {
  return (
    <svg viewBox="0 0 54 66" style={at(pos)} aria-hidden>
      {[0, 1, 2, 3, 4].map((k) => (
        <g key={k} transform={`translate(0 ${48 - k * 10})`}>
          <ellipse cx="27" cy="9" rx="24" ry="8" fill={ART[k % 2 === 0 ? 0 : 1]} />
          <ellipse cx="27" cy="6" rx="24" ry="8" fill={ART[k % 2 === 0 ? 2 : 3]} />
        </g>
      ))}
      <path d="M27 3l5 5-5 5-5-5z" fill={ART[0]} />
    </svg>
  );
}

/** Mapa de rotas em grade (no lugar do mapa de assentos): pools em viz-4, rota escolhida em action. */
function RouteMap() {
  const best = new Set([14, 15, 16, 28, 29]);
  return (
    <div className="mt-3 rounded-field bg-bg-subtle p-2">
      <div className="grid grid-cols-12 gap-[3px]">
        {Array.from({ length: 48 }, (_, i) => (
          <span key={i} className={cn('aspect-square rounded-[var(--radius-hair)]', best.has(i) ? 'bg-action' : i % 7 === 3 ? 'bg-field' : 'bg-viz-4')} />
        ))}
      </div>
      <div className="mt-2 flex justify-center gap-3 text-label text-muted">
        <span className="inline-flex items-center gap-1"><span className="size-2 rounded-[var(--radius-hair)] bg-viz-4" />{D.cloud.browser.legend[0]}</span>
        <span className="inline-flex items-center gap-1"><span className="size-2 rounded-[var(--radius-hair)] bg-action" />{D.cloud.browser.legend[1]}</span>
      </div>
    </div>
  );
}

export function SceneCloud() {
  const g = G.scenes.cloud;
  const d = D.cloud;
  return (
    <div style={SCENE}>
      <ScreenCard pos={g.screen} status={d.status} />
      <Bubble style={at(g.agent)}>{d.agent}</Bubble>
      {d.user.map((u, i) => <Bubble key={u} from="user" style={at(g.user[i] ?? {})}>{u}</Bubble>)}
      <div style={at(g.browser)} className="rounded-panel bg-surface p-3 shadow-float ring-1 ring-line">
        <div className="flex items-center gap-2">
          <span className="flex size-6 items-center justify-center rounded-pill bg-action-soft text-action"><Globe className="size-3.5" /></span>
          <span className="flex flex-col leading-tight">
            <span className="text-label font-[var(--weight-title)]">{d.browser.title}</span>
            <span className="text-label text-muted">{d.browser.sub}</span>
          </span>
        </div>
        <RouteMap />
        <span className="mt-2 flex h-7 items-center justify-center rounded-pill bg-field text-label font-[var(--weight-title)]">{d.browser.cta}</span>
      </div>
      {g.coins.map((c, i) => <span key={`${c.x}-${c.y}`} style={at({ x: c.x, y: c.y })}><Coin s={c.s} i={i} /></span>)}
      <CoinStack pos={g.stack} />
      <Composer label="Message" style={at(g.composer)} />
    </div>
  );
}

/* ---------- 2 · Pessoal e capaz ---------- */

export function ScenePersonal() {
  const g = G.scenes.personal;
  const d = D.personal;
  return (
    <div style={SCENE}>
      <div style={at(g.back)} className="overflow-hidden rounded-[var(--radius-xl)] bg-surface shadow-float ring-1 ring-line">
        <div className="relative flex items-end justify-center bg-gradient-panel" style={{ height: g.backHead }}>
          <Companion size={126} id="companion-back" />
          <span className="absolute right-3 top-3 flex flex-col gap-2 text-muted"><Phone className="size-3.5" /><MoreHorizontal className="size-3.5" /></span>
        </div>
        <div className="flex flex-col items-end gap-2 p-3">
          <Bubble style={{ width: g.backBubbleW }}>{d.back.agent}</Bubble>
          {d.back.user.map((u) => <Bubble key={u} from="user" style={{}}>{u}</Bubble>)}
        </div>
      </div>
      <ScreenCard pos={g.screen} h={g.screen.h} status={d.status} />
      <Bubble style={at(g.agent)}>{d.agent}</Bubble>
      <div style={at(g.doc)} className="rounded-panel bg-surface p-3 shadow-float ring-1 ring-line">
        <p className="flex items-center gap-1 text-label text-muted"><Globe className="size-3" />{d.doc.site}</p>
        <p className="mt-1 text-label font-[var(--weight-title)]">{d.doc.title}</p>
        <div className="mt-2 flex flex-col gap-1.5">
          {d.doc.rows.map((r, i) => (
            <div key={r} className="flex items-center gap-2 border-b border-line pb-1.5 last:border-0">
              <span className="w-14 text-label text-muted">{r}</span>
              <span className="h-1.5 rounded-pill bg-field" style={{ width: `${[60, 44, 52][i]}%` }} />
            </div>
          ))}
        </div>
        <div className="mt-2 flex items-center gap-2 rounded-field bg-bg-subtle p-2">
          <span className="flex size-7 items-center justify-center rounded-field bg-ink text-on-action"><FileText className="size-3.5" /></span>
          <span className="flex flex-col leading-tight"><span className="text-label font-[var(--weight-title)]">{d.doc.file}</span><span className="text-label text-muted">{d.doc.fileType}</span></span>
        </div>
      </div>
      <Bubble from="user" style={at(g.user)}>{d.user}</Bubble>
      <TypingDots style={at(g.typing)} />
      <Composer label={d.composer} send style={at(g.composer, { height: 44 })} />
    </div>
  );
}

/* ---------- 3 · Controle ---------- */

/** Pedido de aprovação web3: cabeçalho, prévia do swap, carteira, total e Allow/Deny. */
export function ApprovalCard({ style }: { style: CSSProperties }) {
  const a = D.control.approval;
  return (
    <div style={style} className="flex flex-col gap-2.5 rounded-panel bg-surface p-3 shadow-float ring-1 ring-line">
      <p className="flex items-start gap-2 text-label font-[var(--weight-title)] leading-snug"><Monitor className="mt-0.5 size-3.5 shrink-0" />{a.title}</p>
      <div className="flex gap-2 rounded-field bg-bg-subtle p-2">
        <span className="size-14 shrink-0 overflow-hidden rounded-field"><AssetArt seed={1} className="h-full w-full" /></span>
        <div className="flex min-w-0 flex-1 flex-col justify-center gap-1">
          <span className="text-label font-[var(--weight-title)]">{a.pair}</span>
          <span className="tabular text-label text-muted">{a.quote}</span>
          <span className="h-1.5 w-2/3 rounded-pill bg-field" />
        </div>
      </div>
      <div className="flex items-center gap-2 rounded-field px-2 py-2 ring-1 ring-line">
        <Wallet className="size-3.5 text-muted" />
        <span className="tabular flex-1 truncate text-label">{a.wallet}</span>
        <ChevronRight className="size-3.5 text-muted" />
      </div>
      <div className="flex items-center justify-between px-1 text-label">
        <span className="text-muted">{a.totalLabel}</span>
        <span className="tabular font-[var(--weight-title)]">{a.total}</span>
      </div>
      <span className="flex h-9 items-center justify-center rounded-pill bg-action text-label font-[var(--weight-title)] text-on-action">{a.allow}</span>
      <span className="flex h-9 items-center justify-center rounded-pill bg-field text-label font-[var(--weight-title)]">{a.deny}</span>
    </div>
  );
}

export function SceneControl() {
  const g = G.scenes.control;
  const d = D.control;
  return (
    <div style={SCENE}>
      <ScreenCard pos={g.screen} status={d.status} />
      <Bubble style={at(g.agent)}>{d.agent}</Bubble>
      <ApprovalCard style={at(g.approval)} />
    </div>
  );
}

/* ---------- 4 · Confiança ---------- */

/** Ícone do cofre: escudo em tinta com cadeado claro. */
function VaultIcon() {
  return (
    <span className="relative flex size-10 items-center justify-center">
      <Shield className="size-10 fill-ink text-ink" strokeWidth={1.5} />
      <Lock className="absolute size-4 text-on-action" strokeWidth={2.5} />
    </span>
  );
}

/** Cofre somente leitura: campos simulados (nunca input real de chave). */
export function VaultCard({ style }: { style?: CSSProperties }) {
  const v = D.trust;
  return (
    <div style={style} className="flex flex-col items-stretch gap-3 rounded-[var(--radius-xl)] bg-surface p-4 shadow-float ring-1 ring-line">
      <span className="self-center"><VaultIcon /></span>
      <p className="text-center text-label font-[var(--weight-title)]">{v.title}</p>
      <div className="flex h-9 items-center rounded-field bg-field px-3 text-label text-muted">{v.site}</div>
      <div className="overflow-hidden rounded-field bg-field">
        <div className="flex h-9 items-center border-b border-line px-3 text-label text-muted">{v.email}</div>
        <div className="flex h-9 items-center px-3 font-mono text-label tracking-[0.25em] text-muted">••••••••••</div>
      </div>
      <span className="mt-1 flex h-9 items-center justify-center rounded-pill bg-action text-label font-[var(--weight-title)] text-on-action">{v.enter}</span>
      <span className="text-center text-label font-[var(--weight-title)]">{v.cancel}</span>
    </div>
  );
}

export function SceneTrust() {
  return (
    <div style={SCENE} className="flex items-center justify-center">
      <VaultCard style={{ width: G.scenes.trust.card.w }} />
    </div>
  );
}

/* ---------- 5 · Metas e ideias ---------- */

function GoalMark({ state }: { state: 'active' | 'open' | 'done' }) {
  if (state === 'active') return <span className="flex size-4 items-center justify-center rounded-pill ring-2 ring-action"><span className="size-2 rounded-pill bg-action" /></span>;
  if (state === 'done') return <span className="flex size-4 items-center justify-center rounded-[var(--radius-hair)] bg-gray text-on-action"><Check className="size-3" /></span>;
  return <span className="size-4 rounded-[var(--radius-hair)] ring-1 ring-gray" />;
}

export function GoalsCard({ style }: { style: CSSProperties }) {
  const d = D.goals;
  return (
    <div style={style} className="rounded-panel bg-surface p-3 shadow-float ring-1 ring-line">
      <p className="mb-2 text-label font-[var(--weight-title)]">{d.title}</p>
      <ul className="flex flex-col">
        {d.items.map((it) => (
          <li key={it.label} className="flex h-8 items-center gap-2">
            <GoalMark state={it.state} />
            <span className={cn('truncate text-label', it.state === 'active' && 'font-[var(--weight-title)] text-action', it.state === 'done' && 'text-muted line-through')}>{it.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Ilustração de ideia: tile da rampa com forma simples (no lugar dos emojis da referência). */
function IdeaGlyph({ i }: { i: number }) {
  return (
    <svg viewBox="0 0 28 28" className="size-7 shrink-0" aria-hidden>
      <rect width="28" height="28" rx="8" fill={ART[3]} />
      {i === 0 && <path d="M8 18l5-5 3 3 5-6" stroke={ART[0]} strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />}
      {i === 1 && <><circle cx="14" cy="14" r="6.5" fill="none" stroke={ART[0]} strokeWidth="2.2" /><path d="M14 10.5V14l2.5 2" stroke={ART[0]} strokeWidth="2.2" strokeLinecap="round" fill="none" /></>}
      {i === 2 && <><rect x="8" y="12" width="12" height="9" rx="2" fill={ART[0]} /><path d="M10.5 12V10a3.5 3.5 0 0 1 7 0" stroke={ART[0]} strokeWidth="2.2" fill="none" /></>}
    </svg>
  );
}

export function IdeasCard({ style }: { style: CSSProperties }) {
  const d = D.goals;
  return (
    <div style={style} className="rounded-panel bg-surface p-3 shadow-float ring-1 ring-line">
      <p className="mb-1 text-label font-[var(--weight-title)]">{d.ideasTitle}</p>
      <ul>
        {d.ideas.map((it, i) => (
          <li key={it.title} className="flex gap-2.5 border-b border-line py-2.5 last:border-0">
            <IdeaGlyph i={i} />
            <span className="flex min-w-0 flex-col gap-0.5">
              <span className="line-clamp-2 text-label font-[var(--weight-title)] leading-snug">{it.title}</span>
              <span className="line-clamp-3 text-label leading-snug text-muted">{it.desc}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SceneGoals() {
  const g = G.scenes.goals;
  return (
    <div style={SCENE}>
      <GoalsCard style={at(g.list)} />
      <IdeasCard style={at(g.ideas)} />
    </div>
  );
}

/* ---------- 6 · Conecta redes ---------- */

export function SceneConnect() {
  return (
    <div style={SCENE} className="flex items-center justify-center">
      <ChainGrid />
    </div>
  );
}

export const FEATURE_SCENES = [SceneCloud, ScenePersonal, SceneControl, SceneTrust, SceneGoals, SceneConnect] as const;
export const FEATURE_SCENE_NAMES = ['SceneCloud', 'ScenePersonal', 'SceneControl', 'SceneTrust', 'SceneGoals', 'SceneConnect'] as const;

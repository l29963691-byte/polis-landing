import { motion } from 'motion/react';
import { useId } from 'react';
import { useBrushHandlers } from '@/document/useLinkedBrushing';
import { dur, ease } from '@/design-system/tokens';
import { useSize } from '@/lib/use-size';
import type { EvidenceKind } from '@/workflow/schema';
import { VB } from './encoding';
import { revealCount, type Edge, type VizSpec } from './data';
import { place, route, type Placed, type Pt } from './route';

type Spec = Extract<VizSpec, { kind: 'network' }>;

/**
 * Estilo Fluxo Íntegro (skill `.claude/skills/cld-fluxo-integro`, paleta `branco`):
 * fundo branco, faixas/nós brancos com contorno hairline + sombra suave, seta fina no centro
 * da faixa, polaridade em selo. Cor só como acento: nó de resultado, selos de laço e brushing.
 */

/** Borda do nó por tipo de evidência (forma do traço, não só cor — CLAUDE.md §4.3). */
const NODE_BORDER: Record<EvidenceKind | 'neutro', { stroke: string; dash?: string; width: number }> = {
  extraido: { stroke: 'var(--viz-1)', width: 1.5 },
  inferido: { stroke: 'var(--viz-2)', dash: '4 3', width: 1.5 },
  simulado: { stroke: 'var(--viz-3)', dash: '1 2.5', width: 1.8 },
  validado: { stroke: 'var(--viz-ink)', width: 1.5 },
  neutro: { stroke: 'var(--color-border-strong)', width: 1 },
};

const path = (pts: Pt[]) => `M${pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(' L')}`;

/** Seta fina centrada na faixa (sem ponta na extremidade da ligação). */
function Chevron({ x, y, ang }: { x: number; y: number; ang: number }) {
  const L = 10;
  const a = (ang * Math.PI) / 180;
  const [dx, dy] = [Math.cos(a), Math.sin(a)];
  const [x0, y0, x1, y1] = [x - (dx * L) / 2, y - (dy * L) / 2, x + (dx * L) / 2, y + (dy * L) / 2];
  const h = 4.5;
  const b = (28 * Math.PI) / 180;
  const p1 = [x1 - h * Math.cos(a - b), y1 - h * Math.sin(a - b)];
  const p2 = [x1 - h * Math.cos(a + b), y1 - h * Math.sin(a + b)];
  return (
    <path
      d={`M${x0} ${y0} L${x1} ${y1} M${p1[0]} ${p1[1]} L${x1} ${y1} L${p2[0]} ${p2[1]}`}
      fill="none" stroke="var(--viz-ink)" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round"
    />
  );
}

function SignChip({ x, y, sign }: { x: number; y: number; sign: '+' | '-' }) {
  return (
    <g>
      <circle cx={x} cy={y} r={7.5} fill="var(--color-surface)" stroke="var(--color-border-strong)" />
      <text x={x} y={y} dy="0.35em" textAnchor="middle" className="text-label" fill="var(--color-text)" fontWeight={500}>{sign === '-' ? '−' : '+'}</text>
    </g>
  );
}

interface Routed { e: Edge; pts: Pt[]; to: Placed }

/** Seta no segmento mais longo; selo +/− antes da borda do nó de destino. */
function Marks({ r }: { r: Routed }) {
  const { pts, e, to } = r;
  let k = 0;
  let best = 0;
  pts.slice(1).forEach((q, i) => {
    const p = pts[i];
    if (!p) return;
    const len = Math.hypot(q[0] - p[0], q[1] - p[1]);
    if (len > best) { best = len; k = i; }
  });
  const p = pts[k];
  const q = pts[k + 1];
  const a = pts[pts.length - 2];
  const b = pts[pts.length - 1];
  if (!p || !q || !a || !b) return null;
  const ang = (Math.atan2(q[1] - p[1], q[0] - p[0]) * 180) / Math.PI;
  const last = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  const inset = (a[1] === b[1] ? to.w / 2 : VB.nodeH / 2) + 11;
  const t = Math.max(0.15, 1 - inset / last);
  const onLast = k === pts.length - 2;
  // Se a seta e o selo dividem o segmento, a seta recua para o primeiro terço.
  const ta = onLast && e.pol ? Math.min(0.5, t - 0.35) : 0.5;
  return (
    <>
      <Chevron x={p[0] + (q[0] - p[0]) * Math.max(0.2, ta)} y={p[1] + (q[1] - p[1]) * Math.max(0.2, ta)} ang={ang} />
      {e.pol && <SignChip x={a[0] + (b[0] - a[0]) * t} y={a[1] + (b[1] - a[1]) * t} sign={e.pol} />}
    </>
  );
}

function NodeMark({ p, i, shadow }: { p: Placed; i: number; shadow: string }) {
  const { n } = p;
  const { active, handlers } = useBrushHandlers(n.span, 'canvas');
  const bd = NODE_BORDER[n.kind ?? (n.span ? 'extraido' : 'neutro')];
  const rx = n.group === 'estoque' ? 4 : n.group === 'fluxo' ? 2 : VB.nodeH / 2;
  const label = n.label.length * VB.charW + VB.padX * 2 > p.w ? `${n.label.slice(0, Math.max(3, Math.floor((p.w - VB.padX * 2) / VB.charW) - 1))}…` : n.label;
  return (
    <motion.g
      data-span={n.span}
      data-outcome={n.outcome || undefined}
      {...handlers}
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: dur.base * 0.8, delay: i * 0.04, ease: ease.standard }}
      style={{ transformOrigin: `${p.x}px ${p.y}px` }}
      className={n.span ? 'cursor-pointer' : undefined}
    >
      <title>{n.label}</title>
      <rect
        x={p.x - p.w / 2} y={p.y - VB.nodeH / 2} width={p.w} height={VB.nodeH} rx={rx}
        fill={n.outcome ? 'var(--color-action)' : 'var(--color-surface)'}
        stroke={active ? 'var(--color-action)' : n.outcome ? 'var(--color-action)' : bd.stroke}
        strokeWidth={active ? 2.5 : bd.width}
        strokeDasharray={active || n.outcome ? undefined : bd.dash}
        filter={`url(#${shadow})`}
      />
      <text x={p.x} y={p.y} dy="0.35em" textAnchor="middle" className="text-label" fill={n.outcome ? 'var(--color-on-action)' : 'var(--color-text)'} fontWeight={500}>
        {label}
      </text>
    </motion.g>
  );
}

/** Rede declarativa (Ontologia, Mapa de atores, CLD, Estoques e fluxos, Grafo de conhecimento). */
export function NetworkViz({ spec, fraction, label }: { spec: Spec; fraction: number; label: string }) {
  const uid = useId().replace(/:/g, '');
  const shadow = `sh-${uid}`;
  const [ref, { w, h }] = useSize<HTMLDivElement>();
  const nodes = spec.nodes.slice(0, revealCount(spec.nodes.length, fraction));
  const ids = new Set(nodes.map((n) => n.id));
  const edges = fraction >= 0.5 ? spec.edges.filter((e) => ids.has(e.from) && ids.has(e.to)) : [];
  const pos = place(spec.nodes, w, h);
  const routed = edges.flatMap((e): Routed[] => {
    const a = pos.get(e.from);
    const b = pos.get(e.to);
    return a && b ? [{ e, pts: route(a, b, e.via), to: b }] : [];
  });
  const draw = { initial: { pathLength: 0 }, animate: { pathLength: 1 } };

  return (
    <div ref={ref} className="size-full">
      {w > 0 && (
        <svg width={w} height={h} role="img" aria-label={label} className="block overflow-visible">
          <title>{label}</title>
          <desc>{`${nodes.length} nós e ${edges.length} relações. ${edges.filter((e) => e.pol).map((e) => `${pos.get(e.from)?.n.label} ${e.pol === '-' ? '−' : '+'} ${pos.get(e.to)?.n.label}`).join('; ')}`}</desc>
          <defs>
            <filter id={shadow} x="-20%" y="-40%" width="140%" height="180%">
              <feDropShadow dx="0" dy="1.5" stdDeviation="2.5" style={{ floodColor: 'var(--viz-ink)', floodOpacity: 0.1 }} />
            </filter>
          </defs>
          {/* 1ª passada: contorno hairline com sombra; 2ª: miolo branco. Junções se fundem (integralidade). */}
          <g filter={`url(#${shadow})`}>
            {routed.map((r, i) => (
              <motion.path key={`o-${r.e.from}-${r.e.to}`} d={path(r.pts)} fill="none" stroke="var(--color-border-strong)" strokeWidth={VB.band + 2} strokeLinejoin="round"
                {...draw} transition={{ duration: dur.slow * 1.2, delay: i * 0.08, ease: ease.standard }} />
            ))}
          </g>
          {routed.map((r, i) => (
            <motion.path key={`i-${r.e.from}-${r.e.to}`} d={path(r.pts)} fill="none" stroke="var(--color-surface)" strokeWidth={VB.band} strokeLinejoin="round"
              {...draw} transition={{ duration: dur.slow * 1.2, delay: i * 0.08, ease: ease.standard }} />
          ))}
          <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: dur.slow, duration: dur.base }}>
            {routed.map((r) => <Marks key={`m-${r.e.from}-${r.e.to}`} r={r} />)}
          </motion.g>
          {nodes.map((n, i) => { const p = pos.get(n.id); return p ? <NodeMark key={n.id} p={p} i={i} shadow={shadow} /> : null; })}
          {fraction >= 1 && spec.loops?.map((l) => {
            const x = (l.x / VB.w) * w;
            const y = (l.y / VB.h) * h;
            return (
              <motion.g key={l.label} initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} style={{ transformOrigin: `${x}px ${y}px` }}>
                <rect x={x - 16} y={y - 10} width={32} height={20} rx={10} fill="var(--color-surface)" stroke="var(--color-border-strong)" />
                <text x={x} y={y} dy="0.35em" textAnchor="middle" className="text-label" fill={l.label.startsWith('R') ? 'var(--color-action)' : 'var(--viz-ink)'} fontWeight={500}>{l.label}</text>
              </motion.g>
            );
          })}
        </svg>
      )}
    </div>
  );
}

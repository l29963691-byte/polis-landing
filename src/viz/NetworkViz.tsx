import { motion } from 'motion/react';
import { useBrushHandlers } from '@/document/useLinkedBrushing';
import { dur, ease } from '@/design-system/tokens';
import { useSize } from '@/lib/use-size';
import { KIND_SVG, VB } from './encoding';
import { revealCount, type Edge, type Node, type VizSpec } from './data';

type Spec = Extract<VizSpec, { kind: 'network' }>;
interface P { x: number; y: number; w: number; n: Node }

const nodeW = (n: Node) => Math.min(VB.maxNodeW, n.label.length * VB.charW + VB.padX * 2);

/** Ponto na borda do retângulo do nó, na direção (dx, dy). */
function edgePoint(p: P, dx: number, dy: number) {
  const hw = p.w / 2 + 2;
  const hh = VB.nodeH / 2 + 2;
  const t = Math.min(dx ? hw / Math.abs(dx) : Infinity, dy ? hh / Math.abs(dy) : Infinity);
  return { x: p.x + dx * t, y: p.y + dy * t };
}

function Link({ e, pos, i, markerId }: { e: Edge; pos: Map<string, P>; i: number; markerId: string }) {
  const a = pos.get(e.from);
  const b = pos.get(e.to);
  if (!a || !b) return null;
  const len = Math.hypot(b.x - a.x, b.y - a.y) || 1;
  const dx = (b.x - a.x) / len;
  const dy = (b.y - a.y) / len;
  const p = edgePoint(a, dx, dy);
  const q = edgePoint(b, -dx, -dy);
  const neg = e.pol === '-';
  const mx = p.x + (q.x - p.x) * 0.55;
  const my = p.y + (q.y - p.y) * 0.55;
  return (
    <g>
      <motion.line
        x1={p.x} y1={p.y} x2={q.x} y2={q.y}
        stroke={neg ? 'var(--viz-gray)' : 'var(--viz-2)'}
        strokeWidth={VB.stroke}
        strokeDasharray={neg ? '5 3' : undefined}
        markerEnd={`url(#${markerId})`}
        initial={neg ? { opacity: 0 } : { pathLength: 0 }}
        animate={neg ? { opacity: 1 } : { pathLength: 1 }}
        transition={{ duration: dur.slow * 1.2, delay: i * 0.08, ease: ease.standard }}
      />
      {e.pol && (
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.08 + dur.slow }}>
          <circle cx={mx} cy={my} r={8} fill="var(--color-surface)" stroke="var(--color-border-strong)" />
          <text x={mx} y={my} dy="0.35em" textAnchor="middle" className="text-label" fill="var(--color-text)" fontWeight={500}>{neg ? '−' : '+'}</text>
        </motion.g>
      )}
    </g>
  );
}

function NodeMark({ p, i }: { p: P; i: number }) {
  const { n } = p;
  const { active, handlers } = useBrushHandlers(n.span, 'canvas');
  const k = KIND_SVG[n.kind ?? (n.span ? 'extraido' : 'neutro')];
  const rx = n.group === 'estoque' ? 3 : n.group === 'fluxo' ? 0 : VB.nodeH / 2;
  return (
    <motion.g
      data-span={n.span}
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
        fill={k.fill} stroke={active ? 'var(--color-action)' : k.stroke} strokeWidth={active ? 3 : 1} strokeDasharray={active ? undefined : k.dash}
      />
      <text x={p.x} y={p.y} dy="0.35em" textAnchor="middle" className="text-label" fill={k.text} fontWeight={500}>
        {n.label.length * VB.charW + VB.padX * 2 > VB.maxNodeW ? `${n.label.slice(0, Math.floor((VB.maxNodeW - VB.padX * 2) / VB.charW) - 1)}…` : n.label}
      </text>
    </motion.g>
  );
}

/** Rede declarativa (Ontologia, Mapa de atores, CLD, Estoques e fluxos, Grafo de conhecimento). */
export function NetworkViz({ spec, fraction, label }: { spec: Spec; fraction: number; label: string }) {
  const [ref, { w, h }] = useSize<HTMLDivElement>();
  const nodes = spec.nodes.slice(0, revealCount(spec.nodes.length, fraction));
  const ids = new Set(nodes.map((n) => n.id));
  const edges = fraction >= 0.5 ? spec.edges.filter((e) => ids.has(e.from) && ids.has(e.to)) : [];
  // Mapeia 0–100 × 0–60 para o contêiner, com margem de meio nó.
  const pos = new Map<string, P>(
    spec.nodes.map((n) => {
      const nw = Math.min(nodeW(n), w / 2.6);
      const mx = nw / 2 + 2;
      const my = VB.nodeH / 2 + 2;
      return [n.id, { n, w: nw, x: mx + (n.x / VB.w) * Math.max(0, w - 2 * mx), y: my + (n.y / VB.h) * Math.max(0, h - 2 * my) }];
    }),
  );
  const markerId = `arrow-${label.replace(/\W+/g, '').slice(0, 24)}`;
  return (
    <div ref={ref} className="size-full">
      {w > 0 && (
        <svg width={w} height={h} role="img" aria-label={label} className="block overflow-visible">
          <title>{label}</title>
          <desc>{`${nodes.length} nós e ${edges.length} relações`}</desc>
          <defs>
            <marker id={markerId} viewBox="0 0 6 6" refX="5" refY="3" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M0 0L6 3L0 6z" fill="var(--viz-2)" />
            </marker>
          </defs>
          {edges.map((e, i) => <Link key={`${e.from}-${e.to}`} e={e} pos={pos} i={i} markerId={markerId} />)}
          {fraction >= 1 && spec.loops?.map((l) => {
            const x = (l.x / VB.w) * w;
            const y = (l.y / VB.h) * h;
            return (
              <motion.g key={l.label} initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} style={{ transformOrigin: `${x}px ${y}px` }}>
                <circle cx={x} cy={y} r={14} fill="var(--color-surface)" stroke="var(--viz-1)" strokeWidth={VB.stroke} strokeDasharray="60 10" />
                <text x={x} y={y} dy="0.35em" textAnchor="middle" className="text-label" fill="var(--viz-1)" fontWeight={500}>{l.label}</text>
              </motion.g>
            );
          })}
          {nodes.map((n, i) => { const p = pos.get(n.id); return p ? <NodeMark key={n.id} p={p} i={i} /> : null; })}
        </svg>
      )}
    </div>
  );
}

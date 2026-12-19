import { VB } from './encoding';
import type { Edge, Node } from './data';

/**
 * Geometria Fluxo Íntegro (skill `.claude/skills/cld-fluxo-integro`): ligações ortogonais
 * que saem do centro do nó (o nó é desenhado por cima) e validação igual à do render_cld.py.
 */
export interface Placed { n: Node; x: number; y: number; w: number }
export type Pt = [number, number];

export const nodeWidth = (n: Node, max: number) => Math.min(max, n.label.length * VB.charW + VB.padX * 2);

/** Mapeia 0–100 × 0–60 para o contêiner (w × h px), com margem de meio nó. */
export function place(nodes: Node[], w: number, h: number): Map<string, Placed> {
  return new Map(
    nodes.map((n) => {
      const nw = nodeWidth(n, Math.max(VB.padX * 4, w / 2.35));
      const mx = nw / 2 + VB.band;
      const my = VB.nodeH / 2 + VB.band;
      return [n.id, { n, w: nw, x: mx + (n.x / VB.w) * Math.max(0, w - 2 * mx), y: my + (n.y / VB.h) * Math.max(0, h - 2 * my) }];
    }),
  );
}

/** Rota ortogonal com no máximo um cotovelo: hv = horizontal e depois vertical; vh = o contrário. */
export function route(a: Placed, b: Placed, via?: Edge['via']): Pt[] {
  if (Math.abs(a.y - b.y) < 1) return [[a.x, a.y], [b.x, a.y]];
  if (Math.abs(a.x - b.x) < 1) return [[a.x, a.y], [a.x, b.y]];
  const hv = via ? via === 'hv' : Math.abs(b.x - a.x) >= Math.abs(b.y - a.y);
  return hv ? [[a.x, a.y], [b.x, a.y], [b.x, b.y]] : [[a.x, a.y], [a.x, b.y], [b.x, b.y]];
}

export const rectOf = (p: Placed) => [p.x - p.w / 2, p.y - VB.nodeH / 2, p.x + p.w / 2, p.y + VB.nodeH / 2] as const;

/** Segmento ortogonal atravessa o retângulo (com folga = meia faixa)? */
export function segHitsRect(p: Pt, q: Pt, r: readonly [number, number, number, number], pad: number) {
  const [x0, y0, x1, y1] = [r[0] - pad, r[1] - pad, r[2] + pad, r[3] + pad];
  if (p[0] === q[0]) { const [a, b] = [Math.min(p[1], q[1]), Math.max(p[1], q[1])]; return x0 < p[0] && p[0] < x1 && a < y1 && b > y0; }
  const [a, b] = [Math.min(p[0], q[0]), Math.max(p[0], q[0])];
  return y0 < p[1] && p[1] < y1 && a < x1 && b > x0;
}

/** Erros de geometria (mesmas regras da skill): nós sobrepostos e ligação atravessando nó. */
export function validateNetwork(nodes: Node[], edges: Edge[], w: number, h: number): string[] {
  const pos = place(nodes, w, h);
  const errs: string[] = [];
  const list = [...pos.values()];
  list.forEach((a, i) => list.slice(i + 1).forEach((b) => {
    const [ra, rb] = [rectOf(a), rectOf(b)];
    if (ra[0] < rb[2] + 4 && rb[0] < ra[2] + 4 && ra[1] < rb[3] + 4 && rb[1] < ra[3] + 4) errs.push(`nós sobrepostos: ${a.n.id} e ${b.n.id}`);
  }));
  for (const e of edges) {
    const a = pos.get(e.from);
    const b = pos.get(e.to);
    if (!a || !b) { errs.push(`ligação sem nó: ${e.from}→${e.to}`); continue; }
    const pts = route(a, b, e.via);
    pts.slice(1).forEach((q, k) => {
      const p = pts[k];
      if (!p) return;
      for (const o of list) if (o.n.id !== e.from && o.n.id !== e.to && segHitsRect(p, q, rectOf(o), VB.band / 2 - 2)) errs.push(`ligação ${e.from}→${e.to} atravessa ${o.n.id}`);
    });
  }
  return errs;
}

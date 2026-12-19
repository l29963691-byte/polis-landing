/**
 * Geometria do Iceberg (pura, testada). Ponta = camada visível acima da linha d'água;
 * corpo submerso em faixas que afinam até um vértice. Três modos adaptativos pelo tamanho do card.
 */
export type IcebergMode = 'mini' | 'side' | 'full';
export type Pt = [number, number];

export interface Band { poly: Pt[]; facet: Pt[]; cy: number; xl: number; xr: number }
export interface IcebergGeo {
  mode: IcebergMode;
  box: { x: number; w: number };
  waterY: number;
  tip: { poly: Pt[]; facet: Pt[]; cy: number; xl: number; xr: number };
  bands: Band[];
}

export const ICE = { gap: 3, minSide: 240, minFull: 440, minH: 150, tip: 0.26, apex: 0.54, ease: 1.6 } as const;

export function icebergMode(w: number, h: number): IcebergMode {
  if (w < ICE.minSide || h < ICE.minH) return 'mini';
  return w < ICE.minFull ? 'side' : 'full';
}

/** n = nº de camadas (a primeira é a ponta). */
export function icebergGeometry(w: number, h: number, n: number): IcebergGeo {
  const mode = icebergMode(w, h);
  const bw = mode === 'mini' ? w : mode === 'side' ? Math.min(w * 0.42, h * 0.8) : Math.min(w * 0.34, h * 0.85);
  const x = mode === 'full' ? (w - bw) / 2 : 0;
  const L = x;
  const R = x + bw;
  const waterY = h * ICE.tip;
  const ax = L + bw * ICE.apex;

  const tw = (k: number) => L + bw * k;
  const tip: Pt[] = [
    [tw(0.08), waterY], [tw(0.2), waterY * 0.42], [tw(0.3), waterY * 0.55], [tw(0.44), waterY * 0.04],
    [tw(0.6), waterY * 0.5], [tw(0.7), waterY * 0.3], [tw(0.82), waterY * 0.62], [tw(0.92), waterY],
  ];
  const tipFacet: Pt[] = [[tw(0.44), waterY * 0.04], [tw(0.52), waterY], [tw(0.3), waterY], [tw(0.3), waterY * 0.55]];

  const under = Math.max(1, n - 1);
  const top = waterY + ICE.gap;
  const span = h - top;
  // Borda esquerda/direita em função de t ∈ [0,1]: larga em cima, afina até o vértice.
  const xl = (t: number) => L + (ax - L) * Math.pow(t, ICE.ease);
  const xr = (t: number) => R - (R - ax) * Math.pow(t, ICE.ease);
  const bands: Band[] = Array.from({ length: under }, (_, i) => {
    const t0 = i / under;
    const t1 = (i + 1) / under;
    const y0 = top + span * t0 + (i ? ICE.gap / 2 : 0);
    const y1 = top + span * t1 - (i < under - 1 ? ICE.gap / 2 : 0);
    const last = i === under - 1;
    const poly: Pt[] = last ? [[xl(t0), y0], [xr(t0), y0], [ax, y1]] : [[xl(t0), y0], [xr(t0), y0], [xr(t1), y1], [xl(t1), y1]];
    const mid = (xl(t0) + xr(t0)) / 2;
    const facet: Pt[] = last ? [[xl(t0), y0], [mid - bw * 0.06, y0], [ax, y1]] : [[xl(t0), y0], [mid - bw * 0.1, y0], [xl(t1), y1]];
    // No vértice, o rótulo sobe para a parte larga do triângulo.
    const tl = last ? t0 + (t1 - t0) * 0.3 : (t0 + t1) / 2;
    return { poly, facet, cy: last ? y0 + (y1 - y0) * 0.3 : (y0 + y1) / 2, xl: xl(tl), xr: xr(tl) };
  });
  return { mode, box: { x, w: bw }, waterY, tip: { poly: tip, facet: tipFacet, cy: waterY * 0.62, xl: tw(0.2), xr: tw(0.82) }, bands };
}

export const pointsAttr = (p: Pt[]) => p.map(([a, b]) => `${a.toFixed(1)},${b.toFixed(1)}`).join(' ');

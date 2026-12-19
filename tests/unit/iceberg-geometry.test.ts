import { describe, expect, it } from 'vitest';
import { icebergGeometry, icebergMode } from '@/viz/iceberg-geometry';

describe('Iceberg adaptativo', () => {
  it('modo pelo tamanho do card', () => {
    expect(icebergMode(200, 220)).toBe('mini');
    expect(icebergMode(320, 120)).toBe('mini');
    expect(icebergMode(320, 220)).toBe('side');
    expect(icebergMode(520, 260)).toBe('full');
  });
  it.each([[200, 180], [320, 220], [520, 300], [340, 420]])('formas dentro do card e faixas em ordem @%ix%i', (w, h) => {
    const g = icebergGeometry(w, h, 4);
    expect(g.bands).toHaveLength(3);
    const pts = [g.tip.poly, ...g.bands.map((b) => b.poly)].flat();
    for (const [x, y] of pts) { expect(x).toBeGreaterThanOrEqual(-0.01); expect(x).toBeLessThanOrEqual(w + 0.01); expect(y).toBeGreaterThanOrEqual(0); expect(y).toBeLessThanOrEqual(h + 0.01); }
    // Ponta acima da linha d'água; faixas descem e afinam.
    expect(Math.max(...g.tip.poly.map((p) => p[1]))).toBeLessThanOrEqual(g.waterY);
    g.bands.slice(1).forEach((b, i) => { const prev = g.bands[i]!; expect(b.cy).toBeGreaterThan(prev.cy); expect(b.xr - b.xl).toBeLessThan(prev.xr - prev.xl); });
    expect(g.bands.at(-1)!.poly).toHaveLength(3); // vértice
  });
  it('modo side reserva a direita para os rótulos', () => {
    const g = icebergGeometry(320, 220, 4);
    expect(g.box.x + g.box.w).toBeLessThanOrEqual(320 * 0.42 + 0.01);
  });
});

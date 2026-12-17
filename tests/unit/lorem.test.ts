import { describe, expect, it } from 'vitest';
import { fit, lorem } from '@/landing/content/lorem';

describe('lorem()', () => {
  it('é determinístico', () => expect(lorem(80, { seed: 7 })).toBe(lorem(80, { seed: 7 })));
  it('seeds diferentes geram textos diferentes', () => expect(lorem(80, { seed: 1 })).not.toBe(lorem(80, { seed: 2 })));
  it.each([10, 24, 56, 110, 220, 280])('nunca excede %i caracteres', (max) => {
    for (let seed = 1; seed < 50; seed++) {
      for (const mode of ['title', 'sentence', 'paragraph'] as const) expect(lorem(max, { seed, mode }).length).toBeLessThanOrEqual(max);
    }
  });
  it('title: capitalizado e sem ponto final', () => {
    const t = lorem(40, { mode: 'title', seed: 3 });
    expect(t[0]).toBe(t[0]?.toUpperCase());
    expect(t.endsWith('.')).toBe(false);
  });
  it('sentence: termina com ponto e corta em fronteira de palavra', () => {
    const s = lorem(60, { seed: 9 });
    expect(s.endsWith('.')).toBe(true);
    expect(s).not.toMatch(/\s\./);
  });
  it('fit() aplica margem de 10%', () => expect(fit(100)).toBe(90));
});

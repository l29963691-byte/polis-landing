import { describe, expect, it } from 'vitest';
import { LIMITS } from '@/landing/content/limits';
import { ALL_CONTENT, CONTENT_MODE } from '@/landing/content/site';

interface Found { path: string; text: string; limit: keyof typeof LIMITS }

/** Percorre site.ts e coleta todo objeto { text, limit }. */
function collect(node: unknown, path: string, out: Found[]) {
  if (Array.isArray(node)) node.forEach((n, i) => collect(n, `${path}[${i}]`, out));
  else if (node && typeof node === 'object') {
    const o = node as Record<string, unknown>;
    if (typeof o.text === 'string' && typeof o.limit === 'string') out.push({ path, text: o.text, limit: o.limit as keyof typeof LIMITS });
    else for (const [k, v] of Object.entries(o)) collect(v, `${path}.${k}`, out);
  }
  return out;
}

const all = collect(ALL_CONTENT, 'site', []);

describe('content limits (Guidelines §4)', () => {
  it('modo de conteúdo é lorem', () => expect(CONTENT_MODE).toBe('lorem'));
  it('encontra a copy da página', () => expect(all.length).toBeGreaterThan(100));
  it.each(all.map((f) => [f.path, f] as const))('%s respeita o limite', (_p, f) => {
    expect(LIMITS[f.limit]).toBeDefined();
    expect(f.text.length).toBeGreaterThan(0);
    expect(f.text.length).toBeLessThanOrEqual(LIMITS[f.limit].max);
  });
  it('títulos nunca terminam com reticências', () => {
    for (const f of all.filter((x) => LIMITS[x.limit].overflow === 'balance')) expect(f.text.endsWith('…')).toBe(false);
  });
});

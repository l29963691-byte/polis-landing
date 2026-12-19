import { describe, expect, it } from 'vitest';
import { VIZ, type VizSpec } from '@/viz/data';
import { validateNetwork } from '@/viz/route';

/** Diagramas seguem a skill cld-fluxo-integro: sem nó sobreposto e sem ligação atravessando nó. */
const nets = Object.entries(VIZ).filter((e): e is [string, Extract<VizSpec, { kind: 'network' }>] => e[1].kind === 'network');
const SIZES = [[300, 190], [440, 260], [340, 400]] as const;

describe('Fluxo Íntegro: geometria das redes', () => {
  it.each(nets.flatMap(([id, s]) => SIZES.map(([w, h]) => [id, w, h, s] as const)))('%s @%ix%i', (_id, w, h, s) => {
    expect(validateNetwork(s.nodes, s.edges, w, h)).toEqual([]);
  });
  it('no máximo um nó de resultado por diagrama', () => {
    for (const [, s] of nets) expect(s.nodes.filter((n) => n.outcome).length).toBeLessThanOrEqual(1);
  });
});

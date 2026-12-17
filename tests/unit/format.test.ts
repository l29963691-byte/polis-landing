import { describe, expect, it } from 'vitest';
import { formatCompact, formatDelta, formatUsd, shortAddress } from '@/lib/format';

describe('format', () => {
  it('shortAddress tem 11 caracteres', () => {
    const s = shortAddress('0x12ab34cd56ef7890a1b2c3d4e5f60718293a9f3c');
    expect(s).toBe('0x12ab…9f3c');
    expect(s.length).toBe(11);
  });
  it('formatCompact', () => expect(formatCompact(1_200_000)).toBe('1.2M'));
  it('formatUsd até 12 chars; acima vira compacto', () => {
    expect(formatUsd(52900)).toBe('$52,900.00');
    expect(formatUsd(1_234_567_890)).toBe('$1.2B');
    expect(formatUsd(1_234_567_890).length).toBeLessThanOrEqual(12);
  });
  it('formatDelta até 7 chars', () => {
    expect(formatDelta(200)).toBe('+200.0%');
    expect(formatDelta(-3.4)).toBe('-3.4%');
    expect(formatDelta(5000).length).toBeLessThanOrEqual(7);
  });
});

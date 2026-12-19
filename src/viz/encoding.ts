import type { EvidenceKind } from '@/workflow/schema';

/** Codificação semântica (CLAUDE.md §4.3): forma + preenchimento; a cor nunca é a única pista. */
export const KIND_SVG: Record<EvidenceKind | 'neutro', { fill: string; stroke: string; dash?: string; text: string }> = {
  extraido: { fill: 'var(--viz-1)', stroke: 'var(--viz-1)', text: 'var(--color-on-action)' },
  inferido: { fill: 'var(--color-surface)', stroke: 'var(--viz-2)', dash: '4 3', text: 'var(--color-text)' },
  simulado: { fill: 'var(--viz-4)', stroke: 'var(--viz-3)', dash: '1 2', text: 'var(--color-text)' },
  validado: { fill: 'var(--viz-ink)', stroke: 'var(--viz-ink)', text: 'var(--color-bg)' },
  neutro: { fill: 'var(--color-surface)', stroke: 'var(--color-border-strong)', text: 'var(--color-text)' },
};

/** Classes Tailwind equivalentes para barras e células HTML. */
export const KIND_CLASS: Record<EvidenceKind | 'neutro', string> = {
  extraido: 'bg-viz-1',
  inferido: 'border border-dashed border-viz-2 bg-viz-4',
  simulado: 'bg-viz-3 hatch-dots',
  validado: 'bg-ink',
  neutro: 'bg-viz-2',
};

/** Rampa azul para magnitude 0–3 (célula de matriz). Texto com contraste AA em cada nível. */
export const RAMP_CLASS = ['bg-field text-muted', 'bg-viz-4 text-text', 'bg-viz-3 text-text', 'bg-viz-1 text-on-action'] as const;

/** Traço por série: cor + padrão de tracejado (redundante para daltonismo). */
export const SERIES_STYLE = {
  1: { stroke: 'var(--viz-1)', dash: undefined, swatch: 'bg-viz-1' },
  2: { stroke: 'var(--viz-2)', dash: '6 3', swatch: 'bg-viz-2' },
  3: { stroke: 'var(--viz-3)', dash: '2 2', swatch: 'bg-viz-3' },
  ink: { stroke: 'var(--viz-gray)', dash: '2 4', swatch: 'bg-gray' },
} as const;

/**
 * Geometria das viz SVG. As posições dos dados são normalizadas (0–100 × 0–60) e
 * mapeadas para o tamanho medido do contêiner; o texto usa sempre --font-label.
 */
export const VB = { w: 100, h: 60, nodeH: 24, charW: 6.2, padX: 8, maxNodeW: 132, stroke: 1.5, margin: { l: 28, r: 8, t: 8, b: 20 } } as const;

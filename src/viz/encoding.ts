import type { EvidenceKind } from '@/workflow/schema';

/** Codificação semântica (CLAUDE.md §4.3): forma + preenchimento; a cor nunca é a única pista. */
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
 * Geometria das viz SVG (estilo Fluxo Íntegro, proporções da skill: faixa = 0,625 × nó, anel = 1 × nó).
 * Posições normalizadas (0–100 × 0–60) mapeadas para o contêiner medido; texto em --font-label.
 */
export const VB = { w: 100, h: 60, nodeH: 26, band: 16, ring: 26, charW: 6, padX: 9, margin: { l: 28, r: 8, t: 8, b: 20 } } as const;

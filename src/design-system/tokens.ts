/**
 * Espelho TS dos tokens (para d3/SVG e motion). Valores de cor via CSS var,
 * para que o tema dark funcione sem rebuild. Fonte de verdade: src/styles/tokens.css.
 */
export const color = {
  bg: 'var(--color-bg)',
  text: 'var(--color-text)',
  muted: 'var(--color-text-muted)',
  action: 'var(--color-action)',
  actionSoft: 'var(--color-action-soft)',
  field: 'var(--color-field)',
  surface: 'var(--color-surface)',
  border: 'var(--color-border)',
  onAction: 'var(--color-on-action)',
} as const;

export const viz = {
  1: 'var(--viz-1)',
  2: 'var(--viz-2)',
  3: 'var(--viz-3)',
  4: 'var(--viz-4)',
  ink: 'var(--viz-ink)',
  gray: 'var(--viz-gray)',
} as const;

/** Durações em segundos para a lib motion (espelham --dur-*). */
export const dur = { fast: 0.15, base: 0.3, slow: 0.5 } as const;
export const ease = {
  standard: [0.2, 0, 0, 1],
  decel: [0, 0, 0, 1],
  emphasized: [0.3, 0, 0, 1.15],
} as const;

export const breakpoints = { sm: 640, md: 768, lg: 1024, xl: 1280 } as const;

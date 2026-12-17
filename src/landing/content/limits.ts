/** Limites de texto (Guidelines §4.2). `lines` define o clamp; `overflow` a regra. */
export type Overflow = 'truncate' | 'nowrap' | 'balance' | 'clamp';
export interface Limit { max: number; lines: number; overflow: Overflow }

const L = (max: number, lines: number, overflow: Overflow): Limit => ({ max, lines, overflow });

export const LIMITS = {
  navLink: L(16, 1, 'truncate'),
  navCta: L(14, 1, 'nowrap'),
  chip: L(24, 1, 'truncate'),
  heroBadge: L(32, 1, 'truncate'),
  heroTitle: L(56, 4, 'balance'),
  heroSub: L(140, 3, 'clamp'),
  placeholder: L(32, 1, 'truncate'),
  legal: L(120, 2, 'clamp'),
  sectionTitle: L(64, 3, 'balance'),
  sectionSub: L(160, 3, 'clamp'),
  cardTitle: L(32, 2, 'clamp'),
  cardBody: L(110, 3, 'clamp'),
  splitTitle: L(60, 4, 'balance'),
  splitBody: L(220, 5, 'clamp'),
  splitLink: L(32, 1, 'truncate'),
  bentoTitle: L(36, 2, 'clamp'),
  bentoBody: L(100, 3, 'clamp'),
  marqueeChip: L(20, 1, 'truncate'),
  faqQ: L(72, 2, 'clamp'),
  faqA: L(280, 6, 'clamp'),
  formTitle: L(48, 2, 'balance'),
  formLabel: L(40, 1, 'truncate'),
  formError: L(80, 2, 'clamp'),
  rowTitle: L(40, 1, 'truncate'),
  rowDesc: L(120, 2, 'clamp'),
  footerLink: L(24, 1, 'truncate'),
  footerTagline: L(60, 2, 'clamp'),
  videoCaption: L(80, 1, 'truncate'),
  button: L(28, 1, 'nowrap'),
  chatBubble: L(90, 4, 'clamp'),
  goalLabel: L(24, 1, 'truncate'),
} as const satisfies Record<string, Limit>;

export type LimitKey = keyof typeof LIMITS;

import { create } from 'zustand';

/** Linked brushing (CLAUDE.md §2.8): um trecho ativo compartilhado entre documento e canvas. */
interface BrushState {
  span: string | null;
  source: 'doc' | 'canvas' | null;
  enabled: boolean;
  set: (span: string | null, source: 'doc' | 'canvas') => void;
  clear: () => void;
}

export const useBrush = create<BrushState>((set) => ({
  span: null,
  source: null,
  enabled: true,
  set: (span, source) => set({ span, source: span ? source : null }),
  clear: () => set({ span: null, source: null }),
}));

/** Props de ponteiro/foco para qualquer elemento ligado a um trecho. */
export function useBrushHandlers(span: string | undefined, source: 'doc' | 'canvas') {
  const set = useBrush((s) => s.set);
  const active = useBrush((s) => !!span && s.span === span);
  if (!span) return { active: false, handlers: {} };
  return {
    active,
    handlers: {
      onPointerEnter: () => set(span, source),
      onPointerLeave: () => set(null, source),
      onFocus: () => set(span, source),
      onBlur: () => set(null, source),
    },
  };
}

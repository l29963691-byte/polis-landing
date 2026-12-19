import { useEffect } from 'react';
import * as E from '@/workflow/engine';
import { REGIAO_IDS, type RegiaoId } from '@/workflow/schema';
import { useWorkspace } from './context';

const isTyping = (t: EventTarget | null) => t instanceof HTMLElement && !!t.closest('input, textarea, select, [contenteditable="true"]');
const isControl = (t: EventTarget | null) => t instanceof HTMLElement && !!t.closest('button, a, [role="button"], [role="tab"]');
const inRoving = (t: EventTarget | null) => t instanceof HTMLElement && !!t.closest('[data-roving], [role="tablist"]');

/** Teclado (CLAUDE.md §9): →/Espaço ação primária · ← voltar visão · 1–6 fase · A–F região · Esc fecha. */
export function useShortcuts() {
  const { c, m, send } = useWorkspace();
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey || isTyping(e.target)) return;
      const k = e.key;
      if ((k === 'ArrowRight' && !inRoving(e.target)) || (k === ' ' && !isControl(e.target))) {
        const p = E.primaryAction(m, c);
        if (p.type !== 'NONE') { e.preventDefault(); send({ type: p.type }); }
        return;
      }
      if (k === 'ArrowLeft' && !inRoving(e.target)) { e.preventDefault(); send({ type: 'VIEW_BACK' }); return; }
      if (k === 'Escape') { send({ type: 'SELECT_REGION', region: null }); send({ type: 'SELECT_DELIVERABLE', id: null }); return; }
      const n = Number(k);
      if (n >= 1 && n <= m.wf.fases.length) { const f = m.wf.fases[n - 1]; if (f && E.canView(m, c, f.id)) send({ type: 'SELECT_PHASE', id: f.id }); return; }
      const up = k.toUpperCase();
      if (k.length === 1 && (REGIAO_IDS as readonly string[]).includes(up)) send({ type: 'SELECT_REGION', region: up as RegiaoId });
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [c, m, send]);
}

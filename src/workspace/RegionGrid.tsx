import { useRef, useState, type KeyboardEvent } from 'react';
import { cn } from '@/lib/cn';
import * as E from '@/workflow/engine';
import { REGIAO_IDS, type RegiaoId } from '@/workflow/schema';
import { useWorkspace } from './context';
import { Region } from './Region';

const COLS = 3;
const BASE_COLS = [1.1, 1, 1];
const GROW = 1.5;

/** Colunas/linhas em fr; a região selecionada ganha espaço (morph por transição de grid-template). */
export function gridTemplate(selected: RegiaoId | null) {
  const i = selected ? REGIAO_IDS.indexOf(selected) : -1;
  const cols = BASE_COLS.map((v, c) => (i >= 0 && i % COLS === c ? v * GROW : v));
  const rows = [1, 1].map((v, r) => (i >= 0 && Math.floor(i / COLS) === r ? v * 1.3 : v));
  return { gridTemplateColumns: cols.map((v) => `minmax(0,${v}fr)`).join(' '), gridTemplateRows: rows.map((v) => `minmax(0,${v}fr)`).join(' ') };
}

/**
 * A grade A–F é UM componente (CLAUDE.md §2.2): container único, divisórias hairline (gap-px sobre bg-line).
 * layout: grid3x2 (≥768) · focus (<768, uma região por vez). Roving tabindex com setas 2D.
 */
export function RegionGrid({ layout = 'grid3x2' }: { layout?: 'grid3x2' | 'focus' }) {
  const { c, m, send } = useWorkspace();
  const fase = m.wf.fases.find((f) => f.id === c.view.phase) ?? m.wf.fases[0];
  const [focusIdx, setFocusIdx] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  if (!fase) return null;

  const linked = new Set(c.view.deliverable ? m.ix.entregavel.get(c.view.deliverable)?.produzido_por ?? [] : []);
  const focusRegion = c.view.region ?? 'A';
  const visible = layout === 'focus' ? [focusRegion] : REGIAO_IDS;

  const onKey = (e: KeyboardEvent) => {
    if (layout === 'focus') return;
    const delta: Record<string, number> = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: COLS, ArrowUp: -COLS };
    let next: number;
    if (e.key in delta) next = focusIdx + (delta[e.key] ?? 0);
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = REGIAO_IDS.length - 1;
    else return;
    e.preventDefault();
    e.stopPropagation();
    if (next < 0 || next >= REGIAO_IDS.length) return;
    setFocusIdx(next);
    refs.current[next]?.focus();
  };

  return (
    <div
      role="group"
      aria-label={`Regiões da ${fase.nome}`}
      data-roving
      onKeyDown={onKey}
      className={cn('grid min-h-0 flex-1 gap-px overflow-hidden rounded-media bg-line ring-1 ring-line', layout === 'focus' && 'grid-cols-1 grid-rows-1')}
      style={layout === 'grid3x2' ? { ...gridTemplate(c.view.region), transition: 'grid-template-columns var(--dur-base) var(--ease-standard), grid-template-rows var(--dur-base) var(--ease-standard)' } : undefined}
    >
      {visible.map((rid) => {
        const i = REGIAO_IDS.indexOf(rid);
        const a = fase.atividades.find((x) => x.regiao === rid);
        if (!a) return null;
        const reg = fase.regioes[rid];
        return (
          <Region
            key={`${fase.id}-${rid}`}
            ref={(el) => { refs.current[i] = el; }}
            id={rid}
            title={reg.nome}
            question={reg.pergunta}
            atividade={a}
            state={E.activityStatus(m, c, a.id)}
            feitas={c.feitas[a.id] ?? 0}
            running={c.running === a.id}
            waiting={E.waitingFor(m, c, a.id)}
            evidence={m.ix.saidas(a.id)[0]?.tipo}
            agente={m.wf.agentes[a.agente]?.nome ?? a.agente}
            preview={reg.modo === 'preview' || a.modo === 'preview'}
            selected={c.view.region === rid}
            linked={linked.has(a.id)}
            tabIndex={layout === 'focus' || i === focusIdx ? 0 : -1}
            onSelect={() => send({ type: 'SELECT_REGION', region: rid })}
            onRetry={() => send({ type: 'RETRY', id: a.id })}
            onFocusIndex={() => setFocusIdx(i)}
          />
        );
      })}
    </div>
  );
}

/** Navegação de regiões no smartphone (chipsSnap): A–F com estado redundante (ícone + texto). */
export function RegionChips() {
  const { c, m, send } = useWorkspace();
  const fase = m.wf.fases.find((f) => f.id === c.view.phase);
  if (!fase) return null;
  const cur = c.view.region ?? 'A';
  return (
    <div role="tablist" aria-label="Regiões" className="-mx-[var(--gutter)] flex snap-x gap-2 overflow-x-auto px-[var(--gutter)] pb-1">
      {REGIAO_IDS.map((rid) => {
        const a = fase.atividades.find((x) => x.regiao === rid);
        const st = a ? E.activityStatus(m, c, a.id) : 'pendente';
        const sel = cur === rid;
        return (
          <button
            key={rid}
            role="tab"
            type="button"
            aria-selected={sel}
            onClick={() => send({ type: 'SELECT_REGION', region: rid })}
            className={cn(
              'relative flex h-12 shrink-0 snap-start items-center gap-2 rounded-pill px-4 text-cta font-[var(--weight-title)]',
              sel ? 'bg-action-soft text-action' : 'bg-field text-text',
            )}
          >
            <span>{rid}</span>
            <span className="max-w-28 truncate">{fase.regioes[rid].nome}</span>
            <span className="sr-only">{st}</span>
            {st === 'concluida' && <span aria-hidden className="size-1.5 rounded-pill bg-action" />}
          </button>
        );
      })}
    </div>
  );
}

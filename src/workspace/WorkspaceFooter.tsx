import { ArrowLeft, ArrowRight, Pause, Play, RotateCcw } from 'lucide-react';
import { Button } from '@/design-system/primitives/Button';
import { formatPautaId } from '@/lib/format';
import { counters } from '@/workflow/derive';
import * as E from '@/workflow/engine';
import { useWorkspace } from './context';

/** Rodapé fixo: pauta · contadores derivados · Voltar · Auto · Avançar etapa (única primária). */
export function WorkspaceFooter() {
  const { c, m, send, value } = useWorkspace();
  const k = counters(m.wf);
  const primary = E.primaryAction(m, c);
  const canAuto = value === 'ocioso' && E.canStep(m, c);
  return (
    <footer className="sticky bottom-0 z-[var(--z-nav)] flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line bg-bg px-[var(--gutter)] py-3">
      <div className="hidden min-w-0 flex-1 flex-col md:flex">
        <span className="truncate text-cta font-[var(--weight-title)] text-text">
          {c.pauta === 'carregada' ? `Pauta carregada · ${formatPautaId(m.wf.pauta.id)}` : c.pauta === 'entrando' ? 'Pauta entrando…' : 'Nenhuma pauta carregada'}
        </span>
        <span className="tabular truncate text-label text-muted" data-testid="counters">{`${k.fases} fases • ${k.tarefas} tarefas • ${k.entregaveis} entregáveis`}</span>
      </div>
      <div className="flex w-full items-center gap-2 md:w-auto">
        <Button variant="ghost" size="sm" iconLeft={<RotateCcw aria-hidden className="size-4" />} onClick={() => send({ type: 'RESET' })} disabled={c.pauta === 'vazia'} aria-label="Reiniciar demo">
          <span className="hidden lg:inline">Reiniciar</span>
        </Button>
        <Button variant="ghost" size="sm" iconLeft={<ArrowLeft aria-hidden className="size-4" />} onClick={() => send({ type: 'VIEW_BACK' })} disabled={c.history.length === 0} aria-label="Voltar a visão">
          <span className="hidden sm:inline">Voltar</span>
        </Button>
        {c.auto ? (
          <Button variant="secondary" size="sm" iconLeft={<Pause aria-hidden className="size-4" />} onClick={() => send({ type: 'STOP_AUTO' })} aria-label="Pausar execução"><span className="hidden sm:inline">Pausar</span></Button>
        ) : (
          <Button variant="secondary" size="sm" iconLeft={<Play aria-hidden className="size-4" />} onClick={() => send({ type: 'RUN_PHASE' })} disabled={!canAuto} aria-label="Executar fase automaticamente">
            <span className="hidden sm:inline">Executar fase</span>
          </Button>
        )}
        <Button
          className="ml-auto flex-1 aria-disabled:opacity-60 sm:flex-none md:ml-0"
          data-testid="primary-action"
          aria-disabled={primary.disabled || undefined}
          loading={primary.type === 'NONE' && primary.loading}
          iconRight={primary.disabled ? undefined : <ArrowRight aria-hidden className="hidden size-4 sm:block" />}
          onClick={() => primary.type !== 'NONE' && send({ type: primary.type })}
          aria-keyshortcuts="ArrowRight Space"
        >
          {primary.label}
        </Button>
      </div>
    </footer>
  );
}

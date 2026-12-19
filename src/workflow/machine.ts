import { assign, setup } from 'xstate';
import * as E from './engine';
import type { RegiaoId } from './schema';

/**
 * Máquina XState v5 do Workspace (CLAUDE.md §5). Cada clique = um evento.
 * Regras: engine.ts. Aqui só o tempo (delays) e o modo automático.
 */

export interface Ctx extends E.RunState {
  model: E.Model;
  speed: number;
  auto: boolean;
}

export type WorkspaceEvent =
  | { type: 'LOAD_PAUTA' }
  | { type: 'STEP' }
  | { type: 'RUN_PHASE' }
  | { type: 'STOP_AUTO' }
  | { type: 'ADVANCE_PHASE' }
  | { type: 'RETRY'; id: string }
  | { type: 'SELECT_PHASE'; id: string }
  | { type: 'SELECT_REGION'; region: RegiaoId | null }
  | { type: 'SELECT_DELIVERABLE'; id: string | null }
  | { type: 'VIEW_BACK' }
  | { type: 'SET_SPEED'; speed: number }
  | { type: 'RESET' };

export interface WorkspaceInput {
  model: E.Model;
  speed?: number;
  falhas?: string[];
}

const ENTRADA_MS = 900;

/** Delay da etapa corrente: duracao_ms / nº de etapas / velocidade. */
export function etapaDelay(c: Ctx): number {
  const a = c.running ? c.model.ix.atividade.get(c.running) : undefined;
  return a ? a.duracao_ms / a.etapas.length / c.speed : 0;
}

export const workspaceMachine = setup({
  types: { context: {} as Ctx, events: {} as WorkspaceEvent, input: {} as WorkspaceInput },
  delays: {
    ETAPA: ({ context }) => etapaDelay(context),
    ENTRADA: ({ context }) => ENTRADA_MS / context.speed,
  },
  guards: {
    canStep: ({ context }) => E.canStep(context.model, context),
    canAdvance: ({ context }) => E.canAdvance(context.model, context),
    /** Auto continua enquanto a fase ativa da etapa recém-concluída não acabou. */
    keepAuto: ({ context }) => {
      if (!context.auto || !E.canStep(context.model, context)) return false;
      const lastStep = [...context.log].reverse().find((l) => l.evento === 'STEP');
      return !!lastStep?.fase && !E.phaseDone(context.model, context, lastStep.fase);
    },
  },
  actions: {
    entering: assign({ pauta: 'entrando' as const }),
    loadPauta: assign(({ context }) => E.loadPauta(context.model, context)),
    startEtapa: assign(({ context }) => E.startEtapa(context.model, context)),
    finishEtapa: assign(({ context }) => E.finishEtapa(context.model, context)),
    autoOn: assign({ auto: true }),
    autoOff: assign({ auto: false }),
    logRunPhase: assign(({ context }) => {
      const f = E.activePhase(context.model, context);
      const seq = context.seq + 1;
      return { seq, log: [...context.log, { seq, evento: 'RUN_PHASE' as const, fase: f?.id, texto: `Execução automática: ${f?.nome ?? ''}` }] };
    }),
    advancePhase: assign(({ context }) => E.advancePhase(context.model, context)),
    retry: assign(({ context, event }) => (event.type === 'RETRY' ? E.retry(context.model, context, event.id) : {})),
    selectPhase: assign(({ context, event }) => (event.type === 'SELECT_PHASE' ? E.selectPhase(context.model, context, event.id) : {})),
    selectRegion: assign(({ context, event }) => (event.type === 'SELECT_REGION' ? E.selectRegion(context, event.region) : {})),
    selectDeliverable: assign(({ context, event }) => (event.type === 'SELECT_DELIVERABLE' ? E.selectDeliverable(context.model, context, event.id) : {})),
    viewBack: assign(({ context }) => E.viewBack(context)),
    /** Tweak de velocidade: nunca reinicia o workflow (CLAUDE.md §2.9). */
    setSpeed: assign(({ event }) => (event.type === 'SET_SPEED' ? { speed: Math.min(8, Math.max(0.25, event.speed)) } : {})),
    reset: assign(({ context }) => ({ ...E.initialState(context.model), auto: false })),
  },
}).createMachine({
  id: 'workspace',
  context: ({ input }) => ({ ...E.initialState(input.model, input.falhas), model: input.model, speed: input.speed ?? input.model.wf.apresentacao.velocidade_padrao, auto: false }),
  initial: 'vazia',
  on: {
    SELECT_PHASE: { actions: 'selectPhase' },
    SELECT_REGION: { actions: 'selectRegion' },
    SELECT_DELIVERABLE: { actions: 'selectDeliverable' },
    VIEW_BACK: { actions: 'viewBack' },
    SET_SPEED: { actions: 'setSpeed' },
    RESET: { target: '.vazia', actions: 'reset' },
  },
  states: {
    vazia: { on: { LOAD_PAUTA: { target: 'entrando', actions: 'entering' } } },
    entrando: { after: { ENTRADA: { target: 'ocioso', actions: 'loadPauta' } } },
    ocioso: {
      on: {
        STEP: { guard: 'canStep', target: 'executando', actions: 'startEtapa' },
        RUN_PHASE: { guard: 'canStep', target: 'executando', actions: ['autoOn', 'logRunPhase', 'startEtapa'] },
        ADVANCE_PHASE: { guard: 'canAdvance', actions: 'advancePhase' },
        RETRY: { actions: 'retry' },
      },
    },
    executando: {
      after: { ETAPA: { target: 'avaliando', actions: 'finishEtapa' } },
      on: { STOP_AUTO: { actions: 'autoOff' } },
    },
    avaliando: {
      always: [
        { guard: 'keepAuto', target: 'executando', actions: 'startEtapa' },
        { target: 'ocioso', actions: 'autoOff' },
      ],
    },
  },
});

export type WorkspaceMachine = typeof workspaceMachine;

import { createActorContext } from '@xstate/react';
import { workspaceMachine } from '@/workflow/machine';

/** Ator único do Workspace; trocar de visão ou de tweak nunca recria o ator. */
export const WorkspaceActor = createActorContext(workspaceMachine);

export function useWorkspace() {
  const c = WorkspaceActor.useSelector((s) => s.context);
  const value = WorkspaceActor.useSelector((s) => s.value);
  const { send } = WorkspaceActor.useActorRef();
  return { c, m: c.model, send, value };
}

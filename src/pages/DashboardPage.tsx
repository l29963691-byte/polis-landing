import { useMemo } from 'react';
import { createModel } from '@/workflow/engine';
import { bootResult } from '@/workflow/load';
import { WorkspaceActor } from '@/workspace/context';
import { Workspace } from '@/workspace/Workspace';
import { WorkflowError } from '@/workspace/WorkflowError';

const SPEEDS = [0.5, 1, 2, 4];

/** Rota /dashboard: valida o YAML no boot e monta o ator único do Workspace. */
export default function DashboardPage() {
  const params = useMemo(() => new URLSearchParams(typeof window === 'undefined' ? '' : window.location.search), []);
  const model = useMemo(() => (bootResult.ok ? createModel(bootResult.workflow) : null), []);
  if (!bootResult.ok || !model) return <WorkflowError errors={bootResult.ok ? [] : bootResult.errors} />;
  const sp = Number(params.get('speed'));
  const speed = SPEEDS.includes(sp) ? sp : undefined;
  const falhas = params.get('falha')?.split(',').filter(Boolean) ?? [];
  return (
    <WorkspaceActor.Provider options={{ input: { model, speed, falhas } }}>
      <Workspace />
    </WorkspaceActor.Provider>
  );
}

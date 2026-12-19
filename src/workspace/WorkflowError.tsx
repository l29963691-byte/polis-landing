import { CircleAlert } from 'lucide-react';

/** Tela de erro do boot: YAML inválido, com o caminho de cada campo (CLAUDE.md §5). */
export function WorkflowError({ errors }: { errors: { path: string; message: string }[] }) {
  return (
    <main className="mx-auto flex min-h-dvh max-w-2xl flex-col justify-center gap-6 p-[var(--gutter)]">
      <div className="flex items-center gap-3">
        <span className="flex size-10 items-center justify-center rounded-pill bg-ink text-bg"><CircleAlert aria-hidden className="size-5" /></span>
        <h1 className="text-h3 text-text">Workflow inválido</h1>
      </div>
      <p className="text-body text-muted">O arquivo <code>polis.workflow.yaml</code> não passou na validação. Corrija os campos abaixo.</p>
      <ul className="flex flex-col divide-y divide-line rounded-panel ring-1 ring-line">
        {errors.map((e, i) => (
          <li key={i} className="flex flex-col gap-1 p-4">
            <code className="text-cta text-text">{e.path}</code>
            <span className="text-cta text-muted">{e.message}</span>
          </li>
        ))}
      </ul>
    </main>
  );
}

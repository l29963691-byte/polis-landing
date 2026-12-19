import { Monogram } from '@/landing/layout/Logo';
import { formatPautaId } from '@/lib/format';
import * as E from '@/workflow/engine';
import { useWorkspace } from './context';
import { PipelineStepper } from './PipelineStepper';

/** TopBar do Workspace: marca · pauta · stepper · progresso (role=progressbar). */
export function WorkspaceHeader() {
  const { c, m } = useWorkspace();
  const p = E.progress(m, c);
  const pauta = m.wf.pauta;
  return (
    <header className="flex min-h-16 flex-wrap items-center gap-x-6 gap-y-2 border-b border-line bg-bg px-[var(--gutter)] py-2 lg:flex-nowrap">
      <a href="/" className="flex shrink-0 items-center gap-2 rounded-field font-[var(--weight-title)] text-text" aria-label="POLIS Engine, voltar à página inicial">
        <Monogram size={28} />
        <span className="hidden text-cta sm:inline">{m.wf.meta.nome}</span>
      </a>
      <div className="hidden min-w-0 flex-1 flex-col md:flex">
        <span className="truncate text-label text-muted">{`${formatPautaId(pauta.id)} · ${pauta.orgao}`}</span>
        <span className="truncate text-cta font-[var(--weight-title)] text-text" title={pauta.titulo}>{pauta.titulo}</span>
      </div>
      <PipelineStepper className="order-last w-full overflow-x-auto lg:order-none lg:w-auto" />
      <div className="ml-auto flex shrink-0 items-center gap-3 lg:ml-0">
        <div className="flex flex-col items-end gap-1">
          <span className="tabular text-label text-muted">{`${p.feitas}/${p.total} tarefas`}</span>
          <div
            role="progressbar"
            aria-label="Progresso do workflow"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={p.pct}
            className="h-1.5 w-28 overflow-hidden rounded-pill bg-field"
          >
            <span className="block h-full rounded-pill bg-action transition-[width] duration-[var(--dur-slow)] ease-standard" style={{ width: `${p.pct}%` }} />
          </div>
        </div>
        <span className="tabular text-title font-[var(--weight-title)] text-text">{`${p.pct}%`}</span>
      </div>
    </header>
  );
}

import { motion } from 'motion/react';
import { useState } from 'react';
import { FileText } from 'lucide-react';
import { Chip } from '@/design-system/primitives/Chip';
import { dur, ease } from '@/design-system/tokens';
import { cn } from '@/lib/cn';
import { formatDateBr, formatPautaId } from '@/lib/format';
import type { Destaque, Workflow } from '@/workflow/schema';
import { useWorkspace } from '@/workspace/context';
import { SourceSpan } from './SourceSpan';

/** Divide o parágrafo em texto + trechos de origem (sem sobreposição, validado no schema). */
export function segment(texto: string, destaques: Destaque[]) {
  const marks = destaques
    .map((d) => ({ d, at: texto.indexOf(d.texto) }))
    .filter((x) => x.at >= 0)
    .sort((a, b) => a.at - b.at);
  const out: ({ text: string } | { text: string; span: string })[] = [];
  let pos = 0;
  for (const { d, at } of marks) {
    if (at > pos) out.push({ text: texto.slice(pos, at) });
    out.push({ text: d.texto, span: d.id });
    pos = at + d.texto.length;
  }
  if (pos < texto.length) out.push({ text: texto.slice(pos) });
  return out;
}

function Paragraph({ p, wf, revealed, reading, i }: { p: Workflow['pauta']['paragrafos'][number]; wf: Workflow; revealed: boolean; reading: boolean; i: number }) {
  const [open, setOpen] = useState(false);
  const parts = segment(p.texto, wf.pauta.destaques.filter((d) => d.paragrafo === p.id));
  const long = p.texto.length > 220;
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: dur.base, delay: i * 0.06, ease: ease.decel }}
      className={cn('border-l-2 pl-3', reading ? 'border-action' : 'border-transparent')}
      data-paragraph={p.id}
    >
      <p className="flex items-center gap-2 text-label font-[var(--weight-title)] text-muted">
        {p.rotulo}
        {reading && <span className="text-action">Lendo…</span>}
      </p>
      <p className={cn('text-cta leading-relaxed text-text', long && !open && 'line-clamp-4')}>
        {parts.map((x, k) => ('span' in x ? <SourceSpan key={k} spanId={x.span} revealed={revealed}>{x.text}</SourceSpan> : <span key={k}>{x.text}</span>))}
      </p>
      {long && (
        <button type="button" onClick={() => setOpen((o) => !o)} className="mt-1 text-label text-action underline underline-offset-2">
          {open ? 'Ver menos' : 'Ver mais'}
        </button>
      )}
    </motion.div>
  );
}

/** Documento = fonte (CLAUDE.md §2.7). Trechos aparecem ligados após a extração. */
export function DocumentPanel() {
  const { c, m } = useWorkspace();
  const pauta = m.wf.pauta;
  const extractor = m.wf.fases[0]?.atividades.find((a) => a.trechos?.length);
  const revealed = !!extractor && (c.feitas[extractor.id] ?? 0) >= 1;
  const running = c.running ? m.ix.atividade.get(c.running) : undefined;

  return (
    <section aria-labelledby="doc-title" className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-3">
        <h2 id="doc-title" className="flex items-center gap-2 text-body font-[var(--weight-title)] text-text">
          <FileText aria-hidden className="size-4 text-muted" />
          Documento
        </h2>
        <Chip tone={c.pauta === 'carregada' ? 'action' : 'field'}>{formatPautaId(pauta.id)}</Chip>
      </div>
      {c.pauta === 'vazia' ? (
        <p className="rounded-panel bg-field p-4 text-cta text-muted">Nenhuma pauta carregada. Use “Carregar pauta” no rodapé.</p>
      ) : (
        <article className="flex flex-col gap-4 rounded-panel bg-surface p-4 ring-1 ring-line">
          <header className="flex flex-col gap-1">
            <p className="text-label text-muted">{`${pauta.orgao} · ${formatDateBr(pauta.data)}`}</p>
            <h3 className="line-clamp-3 text-body font-[var(--weight-title)] text-text" title={pauta.titulo}>{pauta.titulo}</h3>
          </header>
          {pauta.paragrafos.map((p, i) => (
            <Paragraph key={p.id} p={p} wf={m.wf} revealed={revealed} reading={!!running?.trechos?.includes(p.id)} i={i} />
          ))}
          <p className="text-label text-muted">{revealed ? 'Passe o cursor num trecho para ver onde ele aparece no canvas.' : 'Os trechos são marcados após a extração.'}</p>
        </article>
      )}
    </section>
  );
}

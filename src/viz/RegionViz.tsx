import { BarsViz } from './BarsViz';
import { Iceberg } from './Iceberg';
import { LinesViz } from './LinesViz';
import { ListViz } from './ListViz';
import { MatrixViz } from './MatrixViz';
import { NetworkViz } from './NetworkViz';
import { VIZ, type VizSpec } from './data';

/** Despacha a visualização da atividade. Sem dados → mensagem, nunca gráfico vazio (CLAUDE.md §10). */
export function RegionViz({ atividadeId, fraction, label }: { atividadeId: string; fraction: number; label: string }) {
  const spec = VIZ[atividadeId];
  if (!spec) return <p className="text-label text-muted">Sem dados para {label}</p>;
  switch (spec.kind) {
    case 'network': return <NetworkViz spec={spec} fraction={fraction} label={label} />;
    case 'lines': return <LinesViz spec={spec} fraction={fraction} label={label} />;
    case 'bars': return <BarsViz spec={spec} fraction={fraction} label={label} />;
    case 'iceberg': return <Iceberg spec={spec} fraction={fraction} label={label} />;
    case 'list': return <ListViz spec={spec} fraction={fraction} label={label} />;
    case 'matrix': return <MatrixViz spec={spec} fraction={fraction} label={label} />;
  }
}

/** Linhas de tabela equivalentes ("Ver como tabela", CLAUDE.md §9). */
export function vizRows(spec: VizSpec): { cols: string[]; rows: string[][] } {
  switch (spec.kind) {
    case 'network':
      return { cols: ['De', 'Para', 'Polaridade'], rows: spec.edges.map((e) => [label(spec, e.from), label(spec, e.to), e.pol ?? '—']) };
    case 'lines': {
      const n = spec.series[0]?.values.length ?? 0;
      const years = Array.from({ length: n }, (_, i) => String(Math.round(spec.from + ((spec.to - spec.from) * i) / Math.max(1, n - 1))));
      return { cols: ['Série', ...years], rows: spec.series.map((s) => [s.label, ...s.values.map(String)]) };
    }
    case 'bars':
      return { cols: ['Item', spec.unit ?? 'Valor'], rows: spec.items.map((i) => [i.label, i.low !== undefined ? `${i.low} / +${i.value}` : String(i.value)]) };
    case 'iceberg':
      return { cols: ['Camada', 'Achados'], rows: spec.layers.map((l) => [l.label, l.items.map((i) => i.label).join(', ')]) };
    case 'list':
      return { cols: ['Item', 'Detalhe'], rows: spec.items.map((i) => [i.label, i.meta ?? '—']) };
    case 'matrix':
      return { cols: ['', ...spec.cols], rows: spec.rows.map((r, ri) => [r, ...spec.cols.map((_, ci) => String(spec.values[ri]?.[ci] ?? 0))]) };
  }
}

const label = (spec: Extract<VizSpec, { kind: 'network' }>, id: string) => spec.nodes.find((n) => n.id === id)?.label ?? id;

export function VizTable({ atividadeId, caption }: { atividadeId: string; caption: string }) {
  const spec = VIZ[atividadeId];
  if (!spec) return null;
  const { cols, rows } = vizRows(spec);
  return (
    <div className="size-full overflow-auto">
      <table className="w-full text-left text-label">
        <caption className="sr-only">{caption}</caption>
        <thead><tr>{cols.map((c, i) => <th key={i} scope="col" className="border-b border-line py-1 pr-2 font-[var(--weight-title)] text-muted">{c}</th>)}</tr></thead>
        <tbody>{rows.map((r, i) => <tr key={i}>{r.map((v, j) => <td key={j} className="border-b border-line py-1 pr-2 text-text">{v}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

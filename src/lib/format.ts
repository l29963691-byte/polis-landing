/** 0x12ab…9f3c — sempre 11 caracteres. */
export function shortAddress(addr: string): string {
  if (addr.length <= 11) return addr;
  return `${addr.slice(0, 6)}…${addr.slice(-4)}`;
}

/** 1.2M, 34.5K. */
export function formatCompact(n: number): string {
  return new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 }).format(n);
}

/** $52,900.00; acima de 9 dígitos → $1.2B (compacto). */
export function formatUsd(n: number, opts: { decimals?: number } = {}): string {
  const abs = Math.abs(n);
  if (abs >= 1e9 || (abs >= 1e6 && String(Math.trunc(abs)).length > 9)) return `$${formatCompact(n)}`;
  const s = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: opts.decimals ?? 2,
    maximumFractionDigits: opts.decimals ?? 2,
  }).format(n);
  return s.length > 12 ? `$${formatCompact(n)}` : s;
}

/** +200.0% / -3.4% — no máximo 7 caracteres. */
export function formatDelta(pct: number): string {
  const sign = pct > 0 ? '+' : pct < 0 ? '-' : '';
  const v = Math.min(Math.abs(pct), 999.9).toFixed(1);
  return `${sign}${v}%`;
}

/** Quantidade de token: até 12 chars; acima → compacto. */
export function formatAmount(n: number, symbol?: string): string {
  const base = Math.abs(n) >= 1e6 ? formatCompact(n) : new Intl.NumberFormat('en-US', { maximumFractionDigits: 4 }).format(n);
  return symbol ? `${base} ${symbol}` : base;
}

/** "PL-123-2025" → "PL 123/2025". Outros formatos passam intactos. */
export function formatPautaId(id: string): string {
  const m = /^([A-Z]+)-(\d+)-(\d{4})$/.exec(id);
  return m ? `${m[1]} ${m[2]}/${m[3]}` : id;
}

/** "2025-04-14" → "14/04/2025". */
export function formatDateBr(iso: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso);
  return m ? `${m[3]}/${m[2]}/${m[1]}` : iso;
}

import { cn } from '@/lib/cn';

/** Substitui os "stickers" do hero: SVG inline 0.95em, raio 30%, decorativo. */
export function InlineGlyph({ glyph = 'spark', tint = 'viz4', rotate = 0, className }: { glyph?: 'spark' | 'orb' | 'stack'; tint?: 'viz4' | 'soft' | 'viz3'; rotate?: number; className?: string }) {
  const bg = { viz4: 'var(--viz-4)', soft: 'var(--color-action-soft)', viz3: 'var(--viz-3)' }[tint];
  return (
    <svg
      aria-hidden
      viewBox="0 0 40 40"
      className={cn('mx-[0.08em] inline-block size-[0.95em] align-[-0.12em]', className)}
      style={{ transform: `rotate(${rotate}deg)`, display: 'inline-block' }}
    >
      <rect width="40" height="40" rx="12" fill={bg} />
      {glyph === 'spark' && <path d="M20 8l3 9 9 3-9 3-3 9-3-9-9-3 9-3z" fill="var(--color-action)" />}
      {glyph === 'orb' && (
        <>
          <circle cx="20" cy="20" r="10" fill="var(--viz-2)" />
          <circle cx="16" cy="16" r="3.5" fill="var(--color-surface)" opacity=".7" />
        </>
      )}
      {glyph === 'stack' && (
        <g fill="var(--color-action)">
          <rect x="10" y="11" width="20" height="5" rx="2.5" />
          <rect x="10" y="18" width="20" height="5" rx="2.5" opacity=".7" />
          <rect x="10" y="25" width="20" height="5" rx="2.5" opacity=".4" />
        </g>
      )}
    </svg>
  );
}

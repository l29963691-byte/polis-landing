import { cn } from '@/lib/cn';
import { useBrush, useBrushHandlers } from './useLinkedBrushing';

/** Trecho de origem inline. linked = sublinhado azul; ativo (brushing) = fundo action-soft. */
export function SourceSpan({ spanId, children, revealed }: { spanId: string; children: string; revealed: boolean }) {
  const { active, handlers } = useBrushHandlers(spanId, 'doc');
  const set = useBrush((s) => s.set);
  if (!revealed) return <>{children}</>;
  return (
    <button
      type="button"
      data-span={spanId}
      aria-pressed={active}
      aria-label={`Trecho de origem: ${children}`}
      {...handlers}
      onClick={() => set(active ? null : spanId, 'doc')}
      className={cn(
        'inline rounded-hair px-0.5 text-left underline decoration-viz-1 decoration-dotted underline-offset-4 transition-colors duration-[var(--dur-fast)]',
        active ? 'bg-action-soft text-action decoration-solid' : 'text-text hover:bg-field',
      )}
    >
      {children}
    </button>
  );
}

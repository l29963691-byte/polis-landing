import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { useFitScale } from '@/lib/use-fit-scale';

export interface MockupStageProps {
  designW: number;
  designH: number;
  /** bottom: máscara de fade embaixo; top: em cima; edge: sangra pela borda do pai. */
  crop?: 'none' | 'bottom' | 'top' | 'edge';
  align?: 'center' | 'start' | 'end';
  /** Altura visível (px de design) quando o mockup é cortado. */
  visibleH?: number;
  srLabel: string;
  /** Ampliação máxima (>1 amplia o mockup vetorial quando há espaço). Padrão 1. */
  zoom?: number;
  className?: string;
  children: ReactNode;
}

/**
 * Renderiza um mockup em coordenadas de design e escala para caber (scale = zoom · min(1, w/(designW·zoom))).
 * Sempre aria-hidden + resumo sr-only; não interativo; overflow:hidden; contain: layout paint.
 */
export function MockupStage({ designW, designH, crop = 'none', align = 'center', visibleH, srLabel, zoom = 1, className, children }: MockupStageProps) {
  const { ref, scale: fit } = useFitScale<HTMLDivElement>(designW * zoom);
  const scale = fit * zoom;
  const h = (visibleH ?? designH) * scale;
  const left = align === 'center' ? '50%' : align === 'start' ? '0' : '100%';
  const tx = align === 'center' ? '-50%' : align === 'start' ? '0' : '-100%';
  const origin = align === 'center' ? 'top center' : align === 'start' ? 'top left' : 'top right';
  return (
    <div className={cn('relative w-full', className)}>
      <p className="sr-only">{srLabel}</p>
      <div
        ref={ref}
        aria-hidden
        className={cn('mockup-root pointer-events-none relative w-full select-none', crop === 'bottom' && 'mask-fade-bottom', crop === 'top' && 'mask-fade-top', crop === 'edge' && 'overflow-visible')}
        style={{ height: h }}
      >
        <div className="absolute top-0" style={{ width: designW, height: designH, left, transform: `translateX(${tx}) scale(${scale})`, transformOrigin: origin }}>
          {children}
        </div>
      </div>
    </div>
  );
}

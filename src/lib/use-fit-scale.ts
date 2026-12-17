import { useLayoutEffect, useRef, useState } from 'react';

/** Escala um mockup de largura de design fixa para caber no contêiner: min(1, w/designW). */
export function useFitScale<T extends HTMLElement>(designW: number) {
  const ref = useRef<T>(null);
  const [scale, setScale] = useState(1);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => setScale(Math.min(1, el.clientWidth / designW));
    update();
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [designW]);
  return { ref, scale };
}

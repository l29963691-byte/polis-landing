import { useSyncExternalStore } from 'react';

export function useMedia(query: string, fallback = false): boolean {
  return useSyncExternalStore(
    (cb) => {
      if (typeof window === 'undefined') return () => {};
      const m = window.matchMedia(query);
      m.addEventListener('change', cb);
      return () => m.removeEventListener('change', cb);
    },
    () => (typeof window === 'undefined' ? fallback : window.matchMedia(query).matches),
    () => fallback,
  );
}

export const useReducedMotion = () => useMedia('(prefers-reduced-motion: reduce)');

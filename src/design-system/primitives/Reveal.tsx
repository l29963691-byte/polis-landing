import type { ReactNode } from 'react';
import { motion } from 'motion/react';
import { useReducedMotion } from '@/lib/use-media';
import { dur, ease } from '../tokens';

/** Fade + y 16→0 ao entrar na viewport (uma vez). Reduced-motion: fade simples. */
export function Reveal({ children, delay = 0, y = 16, className }: { children: ReactNode; delay?: number; y?: number; className?: string }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reduced ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: reduced ? 0.1 : dur.slow, ease: ease.standard, delay: reduced ? 0 : delay }}
    >
      {children}
    </motion.div>
  );
}

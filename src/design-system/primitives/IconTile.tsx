import type { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/cn';
import { TINT, type Tint } from './Avatar';

export function IconTile({ icon: Icon, tint = 'soft', size = 40, className }: { icon: LucideIcon; tint?: Tint; size?: 40 | 56; className?: string }) {
  return (
    <span aria-hidden className={cn('inline-flex shrink-0 items-center justify-center rounded-field', size === 56 ? 'size-14' : 'size-10', TINT[tint], className)}>
      <Icon className={size === 56 ? 'size-6' : 'size-5'} strokeWidth={1.75} />
    </span>
  );
}

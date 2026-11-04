import type { ReactNode } from 'react';

import { cn } from '../cn';

/** Rótulo de seção ("WHAT'S INSIDE"): Label em Archivo Bold, cor muted. */
export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn('label text-muted', className)}>{children}</p>;
}

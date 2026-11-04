import type { ReactNode } from 'react';

import { cn } from '../cn';

/** Etiqueta das linhas de conteúdo (PDF, SHEETS + XLSX…). "accent" = bônus (laranja). */
export function Tag({ children, accent, className }: { children: ReactNode; accent?: boolean; className?: string }) {
  return (
    <span
      className={cn(
        'inline-block border border-ink px-2 py-1 label text-[0.6875rem] leading-none whitespace-nowrap md:text-[0.75rem]',
        accent ? 'bg-accent' : 'bg-surface-alt',
        className,
      )}
    >
      {children}
    </span>
  );
}

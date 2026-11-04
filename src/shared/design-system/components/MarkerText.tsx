import { motion } from 'motion/react';
import type { ReactNode } from 'react';

import { writeTransition } from '@/shared/motion/tokens';
import { useReducedMotion } from '@/shared/motion/useMediaQuery';

import { cn } from '../cn';

/**
 * Texto escrito a marcador quando entra na tela (clip-path da esquerda para a direita, 600 ms, ease de escrita).
 * O texto está no DOM desde o início; com "reduzir movimento" ele já aparece escrito.
 */
export function MarkerText({
  children,
  delay = 0,
  className,
  as = 'span',
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: 'span' | 'li' | 'p';
}) {
  const reduced = useReducedMotion();
  const Tag = { span: motion.span, li: motion.li, p: motion.p }[as];
  return (
    <Tag
      className={cn(as === 'span' && 'inline-block', className)}
      initial={reduced ? false : { clipPath: 'inset(-10% 100% -10% 0)' }}
      whileInView={{ clipPath: 'inset(-10% 0% -10% 0)' }}
      viewport={{ once: true, amount: 0.8 }}
      transition={writeTransition(delay)}
    >
      {children}
    </Tag>
  );
}

/** Rabisco a marcador sob um título (pathLength), desenhado quando entra na tela. */
export function MarkerUnderline({ className, delay = 0.3 }: { className?: string; delay?: number }) {
  const reduced = useReducedMotion();
  return (
    <svg
      aria-hidden
      viewBox="0 0 300 18"
      preserveAspectRatio="none"
      className={cn('block h-3 w-full md:h-4', className)}
    >
      <motion.path
        d="M3 12 C 60 4, 120 16, 180 8 S 270 6, 297 10"
        fill="none"
        stroke="var(--color-marker)"
        strokeWidth="5"
        strokeLinecap="round"
        initial={reduced ? false : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={writeTransition(delay)}
      />
    </svg>
  );
}

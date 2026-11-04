import { motion } from 'motion/react';

import { writeTransition } from '@/shared/motion/tokens';
import { useReducedMotion } from '@/shared/motion/useMediaQuery';

import { cn } from '../cn';

/**
 * Marker field (assinatura, 07): State = Empty | Filled. Rótulo em Label, linha de 2 px, valor escrito a marcador.
 * O valor "se escreve" da esquerda para a direita (clip-path, 600 ms, ease signature) quando `write` liga.
 * O texto está sempre no DOM: o leitor de tela lê o valor mesmo antes da animação.
 */
export function MarkerField({
  label,
  value,
  write = true,
  delay = 0,
  className,
  valueClassName,
}: {
  label: string;
  value?: string;
  write?: boolean;
  delay?: number;
  className?: string;
  valueClassName?: string;
}) {
  // Reduced-motion: texto já escrito (07).
  const reduced = useReducedMotion();
  return (
    <div className={cn('flex items-end gap-3 border-b-2 border-current pb-1', className)}>
      <span className="shrink-0 pb-1 label text-[0.75rem] md:text-label">{label}</span>
      {value && (
        <motion.span
          className={cn('min-w-0 marker text-signature text-marker', valueClassName)}
          initial={reduced ? false : { clipPath: 'inset(0 100% 0 0)' }}
          animate={{ clipPath: write || reduced ? 'inset(0 0% 0 0)' : 'inset(0 100% 0 0)' }}
          transition={writeTransition(delay)}
        >
          {value}
        </motion.span>
      )}
    </div>
  );
}

import { motion, useMotionValue, useSpring, useTransform, type TargetAndTransition } from 'motion/react';
import type { PointerEvent, ReactNode } from 'react';

import { slapTransition } from '@/shared/motion/tokens';
import { useMediaQuery, useReducedMotion } from '@/shared/motion/useMediaQuery';

import { cn } from '../cn';

export type StickerColor = 'orange' | 'white' | 'black';

const colors: Record<StickerColor, string> = {
  orange: 'border-ink bg-accent text-ink',
  white: 'border-ink bg-surface text-ink',
  black: 'border-ink bg-ink text-on-ink',
};

/**
 * Sticker (assinatura, 07): Color = Orange | White | Black. Borda de 6 px, canto de 10 px (corte de adesivo).
 * - `slap`: o adesivo é "batido" no vidro — entra grande, achata (squash −6% de altura) e assenta torto.
 *   `slap="view"` faz isso quando ele entra na tela, em vez de no load.
 * - `tilt`: inclina alguns graus seguindo o ponteiro (só mouse; desligado com "reduzir movimento").
 * - `peel`: o canto inferior direito descola no hover — a única sombra do sistema é a do canto descolado.
 */
export function Sticker({
  color = 'orange',
  rotate = -3,
  slap = false,
  delay = 0.15,
  tilt = false,
  peel = false,
  className,
  wrapperClassName,
  children,
}: {
  /** Classes do invólucro (posição no layout: self-start, w-full…); `className` vai no adesivo em si. */
  wrapperClassName?: string;
  color?: StickerColor;
  rotate?: number;
  slap?: boolean | 'view';
  delay?: number;
  tilt?: boolean;
  peel?: boolean;
  className?: string;
  children: ReactNode;
}) {
  const reduced = useReducedMotion();
  const finePointer = useMediaQuery('(hover: hover) and (pointer: fine)');
  const canTilt = tilt && finePointer && !reduced;

  // Inclinação 3D: posição do ponteiro (−0,5…0,5) → até 5° em cada eixo, com mola.
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-5, 5]), { stiffness: 180, damping: 18 });
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [4, -4]), { stiffness: 180, damping: 18 });

  function onMove(e: PointerEvent<HTMLDivElement>) {
    if (!canTilt) return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  }
  function onLeave() {
    px.set(0);
    py.set(0);
  }

  const from: TargetAndTransition = { opacity: 0, scale: 1.18, scaleY: 1.18, rotate: rotate - 6, y: -30 };
  const hit: TargetAndTransition = {
    opacity: [0, 1, 1, 1],
    scale: [1.18, 1, 1.01, 1],
    scaleY: [1.18, 0.94, 1.02, 1], // squash no impacto
    rotate: [rotate - 6, rotate + 1, rotate],
    y: [-30, 0, 0],
    transition: slapTransition(delay),
  };
  const settled: TargetAndTransition = { opacity: 1, scale: 1, scaleY: 1, rotate, y: 0 };

  const slapProps =
    slap === 'view'
      ? { initial: from, whileInView: hit, viewport: { once: true, amount: 0.6 } }
      : slap
        ? { initial: from, animate: hit }
        : { initial: false as const, animate: settled };

  return (
    <motion.div
      className={cn('group/sticker', wrapperClassName)}
      style={canTilt ? { rotateX, rotateY, transformPerspective: 900 } : undefined}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      <motion.div
        className={cn('relative rounded-md border-[6px] shadow-[0_2px_0_rgb(18_18_18/0.08)]', colors[color], className)}
        {...slapProps}
      >
        {children}
        {peel && (
          <span
            aria-hidden
            className="pointer-events-none absolute -right-[6px] -bottom-[6px] size-10 origin-bottom-right scale-[0.35] rounded-tl-md bg-[linear-gradient(315deg,var(--color-glass)_49%,var(--color-surface-alt)_51%)] shadow-[-3px_-3px_6px_rgb(18_18_18/0.22)] transition-transform duration-(--motion-duration-base) ease-(--motion-ease-signature) group-hover/sticker:scale-100 md:size-14"
          />
        )}
      </motion.div>
    </motion.div>
  );
}

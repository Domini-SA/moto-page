import type { Transition, Variants } from 'motion/react';

/*
 * Tokens de motion do design system "For Sale Sign" (07) — assinatura "Peel & Slap".
 * Mesmos valores do Figma, em segundos, prontos para o Framer Motion.
 */
export const duration = {
  fast: 0.15, // hover, press, foco
  base: 0.24, // abrir FAQ, sticky bar
  slow: 0.42, // entradas de seção
  signature: 0.6, // animação-assinatura
} as const;

export const easing = {
  standard: [0.4, 0, 0.2, 1],
  enter: [0, 0, 0.2, 1],
  exit: [0.4, 0, 1, 1],
  signature: [0.2, 1.4, 0.4, 1], // slap com overshoot
  write: [0.65, 0, 0.35, 1], // escrita a marcador
  pop: [0.3, 1.6, 0.5, 1], // adesivo redondo "24 shots"
} as const satisfies Record<string, Transition['ease']>;

/** Adesivo principal (slap): 420 ms com overshoot, 150 ms de atraso. */
export const slapTransition = (delay = 0.15): Transition => ({
  duration: 0.42,
  ease: easing.signature,
  delay,
  opacity: { duration: 0.12, delay },
});

/** Escrita a marcador (PRICE / CALL / NOTES): 600 ms cada, stagger 250 ms. */
export const writeTransition = (delay = 0): Transition => ({ duration: duration.signature, ease: easing.write, delay });
export const WRITE_STAGGER = 0.25;

/** Adesivo "24 shots": 320 ms, entra em 1,5 s. */
export const popTransition: Transition = { duration: 0.32, ease: easing.pop, delay: 1.5 };

/** Itens de "What's inside": slap leve no scroll, 360 ms, stagger 90 ms. */
export const rowVariants: Variants = {
  hidden: { opacity: 0, y: 14, scale: 0.98 },
  shown: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.36, ease: easing.signature, delay: i * 0.09 },
  }),
};

/** Entrada de bloco no scroll (slow 420 ms, ease enter). */
export const revealVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  shown: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: duration.slow, ease: easing.enter, delay: i * 0.07 },
  }),
};

/** Entrada de página (troca de rota). */
export const pageVariants: Variants = {
  hidden: { opacity: 0 },
  shown: { opacity: 1, transition: { duration: duration.base, ease: easing.enter } },
  exit: { opacity: 0, transition: { duration: 0.15, ease: easing.exit } },
};

/** Telas curtas (thanks, access, 404): filhos entram em cascata. */
export const cascade: Variants = {
  hidden: {},
  shown: { transition: { staggerChildren: 0.07, delayChildren: 0.04 } },
};
export const cascadeItem: Variants = {
  hidden: { opacity: 0, y: 12 },
  shown: { opacity: 1, y: 0, transition: { duration: duration.slow, ease: easing.enter } },
};

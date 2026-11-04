import { motion } from 'motion/react';

import type { Shot } from '@/shared/content';
import { easing } from '@/shared/motion/tokens';
import { useReducedMotion } from '@/shared/motion/useMediaQuery';

/**
 * Diagrama de posição da shot list (vista de cima): o carro em contorno e a câmera com o cone de visão.
 * "Imagens = adesivos, letras à mão e amostras reais do kit" — nada de foto de carro (07).
 * Ao entrar na tela: o carro se desenha, a câmera "pinga" no lugar e o cone abre a partir dela.
 */
const CAMERAS: Record<Shot['view'], { x: number; y: number; to: [number, number] }> = {
  'front-left': { x: 14, y: 12, to: [44, 34] },
  side: { x: 10, y: 50, to: [38, 50] },
  'rear-right': { x: 86, y: 88, to: [56, 66] },
  dash: { x: 50, y: 58, to: [50, 32] },
  odo: { x: 44, y: 46, to: [44, 30] },
  tire: { x: 18, y: 26, to: [34, 32] },
};

const WHEELS: [number, number][] = [
  [32, 28],
  [68, 28],
  [32, 72],
  [68, 72],
];

export function ShotDiagram({ view, delay = 0 }: { view: Shot['view']; delay?: number }) {
  const reduced = useReducedMotion();
  const cam = CAMERAS[view];
  const [tx, ty] = cam.to;
  const ang = Math.atan2(ty - cam.y, tx - cam.x);
  const spread = 0.42;
  const len = Math.hypot(tx - cam.x, ty - cam.y) + 6;
  const p1 = [cam.x + Math.cos(ang - spread) * len, cam.y + Math.sin(ang - spread) * len];
  const p2 = [cam.x + Math.cos(ang + spread) * len, cam.y + Math.sin(ang + spread) * len];
  const inside = view === 'dash' || view === 'odo';

  return (
    <motion.svg
      aria-hidden
      viewBox="0 0 100 100"
      className="aspect-[4/3] w-full"
      initial={reduced ? false : 'hidden'}
      whileInView="shown"
      viewport={{ once: true, amount: 0.7 }}
    >
      {/* carro, frente para cima */}
      <motion.rect
        x="34"
        y="18"
        width="32"
        height="64"
        rx="9"
        fill="none"
        stroke="var(--color-ink)"
        strokeWidth="2"
        variants={{
          hidden: { pathLength: 0 },
          shown: { pathLength: 1, transition: { duration: 0.6, ease: easing.write, delay } },
        }}
      />
      <path d="M38 34 h24 M38 64 h24" stroke="var(--color-rule)" strokeWidth="1.5" />
      {WHEELS.map(([x, y]) => (
        <rect
          key={`${x}-${y}`}
          x={x - 3}
          y={y - 6}
          width="6"
          height="12"
          rx="1.5"
          fill={view === 'tire' && x === 32 && y === 28 ? 'var(--color-accent)' : 'var(--color-ink)'}
        />
      ))}
      {inside && <rect x="40" y="36" width="20" height="6" fill="var(--color-accent)" />}
      {/* cone de visão (abre a partir da câmera) + câmera */}
      <motion.path
        d={`M${cam.x} ${cam.y} L${p1[0]} ${p1[1]} L${p2[0]} ${p2[1]} Z`}
        fill="var(--color-marker)"
        opacity="0.18"
        style={{ transformBox: 'view-box', transformOrigin: `${cam.x}px ${cam.y}px` }}
        variants={{
          hidden: { scale: 0 },
          shown: { scale: 1, transition: { duration: 0.42, ease: easing.signature, delay: delay + 0.45 } },
        }}
      />
      <motion.circle
        cx={cam.x}
        cy={cam.y}
        r="4.5"
        fill="var(--color-marker)"
        style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
        variants={{
          hidden: { scale: 0 },
          shown: { scale: [0, 1.5, 1], transition: { duration: 0.32, ease: easing.pop, delay: delay + 0.3 } },
        }}
      />
    </motion.svg>
  );
}

import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

import homeDriveway from '@/assets/photos/home-driveway.jpg';
import { cta, hero } from '@/shared/content';
import { ButtonLink, container, MarkerField, Sticker } from '@/shared/design-system';
import { easing, popTransition, WRITE_STAGGER } from '@/shared/motion/tokens';
import { useIsMobile, useReducedMotion } from '@/shared/motion/useMediaQuery';

/** Os campos começam a ser escritos quando o adesivo assenta (t ≈ 700 ms). */
const WRITE_START = 0.7;

/**
 * Hero — "Peel & Slap" (storyboard A, 0 → 1,6 s):
 * vidro limpo → o adesivo FOR SALE é batido no vidro (squash) e assenta a −3° → o marcador escreve
 * PRICE, CALL e NOTES → o adesivo redondo "24 shots" entra com overshoot.
 * Texto e CTA são HTML desde o primeiro paint (LCP); a animação nunca bloqueia a compra.
 */
export function Hero() {
  const isMobile = useIsMobile();
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  // Parallax leve: os reflexos do vidro descem mais devagar que o adesivo ao rolar (desligado com reduced-motion).
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const glassY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 140]);
  const signY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : -40]);
  return (
    <section ref={ref} id="top" aria-labelledby="hero-title" className="relative overflow-hidden bg-glass">
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -inset-y-40 glass-reflections"
        style={{ y: glassY }}
      />
      <div className={`${container} relative pt-8 pb-10 md:pt-12 lg:pt-10 lg:pb-8`}>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,48rem)_minmax(0,1fr)] lg:items-center lg:gap-16">
          <motion.div style={{ y: signY }}>
            <Sticker
              slap
              tilt
              peel
              rotate={isMobile ? -2 : -3}
              className="w-full max-w-[21.5rem] px-4 pt-3 pb-5 md:max-w-[36rem] md:px-8 md:pt-5 md:pb-8 lg:max-w-none"
            >
              <p aria-hidden className="display text-[5.25rem] leading-[0.9] md:text-[9rem] lg:text-[11.5rem]">
                {hero.sign}
              </p>
              <div className="mt-3 border-t-[5px] border-ink md:mt-6" />
              <dl className="mt-4 space-y-4 md:mt-6 md:space-y-6">
                {hero.fields.map((f, i) => (
                  <div key={f.label}>
                    <dt className="sr-only">{f.label}</dt>
                    <dd>
                      <MarkerField
                        label={f.label}
                        value={isMobile && f.short ? f.short : f.value}
                        delay={WRITE_START + i * WRITE_STAGGER}
                        valueClassName="text-[1.125rem] md:text-signature"
                      />
                    </dd>
                  </div>
                ))}
              </dl>
            </Sticker>
          </motion.div>

          <motion.div
            className="lg:pb-10"
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.42, ease: easing.enter, delay: 0.25 }}
          >
            <img
              src={homeDriveway}
              alt="A family car parked in the driveway of a suburban house on a sunny afternoon"
              width={1024}
              height={681}
              loading="eager"
              decoding="async"
              fetchPriority="high"
              className="mb-6 aspect-[16/10] w-full max-w-[34rem] rounded-md border-2 border-ink object-cover object-[60%_center] md:aspect-[16/9]"
            />
            <h1 id="hero-title" className="display text-heading-m">
              {hero.title}
            </h1>
            <p className="mt-4 max-w-[27rem] text-body-l">{isMobile ? hero.bodyShort : hero.body}</p>
            <ButtonLink href="/checkout" className="mt-6 w-full sm:w-auto">
              {cta}
            </ButtonLink>
            <p className="mt-4 text-body-s text-muted">{hero.meta}</p>
          </motion.div>
        </div>

        {/* Rodapé do hero: o que vem no kit + o adesivo redondo "24 shots". */}
        <div className="relative mt-10 hidden border-t-2 border-ink pt-4 md:block lg:mt-6">
          <p className="pr-40 text-body-m">
            <span className="font-semibold">{hero.inside}</span> {hero.insideItems.join(' · ')}
          </p>
          <motion.div
            aria-hidden
            className="absolute -top-36 right-4 grid w-32 cursor-default place-items-center rounded-md border-[6px] border-ink bg-surface px-3 pt-2 pb-3 lg:right-2"
            initial={{ opacity: 0, scale: 0.4, rotate: -20 }}
            animate={{ opacity: 1, scale: 1, rotate: 8 }}
            transition={popTransition}
            whileHover={{ rotate: [8, -4, 12, 8], scale: 1.06, transition: { duration: 0.5 } }}
          >
            <span className="display text-[4rem] leading-none">{hero.shots.n}</span>
            <span className="-mt-1 marker text-[1.5rem] leading-none text-marker">{hero.shots.label}</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

import { motion } from 'motion/react';
import { Fragment, useState } from 'react';

import { cta, faq, finalCta, pricing } from '@/shared/content';
import { ButtonLink, container, FaqItem, PriceTag, Reveal, Section } from '@/shared/design-system';
import { easing } from '@/shared/motion/tokens';
import { useReducedMotion } from '@/shared/motion/useMediaQuery';

/** Preço: a etiqueta laranja é "batida" na página quando entra. */
export function Pricing() {
  const reduced = useReducedMotion();
  return (
    <Section id="price" tone="glass" eyebrow={pricing.eyebrow} title={pricing.title}>
      <div className="mt-8 grid gap-10 md:mt-6 md:grid-cols-[minmax(0,22rem)_1fr] md:items-center md:gap-12">
        <motion.div
          initial={{ opacity: 0, scale: 1.12, rotate: -6 }}
          whileInView={{ opacity: 1, scale: 1, rotate: -1.5 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.42, ease: easing.signature }}
          whileHover={{ rotate: 1.5, scale: 1.02, transition: { duration: 0.22, ease: easing.standard } }}
        >
          <PriceTag />
        </motion.div>
        <div>
          {/* Cada item ganha um ✓ desenhado a marcador, em sequência. */}
          <motion.ul
            className="space-y-3 text-body-l"
            initial={reduced ? false : 'hidden'}
            whileInView="shown"
            viewport={{ once: true, amount: 0.6 }}
          >
            {pricing.items.map((it, i) => (
              <li key={it} className="flex items-center gap-3">
                <svg aria-hidden viewBox="0 0 24 24" className="size-6 shrink-0">
                  <motion.path
                    d="M3 13 L9 19 L21 5"
                    fill="none"
                    stroke="var(--color-marker)"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    variants={{
                      hidden: { pathLength: 0 },
                      shown: {
                        pathLength: 1,
                        transition: { duration: 0.42, ease: easing.write, delay: 0.3 + i * 0.25 },
                      },
                    }}
                  />
                </svg>
                {it}
              </li>
            ))}
          </motion.ul>
          <Reveal i={4} className="mt-6">
            <ButtonLink href="/checkout" className="w-full sm:w-auto">
              {cta}
            </ButtonLink>
            <p className="mt-4 text-body-s text-muted">{pricing.note}</p>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

/** FAQ por objeção. A primeira pergunta já vem aberta (tela 06). */
export function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <Section id="faq" tone="surface" eyebrow={faq.eyebrow} title={faq.title}>
      <div className="mt-4 md:mt-6">
        {faq.items.map((it, i) => (
          <FaqItem key={it.q} q={it.q} a={it.a} open={open === i} onToggle={() => setOpen(open === i ? -1 : i)} />
        ))}
      </div>
    </Section>
  );
}

/** Faixa final laranja: o título é "batido" como o adesivo do hero. */
export function FinalCta() {
  const words = finalCta.title.split(' ');
  return (
    <section id="final" className="bg-accent py-16 text-center md:py-24" aria-labelledby="final-title">
      <div className={container}>
        {/* Cada palavra é batida como um adesivo (squash + leve rotação), uma depois da outra. */}
        <motion.h2
          id="final-title"
          className="display text-display-l lg:text-display-xl"
          initial="hidden"
          whileInView="shown"
          viewport={{ once: true, amount: 0.6 }}
          variants={{ hidden: {}, shown: { transition: { staggerChildren: 0.11 } } }}
        >
          {words.map((w, i) => (
            <Fragment key={i}>
              <motion.span
                className="inline-block"
                variants={{
                  hidden: { opacity: 0, scale: 1.25, scaleY: 1.3, rotate: i % 2 ? 6 : -6 },
                  shown: {
                    opacity: [0, 1, 1],
                    scale: [1.25, 1, 1],
                    scaleY: [1.3, 0.9, 1],
                    rotate: [i % 2 ? 6 : -6, i % 2 ? -1.5 : 1.5, 0],
                    transition: { duration: 0.42, ease: easing.signature },
                  },
                }}
              >
                {w}
              </motion.span>{' '}
            </Fragment>
          ))}
        </motion.h2>
        <Reveal i={2} className="mt-7">
          <ButtonLink href="/checkout">{cta}</ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}

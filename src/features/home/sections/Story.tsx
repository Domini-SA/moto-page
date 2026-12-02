import { animate, motion, useInView } from 'motion/react';
import { useEffect, useRef, useState } from 'react';

import cleanInterior from '@/assets/photos/clean-interior.jpg';
import detailing from '@/assets/photos/detailing.jpg';
import keysHandover from '@/assets/photos/keys-handover.jpg';
import tireTread from '@/assets/photos/tire-tread.jpg';
import { audience, author, how, inside, problem, sample, type Shot } from '@/shared/content';
import { ContentRow, MarkerText, MarkerUnderline, Reveal, Section, Sticker } from '@/shared/design-system';
import { easing, rowVariants, WRITE_STAGGER } from '@/shared/motion/tokens';
import { useReducedMotion } from '@/shared/motion/useMediaQuery';

import { ShotDiagram } from '../ShotDiagram';

/**
 * O problema: oferta instantânea × vender sozinho com o kit.
 * O cartão branco desliza; o laranja é "batido" como adesivo; os itens são escritos a marcador, um a um.
 */
export function Problem() {
  const cards = [problem.before, problem.after];
  return (
    <Section tone="surface" eyebrow={problem.eyebrow} title={problem.title} intro={problem.body}>
      <div className="mt-8 grid gap-5 md:mt-10 md:grid-cols-2 md:gap-8">
        {cards.map((col, i) => {
          const card = (
            <>
              <h3 className="display text-[1.5rem] leading-tight md:text-[2.25rem]">{col.title}</h3>
              <ul className="mt-4 space-y-1.5 marker text-[1.5rem] leading-snug text-marker normal-case md:text-[1.625rem]">
                {col.items.map((it, j) => (
                  <MarkerText as="li" key={it} delay={(i ? 0.55 : 0.2) + j * WRITE_STAGGER}>
                    {it}
                  </MarkerText>
                ))}
              </ul>
            </>
          );
          return i ? (
            <Sticker
              key={col.title}
              slap="view"
              rotate={0}
              delay={0.1}
              wrapperClassName="h-full"
              className="h-full px-5 py-6 md:px-7 md:py-8"
            >
              {card}
            </Sticker>
          ) : (
            <motion.div
              key={col.title}
              className="h-full rounded-md border-[6px] border-ink bg-surface px-5 py-6 md:px-7 md:py-8"
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.42, ease: easing.enter }}
            >
              {card}
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}

/** O que vem no kit: 8 itens + 3 bônus — cada linha entra com um "slap" leve ao rolar (stagger 90 ms). */
export function Inside() {
  return (
    <Section id="inside" tone="glass" eyebrow={inside.eyebrow} title={inside.title} intro={inside.body}>
      <motion.ul className="mt-6 md:mt-8" initial="hidden" whileInView="shown" viewport={{ once: true, amount: 0.15 }}>
        {inside.tools.map((t, i) => (
          <motion.li key={t.title} variants={rowVariants} custom={i}>
            <ContentRow n={t.n} title={t.title} body={t.body} tag={t.tag} bonus={t.bonus} />
          </motion.li>
        ))}
      </motion.ul>
    </Section>
  );
}

/** Amostra: página 12 da shot list (diagramas, não fotos de carro) + trecho da planilha com números de exemplo. */
export function Sample() {
  return (
    <Section id="sample" tone="alt" eyebrow={sample.eyebrow} title={sample.title}>
      <div className="mt-8 grid gap-8 md:mt-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,40rem)] lg:gap-10">
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4">
          {sample.shots.map((s, i) => (
            <Reveal as="li" key={s.n} i={i}>
              <ShotCard shot={s} delay={i * 0.08} />
            </Reveal>
          ))}
        </ul>
        <Reveal i={2}>
          <Worksheet />
        </Reveal>
      </div>
    </Section>
  );
}

function ShotCard({ shot, delay }: { shot: Shot; delay: number }) {
  return (
    <motion.figure
      className="border-2 border-ink bg-surface p-3 md:p-4"
      whileHover={{ y: -4, rotate: Number(shot.n) % 2 ? -1.2 : 1.2, boxShadow: '0 10px 24px rgb(18 18 18 / 0.16)' }}
      transition={{ duration: 0.22, ease: easing.standard }}
    >
      <span className="block display text-[2.25rem] leading-none text-accent md:text-[2.75rem]" aria-hidden>
        {shot.n}
      </span>
      <div className="mt-2 border border-dashed border-rule p-2">
        <ShotDiagram view={shot.view} delay={delay} />
      </div>
      <figcaption className="mt-3 label text-[0.75rem]">
        <span className="sr-only">Shot {shot.n}: </span>
        {shot.label}
      </figcaption>
    </motion.figure>
  );
}

const usd = (n: number) => `${n < 0 ? '− ' : ''}$${Math.abs(Math.round(n)).toLocaleString('en-US')}`;

/** Trecho da planilha: os números "contam" até o valor (800 ms, stagger 120 ms) quando entram na tela. */
function Worksheet() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduced = useReducedMotion();
  const rows = sample.worksheet.rows;
  const [values, setValues] = useState<number[]>(() => rows.map(() => 0));

  useEffect(() => {
    if (!inView || reduced) return;
    const controls = rows.map((r, i) =>
      animate(0, r.value, {
        duration: 0.8,
        ease: [0, 0, 0.2, 1],
        delay: i * 0.12,
        onUpdate: (v) => setValues((vs) => vs.map((x, j) => (j === i ? v : x))),
      }),
    );
    return () => controls.forEach((c) => c.stop());
  }, [inView, reduced, rows]);

  const shown = reduced ? rows.map((r) => r.value) : values;

  return (
    <div ref={ref} className="border-2 border-ink bg-surface px-5 py-6 md:px-8 md:py-8">
      <p className="label text-[0.75rem] text-muted">{sample.worksheet.label}</p>
      <dl className="mt-3">
        {rows.map((r, i) => (
          <div key={r.label} className="flex items-end justify-between gap-4 border-b-2 border-ink pt-5 pb-1">
            <dt className="pb-1 label text-[0.75rem]">{r.label}</dt>
            <dd className="marker text-[1.375rem] text-marker tabular-nums md:text-[1.625rem]">
              {/* O valor final fica para o leitor de tela; a contagem é só visual. */}
              <span className="sr-only">{usd(r.value)}</span>
              <span aria-hidden>{usd(shown[i] ?? 0)}</span>
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 text-body-s text-muted">{sample.worksheet.note}</p>
    </div>
  );
}

const howPhotos = [
  {
    src: detailing,
    alt: 'Gloved hands wiping down the side of a car with a detailing spray',
    caption: 'Step 1 · Prepare — a clean car',
    w: 1024,
    h: 683,
    pos: 'object-[30%_center]',
  },
  {
    src: tireTread,
    alt: 'Close-up of a front tire showing its tread depth',
    caption: 'Step 3 · Photograph — the details buyers check',
    w: 1024,
    h: 575,
    pos: 'object-center',
  },
  {
    src: keysHandover,
    alt: 'A hand holding out a car key',
    caption: 'Step 5 · Close safely — hand over the keys',
    w: 1024,
    h: 683,
    pos: 'object-[60%_center]',
  },
];

/**
 * Como funciona: os 5 passos do guia (Prepare → Close safely). No desktop uma linha tracejada se desenha
 * ligando os passos, e cada adesivo é batido quando a linha chega nele.
 */
export function HowItWorks() {
  const reduced = useReducedMotion();
  return (
    <Section id="how" tone="surface" eyebrow={how.eyebrow} title={how.title}>
      <div className="relative mt-8 md:mt-10">
        <svg
          aria-hidden
          className="absolute inset-x-0 top-7 hidden h-2 w-full lg:block"
          preserveAspectRatio="none"
          viewBox="0 0 100 2"
        >
          <motion.line
            x1="2"
            y1="1"
            x2="98"
            y2="1"
            stroke="var(--color-ink)"
            strokeWidth="2"
            strokeDasharray="6 6"
            vectorEffect="non-scaling-stroke"
            initial={reduced ? false : { pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 1.2, ease: easing.write, delay: 0.2 }}
          />
        </svg>
        <ol className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
          {how.steps.map((s, i) => (
            <li key={s.n} className="flex flex-col">
              <Sticker
                slap="view"
                delay={0.2 + i * 0.22}
                color={i === 4 ? 'orange' : 'white'}
                rotate={i % 2 ? 2 : -2}
                wrapperClassName="self-start"
                className="px-4 py-2"
              >
                <span className="display text-[2rem] leading-none">
                  {s.n}
                  <span className="sr-only">.</span>
                </span>
              </Sticker>
              <Reveal i={i}>
                <h3 className="mt-4 display text-[1.75rem] leading-none">{s.title}</h3>
                <p className="mt-2 text-body-m text-muted">{s.body}</p>
              </Reveal>
            </li>
          ))}
        </ol>
        {/* Fotos reais de três passos: preparar, fotografar os detalhes e entregar a chave. */}
        <ul className="mt-10 grid gap-4 sm:grid-cols-3 md:mt-14 md:gap-6">
          {howPhotos.map((p, i) => (
            <Reveal as="li" key={p.src} i={i}>
              <figure>
                <img
                  src={p.src}
                  alt={p.alt}
                  width={p.w}
                  height={p.h}
                  loading="lazy"
                  decoding="async"
                  className={`aspect-[4/3] w-full rounded-md border-2 border-ink object-cover ${p.pos}`}
                />
                <figcaption className="mt-2 label text-[0.75rem] text-muted">{p.caption}</figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </Section>
  );
}

/** Para quem é (e para quem não é): os cartões entram pelos lados e os itens aparecem em cascata. */
export function Audience() {
  return (
    <Section tone="glass" eyebrow={audience.eyebrow} title={audience.title}>
      <Reveal i={2} className="mt-8 md:mt-10">
        <img
          src={cleanInterior}
          alt="Clean front seats and dashboard of a used car, ready to be shown to buyers"
          width={1024}
          height={759}
          loading="lazy"
          decoding="async"
          className="aspect-[16/9] w-full rounded-md border-2 border-ink object-cover object-[center_60%] md:aspect-[21/9]"
        />
      </Reveal>
      <div className="mt-8 grid gap-5 md:mt-10 md:grid-cols-2 md:gap-8">
        {[audience.yes, audience.no].map((col, i) => (
          <motion.div
            key={col.title}
            className="border-2 border-ink bg-surface px-6 py-7 md:px-8"
            initial={{ opacity: 0, x: i ? 28 : -28, rotate: i ? 1 : -1 }}
            whileInView={{ opacity: 1, x: 0, rotate: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.42, ease: easing.enter, delay: i * 0.08 }}
          >
            <h3 className="text-heading-s font-semibold">{col.title}</h3>
            <motion.ul
              className="mt-3 space-y-2 text-body-l"
              initial="hidden"
              whileInView="shown"
              viewport={{ once: true, amount: 0.5 }}
              variants={{ hidden: {}, shown: { transition: { staggerChildren: 0.07, delayChildren: 0.25 } } }}
            >
              {col.items.map((it) => (
                <motion.li
                  key={it}
                  variants={{
                    hidden: { opacity: 0, x: -8 },
                    shown: { opacity: 1, x: 0, transition: { duration: 0.24 } },
                  }}
                >
                  — {it}
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

/** Quem escreveu. Sem foto de banco de imagem — a foto real entra quando o cliente enviar. */
export function Author() {
  return (
    <Section tone="surface" eyebrow={author.eyebrow}>
      <Reveal i={1} className="mt-5 inline-block md:mt-6">
        <h2 className="display text-display-l">{author.name}</h2>
        <MarkerUnderline className="-mt-1 md:-mt-2" delay={0.45} />
      </Reveal>
      <Reveal as="p" i={2} className="mt-4 label text-muted">
        {author.role}
      </Reveal>
      <Reveal as="p" i={3} className="mt-5 max-w-[48rem] text-body-l text-muted">
        {author.bio}
      </Reveal>
    </Section>
  );
}

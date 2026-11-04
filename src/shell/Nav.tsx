import { motion, useMotionValueEvent, useScroll, useSpring } from 'motion/react';
import { useState } from 'react';

import { nav } from '@/shared/content';
import { ButtonLink, cn, container } from '@/shared/design-system';
import { Link, usePathname } from '@/shared/router';

/** Nav (07): Viewport = Desktop | Mobile. Marca em Anton, links em Archivo, CTA "Get the kit — $57". */
export function Nav() {
  const path = usePathname();
  const onHome = path === '/';
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 220, damping: 34, restDelta: 0.001 });
  const [scrolled, setScrolled] = useState(false);
  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 16));

  return (
    <header
      className={cn(
        'sticky top-0 z-50 bg-glass transition-shadow duration-(--motion-duration-base)',
        scrolled && 'shadow-[0_2px_0_var(--color-ink)]',
      )}
    >
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-on-ink"
      >
        {nav.skip}
      </a>
      <div
        className={cn(
          container,
          'flex items-center justify-between gap-6 transition-[padding] duration-(--motion-duration-base) ease-(--motion-ease-standard)',
          scrolled ? 'py-2.5' : 'py-4 md:py-6',
        )}
      >
        <Link href="/" className="display text-[1.625rem] leading-none md:text-[2rem]" aria-label="MotorPage — home">
          {nav.brand}
        </Link>
        <nav aria-label="Main" className="flex items-center gap-8 lg:gap-20">
          <ul className="hidden items-center gap-8 lg:flex">
            {nav.links.map((l) => (
              <li key={l.href}>
                <a
                  href={onHome ? l.href : `/${l.href}`}
                  className="relative inline-flex min-h-11 items-center text-body-m after:absolute after:bottom-2 after:left-0 after:h-[3px] after:w-full after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-(--motion-duration-fast) hover:after:scale-x-100"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <ButtonLink href="/checkout" className="min-h-12 px-5 md:min-h-14 md:px-8">
            <span className="hidden md:inline">{nav.cta}</span>
            <span className="md:hidden">{nav.ctaShort}</span>
          </ButtonLink>
        </nav>
      </div>
      {/* Progresso de leitura (home): uma fita laranja de adesivo. */}
      {onHome && (
        <motion.div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-1 origin-left bg-accent"
          style={{ scaleX: progress }}
        />
      )}
    </header>
  );
}

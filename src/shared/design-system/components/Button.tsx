import type { ButtonHTMLAttributes, ReactNode } from 'react';

import { Link } from '@/shared/router';

import { cn } from '../cn';

type Variant = 'primary' | 'secondary';

/**
 * Button (07): Kind = Primary | Secondary × State = Default | Hover | Focus | Disabled. Alvo ≥ 44 px.
 * Hover/foco: o canto inferior direito "descola" como um adesivo (220 ms, ease standard).
 */
const base =
  'group/btn relative isolate inline-flex min-h-14 items-center justify-center gap-2.5 overflow-hidden rounded-sm px-8 text-center font-sans text-button font-bold whitespace-nowrap select-none transition-[background-color,color,border-color,transform] duration-(--motion-duration-fast) ease-(--motion-ease-standard) active:translate-y-px focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-focus disabled:pointer-events-none ' +
  // canto descolado: triângulo do verso do adesivo que cresce a partir do canto
  'after:pointer-events-none after:absolute after:right-0 after:bottom-0 after:size-4 after:origin-bottom-right after:scale-0 after:bg-[linear-gradient(315deg,var(--color-glass)_50%,var(--color-surface-alt)_50%)] after:shadow-[-2px_-2px_4px_rgb(18_18_18/0.25)] after:transition-transform after:duration-[220ms] after:ease-(--motion-ease-standard) hover:after:scale-100 focus-visible:after:scale-100';

const variants: Record<Variant, string> = {
  primary: 'bg-primary text-on-ink hover:bg-primary-hover disabled:bg-disabled-bg disabled:text-disabled-text',
  secondary:
    'border-2 border-ink bg-surface text-ink hover:bg-surface-alt disabled:border-disabled-text disabled:text-disabled-text',
};

type Common = { variant?: Variant; className?: string; children: ReactNode };

export function Button({ variant = 'primary', className, ...rest }: Common & ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type="button" className={cn(base, variants[variant], className)} {...rest} />;
}

export function ButtonLink({
  variant = 'primary',
  className,
  href,
  children,
  ...rest
}: Common & { href: string; target?: string; rel?: string; 'aria-label'?: string }) {
  return (
    <Link href={href} className={cn(base, variants[variant], className)} {...rest}>
      {children}
    </Link>
  );
}

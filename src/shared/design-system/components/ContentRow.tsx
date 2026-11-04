import type { ReactNode } from 'react';

import { cn } from '../cn';
import { Tag } from './Tag';

/**
 * Product contents row (07): Kind = Item (número laranja em Anton) | Bonus ("+" laranja e etiqueta laranja).
 * Hover: o número inclina, o título anda 4 px e a etiqueta "descola" um pouco (motion/duration/fast).
 */
export function ContentRow({
  n,
  title,
  body,
  tag,
  bonus,
  hideIndexOnMobile,
  className,
}: {
  n: string;
  title: string;
  body: string;
  tag: ReactNode;
  bonus?: boolean;
  hideIndexOnMobile?: boolean;
  className?: string;
}) {
  const isBonus = bonus ?? n === '+';
  return (
    <div
      className={cn(
        'group/row grid grid-cols-[auto_1fr_auto] items-start gap-x-4 border-b-2 border-ink py-6 md:gap-x-6 md:py-8',
        className,
      )}
    >
      <span
        aria-hidden={isBonus || undefined}
        className={cn(
          'w-8 text-accent transition-transform duration-(--motion-duration-fast) ease-(--motion-ease-signature) group-hover/row:-translate-y-0.5 group-hover/row:-rotate-6 md:w-11',
          isBonus ? 'pt-1 text-[1.5rem] leading-none font-black' : 'display text-[2rem] leading-none md:text-[2.75rem]',
          hideIndexOnMobile && 'hidden md:block',
        )}
      >
        {n}
      </span>
      <div className={cn(hideIndexOnMobile && 'col-span-2 md:col-span-1')}>
        <h3 className="text-heading-s font-semibold transition-transform duration-(--motion-duration-fast) ease-(--motion-ease-standard) group-hover/row:translate-x-1">
          {title}
        </h3>
        <p className="mt-1.5 max-w-[40rem] text-body-m text-muted">{body}</p>
      </div>
      <div className="pt-0.5 transition-transform duration-(--motion-duration-fast) ease-(--motion-ease-signature) group-hover/row:-translate-y-1 group-hover/row:rotate-3">
        {typeof tag === 'string' ? <Tag accent={isBonus}>{tag}</Tag> : tag}
      </div>
    </div>
  );
}

import { PRICE, pricing } from '@/shared/content';

import { cn } from '../cn';

/** Price tag (07): Size = Large | Compact — um adesivo laranja com borda de 6 px. */
export function PriceTag({ size = 'large', className }: { size?: 'large' | 'compact'; className?: string }) {
  if (size === 'compact') {
    return (
      <div
        className={cn(
          'inline-flex items-center gap-4 rounded-md border-[6px] border-ink bg-accent px-4 py-2',
          className,
        )}
      >
        <span className="label text-[0.75rem]">{pricing.tagLabel}</span>
        <span className="display text-heading-m">{PRICE}</span>
      </div>
    );
  }
  return (
    <div className={cn('rounded-md border-[6px] border-ink bg-accent px-6 py-7 md:px-8 md:py-8', className)}>
      <p className="label text-[0.75rem]">{pricing.tagLabel}</p>
      <p className="mt-3 display text-price">{PRICE}</p>
      <p className="mt-4 text-body-s">{pricing.tagSub}</p>
    </div>
  );
}

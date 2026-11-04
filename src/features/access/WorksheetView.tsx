import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useId, useState } from 'react';

import { access } from '@/shared/content';
import { Button, ShortPage } from '@/shared/design-system';
import { duration, easing } from '@/shared/motion/tokens';
import { Link } from '@/shared/router';

import { pricesFor, readWorksheet, writeWorksheet, type WorksheetState } from './worksheet';

const t = access.worksheet;
const usd = (n: number) => `${n < 0 ? '− ' : ''}$${Math.abs(n).toLocaleString('en-US')}`;

/** Planilha de preço (item 02 da biblioteca): 3 comparáveis + ajuste → preço de anúncio e preço mínimo. Salva no aparelho. */
export function WorksheetView() {
  const [ws, setWs] = useState<WorksheetState>(readWorksheet);
  useEffect(() => writeWorksheet(ws), [ws]);
  const prices = pricesFor(ws);

  return (
    <ShortPage className="md:pt-20">
      <ShortPage.Item>
        <Link
          href="/access"
          className="inline-flex min-h-11 items-center text-body-s text-muted underline-offset-4 hover:text-ink hover:underline"
        >
          {t.back}
        </Link>
      </ShortPage.Item>
      <ShortPage.Item as="h1" className="mt-3 display text-display-l">
        {t.title}
      </ShortPage.Item>
      <ShortPage.Item as="p" className="mt-4 max-w-[40rem] text-body-l text-muted">
        {t.sub}
      </ShortPage.Item>

      <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,28rem)] lg:gap-12">
        <ShortPage.Item className="border-2 border-ink bg-surface px-5 py-6 md:px-8 md:py-8">
          <fieldset>
            <legend className="label text-[0.75rem] text-muted">{t.comps}</legend>
            <div className="mt-2 space-y-1">
              {ws.comps.map((c, i) => (
                <MoneyInput
                  key={i}
                  label={`Comparable ${i + 1}`}
                  value={c}
                  placeholder={t.compPh}
                  onChange={(v) => setWs((s) => ({ ...s, comps: s.comps.map((x, j) => (j === i ? v : x)) }))}
                />
              ))}
            </div>
          </fieldset>
          <div className="mt-6">
            <MoneyInput
              label={t.condition}
              value={ws.condition}
              placeholder="e.g. -600"
              allowNegative
              onChange={(v) => setWs((s) => ({ ...s, condition: v }))}
            />
            <p className="mt-2 text-body-s text-muted">{t.conditionHelp}</p>
          </div>
          <Button
            variant="secondary"
            className="mt-8"
            onClick={() => setWs({ comps: ['', '', ''], condition: '' })}
            disabled={!ws.comps.some(Boolean) && !ws.condition}
          >
            {t.reset}
          </Button>
        </ShortPage.Item>

        {/* Resultado: um adesivo laranja com os dois números que importam. */}
        <ShortPage.Item className="lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-md border-[6px] border-ink bg-accent px-6 py-6 md:px-8" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              {prices ? (
                <motion.dl
                  key="prices"
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: duration.base, ease: easing.signature }}
                >
                  <PriceLine label={t.asking} value={usd(prices.asking)} help={t.askingHelp} />
                  <PriceLine label={t.walkAway} value={usd(prices.walkAway)} help={t.walkHelp} className="mt-6" />
                </motion.dl>
              ) : (
                <motion.p
                  key="empty"
                  className="text-body-m"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  {t.empty}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </ShortPage.Item>
      </div>
    </ShortPage>
  );
}

function PriceLine({
  label,
  value,
  help,
  className,
}: {
  label: string;
  value: string;
  help: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <dt className="label text-[0.75rem]">{label}</dt>
      <dd>
        <motion.span
          key={value}
          className="block display text-price"
          initial={{ y: -6, opacity: 0.4 }}
          animate={{ y: 0, opacity: 1 }}
        >
          {value}
        </motion.span>
        <span className="mt-1 block text-body-s">{help}</span>
      </dd>
    </div>
  );
}

function MoneyInput({
  label,
  value,
  placeholder,
  allowNegative,
  onChange,
}: {
  label: string;
  value: string;
  placeholder: string;
  allowNegative?: boolean;
  onChange: (v: string) => void;
}) {
  const id = useId();
  return (
    <div className="flex items-end gap-3 border-b-2 border-ink">
      <label htmlFor={id} className="shrink-0 pb-3 label text-[0.75rem]">
        {label}
      </label>
      <span aria-hidden className="pb-1.5 marker text-[1.5rem] text-marker">
        $
      </span>
      <input
        id={id}
        inputMode={allowNegative ? 'text' : 'numeric'}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value.replace(allowNegative ? /[^\d-]/g : /\D/g, '').slice(0, 7))}
        className="min-h-12 w-full min-w-0 bg-transparent pb-1 marker text-[1.5rem] text-marker placeholder:text-rule focus:outline-none focus-visible:outline-3 focus-visible:outline-focus"
      />
    </div>
  );
}

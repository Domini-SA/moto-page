import { ORDER_KEY } from '@/features/checkout/api';
import { thanks } from '@/shared/content';
import { ButtonLink, ShortPage, Sticker } from '@/shared/design-system';
import { useLocation } from '@/shared/router';

function savedOrderId(): string | undefined {
  try {
    return (JSON.parse(window.sessionStorage.getItem(ORDER_KEY) ?? '{}') as { id?: string }).id;
  } catch {
    return undefined;
  }
}

/**
 * /thanks — retorno do checkout hospedado (return_url = /thanks?ref=…).
 * Mesma regra do gta-vi: só afirma pagamento quando o provedor devolve a referência do pedido
 * (`ref` ou `session_id`); sem ela, mostra "No order found". A liberação real da biblioteca vem do webhook.
 */
export function ThanksPage() {
  const { search } = useLocation();
  const ref = search.get('ref');
  const paid = Boolean(ref || search.get('session_id'));
  const id = ref || search.get('id') || savedOrderId();

  if (!paid) {
    return (
      <ShortPage>
        <Sticker
          slap
          color="white"
          rotate={-2}
          delay={0.1}
          className="inline-block px-6 pt-3 pb-4 md:px-8 md:pt-4 md:pb-5"
        >
          <p className="display text-[3.5rem] leading-none md:text-[4.5rem]">{thanks.none.sign}</p>
        </Sticker>
        <ShortPage.Item as="h1" className="mt-8 max-w-[60rem] display text-display-l">
          {thanks.none.title}
        </ShortPage.Item>
        <ShortPage.Item as="p" className="mt-5 max-w-[44rem] text-body-l">
          <span role="status">{thanks.none.body}</span>
        </ShortPage.Item>
        <ShortPage.Item className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/access">{thanks.cta}</ButtonLink>
          <ButtonLink href="/" variant="secondary">
            {thanks.none.cta}
          </ButtonLink>
        </ShortPage.Item>
      </ShortPage>
    );
  }

  return (
    <ShortPage>
      <Sticker slap rotate={2} delay={0.1} className="inline-block px-6 pt-3 pb-4 md:px-8 md:pt-4 md:pb-5">
        <p className="display text-[3.5rem] leading-none md:text-[4.5rem]">{thanks.sign}</p>
        <p className="mt-2 marker text-[1.375rem] leading-none text-marker md:text-[1.75rem]">{thanks.signNote}</p>
      </Sticker>
      <ShortPage.Item as="h1" className="mt-8 max-w-[60rem] display text-display-l">
        {thanks.title}
      </ShortPage.Item>
      <ShortPage.Item as="p" className="mt-4 text-body-m text-muted">
        <span role="status">{thanks.order(id ?? 'confirmed')}</span>
      </ShortPage.Item>
      <ShortPage.Item as="ol" className="mt-6 space-y-1.5 text-body-l">
        {thanks.steps.map((s, i) => (
          <li key={s} className="flex gap-2.5">
            <span className="tabular-nums">{i + 1}</span>
            {s}
          </li>
        ))}
      </ShortPage.Item>
      <ShortPage.Item className="mt-8">
        <ButtonLink href="/access">{thanks.cta}</ButtonLink>
      </ShortPage.Item>
      <ShortPage.Item as="p" className="mt-8 text-body-s text-muted">
        {thanks.help}
      </ShortPage.Item>
    </ShortPage>
  );
}

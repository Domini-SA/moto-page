import { notFound } from '@/shared/content';
import { ButtonLink, ShortPage, Sticker } from '@/shared/design-system';

/** 404 (tela 06): adesivo branco "NOT FOR SALE" batido 1× (reduced-motion: estático) + CTA para a home. */
export function NotFoundPage() {
  return (
    <ShortPage>
      <Sticker
        slap
        color="white"
        rotate={-3}
        delay={0.1}
        className="inline-block px-6 pt-3 pb-4 md:px-8 md:pt-4 md:pb-5"
      >
        <p className="display text-[3rem] leading-none md:text-[4.5rem]">{notFound.sign}</p>
        <p className="mt-2 marker text-[1.125rem] leading-none text-marker normal-case md:text-[1.5rem]">
          {notFound.signNote}
        </p>
      </Sticker>
      <ShortPage.Item as="h1" className="mt-8 display text-display-l">
        {notFound.title}
      </ShortPage.Item>
      <ShortPage.Item className="mt-8">
        <ButtonLink href="/">{notFound.cta}</ButtonLink>
      </ShortPage.Item>
    </ShortPage>
  );
}

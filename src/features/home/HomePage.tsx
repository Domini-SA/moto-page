import { Hero } from './sections/Hero';
import { Faq, FinalCta, Pricing } from './sections/Offer';
import { Audience, Author, HowItWorks, Inside, Problem, Sample } from './sections/Story';

/** Home = oferta (sitemap 04): hero → problema → kit → amostra → como funciona → público → autor → preço → FAQ → CTA. */
export function HomePage() {
  return (
    <main id="content">
      <Hero />
      <Problem />
      <Inside />
      <Sample />
      <HowItWorks />
      <Audience />
      <Author />
      <Pricing />
      <Faq />
      <FinalCta />
    </main>
  );
}

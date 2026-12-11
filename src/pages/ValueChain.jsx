import Testimonials from '../components/sections/Testimonials.jsx';
import { InnerHero, MediaWhitepaper, Customers, usePageTitle, InnerPage } from '../components/inner/InnerShared.jsx';
import { HeroLeads, Benefits, DigitalVideo, GlobalPresence } from '../components/inner/value-chain/ValueChainSections.jsx';
import { meta, hero } from '../data/inner/valueChain.js';
import '../styles/pages/inner-value-chain.css';

/** /agricultural-value-chain — Figma "inner page" › agricultural-value-chain. */
export default function ValueChain() {
  usePageTitle(meta.title);
  return (
    <InnerPage>
      <InnerHero title={hero.title} image={hero.image} imageAlt={hero.imageAlt}><HeroLeads /></InnerHero>
      <Benefits />
      <DigitalVideo />
      <GlobalPresence />
      <Testimonials />
      <Customers />
      <MediaWhitepaper />
    </InnerPage>
  );
}

import { InnerHero, MediaWhitepaper, Faq, usePageTitle, InnerPage } from '../components/inner/InnerShared.jsx';
import {
  HeroTag, HeroCopy, HeroVisual, Standards, Stakeholders, NbsMrv, DataGap, Audience, Lifecycle, WhyCarbonTrace, Satellite, ClosingCta,
} from '../components/inner/carbon-farming/CarbonFarmingSections.jsx';
import { meta, hero, faq } from '../data/inner/carbonFarming.js';
import '../styles/pages/inner-carbon-farming.css';

/** /carbon-farming — Figma "inner page" › carbon-farming (CarbonTrace). */
export default function CarbonFarming() {
  usePageTitle(meta.title);
  return (
    <InnerPage>
      <InnerHero className="cf-hero" eyebrow={<HeroTag />} title={hero.title} visual={<HeroVisual />} below={<Standards />}>
        <HeroCopy />
      </InnerHero>
      <Stakeholders />
      <NbsMrv />
      <DataGap />
      <Audience />
      <Lifecycle />
      <WhyCarbonTrace />
      <Satellite />
      <MediaWhitepaper />
      <Faq items={faq} />
      <ClosingCta />
    </InnerPage>
  );
}

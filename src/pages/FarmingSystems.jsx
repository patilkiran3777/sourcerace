import { InnerHero, MediaWhitepaper, usePageTitle, InnerPage } from '../components/inner/InnerShared.jsx';
import {
  HeroCta, Intro, Evolution, Sustainable, Integrated, Impact, Ict, ClosingCta,
} from '../components/inner/farming-systems/FarmingSystemsSections.jsx';
import { meta, hero } from '../data/inner/farmingSystems.js';
import '../styles/pages/inner-farming-systems.css';

/** /farming-systems — Figma "inner page" › farming-systems redesign v2. */
export default function FarmingSystems() {
  usePageTitle(meta.title);
  return (
    <InnerPage>
      <InnerHero title={hero.title} text={hero.text} image={hero.image} imageAlt={hero.imageAlt}><HeroCta /></InnerHero>
      <Intro />
      <Evolution />
      <Sustainable />
      <Integrated />
      <Impact />
      <Ict />
      <ClosingCta />
      <MediaWhitepaper />
    </InnerPage>
  );
}

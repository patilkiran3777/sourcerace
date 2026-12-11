import { InnerHero, CaseStudies, ExploreSolutions, MediaWhitepaper, Faq, usePageTitle, InnerPage } from '../components/inner/InnerShared.jsx';
import {
  HeroExtras, Commodities, DdsFlow, WhatIs, Supports, PlatformTech, WhyTraceability, Coverage, Certificates,
} from '../components/inner/eudr/EudrSections.jsx';
import { meta, hero, faq } from '../data/inner/eudr.js';
import '../styles/pages/inner-eudr.css';

/** /eudr-compliant-software — Figma "inner page" › EUDR compliant software. */
export default function EudrSoftware() {
  usePageTitle(meta.title);
  return (
    <InnerPage>
      <InnerHero className="eu-hero" title={hero.title} text={hero.text} image={hero.image} imageAlt={hero.imageAlt}>
        <HeroExtras />
      </InnerHero>
      <Commodities />
      <DdsFlow />
      <WhatIs />
      <Supports />
      <PlatformTech />
      <WhyTraceability />
      <Coverage />
      <Certificates />
      <Faq items={faq} />
      <CaseStudies />
      <ExploreSolutions current="eudr" />
      <MediaWhitepaper />
    </InnerPage>
  );
}

import { InnerHero, CaseStudies, ExploreSolutions, MediaWhitepaper, usePageTitle, InnerPage } from '../components/inner/InnerShared.jsx';
import { PlatformFeatures, TechPlatform, Sectors, BenefitsBlockchain, TraceFeatures } from '../components/inner/traceability/TraceabilitySections.jsx';
import { meta, hero } from '../data/inner/traceability.js';
import '../styles/pages/inner-traceability.css';

/** /farm-traceability — Figma "inner page" › farm-traceability. */
export default function FarmTraceability() {
  usePageTitle(meta.title);
  return (
    <InnerPage>
      <InnerHero {...hero} />
      <PlatformFeatures />
      <TechPlatform />
      <Sectors />
      <BenefitsBlockchain />
      <TraceFeatures />
      <CaseStudies />
      <ExploreSolutions current="farm-traceability" />
      <MediaWhitepaper />
    </InnerPage>
  );
}

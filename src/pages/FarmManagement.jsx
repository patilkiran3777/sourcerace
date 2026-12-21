import Testimonials from '../components/sections/Testimonials.jsx';
import { InnerHero, CaseStudies, MediaWhitepaper, usePageTitle, InnerPage } from '../components/inner/InnerShared.jsx';
import { Potential, RecordKeeping, Countries, ModulesStakeholders } from '../components/inner/farm-management/FarmManagementSections.jsx';
import { meta, hero } from '../data/inner/farmManagement.js';
import '../styles/pages/inner-farm-management.css';

/** /farm-management — Figma "inner page" › farm-management. */
export default function FarmManagement() {
  usePageTitle(meta.title);
  return (
    <InnerPage className="fm-page">
      <InnerHero {...hero} />
      <Potential />
      <RecordKeeping />
      <Countries />
      <ModulesStakeholders />
      <Testimonials />
      <CaseStudies />
      <MediaWhitepaper />
    </InnerPage>
  );
}

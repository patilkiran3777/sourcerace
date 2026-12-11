import { InnerHero, MediaWhitepaper, usePageTitle, InnerPage } from '../components/inner/InnerShared.jsx';
import { Benefit, GpsTracking, TryCta } from '../components/inner/supply-chain/SupplyChainSections.jsx';
import { meta, hero } from '../data/inner/supplyChain.js';
import '../styles/pages/inner-supply-chain.css';

/** /supply-chain-management — Figma "inner page" › supply-chain-management. */
export default function SupplyChain() {
  usePageTitle(meta.title);
  return (
    <InnerPage>
      <InnerHero {...hero} />
      <Benefit />
      <GpsTracking />
      <MediaWhitepaper />
      <TryCta />
    </InnerPage>
  );
}

/* Supply Chain Management page (/supply-chain-management) — Figma "inner page" › supply-chain-management (557:1855 · v2 review fixes). */
import { asset } from '../asset.js';
import { ROUTES } from '../content.js';

const img = (p) => asset(`/images/inner/supply-chain/${p}.webp`);

export const meta = { title: 'Agri Supply Chain Management Software | SourceTrace' };

export const hero = {
  eyebrow: 'We offer best agriculture services',
  title: ['Agri ', 'Supply Chain', ' Management Software'],
  text:
    'Track every batch from farm to retail in real time. DATAGREEN gives you complete supply chain visibility, so you can plan harvests to match demand.',
  image: img('hero'),
  imageAlt: 'Aerial view of patchwork farm fields',
};

export const benefit = {
  title: ['How Does a Supply Chain Traceability System ', 'Benefit You?'],
  text:
    'Agricultural integrity depends upon visibility of produce from consumer to farm in order to track quality and ensure compliance to certification standards. The team at SourceTrace deeply understands the importance of having access to robust information delivered as needed, and as such, has developed supply chain traceability software that delivers ease of use combined with powerful tracking. Now, you can offer complete access to your supply chain in the event of a food safety concern in order to enact proper measures to mitigate risk to your consumers.',
  image: img('farmers'),
  imageAlt: 'Farmers holding freshly harvested produce',
};

export const gps = {
  eyebrow: 'Why choose us',
  title: ['Enhanced Tracking Using ', 'GPS Technology'],
  text:
    'DATAGREEN’s built-in GPS tracking makes agri supply chain management hassle-free. Monitor all your produce in real time, wherever it is.',
  benefits: [
    'Real-time location of every shipment',
    'Batch QR and barcode labels with lot numbers',
    'Farmer details, harvest date and transport history',
  ],
  image: img('map'),
  pins: ['Farm', 'Collection', 'Market'],
};

export const cta = {
  title: 'Try Out Our Supply Chain Management Software',
  lead: 'SourceTrace has developed the DATAGREEN solutions package to create an easier way for farmers and consumers to trace supply chain components with ease.',
  text:
    "SourceTrace's software solutions have been deployed across 28 countries and 4 continents already. We are on a mission to make agriculture and food systems more sustainable. Get in touch and we will extend our expertise and commitment to you.",
  button: { label: 'Request a Demo', href: ROUTES.demo },
};

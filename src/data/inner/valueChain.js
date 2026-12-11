/* Agricultural Value Chain page (/agricultural-value-chain) — Figma "inner page" › agricultural-value-chain (365:9164). */
import { asset } from '../asset.js';
import { ROUTES } from '../content.js';

const img = (p) => asset(`/images/inner/${p}.webp`);

export const meta = { title: 'Agricultural Value Chain Software | SourceTrace' };

export const hero = {
  title: ['Agricultural ', 'Value Chain'],
  leads: [
    'Looking for a Mobile Solution to manage your Agribusiness Value Chain?',
    'Interested in Monitoring & Evaluation of Sustainable Initiatives?',
  ],
  image: img('value-chain/hero'),
  imageAlt: 'Farmer using a mobile app in the field',
};

export const benefits = {
  eyebrow: 'Benefits',
  title: ['SourceTrace ', 'DATAGREEN (DG) Agri'],
  text: 'A Global Leader in mobile solution for sustainable Agriculture and allied sectors such as Aquaculture, Plantation, Forestry and Allied Sectors.',
  // tone: dark | lime | (default white) — pattern from the Figma tile grid.
  items: [
    { icon: 'Smartphone', text: 'Works even in remote, low bandwidth environments', tone: 'dark' },
    { icon: 'Globe', text: 'Global visibility of agriculture Operation & value chain to the last mile' },
    { icon: 'TrendingUp', text: 'Highly scalable from 100 to thousands of farms' },
    { icon: 'MapPinned', text: 'Farm perimeter plotting and area calculation using phone built-in GPS', tone: 'lime' },
    { icon: 'Eye', text: 'Greater Transparency, Reduced leakage & eliminated latency' },
    { icon: 'ScanBarcode', text: 'Ensure source Traceability and enhanced quality control' },
    { icon: 'Activity', text: 'Near Real-Time business intelligence', tone: 'dark' },
    { icon: 'PiggyBank', text: 'Reduced operation cost' },
    { icon: 'BarChart3', text: 'Forecasting accuracy and yield management' },
    { icon: 'BadgeCheck', text: 'Ensure premium for certified farms/commodities', tone: 'lime' },
    { icon: 'ShieldCheck', text: 'Increased internal control' },
    { icon: 'Sprout', text: 'Increased capacity to grow' },
  ],
};

export const digital = {
  title: ['Digital Agriculture by SourceTrace – ', 'One platform to do it all'],
  video: {
    poster: img('farm-management/tablet'),
    youtubeId: 'ErSHmf06lEc',
    title: 'Digital Agriculture by SourceTrace',
  },
};

export const presence = {
  title: ['Our ', 'Global Presence'],
  stats: [
    { icon: 'UserPlus', value: '1.5 Million +', label: 'farmers livelihoods improved' },
    { icon: 'Globe', value: '32', label: 'countries covered across 4 continents' },
    { icon: 'Map', value: '3 million', label: 'Hectares of land managed' },
    { icon: 'Sprout', value: '350+', label: 'crops handled' },
  ],
  features: {
    eyebrow: 'DATAGREEN (DG)',
    title: 'Salient Features',
    text: 'The SourceTrace agriculture software is designed to meet specific requirements of different crop value chains and processes. The core modules of Agri solution are:',
    image: img('farm-traceability/video'),
    imageAlt: 'Smartphone showing the DataGreen app above a crop field',
    cta: { label: 'Request a Demo', href: ROUTES.demo },
    items: [
      { icon: 'UserPlus', title: 'Farmer Enrollment', text: 'The Farmer Enrollment module enables your business to capture information directly from smallholder farmers and other providers on the field.' },
      { icon: 'MapPinned', title: 'Geo plotting of crop area and crop monitoring', text: 'Crop Monitoring module is the perfect way to record field visits allowing to capture photos and notes on each visit.' },
      { icon: 'Package', title: 'Input Distribution', text: 'Input Distribution module enables the efficient distribution of inputs such as Fertilizers, Seeds, Pesticides and other inputs.' },
      { icon: 'ScanBarcode', title: 'Agriculture Traceability Software', text: 'Farm-to-Fork traceability of produce' },
      { icon: 'Wallet', title: 'Procurement and Payment', text: 'Procurement and Payment module enables the efficient purchase of agricultural produce.' },
      { icon: 'Truck', title: 'Harvest Planning & Product Transfer', text: 'Yield estimation of field, cluster, village and planning harvest strategy' },
      { icon: 'BadgeCheck', title: 'Certification (ICS)', text: 'Certification module enables the digitization of Internal Control System (ICS) to support Internal inspection, smallholder farmers training and certification process.' },
      { icon: 'Megaphone', title: 'Advisory services', text: 'Voice and Text Based services' },
      { icon: 'BarChart3', title: 'In-built real time Analytics', text: 'Access to insightful business reports on a single farmer level or at a group, regional or global level' },
      { icon: 'IdCard', title: 'Farmer Data Management', text: 'Access to the Farmer Enrollment data and update the information using the Web application.' },
      { icon: 'LayoutDashboard', title: 'Executive Dashboard', text: 'The Executive Dashboard present real time information of key business indicators in graphical charts.' },
      { icon: 'Map', title: 'Digital Mapping', text: 'Visualize geo referenced transactions and data to get a completely new view of the business.' },
    ],
  },
};


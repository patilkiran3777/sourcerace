/* Farm Traceability page (/farm-traceability) — Figma "inner page" › farm-traceability (379:9414). */
import { asset } from '../asset.js';

const img = (p) => asset(`/images/inner/farm-traceability/${p}.webp`);

export const meta = { title: 'Food Traceability System | SourceTrace' };

export const hero = {
  title: ['Food ', 'Traceability', ' System'],
  text:
    "SourceTrace's food traceability system provides unparalleled visibility and transparency to your value chain. With touchpoints across every stage – from farm to retail – our food traceability software enables tracing back the provenance of the produce to its origin, with details of farmer, farm location, date and time of harvest as well as complete visibility into logistics, conditions of storage, chain of custody and more. Our traceability system enables supply chain traceability like never before.",
  image: img('hero'),
  imageAlt: 'Two farmers holding crates of freshly harvested tomatoes and carrots',
};

export const platform = {
  title: ['One platform ', 'to do it all'],
  items: [
    { icon: 'Boxes', title: 'Customizable for every commodity', text: 'Can handle any level of complexity in the value chain.' },
    { icon: 'Route', title: 'Monitor every stage', text: 'Procurement, storage, logistics to retail – track every detail with ease.' },
    { icon: 'MapPinned', title: 'In depth farm level insights', text: 'Farmer profiling, GIS, Certification info and more.' },
    { icon: 'Smartphone', title: 'Asset light model', text: 'Do it all with a mobile app and dashboard. Easy training and fast deployment' },
    { icon: 'BadgeCheck', title: 'Automated quality testing', text: 'Computer imaging and spectrometer based testing on trade and safety parameters.' },
  ],
};

export const tech = {
  title: ['One Platform. ', 'All the Tech.'],
  core: { brand: ['DATA', 'GREEN'], label: 'SourceTrace’s Traceability Platform' },
  nodes: [
    { icon: 'Boxes', label: 'Blockchain' },
    { icon: 'Smartphone', label: 'Mobile Technology' },
    { icon: 'Activity', label: 'IOT' },
    { icon: 'Monitor', label: 'Computer Imaging & Spectrometry' },
  ],
  video: {
    poster: img('video'),
    // PLACEHOLDER: YouTube ID for the traceability platform video (none supplied in Figma).
    youtubeId: null,
    title: 'SourceTrace traceability platform',
  },
};

export const sectors = {
  title: ['Our traceability system is implemented ', 'across sectors'],
  text:
    'Our agri and food traceability solutions have already been implemented across the globe by multiple stakeholders, such as, importers/exporters, food majors, retail businesses and food processors and more.',
  items: [
    { icon: 'Sprout', label: 'Cotton' },
    { icon: 'Store', label: 'Fruits & Vegetables' },
    { icon: 'Boxes', label: 'Flavours & Fragrances' },
    { icon: 'Sprout', label: 'Vanilla' },
    { icon: 'Package', label: 'Honey' },
    { icon: 'Boxes', label: 'Spices' },
    { icon: 'Globe', label: 'Aquaculture' },
  ],
};

export const benefits = {
  title: 'Benefit of our food traceability solutions',
  items: [
    'Give your consumers - Trust and Transparency',
    'Streamline your supply chain and minimise losses',
    'Prove safety and purity of your produce',
    'Ensure seamless compliance with export regulations',
    'Communicate certifications and ethical practices',
    'Ensure better internal quality monitoring',
    'Minimise returns/reputation risks',
  ],
};

export const blockchain = {
  title: ['The power of ', 'Blockchain'],
  items: [
    'Best way to build trust and transparency',
    'Transparent and auditable',
    'Tamper proof transactions',
    'Resilient, less chances of failure',
    'Easier validation, no need of intermediaries',
    'No reconciliation needed',
  ],
};

export const features = {
  title: ['SourceTrace’s traceability software provides ', 'full visibility', ' of the agricultural value chain.'],
  text:
    'It impacts farmers’ livelihoods, builds trust and better engagement with stakeholders and enables organizations to implement data-driven agriculture. Bringing you the features of a complete food traceability system, it has the potential to bring efficiency into your supply chains.',
  image: img('farmer'),
  imageAlt: 'Farmer kneeling between tea rows, recording data on a tablet',
  items: [
    'Complete visibility of produce from farm to consumer for various value chains such as fresh produce, organic cotton, aquaculture, cocoa and coffee.',
    'Digital procurement transactions with lot numbers to help trace the origin of produce to farm level.',
    'Batch / lot numbers keeps track of origin information such as farmer location, date of harvest, packing and transport info into scannable bar codes and QR labels. Supports GS1 and other standards.',
    'QR code based traceability solutions allow consumers to trace the origins of food / clothes to the individual farmer /farmer group. Integration of GS1 or any other standard registration.',
  ],
};

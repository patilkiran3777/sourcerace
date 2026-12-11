/* EUDR Compliant Software page (/eudr-compliant-software) — Figma "inner page" › eudr (376:9357). */
import { asset } from '../asset.js';
import { ROUTES } from '../content.js';

const img = (p) => asset(`/images/inner/${p}.webp`);

export const meta = { title: 'EUDR Compliant Software for Global Agri Supply Chains | SourceTrace' };

const COMMODITY_ICONS = { Coffee: 'Sprout', Cocoa: 'Package', 'Oil Palm': 'Factory', Soy: 'Warehouse', Rubber: 'Route', Wood: 'Map', Cattle: 'Truck' };

export const hero = {
  title: ['EUDR Compliance ', 'Made Simple', ' for Global Agri Supply Chains'],
  text: 'EUDR-compliant software enables exporters and EU importers to prove that products are legally sourced, fully traceable, and deforestation-free. It requires farm-level geolocation, risk assessment, and verifiable reporting aligned with strict EU regulations. SourceTrace delivers a single digital platform to meet these requirements with speed and confidence. To support EUDR-compliant software adoption, we also enable end-to-end supply chain mapping, providing full visibility from farm to EU destination while meeting EU Deforestation Regulation requirements.',
  image: img('carbon-farming/who-2'),
  imageAlt: 'Tablet showing a field map with plot boundaries in a crop field',
  /* New copy — client to approve. */
  commoditiesLabel: 'Built for all 7 EUDR-regulated commodities',
  commodities: Object.entries(COMMODITY_ICONS).map(([label, icon]) => ({ label, icon })),
  dds: ['Exporters get a ready ', 'Due Diligence Statement (DDS)', ' package — importers upload it straight into EU TRACES.'],
};

export const commodities = {
  eyebrow: 'Commodity by commodity',
  title: ['Supported ', 'EUDR', ' Commodities'],
  text: 'EUDR applies differently to every value chain. SourceTrace configures traceability, mapping and due diligence to the way each commodity is grown, collected and exported.',
  items: [
    { icon: 'Sprout', title: 'Coffee', caps: ['Farm geolocation', 'Polygon mapping', 'Cooperative traceability', 'Export documentation', 'Due diligence report generation'] },
    { icon: 'Package', title: 'Cocoa', caps: ['Child labor & sustainability integration', 'Farm-to-export traceability', 'Plot verification', 'Risk assessment'] },
    { icon: 'Factory', title: 'Palm Oil', caps: ['FFB traceability', 'Mill linkage', 'Plantation monitoring', 'Supplier risk mapping'] },
    { icon: 'Warehouse', title: 'Soy', caps: ['Smallholder aggregation', 'Polygon collection', 'Procurement traceability', 'Shipment verification'] },
    { icon: 'Route', title: 'Rubber', caps: ['Smallholder registration', 'Plot mapping', 'Collection center tracking', 'Sustainability reporting'] },
    { icon: 'Map', title: 'Wood & Timber', caps: ['Plot-level origin verification', 'Chain of Custody', 'Harvest tracking', 'Shipment traceability'] },
    { icon: 'Truck', title: 'Cattle', caps: ['Farm geolocation', 'Animal movement records', 'Supply chain traceability', 'Risk verification'] },
  ],
  cta: {
    title: 'Need a DDS for your commodity?',
    text: 'Talk to our team about mapping, risk assessment and due diligence for your supply chain.',
    label: 'Request a Demo', href: ROUTES.demo,
  },
};

/* New copy — client to approve. */
export const dds = {
  eyebrow: 'Due Diligence Statement (DDS)',
  title: ['From farm data to a DDS your importer can file in ', 'EU TRACES'],
  text: 'Under EUDR, the company placing goods on the EU market must submit a Due Diligence Statement in the EU information system (TRACES) before import. SourceTrace gives exporters everything that statement needs — verified, in the right format — so EU buyers can file it without chasing data.',
  actors: [
    { icon: 'UserPlus', title: 'Farmers & cooperatives', text: 'Plots mapped, data captured offline' },
    { icon: 'ScanBarcode', title: 'Exporter on SourceTrace', text: 'Verifies, assesses risk, builds DDS package', on: true },
    { icon: 'Globe', title: 'EU importer → EU TRACES', text: 'Uploads, receives DDS reference number' },
  ],
  links: ['farm data', 'DDS package'],
  steps: [
    { icon: 'MapPinned', title: 'Collect', text: 'Register farmers and suppliers, capture GPS points or polygons for every plot, and link legality and land-rights documents — even offline.' },
    { icon: 'Globe', title: 'Assess', text: 'Check every plot against satellite forest data for the 31 December 2020 cut-off and score deforestation and legality risk per supplier and lot.' },
    { icon: 'LayoutDashboard', title: 'Generate', text: 'Produce a DDS-ready package per shipment: product and HS code, quantity, country of production, plot geolocation (GeoJSON) and the risk conclusion.', on: true },
    { icon: 'BadgeCheck', title: 'Share & submit', text: 'Share the package with the EU importer, who uploads it in EU TRACES and passes the DDS reference number to customs with the shipment.' },
  ],
  /* UI mock — sample data, illustrative only. */
  pack: {
    title: 'DDS package · Shipment EX-2026-0418',
    sub: 'Coffee (green) · HS 0901 · 19,200 kg',
    status: 'Ready for TRACES',
    map: img('carbon-farming/who-2'),
    mapChip: '312 plots · polygons (GeoJSON)',
    rows: [
      { k: 'Country of production', v: 'Ethiopia' },
      { k: 'Suppliers / cooperatives', v: '4 cooperatives · 1,186 farmers' },
      { k: 'Deforestation check (after 31 Dec 2020)', chip: 'No deforestation detected' },
      { k: 'Legality & land rights', chip: 'Documents verified' },
      { k: 'Risk conclusion', chip: 'Negligible risk' },
    ],
    actions: ['Download GeoJSON', 'Share with importer'],
    note: 'Sample data · illustrative',
  },
};

export const whatIs = {
  title: ['What Is the ', 'EU Deforestation Regulation', '?'],
  text: 'The EU Deforestation Regulation mandates that regulated commodities entering the EU must not contribute to forest loss after December 31, 2020. Companies must submit due diligence data proving origin, legality, and low deforestation risk under the EU Deforestation Regulation framework. As part of compliance, companies are required to submit a formal Due Diligence Statement confirming traceability and deforestation-free sourcing using EUDR-compliant software.',
  image: img('carbon-farming/satellite'),
  imageAlt: 'Aerial view of farmland at the edge of forest',
  date: 'December 31, 2020',
};

export const supports = {
  title: ['How SourceTrace Supports a ', 'Deforestation-Free', ' Supply Chain'],
  text: 'SourceTrace helps businesses build a deforestation-free supply chain using field-proven digital tools and satellite intelligence to meet EUDR compliance requirements. Designed for complex, multi-country sourcing, our approach works even in remote, offline environments. Our platform strengthens deforestation-free supply chain assurance by enabling legal and social vetting, ensuring land rights verification, and promoting responsible sourcing practices aligned with the EU Deforestation Regulation.',
  phases: [
    { title: 'In the field', who: 'Farmer · field agent', steps: [
      { icon: 'UserPlus', label: 'Farmer Registration' },
      { icon: 'MapPinned', label: 'Farm Geolocation & Polygon Validation' },
      { icon: 'Globe', label: 'Satellite Deforestation Verification' },
    ] },
    { title: 'Across the supply chain', who: 'Exporter on SourceTrace', on: true, steps: [
      { icon: 'ScanBarcode', label: 'Supply Chain Traceability' },
      { icon: 'ShieldCheck', label: 'Risk Assessment' },
      { icon: 'LayoutDashboard', label: 'Due Diligence Statement Package', on: true },
    ] },
    { title: 'Into the EU market', who: 'Exporter → EU importer', steps: [
      { icon: 'Truck', label: 'Exporter Submission' },
      { icon: 'Globe', label: 'Importer Upload into EU Information System' },
      { icon: 'Boxes', label: 'Audit Evidence Repository' },
    ] },
  ],
  notes: [
    'These capabilities enhance supply chain mapping accuracy while supporting ethical sourcing and the non-exploitation of Indigenous communities across African agricultural landscapes.',
    'This approach complements seed traceability software, supports high-volume exporters seeking the best coffee traceability software in Africa, and aligns with regional needs such as coffee traceability software for Ethiopia.',
  ],
};

/* "One Platform. All the Tech." — anonymised coffee case study; UI mocks use sample data. */
export const platform = {
  title: ['One Platform. ', 'All the Tech.'],
  chip: 'EUDR case study · Coffee',
  caseTitle: ['Digitization of farm-level traceability with ', 'EUDR compliance', ' for coffee farms'],
  caseText: 'A coffee value chain digitized from farmer registration to export batches — every bag traceable to the farm, every farm checked for deforestation against the 31 December 2020 baseline.',
  steps: [
    { icon: 'UserPlus', title: 'Farmer Registration', text: 'Coffee farmers digitally registered with demographic, farm, and certification details. Each assigned a unique ID for end-to-end supply chain traceability.' },
    { icon: 'MapPinned', title: 'Farm Geo-Plotting', text: 'Coffee farms geo-plotted to farmer profiles with accurate digital boundaries, providing essential data for EUDR compliance.' },
    { icon: 'Activity', title: 'Farm Monitoring', text: 'Tracks farm activities (inputs, cultivation, inspections) in real time via mobile app, ensuring transparency and traceability.' },
    { icon: 'Wallet', title: 'Procurement', text: 'Harvested produce is recorded digitally with quantity and quality details — verified, weighed and linked to farmer profiles.' },
    { icon: 'ScanBarcode', title: 'Processing & QR Traceability', text: 'Produce aggregated into batches with farmer details and quantities; QR codes created for each batch with farmer-level traceability.', on: true },
  ],
  qr: {
    title: 'QR Code Traceability',
    text: 'Scan a batch QR to see batch details and every farmer aggregated in it. Open any farmer for a traceability report — and the EUDR certificate for that farm.',
    batch: [['Batch No', 'KAT-002'], ['Batch creation date', '24-10-2023'], ['Total bags', '11'], ['Total weight', '660 kg']],
    farmers: ['FRM-2023-0291', 'FRM-2023-0308'],
    farmer: [['Farmer code', 'FRM-2023-0291'], ['Crop', 'Coffee'], ['Area', '6.43 ha'], ['Production period', '2020 → 2024']],
  },
  check: {
    title: 'EUDR Check and Analysis',
    risk: 'Risk: Medium',
    tiles: [
      { image: img('carbon-farming/satellite'), label: 'Baseline geopolygon · Dec 2020' },
      { image: img('carbon-farming/who-2'), label: 'Current status · latest image', changed: true },
    ],
    cover: [
      { label: 'Forest', pct: 24, color: '#348735' },
      { label: 'Plantation', pct: 0, color: '#6b8afd' },
      { label: 'Shrubs', pct: 60, color: '#e8d44d' },
      { label: 'No trees', pct: 16, color: '#e58bb6' },
    ],
    checks: [
      'Baseline geopolygon as of December 2020, compared with the most recent satellite data',
      'Forest, plantation and shrub coverage vs “no trees” at baseline',
      'Any deforestation since the baseline identified and the affected area quantified',
      'Deforestation risk evaluated from land-cover change, with actionable insights',
    ],
  },
  api: {
    title: 'Automated EUDR check (API) for geolocation, deforestation and environmental checks',
    caps: [
      'Polygon or point coordinates + crop', 'Latest & baseline (31-12-2020) satellite images', 'Relative land-cover area per polygon',
      'Low / medium / high risk classification', 'Deforestation likelihood index 0–100', 'True-colour (RGB) image links',
      'Forest vs plantation, not just tree cover', 'Detects errors in plot geometries', 'Auditable, persistent storage',
    ],
    models: 'Crop-specific models for: palm oil, soya, rubber, coffee, cocoa, beef (leather), wood',
  },
  note: 'Sample data · illustrative',
};

export const why = {
  eyebrow: 'Steps to achieve EUDR compliance with SourceTrace',
  title: ['Why Use ', 'Agricultural Traceability Software', ' for EUDR?'],
  text: 'Modern agricultural traceability software replaces manual records with verified, audit-ready data. SourceTrace’s platform connects farmers, processors, exporters, and EU buyers within a single, secure system—ensuring transparency, compliance, and faster approvals.',
  facts: [
    { icon: 'ShieldCheck', label: 'Deforestation cut-off', value: '31 Dec 2020' },
    { icon: 'MapPinned', label: 'Plots over 4 ha', value: 'Polygon required' },
    { icon: 'BadgeCheck', label: 'EUDR applies from', value: '30 Dec 2026 · large & medium operators' },
  ],
  phases: [
    { label: 'Data collection', steps: [
      { icon: 'UserPlus', title: 'Farmer & Farm Registration', text: 'Digitise farmers, cooperatives and factories with KYC and land-tenure records, offline on mobile.' },
      { icon: 'MapPinned', title: 'Plot Geolocation', text: 'Capture a GPS point for plots up to 4 ha and a walked polygon for larger plots.' },
    ] },
    { label: 'Verification', steps: [
      { icon: 'Globe', title: 'Deforestation Check', text: 'Screen every plot against satellite forest baselines for any loss after 31 Dec 2020.' },
      { icon: 'BadgeCheck', title: 'Legality Verification', text: 'Collect evidence on land-use rights, labour, tax and other relevant local law.' },
    ] },
    { label: 'Traceability & risk', steps: [
      { icon: 'ScanBarcode', title: 'Supply Chain Traceability', text: 'Link deliveries to factory, mill and export lots with QR-coded batches.' },
      { icon: 'ShieldCheck', title: 'Risk Assessment & Mitigation', text: 'Score risk per supplier and plot; trigger field audits and corrective action.' },
    ] },
    { label: 'Compliance', dark: true, steps: [
      { icon: 'LayoutDashboard', title: 'Due Diligence Statement', text: 'Generate GeoJSON and DDS, submit to the EU Information System, share the reference number.', on: true },
    ] },
  ],
  outputs: { icon: 'Truck', title: 'Ready for EU buyers at every shipment', items: ['GeoJSON plot files', 'Deforestation risk reports', 'DDS reference numbers', 'Lot-level audit trail'] },
  gis: {
    title: 'GIS & Integration',
    text: 'How plot data enters the platform, and the national systems it can connect to',
    routes: [
      { chip: 'Route A · Active capture', title: 'Point & polygon capture via the SourceTrace mobile app', text: 'Field agents record GPS points or walk plot boundaries, offline, as farmers are registered.', pros: [['+', 'Continuously updates the database and makes it more accurate'], ['–', 'Time-consuming; can delay initial adoption of the EUDR programme']], best: 'Best for: long-term accuracy' },
      { chip: 'Route B · Registry import', title: 'Import from an active registry with mapped polygons', text: 'Pull farmer-linked plot polygons from existing national or remote-sensing registries.', pros: [['+', 'Best for a quick implementation'], ['+', 'Farmers and plots are already mapped and linked']], best: 'Best for: rapid rollout', dark: true },
    ],
    integrationsLabel: 'Possible integrations',
    integrations: [
      { icon: 'IdCard', title: 'National identity system', text: 'Map and validate farmers through verified national identity' },
      { icon: 'UserPlus', title: 'National farmer registry', text: 'Reuse registered farmer and farm records, avoid duplicate onboarding' },
      { icon: 'Map', title: 'National land information system', text: 'Verify land ownership and tenure for EUDR legality checks' },
    ],
    path: 'Recommended path: start with registry import (Route B) for a fast launch, then verify and enrich plots through mobile capture (Route A) over time.',
  },
  reporting: {
    title: ['Automated EUDR Reporting Tools That ', 'Save Time'],
    text: 'Our platform includes built-in EUDR-compliant reporting tools that automatically generate due diligence and deforestation risk reports. This automation reduces errors, improves data accuracy, and significantly accelerates EU shipment approvals.',
    image: img('eudr/crop-rows'),
    imageAlt: 'Aerial view of tree crop rows',
  },
};

export const coverage = {
  title: ['Commodities coverage ', 'with SourceTrace'],
  stat: '37',
  text: 'SourceTrace has covered over 37 countries in implementing sustainable value chains across coffee, cocoa, soy, palm oil, rubber, wood and cattle.',
};

export const certificates = {
  title: 'Generate Due Diligence Certificates',
  exporters: {
    icon: 'Truck', title: 'For Exporters', lead: 'SourceTrace helps exporters generate:',
    items: ['Due Diligence Statement datasets', 'Farm geo-coordinates', 'Polygon files', 'Risk assessment reports', 'Deforestation monitoring evidence', 'Supply chain traceability reports', 'Shipment-level compliance records'],
    outro: '…ready for importer submission into the EU Information System.',
  },
  importers: {
    icon: 'Store', title: 'For EU Importers', lead: 'SourceTrace enables importers to:',
    items: ['Verify origin claims', 'Access farm-level evidence', 'Review geolocation records', 'Validate deforestation risk', 'Receive Due Diligence documents', 'Support TRACES/EU submissions'],
  },
};

/* Client questions; only Q1's answer is in the design — Q2–Q7 answers are drafts to approve. */
export const faq = [
  { q: 'Can SourceTrace generate data required for an EUDR Due Diligence Statement?', a: 'Yes. SourceTrace compiles what a Due Diligence Statement needs — product and HS code, quantity, country of production, plot geolocation as GeoJSON points or polygons, supplier details and the risk assessment conclusion — into a shipment-level package. The exporter shares it with the EU importer, who submits it in the EU Information System (TRACES) and receives the DDS reference number.' },
  { q: 'How does SourceTrace manage geolocation polygons?', a: 'Field agents capture GPS points or walk plot boundaries in the mobile app, online or offline. Polygons are validated for errors such as self-intersections, overlaps and implausible areas, stored against each farmer, and exported as GeoJSON for due diligence.' },
  { q: 'Can multiple cooperatives upload data?', a: 'Yes. Any number of cooperatives, aggregators and suppliers can work in the same programme with role-based access, so each uploads and manages its own farmers and plots while the exporter sees the consolidated picture.' },
  { q: 'How does SourceTrace verify post-2020 deforestation?', a: 'Every plot is compared against satellite imagery and forest baselines as of 31 December 2020 and the most recent imagery. Land-cover change is quantified per polygon and classified into low, medium or high deforestation risk.' },
  { q: 'What happens if a farm falls inside a risk area?', a: 'The plot is flagged and its lots are held back from the DDS package. Teams can trigger a field audit, collect additional evidence or apply mitigation steps, and every action is recorded in the audit trail.' },
  { q: 'Can importers access compliance evidence?', a: 'Yes. Exporters can share shipment-level evidence — plot geolocation, risk reports, legality documents and traceability records — directly with their EU importers for review and TRACES submission.' },
  { q: 'How long does onboarding take?', a: 'It depends on programme size and whether plot data already exists. Importing from an existing registry allows a fast launch, with mobile capture used to verify and enrich plots over time. Our team will scope a timeline with you.' },
];

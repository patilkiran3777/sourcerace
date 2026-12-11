/* Carbon Farming page (/carbon-farming) — Figma "inner page" › carbon-farming (374:9276). */
import { asset } from '../asset.js';
import { ROUTES } from '../content.js';

const img = (p) => asset(`/images/inner/carbon-farming/${p}.webp`);

export const meta = { title: 'Carbon Farming & Carbon MRV Software — CarbonTrace | SourceTrace' };

export const hero = {
  tag: 'Carbon MRV',
  tagNote: 'Measure · Report · Verify',
  title: ['Carbon', 'Trace'],
  sub: ['Measure · Report · Verify', ' for Trusted Climate Impact and Carbon Finance'],
  text: [
    'Data is the biggest challenge when it comes to connecting farmers with carbon markets. SourceTrace brings experience of nearly a decade in building solutions to meet the data gap in agriculture to carbon farming.',
    'Our solution, CarbonTrace, helps organisations solve the data challenge in carbon farming. CarbonTrace has the unique distinction of being useful for large farms as well as small farm holdings. By aggregating small farmers, our goal is to include them in the sustainability network and passing the benefits of carbon sequestration down to the smallest contributors.',
  ],
  principle: { lead: 'AI assists, standards decide', text: ' — final carbon values follow recognised standards and expert validation.' },
  image: img('hero'),
  imageAlt: 'Aerial view of yellow rapeseed fields',
  why: [
    { icon: 'BarChart3', title: 'Quantify impact', text: 'Measure removals, reductions and avoided emissions' },
    { icon: 'BadgeCheck', title: 'Ensure credibility', text: 'Audit-ready and aligned with IPCC, Verra and Gold Standard' },
    { icon: 'Wallet', title: 'Unlock finance', text: 'Generate verifiable credits and access climate and sustainability finance' },
    { icon: 'TrendingUp', title: 'Track & scale', text: 'Monitor progress, report outcomes and scale interventions' },
  ],
};

/* Wordmarks are placeholders until official logos are supplied. */
export const standards = {
  label: ['Standards &', 'Integration'],
  items: [
    { mark: 'IPCC', title: 'IPCC-aligned methodologies', text: 'Good Practice Guidance for GHG estimation' },
    { mark: 'VERRA', title: 'Verra-compliant (VCUs)', text: 'VM0047 & related methodologies' },
    { mark: 'GOLD', title: 'Gold Standard® compliant', text: 'Standards-aligned emissions & removals' },
    { icon: 'Boxes', title: 'National Carbon Registry', text: 'Integration with national and other registries' },
    { icon: 'Route', title: 'APIs for carbon markets', text: 'MRV data exchange and enterprise systems' },
    { icon: 'ShieldCheck', title: 'ISO 27001', text: 'Data security and information management' },
  ],
};

export const stakeholders = {
  title: ['Bring all stakeholders on ', 'one platform'],
  items: [
    { icon: 'Handshake', title: 'Bring all stakeholders on one platform', text: 'Farmers, inspectors, traders, funders and more' },
    { icon: 'MapPinned', title: 'Capture verifiable data from the ground at every stage', text: 'Combination of ground and satellite data to leave no gaps' },
    { icon: 'ShieldCheck', title: 'Transparent and auditable program management', text: 'Farmer contracts, payments, credit generation - all verifiable' },
    { icon: 'TrendingUp', title: 'Easy impact assessment to build scalable programs', text: 'Helps build scale by meeting concerns and requirements' },
  ],
};

const INPUTS = {
  sat: { icon: 'Globe', label: 'Satellite Imagery', note: '(Land cover, canopy, NDVI)' },
  field: { icon: 'Smartphone', label: 'Field Data', note: '(Planting, survival, growth)' },
  geo: { icon: 'MapPinned', label: 'Geospatial Data', note: '(Plots, boundaries, area)' },
  master: { icon: 'Boxes', label: 'Project Master', note: '(Species, density, rotation)' },
};

export const nbs = {
  eyebrow: 'Agriculture, Forestry and Other Land Use (AFOLU)',
  title: ['Nature-Based Solutions ', 'MRV'],
  text: 'Digital Monitoring, Reporting & Verification for Land-Based Climate Projects',
  inputs: Object.values(INPUTS),
  note: 'Project Performance figures are illustrative',
  footer: 'Read each column top to bottom: step → data inputs → journey milestone → Project Performance (illustrative).',
  steps: [
    { icon: 'Sprout', title: 'Plan', text: 'Project, baseline and design', inputs: [INPUTS.master, INPUTS.geo], milestone: 'Plantation Establishment', milestoneText: 'Seedlings, species and plot setup', kpi: 'Plantation Area', value: '250 ha' },
    { icon: 'UserPlus', title: 'Plant', text: 'Record plantations (species, area, date)', inputs: [INPUTS.field, INPUTS.geo], milestone: 'Field Monitoring', milestoneText: 'Survival, growth and tree measurements', kpi: 'Tree Survival Rate', value: '92%' },
    { icon: 'Globe', title: 'Monitor', text: 'Track growth, canopy and health', inputs: [INPUTS.sat, INPUTS.field], milestone: 'Satellite Tracking', milestoneText: 'Canopy and vegetation change', kpi: 'Canopy Cover Change', value: '+78%' },
    { icon: 'BarChart3', title: 'Measure', text: 'Estimate carbon stock and removals', inputs: [INPUTS.field, INPUTS.sat], milestone: 'Carbon Estimation', milestoneText: 'Biomass, carbon stock and removals', kpi: 'Biomass (AGB)', value: '124 t/ha' },
    { icon: 'BadgeCheck', title: 'Verify', text: 'Generate audit-ready MRV reports', inputs: [INPUTS.sat, INPUTS.field, INPUTS.geo, INPUTS.master], milestone: 'Carbon Finance', milestoneText: 'Verified outcomes for carbon markets', kpi: 'Estimated Removals', value: '≈ 46,500 tCO₂e', dark: true },
  ],
};

export const dataGap = {
  title: ['carbonTrace meets the ', 'data gap'],
  lead: 'Track every improvement in growth practices at the farm level:',
  image: img('datagap'),
  imageAlt: 'Close-up of ripening rice grains',
  practices: [
    { icon: 'Package', text: 'Fertilizer application and tillage' },
    { icon: 'Activity', text: 'Water management' },
    { icon: 'Sprout', text: 'Residue management' },
    { icon: 'TrendingUp', text: 'Cash crop and cover crop planting and harvest' },
    { icon: 'Map', text: 'Grazing and livestock management practices' },
  ],
};

export const audience = {
  title: ['Who needs ', 'CarbonTrace'],
  items: [
    { title: 'Agri-food Corporations', text: 'Looking to make carbon footprint calculation a part of your sustainability goals? ', accent: 'We can help.', image: img('who-1'), imageAlt: 'Farmers handing over a crate of fresh tomatoes' },
    { title: 'Carbon farming technology companies', text: 'If you are building a calculator but don’t have ways to verify ground data, ', accent: 'you need us.', image: img('who-2'), imageAlt: 'Tablet showing a field monitoring map in a crop field' },
    { title: 'Sustainability funds and Governments', text: 'Need a platform to bring transparency & co-ordination in a multi-stakeholder project? ', accent: 'That’s us.', image: img('who-3'), imageAlt: 'Field officer with a tablet inspecting a wheat field' },
  ],
};

export const lifecycle = {
  eyebrow: 'Carbon Project Lifecycle',
  title: ['From Farm Practices to ', 'Carbon Credits'],
  text: 'Six parties, one continuous record. CarbonTrace runs underneath every step — so a credit can always be traced back to the farm that earned it, and the benefit traced back to the farmer.',
  steps: [
    { icon: 'UserPlus', title: 'Farmer', text: 'Adopts regenerative practices — cover crops, reduced tillage, residue and water management — and logs them.', cap: 'Farmer onboarding & practice logs' },
    { icon: 'Warehouse', title: 'Aggregator / Cooperative', text: 'Enrolls and groups smallholders to reach project scale; manages contracts and training.', cap: 'Aggregation & contracts' },
    { icon: 'LayoutDashboard', title: 'Project Developer', text: 'Designs the project, sets the baseline and methodology, and registers it with a standard.', cap: 'Baselines & project setup' },
    { icon: 'BadgeCheck', title: 'Verification / MRV', text: 'Ground and satellite data are measured, reported and checked by an independent verifier.', cap: 'MRV data & audit trail' },
    { icon: 'Wallet', title: 'Carbon Buyer', text: 'Buys the verified credits to offset or inset its emissions.', cap: 'Credit records & buyer access' },
    { icon: 'PiggyBank', title: 'Benefit Sharing', text: 'Credit revenue flows back to cooperatives and farmers — every payment traceable.', cap: 'Payments & benefit tracking', dark: true },
  ],
  platform: ['CarbonTrace', ' by SourceTrace — the platform enabling and managing the end-to-end lifecycle'],
};

/* Dashboard mock — sample data, illustrative only. */
export const dashboard = {
  title: 'Carbon Lifecycle Dashboard',
  text: 'One view of every project — from enrolled farmers to verified credits and farmer payouts.',
  chip: 'Sample data · illustrative',
  nav: [
    { icon: 'LayoutDashboard', label: 'Overview', on: true },
    { icon: 'Boxes', label: 'Projects' },
    { icon: 'UserPlus', label: 'Farmers' },
    { icon: 'MapPinned', label: 'Plots & practices' },
    { icon: 'BadgeCheck', label: 'MRV' },
    { icon: 'ScanBarcode', label: 'Credits' },
    { icon: 'Wallet', label: 'Payments' },
  ],
  project: 'Regenerative Rice Program · 2026',
  synced: 'Project overview · last synced 2 min ago',
  actions: ['Season 2026', 'Export evidence pack'],
  stages: [
    { label: 'Enrolled', state: 'done' },
    { label: 'Aggregated', state: 'done' },
    { label: 'Registered', state: 'done' },
    { label: 'MRV in progress', state: 'active' },
    { label: 'Credits issued' },
    { label: 'Benefits paid' },
  ],
  kpis: [
    { label: 'Farmers enrolled', value: '12,480', note: '+840 this season' },
    { label: 'Hectares under practice', value: '18,920', note: '74% adoption' },
    { label: 'Estimated removals', value: '41,300', note: 'tCO₂e' },
    { label: 'Verified', value: '28,650', note: 'tCO₂e · 69%', dark: true },
    { label: 'Benefit shared', value: 'USD 412K', note: 'to 9,860 farmers' },
  ],
  chart: {
    title: 'Estimated vs verified (tCO₂e)',
    max: 172.8,
    bars: [['Q1', 54, 39.6], ['Q2', 75.6, 55.8], ['Q3', 99, 72], ['Q4', 113.4, 86.4], ['Q1', 129.6, 97.2], ['Q2', 144, 108], ['Q3', 158.4, 0], ['Q4', 172.8, 0]],
  },
  batches: [
    { id: 'Batch 2025-A', who: 'Krishak Coop · 1,240 farmers', t: '9,800 t', status: 'Issued', tone: 'ok' },
    { id: 'Batch 2025-B', who: 'Sahyadri FPO · 980 farmers', t: '7,450 t', status: 'Issued', tone: 'ok' },
    { id: 'Batch 2026-A', who: 'Green Valley Coop · 1,610 farmers', t: '11,400 t', status: 'In verification', tone: 'warn' },
    { id: 'Batch 2026-B', who: 'Delta Growers · 720 farmers', t: '6,100 t', status: 'Data collection', tone: 'idle' },
  ],
};

export const why = {
  title: 'Why CarbonTrace',
  text: 'Everything a carbon program needs, from the first farm visit to the last farmer payment.',
  items: [
    { icon: 'ScanBarcode', title: 'Farmer-to-Credit Traceability', text: 'Every credit links back to the farmer, plot and practice that produced it.', dark: true },
    { icon: 'Smartphone', title: 'MRV-Ready Data Collection', text: 'Field data is captured in the structure verifiers and carbon standards expect.' },
    { icon: 'Sprout', title: 'Regenerative Agriculture Monitoring', text: 'Track cover crops, tillage, residue and water practices season by season, on the ground and from satellite.' },
    { icon: 'BarChart3', title: 'Scope 3 Emissions Reporting', text: 'Give agri-food companies farm-level emissions data for their supply-chain (Scope 3) inventory.' },
    { icon: 'BadgeCheck', title: 'Verification-Ready Evidence', text: 'Geo-tagged photos, timestamps, contracts and satellite checks kept in one audit trail.' },
    { icon: 'Wallet', title: 'Benefit-Sharing Transparency', text: 'Show exactly how carbon revenue reaches cooperatives and farmers.' },
    { icon: 'LayoutDashboard', title: 'Carbon Project Management', text: 'Run enrollment, contracts, monitoring, MRV and credits from a single platform.', dark: true },
  ],
};

export const satellite = {
  title: ['Satellite based ', 'Soil Organic Carbon', ' Storage Monitoring'],
  paragraphs: [
    'SourceTrace uses data from Sentinel and Landsat satellite imagery to bring ease and accuracy into carbon storage estimations. The automated processing chain was developed to process the multi-sensor satellite imagery and derive meaningful information at farm level.',
    'Our satellite data combined with verified data from the ground enable you to see the entire picture of conservation practice adoption, for example tillage and crop residue burning etc.',
  ],
  image: img('satellite'),
  imageAlt: 'Aerial satellite-style view of farmland with a highlighted plot',
};

/* FAQ — new copy, client to approve. Only Q1's answer is in the design; Q2–Q6 answers are drafts. */
export const faq = [
  { q: 'What is carbon farming?', a: 'Carbon farming means adopting agricultural practices that store more carbon in soil and vegetation or reduce greenhouse gas emissions — such as cover cropping, reduced tillage, residue retention, agroforestry, and better fertilizer and water management. When these results are measured and verified, they can be turned into carbon credits.' },
  { q: 'How does CarbonTrace support MRV for agricultural carbon programs?', a: 'CarbonTrace combines geo-tagged field data captured on mobile with satellite imagery to measure practice adoption and carbon outcomes, reports them in the structure carbon standards expect, and keeps a complete audit trail for independent verification.' },
  { q: 'Can smallholder farmers take part in carbon programs?', a: 'Yes. CarbonTrace lets cooperatives and aggregators enroll and group smallholders so that projects reach viable scale, while every farmer’s plots, practices and payments remain individually traceable.' },
  { q: 'What data is needed to generate carbon credits from farms?', a: 'Typically farmer and plot details with boundaries, a baseline of past practices, season-by-season practice records (tillage, residue, fertilizer, water, cover crops), supporting evidence such as geo-tagged photos, and remote-sensing data to corroborate what is recorded on the ground.' },
  { q: 'How does CarbonTrace help with verification?', a: 'Every data point carries timestamps, locations and evidence, and is cross-checked against satellite observations. Verifiers get one consolidated evidence pack instead of scattered spreadsheets, which shortens audits.' },
  { q: 'How are carbon credit benefits shared with farmers?', a: 'Benefit-sharing rules are set per project, and payouts to cooperatives and farmers are recorded against the credits they earned — so every payment can be traced back to the farm and practice that produced it.' },
];

export const closing = {
  icon: 'Sprout',
  text: ['SOURCETRACE’S software solutions have been deployed across 37 countries and 4 continents already. ', 'We are on a mission to make agriculture and food systems more sustainable.', ' Get in touch and we will extend our expertise and commitment to you.'],
  image: img('hero'),
  cta: { label: 'Request a Demo', href: ROUTES.demo },
};

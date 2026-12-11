/**
 * Content shared by the solution inner pages (Figma page "inner page",
 * frames "… · option 2 style (live copy)"). Copy is verbatim from the design.
 */
import { asset } from '../asset.js';
import { ROUTES } from '../content.js';

const img = (p) => asset(`/images/inner/${p}.webp`);

/* Every solution inner page. Drives routing labels, "Explore more solutions"
   (the current page is left out) and the demo-form interest dropdown. */
export const SOLUTION_PAGES = [
  {
    id: 'agricultural-value-chain', title: 'Agricultural Value Chain', href: ROUTES.valueChain,
    image: img('solutions/agricultural-value-chain'),
    excerpt: 'Looking for a Mobile Solution to manage your Agribusiness Value Chain?',
  },
  {
    id: 'eudr', title: 'Compliance & Regulations (EUDR)', href: ROUTES.eudrSoftware,
    image: img('solutions/eudr'),
    excerpt: 'EUDR-compliant software enables exporters and EU importers to prove that products are legally sourced, fully traceable, and deforestation-free.',
  },
  {
    id: 'carbon-farming', title: 'Carbon Farming', href: ROUTES.carbon,
    image: img('solutions/carbon-farming'),
    excerpt: 'Data is the biggest challenge when it comes to connecting farmers with carbon markets.',
  },
  {
    id: 'farm-management', title: 'Farm Management', href: ROUTES.farmData,
    image: img('solutions/farm-management'),
    excerpt: 'SourceTrace’s farm management software enables large agribusinesses to have complete control over their farming processes and visibility across different stakeholders.',
  },
  {
    id: 'farming-systems', title: 'Farming System', href: ROUTES.farmingSystems,
    image: img('solutions/farming-systems'),
    excerpt: '‘Intensive agriculture’, or intensive farming, by its very term, is characterized by higher use of inputs such as capital and labour for every unit land area that is cultivated.',
  },
  {
    id: 'supply-chain-management', title: 'Supply Chain Management', href: ROUTES.supplyChain,
    image: img('solutions/supply-chain'),
    excerpt: 'In the agricultural industry, there are a lot of moving parts to keep track of.',
  },
  {
    // Not in the Figma "Explore more" grid (it is the page that grid sits on); listed for the farm-traceability siblings.
    id: 'farm-traceability', title: 'Farm Traceability', href: ROUTES.traceability,
    image: img('solutions/agricultural-value-chain'),
    excerpt: 'Trace produce back to the farmer, plot and harvest it came from, at every stage from farm to retail.',
    hideInExplore: true,
  },
];

export const explore = {
  eyebrow: 'Solutions',
  title: ['Explore more ', 'solutions'],
  cta: { label: 'View all solutions', href: ROUTES.solutions },
};

/* Case studies (live sourcetrace.com content, as placed in the Figma carousel). */
export const caseStudies = {
  eyebrow: 'Case Studies',
  title: ['Traceability in ', 'the field', ', across 4 continents'],
  cta: { label: 'View all case studies', href: ROUTES.caseStudies },
  items: [
    {
      id: 'chetna', title: 'Chetna Organic Agriculture Producer Company – India', tags: ['Organic cotton', 'India'],
      text: 'Chetna Organic Agriculture Producer Company was established with the primary aim of enhancing the livelihood of tribal smallholder farmers dependent on rain-fed agriculture through making their farming systems more profitable and sustainable.',
      href: '/case-studies/chetna-organic-agriculture-producer-company-india', image: img('cases/chetna'),
    },
    {
      id: 'fruitmaster', title: 'Fruitmaster AgroFresh Pvt.Ltd', tags: ['Orchards', 'India'],
      text: '“We expect a four times increase in the quantity of produce and a 65-90% increase in quality”, says Uzair Javeed, Chief Operating Officer at Fruitmaster.',
      href: '/case-studies/fruitmaster', image: img('cases/fruitmaster'),
    },
    {
      id: 'goldtree', title: 'Goldtree (S.L) Limited', tags: ['Palm oil', 'Sierra Leone'],
      text: 'Goldtree is collaborating with industry bodies, government agencies and other relevant organizations to promote environmental and social care of its farms and farmers, increase knowledge and disseminate best practices in sustainable palm oil.',
      href: '/case-studies/goldtree-s-l-limited', image: img('cases/goldtree'),
    },
    {
      id: 'nei', title: 'Natural Extracts Industries Ltd', tags: ['Vanilla', 'Tanzania'],
      text: 'NEI was established in 2011, when a small, multi-talented team came together to set up a social enterprise that would accelerate economic development of smallholder farmers by adding value to local crops.',
      href: '/case-studies/natural-extracts-industries-ltd', image: img('cases/nei'),
    },
    {
      id: 'sfach', title: 'Small Farmers Agri-business Consortium – Haryana', tags: ['Horticulture', 'India'],
      text: 'SourceTrace’s market linkage solution brings producers and buyers onto a common platform, enabling buyers to procure fresh produce directly from the FPOs and farmers.',
      href: '/case-studies/small-farmers-agri-business-consortium-haryana', image: img('cases/sfach'),
    },
    {
      id: 'kpf', title: 'Krishi Pragati Foundation (KPF)', tags: ['Supply chain', 'India'],
      text: 'SourceTrace’s Traceability solution for KPF supply chain.',
      href: '/case-studies/krishi-pragati-foundation', image: img('cases/kpf'),
    },
    {
      id: 'blri', title: 'Bangladesh Livestock Research Institute (BLRI)', tags: ['Dairy', 'Bangladesh'],
      text: 'Here is how SourceTrace’s digital solutions are enabling research-based data collection and record keeping for the Dairy Development Research Project at the Bangladesh Livestock Research Institute.',
      href: '/case-studies/bangladesh-livestock-research-institute', image: img('cases/blri'),
    },
    {
      id: 'tnpl', title: 'Tamil Nadu Newsprint and Paper Ltd (TNPL)', tags: ['Plantation', 'India'],
      text: 'TNPL is the largest paper mill in Tamil Nadu with a turnover of more than 2000 crores.',
      href: '/case-studies/tnpl', image: img('cases/tnpl'),
    },
  ],
};

export const mediaWhitepaper = {
  story: {
    text: 'Today, at SourceTrace we’re happy to share our moment of pride and fulfillment, having made it as the cover story in the Food and Beverage Tech Review.',
    cta: { label: 'Read full article', href: '/media' },
  },
  whitepaper: {
    text: "Download our new whitepaper 'Traceability in 2020: Global Scenario with a focus on India'",
    cta: { label: 'Download Now', href: '/white-paper' },
    cover: { brand: 'SourceTrace', title: 'Traceability in 2020', sub: 'Global Scenario with a focus on India' },
  },
};

/* "Request a Demo" form that overlaps every inner-page hero.
   PLACEHOLDER: `endpoint` is not wired to a backend yet (no URL in the design);
   until it is, submissions show the thank-you state without being sent.
   `interests`: the design shows only the "—Please choose an option—" prompt. */
export const demoForm = {
  title: 'Request a Demo',
  endpoint: null,
  interests: SOLUTION_PAGES.map((p) => p.title),
  consent: 'I agree to receive other communications from Sourcetrace. You can unsubscribe from these communications at any time.',
  legal: 'By clicking submit below, you consent to allow Sourcetrace to store and process the personal information submitted above to provide you the content requested.',
  submit: 'Submit',
  thanks: { title: 'Thank you!', text: 'Our team will be in touch shortly to schedule your demo.' },
};

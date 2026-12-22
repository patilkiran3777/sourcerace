/* Farming Systems page (/farming-systems) — Figma "inner page" › farming-systems redesign v3 · lighter copy (547:1636). */
import { asset } from '../asset.js';
import { ROUTES } from '../content.js';

const img = (p) => asset(`/images/inner/${p}.webp`);

export const meta = { title: 'Smart Farming System & Technologies | SourceTrace' };

export const hero = {
  title: ['Smart Farming System & ', 'Technologies'],
  text:
    'DATAGREEN brings every part of the farm onto one digital platform, from crop planning and input use to harvest, quality and sales. Field teams capture data on easy mobile apps, even offline, while managers track yields, costs and compliance on live dashboards. The result is higher productivity, less waste and farming that is more profitable and sustainable.',
  image: img('farm-traceability/farmer'),
  imageAlt: 'Farmer kneeling between crop rows, recording data on a tablet',
  cta: { label: 'Request a Demo', href: ROUTES.demo },
};

export const intro = {
  lead:
    'Intensive agriculture puts more capital, labour and technology into every acre to grow higher yields. Powered by smart farming systems, it delivers the economies of scale behind modern industrial agriculture.',
  points: [
    { icon: 'Sprout', title: 'More harvests per year', text: 'Multiple crops a season, shorter fallow periods and improved cultivars.' },
    { icon: 'Boxes', title: 'Higher-input farming', text: 'Fertilisers, growth regulators, pesticides and mechanisation lift output.' },
    { icon: 'Store', title: 'Feeds modern supermarkets', text: 'Most meat, dairy, eggs and produce in developed markets comes from it.' },
    { icon: 'Smartphone', title: 'Runs on field data', text: 'Weather, soil, water, weeds and pests tracked through easy mobile apps.' },
  ],
};

export const evolution = {
  title: ['The ', 'evolution', ' of intensive agriculture'],
  text:
    'Between the 16th and 19th centuries, farming and industry grew up together. Four innovations raised output and freed workers for the industrial revolution — setting the stage for today’s mobile farm technology.',
  innovations: ['Enclosure', 'Mechanization', 'Four-field crop rotation', 'Selective breeding'],
  milestones: [
    {
      icon: 'Factory',
      era: '18th–19th century · Industrial revolution',
      title: 'Machines take over the field',
      points: [
        'Horse-drawn harvesters transformed harvesting',
        'The cotton gin cut the cost of processing',
        'Threshers and tractors replaced draft animals',
        'One farmer could now manage a large farm',
      ],
    },
    {
      icon: 'Sprout',
      dark: true,
      era: '20th century · Chemistry',
      title: 'Synthetic inputs lift yields — at a cost',
      points: [
        'Nitrogen, potassium and phosphorus proved critical to growth',
        'Synthetic fertilisers pushed crop yields higher',
        'Post-WWII chemicals were repurposed as pesticides',
        'Soil erosion and food-toxin concerns soon followed',
      ],
      outcome: 'The push for smart, sustainable farming begins',
    },
  ],
};

export const sustainable = {
  title: ['Sustainable intensive agriculture ', 'and smallholder farms'],
  image: img('farming-systems/smallholder'),
  imageAlt: 'Smallholder farmer in a field',
  paragraphs: [
    'Rather than focusing on N-P-K, or nitrogen, potassium and phosphorous, sustainable intensive agriculture identified carbon as a critical factor in plant growth – especially the carbon present in humus, the decomposing plant matter. Farmers who adopted this approach became known as humus farmers or organic farmers. This kind of agriculture became adoptable not just for large industrial farms, but also smallholder farmers who chose to practise intensive agriculture through the use of high inputs and labour, while also using sustainable intensive methods which are referred to as ‘appropriate technologies’. Although less widespread that large industrial farms, smallholder farmers too have their specific outlets to sell their produce, such as speciality farmer’s markets.',
    'The strongest driver of specialized modern agricultural production however, is economics. But today, both the farming community and the general consumer is increasingly questioning this industrialised production technique and asking questions about how food is produced and whether they are sustainable into the future. ‘Sustainable agriculture’ is thus an emerging way of farming, and even though it is strongly associated with the organic sector, it is also a great deal more than that.',
  ],
  statement: 'When an agricultural production system is sustainable, it is resilient, adaptable to change and does not deplete the resource base.',
  after: {
    image: img('farming-systems/organic'),
    imageAlt: 'Farmer carrying a crate of freshly harvested organic vegetables',
    lead: 'That’s why ‘Sustainable integrated farming systems’ is such a broad term. It spans four dimensions:',
    dimensions: ['Organic production', 'Vertically integrated business', 'Supply chain management', 'Brand building'],
    text: 'In some countries, organic production has grown from a cottage industry into a highly industrialised one — with smart learning technologies leading the way.',
  },
};

export const integrated = {
  title: ['Intensive ', 'integrated farming systems'],
  image: img('farming-systems/integrated'),
  imageAlt: 'Integrated farm with crops and livestock',
  lead: 'Add livestock to intensive cropping and you get an integrated farming system — crops and animals feed each other. It’s especially economical for smallholder farmers.',
  benefits: [
    { icon: 'Sprout', title: 'Fodder from the farm', text: 'Home-grown feed meets the animals’ energy needs.' },
    { icon: 'Flame', title: 'Dung becomes biogas', text: 'Manure fuels on-farm biogas plants.' },
    { icon: 'RefreshCw', title: 'Residues recycled', text: 'Animals turn crop and organic waste into value.' },
    { icon: 'PiggyBank', title: 'Dairy and extra income', text: 'More products from the same land.' },
  ],
  split: {
    label: 'Why they split',
    text: 'Mixed farms were once the backbone of Western agriculture. In the 20th century, specialisation and cheap synthetic nitrogen separated crops from livestock — cropping no longer relied on animals for fertility.',
  },
  question: 'But, the question is, just because some things can be separated, should they be separated?',
};

export const impact = {
  title: ['', 'Impact', ' of integrated and specialized farming systems'],
  text:
    'Despite the gradual investment in agriculture by corporate investors, farms remain predominantly family-owned-and-operated around the world. The farming systems that have been able to keep up with change are those who have moved beyond commodity production and are directly engaging with the market; considering that market share is a better driver of production than absolute yield of a commodity.',
};

export const ict = {
  title: ['ICT in agriculture and', ' Sourcetrace solutions'],
  cards: [
    { image: img('farm-management/tablet'), text: 'Regardless of the scale of farms – whether industrial or small, it is clear that today’s agriculture can gain immensely from information communication technologies. These include market information (including prices), trading facilities, weather information, peer-to-peer learning, data collection, financial services such as payments, loans and insurance.' },
    { image: img('farm-traceability/video'), text: 'Other than that, there are learning, advisory and extension services, there are geospatial applications that contribute to planning how land and water are used. These applications can also be used for operations monitoring, quality control and product tracking, apart from logistics and business processes. Sourcetrace solutions offers mobile applications such as farmers farm crop enrolment modules that captures multiple crop data at a single instant, and inspection modules to help monitor and manage smart farming systems for better control.' },
  ],
};

export const closing = {
  text: "SourceTrace's software solutions have been deployed across 37 countries and 4 continents already. We are on a mission to make agriculture and food systems more sustainable. Get in touch and we will extend our expertise and commitment to you.",
  cta: { label: 'Request a Demo', href: ROUTES.demo },
};

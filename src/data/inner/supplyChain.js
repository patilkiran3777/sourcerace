/* Supply Chain Management page (/supply-chain-management) — Figma "inner page" › supply-chain-management (383:9729). */
import { asset } from '../asset.js';
import { ROUTES } from '../content.js';

const img = (p) => asset(`/images/inner/supply-chain/${p}.webp`);

export const meta = { title: 'Agri Supply Chain Management Software | SourceTrace' };

export const hero = {
  eyebrow: 'We offer best agriculture services',
  title: ['Agri ', 'Supply Chain', ' Management Software'],
  text:
    'In the agricultural industry, there are a lot of moving parts to keep track of. SourceTrace is a data driven innovations developer that works with farmers to increase their productivity and ability to manage their farms. Our DATAGREEN solutions include supply chain management software and supply chain traceability software that delivers precision tracking of components of your supply chain from farm to retail, allowing you to plan your harvest schedules in order to meet demand.',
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
    'As the leaders of agricultural innovation, the DATAGREEN package developed by SourceTrace makes agri supply chain management hassle free with exquisite tracking capability delivered through our GPS tracking capability. Now, you can experience real time monitoring of all produce, irrespective of the location. The batch QR code and barcode labeling enables you to access all information such as batch and lot numbers, details of the farmer, date of harvest, location and transport information of the produce.',
  image: img('map'),
  pins: ['Farm', 'Collection', 'Market'],
};

export const cta = {
  title: 'Try Out Our Supply Chain Management Software',
  lead: 'SourceTrace has developed the DATAGREEN solutions package to create an easier way for farmers and consumers to trace supply chain components with ease.',
  text:
    "SourceTrace's software solutions have been deployed across 37 countries and 4 continents already. We are on a mission to make agriculture and food systems more sustainable. Get in touch and we will extend our expertise and commitment to you.",
  button: { label: 'Request a Demo', href: ROUTES.demo },
};

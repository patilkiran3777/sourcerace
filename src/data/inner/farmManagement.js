/* Farm Management page (/farm-management) — Figma "inner page" › farm-management v2 · review fixes (554:1769). */
import { asset } from '../asset.js';

const img = (p) => asset(`/images/inner/farm-management/${p}.webp`);

export const meta = { title: 'Farm Data Management Software | SourceTrace' };

export const hero = {
  title: ['Farm Data ', 'Management', ' Software'],
  text:
    'SourceTrace’s farm management software enables large agribusinesses to have complete control over their farming processes and visibility across different stakeholders. From onboarding all farmers, empowering extension workers to bring all operational data on a single platform, DataGreen by SourceTrace is just the solution you need.',
  image: img('hero'),
  imageAlt: 'Farmer checking a tablet in a field at sunset',
};

export const potential = {
  title: ['Unleashing the potential of ', 'Farm Management Apps'],
  items: [
    { icon: 'Smartphone', title: 'Intuitive interface', text: 'So easy that your staff will be uploading data within the week.' },
    { icon: 'Globe', title: 'Works everywhere', text: 'Offline mode makes sure that you stay connected.', lime: true },
    { icon: 'Boxes', title: 'Extensive modules', text: 'Farmer profiling to training to certification, it’s all here.' },
    { icon: 'ShieldCheck', title: 'Customizable for unique needs', text: 'Got an ask that no solution can meet? We can.' },
  ],
  video: {
    poster: img('video'),
    // PLACEHOLDER: YouTube ID for the farm-management platform video (none supplied in Figma).
    youtubeId: null,
    title: 'DataGreen farm management platform',
  },
};

export const records = {
  title: ['Farm Record Keeping Software ', 'Like No other'],
  text:
    'The DATAGREEN farm management software developed by SourceTrace is the only farm management system you will ever need. With the ability to completely digitize every aspect of your farm, with geo-referencing capability as well as the ability to monitor crop growth and management, our solution will completely transform the way you work. From small co-operatives to large MNCs, users across the spectrum agree it is the best farm management software.',
  image: img('tablet'),
  imageAlt: 'Tablet on a field post showing a soil-moisture farm map',
};

export const countries = {
  title: ['Our smart farming systems are implemented in ', '37 countries', ' across commodities'],
  stat: { value: '37', label: 'Countries', caption: ['Live deployments across', '7 commodity value chains'] },
  items: ['Coffee', 'Cocoa', 'Palm Oil', 'Organic Cotton', 'Horticulture', 'Spices', 'Vanilla'],
};

export const modules = {
  title: ['The most comprehensive ', 'smart farming system', ' you can get'],
  text: 'The DataGreen solution suite has modules for all your requirements:',
  items: [
    { icon: 'Sprout', label: 'Farm Management Services' },
    { icon: 'Megaphone', label: 'Farmer Advisory Services' },
    { icon: 'BarChart3', label: 'Monitoring and Evaluation' },
    { icon: 'BadgeCheck', label: 'Certification' },
    { icon: 'Wallet', label: 'Financial Services' },
    { icon: 'Store', label: 'Market Linkage' },
  ],
};

export const stakeholders = {
  title: ['SourceTrace smart farm solutions benefit ', 'all stakeholders'],
  text: 'The DataGreen solution suite: One solution for All',
  items: [
    { icon: 'UserPlus', label: 'Farmer Coops' },
    { icon: 'Factory', label: 'Agri-businesses' },
    { icon: 'Store', label: 'Food Majors' },
    { icon: 'BadgeCheck', label: 'Government Agencies' },
    { icon: 'Wallet', label: 'Financial Institutions' },
    { icon: 'Globe', label: 'Development Agencies' },
  ],
};

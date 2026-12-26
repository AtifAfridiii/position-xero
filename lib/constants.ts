/** Destination site for the reference's internal links (packages, markets, blog…). */
export const PX_URL = 'https://www.positionxero.com';

export const WHATSAPP_URL =
  'https://wa.me/27662412155?text=Hi%20Position%20Xero%2C%20I%27d%20like%20a%20website%20for%20my%20business.';

export const NAV_LINKS = [
  { label: 'Packages', href: '#final-cta' },
  { label: 'Blog', href: '#blog' },
  { label: 'Work', href: '#act-proof' },
  { label: 'About', href: '#about' },
  { label: 'Cognexa', href: '#cognexa' },
] as const;

export const NEWS_ITEMS = [
  {
    date: '2026 12.16',
    title: 'Local SEO or national SEO: which does your business need?',
    href: '#blog',
  },
  {
    date: '2026 12.09',
    title: 'Does blogging still help SEO for a small business website?',
    href: '#blog',
  },
  {
    date: '2026 12.08',
    title: 'Paying for your website monthly: what to check before you sign',
    href: '#blog',
  },
] as const;

export interface ProjectItem {
  id: string;
  index: string;
  name: string;
  categoryLead: string;
  categorySpec: string;
  description: string;
  tags: string[];
  href: string;
  accent: string;
  image: string;
  side: 'left' | 'right';
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'cognexa',
    index: '01',
    name: 'Cognexa',
    categoryLead: 'AI systems',
    categorySpec: 'AUTOMATION + CUSTOM BUILDS',
    description:
      'Our own AI company: the automation and custom AI builds behind the AI-search work that ships with every engagement here.',
    tags: ['automation', 'ai-search', 'custom-ai'],
    href: 'https://www.cognexa.co.za',
    accent: '#2EE6FF',
    image: '/images/projects/cognexa.jpg',
    side: 'left',
  },
  {
    id: 'tiny-homes-sa',
    index: '02',
    name: 'Tiny Homes SA',
    categoryLead: 'Online quotes',
    categorySpec: 'CONFIGURATOR + PAID SEARCH',
    description:
      'Prefab homes specced, priced and enquired for without a showroom visit.',
    tags: ['lead-gen', 'e-commerce', 'paid-ads'],
    href: 'https://tinyhomesa.com/',
    accent: '#FF6A1F',
    image: '/images/projects/tiny-homes.jpg',
    side: 'right',
  },
  {
    id: 'otaku-kulture',
    index: '03',
    name: 'Otaku Kulture',
    categoryLead: 'Online orders',
    categorySpec: 'STORE + SOCIAL DEMAND',
    description:
      'Anime and car-culture merch sold to a fandom that scrolls first and checks out fast.',
    tags: ['e-commerce', 'paid-ads', 'seo'],
    href: 'https://otakukulture.co.za/',
    accent: '#FF6A1F',
    image: '/images/projects/otaku-kulture.jpg',
    side: 'left',
  },
  {
    id: 'cajee-botes',
    index: '04',
    name: 'Cajee Botes',
    categoryLead: 'WhatsApp bookings',
    categorySpec: 'LOCAL SEO + BOOKING',
    description:
      'Orthotics, prosthetics and compression care: assessments booked on WhatsApp, found locally.',
    tags: ['healthcare', 'local-seo', 'booking'],
    href: 'https://cajeebotes.com/',
    accent: '#2EE6FF',
    image: '/images/projects/cajee-botes.jpg',
    side: 'right',
  },
  {
    id: 'vital-socks',
    index: '05',
    name: 'Vital Socks',
    categoryLead: 'Online store',
    categorySpec: 'CUSTOM SHOPIFY + SEO',
    description:
      'Compression socks for nurses, runners and long office days, with a fit finder that sizes every pair by the ankle.',
    tags: ['e-commerce', 'web-design', 'seo'],
    href: 'https://vitalsocks.co.za/',
    accent: '#2EE6FF',
    image: '/images/projects/vital-socks.jpg',
    side: 'left',
  },
  {
    id: 'austek-engineering',
    index: '06',
    name: 'Austek Engineering',
    categoryLead: 'Quote requests',
    categorySpec: 'INDUSTRIAL SITE + LOCAL SEO',
    description:
      'Coded welding and stainless steel fabrication for Gauteng’s production plants, with every service set out and a quote request one click away.',
    tags: ['industrial', 'web-design', 'local-seo'],
    href: 'https://austekengineering.co.za/',
    accent: '#FF6A1F',
    image: '/images/projects/austek-engineering.jpg',
    side: 'right',
  },
  {
    id: 'peak-leads',
    index: '07',
    name: 'Peak Leads',
    categoryLead: 'Booked calls',
    categorySpec: '3D SITE + SEO',
    description:
      'Lead generation for South African trades: a scroll-driven 3D site, a page for every service and a call booking flow.',
    tags: ['lead-gen', 'web-design', 'seo'],
    href: 'https://peakleads.agency/',
    accent: '#2EE6FF',
    image: '/images/projects/peak-leads.jpg',
    side: 'left',
  },
];

/** Pictures on the three services panels (name, spec and accent draw a plain plate if one fails to load). */
export const SERVICE_PANELS = [
  { index: '01', name: 'Web development', categorySpec: 'EVERY CALL + FORM TRACKED', accent: '#FF6A1F', image: '/images/services/web.jpg' },
  { index: '02', name: 'Position Zero', categorySpec: 'NAMED SOURCE IN AI ANSWERS', accent: '#2EE6FF', image: '/images/services/search.jpg' },
  { index: '03', name: 'Cognexa', categorySpec: 'AI SYSTEMS', accent: '#2EE6FF', image: '/images/services/cognexa.jpg' },
];

export const POSITION_ZERO_STATEMENTS = [
  { num: '03', text: 'Every enquiry is tracked.' },
  { num: '02', text: 'Reports show cost per lead.' },
  { num: '01', text: 'We judge the work by enquiries.' },
] as const;

export const METHOD_STEPS = [
  {
    kicker: '01 / AUDIT',
    body: 'We pull your search visibility, your ad accounts and the places your enquiries leak. You keep the findings whether you hire us or not.',
  },
  {
    kicker: '02 / BUILD',
    body: 'Tracking, landing pages and campaigns live by week four. You approve every rand before it spends.',
  },
  {
    kicker: '03 / COMPOUND',
    body: 'Search and AI visibility build behind the site and keep adding up. Ads can bring leads in sooner while they do.',
  },
] as const;

export const CORE_SERVICES = [
  {
    kicker: '01 / WEB DEVELOPMENT',
    title: 'Websites built for leads',
    body: 'Websites and landing pages we design and build in code: quick to load, clear in the first screen, and set up so every call and form fill is tracked. No WordPress, and no plugin stack to keep patched.',
    closing: 'The page every lead lands on, and you own it.',
    accent: '#FF6A1F',
  },
  {
    kicker: '02 / AI + TRADITIONAL SEO',
    title: 'Search & AI visibility',
    body: 'Search work for Google results, AI Overviews and the answers ChatGPT and Perplexity give, so the people already searching for what you do can find your site. Technical, on-page and content SEO plus AI-answer optimisation, because a growing share of your buyers ask a model before they ever open a search box.',
    closing: 'Position zero on Google. Named source in AI answers.',
    accent: '#2EE6FF',
  },
] as const;

export const FOUNDER_METRICS = [
  { value: '100%', label: 'Open-book reporting on every rand' },
  { value: '24h', label: 'To reply to every enquiry' },
  { value: '0', label: 'Long-term contracts required' },
  { value: '7 days', label: 'To a live package site, once we have your details' },
] as const;

export const PROBLEMS = [
  {
    num: '01',
    title: '"Website looks great but doesn’t convert"',
    body: 'A site can look beautiful, cost a lot and still bring in no leads. We build pages engineered to turn visitors into booked calls.',
  },
  {
    num: '02',
    title: '"Invisible on Google and AI search"',
    body: 'If you’re not on page 1, or in ChatGPT and Perplexity answers, your competitors are. We change that with SEO built for how people search in 2026 and beyond, on Google and in AI tools.',
  },
  {
    num: '03',
    title: '"Running ads but not getting leads"',
    body: 'Clicks without conversions mean bad targeting, bad copy or a broken funnel. We fix each one, from the ad to the landing page to the follow-up.',
  },
] as const;

export const WHAT_WE_DO_ITEMS = [
  {
    title: 'Web development & landing pages',
    body: 'Websites built in code and landing pages that load fast, say what you do in the first screen, and turn visitors into calls and form fills.',
    cta: 'Explore Web Development →',
    href: `${PX_URL}/web-design-south-africa`,
  },
  {
    title: 'AI & traditional SEO',
    body: 'Search work for Google results and the answers ChatGPT, Perplexity and Gemini give, so the people searching for what you do can find you.',
    cta: 'Explore SEO →',
    href: `${PX_URL}/seo`,
  },
  {
    title: 'LLM SEO',
    body: 'Optimise your brand to appear in AI-generated answers, so it’s the one the assistant recommends.',
    cta: 'Explore LLM SEO →',
    href: `${PX_URL}/seo`,
  },
  {
    title: 'Something bigger',
    body: 'Online stores, bigger or multi-location websites and immersive builds, priced on your brief.',
    cta: 'Tell us what you need →',
    href: `${PX_URL}/packages#more`,
  },
  {
    title: 'Google Ads',
    body: 'Search, Display, Shopping and YouTube for when you need leads sooner than SEO can bring them, sent to a page built to convert.',
    cta: 'Priced on your brief →',
    href: `${PX_URL}/packages#more`,
  },
  {
    title: 'Meta Ads',
    body: 'Facebook & Instagram campaigns that target your exact buyer persona and turn scrollers into qualified leads.',
    cta: 'Priced on your brief →',
    href: `${PX_URL}/packages#more`,
  },
] as const;

export const WHY_PRINCIPLES = [
  {
    title: 'Measured in leads and revenue',
    body: 'We measure cost per lead, return on ad spend and revenue rather than impressions and reach, so every conversation starts with the numbers that affect your bottom line.',
    label: 'No vanity metrics',
  },
  {
    title: 'No lock-in contracts',
    body: 'Month-to-month agreements only. We earn your business every single month with results, and we never trap you in a 12-month retainer.',
    label: 'No lock-in',
  },
  {
    title: 'Full transparency',
    body: 'You see every rand spent and every decision we make, in plain-English reports.',
    label: 'Open-book reporting',
  },
] as const;

export const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Say hello on WhatsApp',
    body: 'Tell us about your business and what you need. We point you to the package that fits, or price your brief if it’s bigger.',
    note: 'No forms or calls needed. We reply within 24 hours.',
  },
  {
    num: '02',
    title: 'Your plan, in writing',
    body: 'Pick a package, or for bigger work we write down what we’ll build, the price and the timeline before you sign.',
    note: 'Nothing starts until you’ve said yes.',
  },
  {
    num: '03',
    title: 'Live, then looked after',
    body: 'We build it, put it live and keep looking after it, with the changes, posts and reports your package includes.',
    note: 'Package sites go live within 7 days of getting your details.',
  },
] as const;

export const INDUSTRIES = [
  'Service businesses & trades',
  'Healthcare practices',
  'Online stores',
  'Industrial & engineering',
] as const;

export const MARKET_CARDS = [
  {
    title: 'SEO, South Africa',
    body: 'Local SEO for South African service businesses, how to read an SEO quote, and how AI answers pick which businesses to name.',
    cta: 'See SA SEO →',
    href: `${PX_URL}/seo-south-africa`,
  },
  {
    title: 'Web developers, South Africa',
    body: 'Every package site coded by hand from our own designs, built free, then from R499 a month, live in 7 days.',
    cta: 'See the South Africa page →',
    href: `${PX_URL}/web-design-south-africa`,
  },
  {
    title: 'Click-to-WhatsApp ads',
    body: 'WhatsApp is how South Africa does business. Meta campaigns that open a chat instead of asking for a form fill.',
    cta: 'Priced on your brief →',
    href: `${PX_URL}/packages#more`,
  },
  {
    title: 'Pretoria & Centurion',
    body: 'Websites built in code for Pretoria and Centurion businesses, built free, then from R499 a month.',
    cta: 'See the Pretoria page →',
    href: `${PX_URL}/web-design-pretoria`,
  },
  {
    title: 'Johannesburg & East Rand',
    body: 'Websites for Johannesburg, Sandton and East Rand businesses, built free, then from R499 a month.',
    cta: 'See the Johannesburg page →',
    href: `${PX_URL}/web-design-johannesburg`,
  },
  {
    title: 'AI SEO, South Africa',
    body: 'Getting your facts into ChatGPT, Google AI Overviews and Perplexity answers, in the packages from R999 a month.',
    cta: 'See AI SEO →',
    href: `${PX_URL}/ai-seo-south-africa`,
  },
] as const;

export const BLOG_POSTS = [
  {
    category: 'Web Design',
    title: 'Visitors but No Enquiries? Where to Look',
    body: 'Your site gets visits and the phone stays quiet. How to check who is arriving, whether they can reach you on a phone, and whether enquiries are counted.',
    cta: 'Read the guide →',
    metric: '01 / DIAGNOSTIC',
    href: `${PX_URL}/blog/website-visitors-no-enquiries`,
  },
  {
    category: 'Guide',
    title: 'What a Website Costs in South Africa',
    body: 'Once-off quotes and monthly packages side by side, with sourced rand prices and the three-year totals.',
    cta: 'Read the breakdown →',
    metric: '02 / PRICING',
    href: `${PX_URL}/web-design-prices-south-africa`,
  },
  {
    category: 'AI SEO',
    title: 'What Is AI SEO? A Plain Guide',
    body: 'What Google, OpenAI and Perplexity say they need, how to measure it, and what a South African business can do now.',
    cta: 'Read the analysis →',
    image: '/images/blog-ai-seo.jpg',
    imageAlt: 'A dark aluminum laptop on a slate desk showing minimal cyan search analytics charts',
    href: `${PX_URL}/blog/what-is-ai-seo`,
  },
] as const;

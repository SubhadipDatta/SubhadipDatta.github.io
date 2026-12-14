export const SITE = {
  name: 'Subhadip Datta',
  title: 'Geoinformatics, AI & Urban Environment Researcher',
  description: 'Trained in Geography, Geoinformatics, Machine Learning, and AI with 6+ years of experience. Currently a 3rd-year PhD scholar at IIT Hyderabad researching cooling dynamics of urban and peri-urban lakes (urban climate & water).',
  url: 'https://subhadipdatta.github.io',
  ogImage: '/images/avatar-portrait.jpg',
  email: 'mr.subhadip.work@gmail.com',
  location: 'Hyderabad, India',
  availability: 'Remote & On-Site Collaborations / Consulting'
};

export const SOCIAL = {
  github: 'https://github.com/SubhadipDatta',
  linkedin: 'https://www.linkedin.com/in/subhadip-datta',
  instagram: 'https://www.instagram.com/isubhadipdatta/',
  twitter: 'https://x.com/isubhadipdatta',
  facebook: 'https://www.facebook.com/isubhadipdatta/'
};

export const NAV_ITEMS = [
  { label: 'Home', href: '/' },
  { label: 'Profile', href: '/profile' },
  { label: 'Works', href: '/works' },
  { label: 'Services', href: '/services' },
  { label: 'Blogs & Tutorials', href: '/blog' },
  { label: 'Contact', href: '/contact' }
];

export const CATEGORIES = [
  'Remote Sensing & GIS',
  'Climate & Weather',
  'Geospatial AI & ML',
  'Python, R & GEE',
  'Tutorials & Guides',
  'Research & Reviews',
  'ESG & Sustainability',
  'Thoughts & Essays'
];

// Set your GoatCounter site code (e.g. 'subhadipdatta') to enable site analytics & blog view counts
export const ANALYTICS = {
  goatcounterCode: 'subhadipdatta'
};

// Configure ONE direct email delivery backend for the Contact form:
// 1. web3formsKey: Free (250/mo) access key from https://web3forms.com/
// 2. appsScriptUrl: Free unlimited Google Apps Script Web App URL
// 3. formspreeId: Free (50/mo) form ID from https://formspree.io/
export const CONTACT_FORM = {
  // Optional Cloudflare Worker AI URL (e.g. 'https://portfolio-ai-guard.<subdomain>.workers.dev')
  // Enables semantic anti-troll filtering on Contact + AI-powered Quick Guide Q&A.
  workerUrl: 'https://security.subhadipdatta007.workers.dev',
  web3formsKey: '',
  appsScriptUrl: 'https://script.google.com/macros/s/AKfycbzk36-usRjmeY6anY9JNWVeje2D5R4Vn1H4B8AaKNZAIWR6R_PcAfZHrSjsP-KgyhpG5Q/exec',
  formspreeId: ''
};
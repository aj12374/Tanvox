export const SITE_META = {
  name: 'Tanvox Technologies',
  tagline: 'People · Technology · Safer Tomorrow',
  statusText: 'Taking projects for Q1 2027',
  email: 'hello@tanvox.tech',
  logo: '/assets/logo-dark.png',
};

export const PRIMARY_NAV_LINKS = [
  { label: 'Home', to: '/', hashId: null },
  { label: 'About', to: '/about', hashId: null },
  { label: 'Services', to: '/services', hashId: 'services' },
  { label: 'Industries', to: '/#industries', hashId: 'industries' },
  { label: 'Products', to: '/#products', hashId: 'products' },
  { label: 'Careers', to: '/#careers', hashId: 'careers' },
  { label: 'Collaboration', to: '/#collaboration', hashId: 'collaboration' },

];

export const MOBILE_MENU_LINKS = [
  { num: '01', label: 'Home', to: '/' },
  { num: '02', label: 'About us', to: '/about' },
  { num: '03', label: 'Services', to: '/services' },
  { num: '04', label: 'Industries', to: '/#industries' },
  { num: '05', label: 'Products', to: '/#products' },
  { num: '06', label: 'Careers', to: '/#careers' },
  { num: '07', label: 'Collaboration', to: '/#collaboration' },
];

export const SOCIAL_LINKS = [
  { label: 'LinkedIn', href: '#' },
  { label: 'Instagram', href: '#' },
  { label: 'X', footerLabel: 'X / Twitter', href: '#' },
];

export const FOOTER_COLUMNS = [
  {
    title: 'Services',
    links: [
      { label: 'Web Applications', to: '/services' },
      { label: 'Mobile Apps', to: '/services' },
      { label: 'AI & Automation', to: '/services' },
      { label: 'Cyber Security', to: '/services' },
      { label: 'CRM & ERP', to: '/services' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About us', to: '/about' },
      { label: 'Services', to: '/services' },
      { label: 'Process', to: '/#process' },
      { label: 'Why Tanvox', to: '/#why' },
      { label: 'FAQ', to: '/#faq' },
      { label: 'Contact', to: '/#contact' },
    ],
  },
];

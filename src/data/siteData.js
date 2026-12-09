export const SITE_META = {
  name: 'Tanvox Technologies',
  tagline: 'People · Technology · Safer Tomorrow',
  statusText: 'Taking projects for Q1 2027',
  email: 'hello@tanvox.tech',
  logo: '/assets/logo-dark.png',
};

export const PRIMARY_NAV_LINKS = [
  { label: 'About', to: '/about', hashId: null },
  { label: 'Services', to: '/services', hashId: 'services' },
  { label: 'Industries', to: '/#industries', hashId: 'industries' },
  { label: 'Process', to: '/#process', hashId: 'process' },
  { label: 'Why Tanvox', to: '/#why', hashId: 'why' },
];

export const MOBILE_MENU_LINKS = [
  { num: '01', label: 'About us', to: '/about' },
  { num: '02', label: 'Services', to: '/services' },
  { num: '03', label: 'Industries', to: '/#industries' },
  { num: '04', label: 'Process', to: '/#process' },
  { num: '05', label: 'Contact', to: '/#contact' },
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

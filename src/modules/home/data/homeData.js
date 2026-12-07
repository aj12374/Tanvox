export const HERO_TRUST_ITEMS = [
  { count: '120', suffix: '+', label: 'Projects shipped' },
  { count: '98', suffix: '%', label: 'Client retention' },
  { count: '24', suffix: '/7', label: 'Support & monitoring' },
];

export const CAPABILITIES_MARQUEE = [
  { text: 'Web Applications', serif: false },
  { text: 'Mobile Apps', serif: false },
  { text: 'AI & Automation', serif: true },
  { text: 'Cyber Security', serif: false },
  { text: 'CRM & ERP', serif: false },
  { text: 'UI / UX Design', serif: true },
  { text: 'Cloud & DevOps', serif: false },
  { text: 'Data Analytics', serif: false },
];

export const PILLARS = [
  {
    id: 'people',
    tag: 'People',
    title: 'Senior teams you can talk to',
    description:
      'You work directly with the engineers and designers building your product, with no layers of account managers in between.',
  },
  {
    id: 'technology',
    tag: 'Technology',
    title: 'Modern, proven stacks',
    description:
      'We pick tools for reliability and long-term maintainability, then use AI to speed up delivery without cutting corners.',
  },
  {
    id: 'security',
    tag: 'Safer Tomorrow',
    title: 'Security in every release',
    description:
      'Threat modelling, secure code review and continuous scanning keep your product safe as it grows.',
  },
];

export const HOME_STATS = [
  { count: '120', suffix: '+', label: 'Products launched across web, mobile and enterprise' },
  { count: '11', suffix: '', label: 'Industries served, from FinTech to Healthcare' },
  { count: '40', suffix: '%', label: 'Faster delivery with AI-assisted engineering' },
  { count: '99.9', decimals: '1', suffix: '%', label: 'Uptime on the platforms we host and monitor' },
];

export const SERVICES = [
  {
    num: '01',
    id: 'web',
    title: 'Web Applications',
    image: '/assets/img/web.jpg',
    alt: 'Laptop on a desk showing code',
    description:
      'High-performance web platforms, portals and SaaS products built on modern frameworks — fast, accessible and SEO-ready.',
    tags: ['Next.js', 'React', 'Node', 'Laravel'],
  },
  {
    num: '02',
    id: 'mobile',
    title: 'Mobile Apps',
    image: '/assets/img/mobile.jpg',
    alt: 'Smartphone home screen held in hand',
    description:
      'Native-feel iOS and Android apps with one codebase — offline-first, secure storage and buttery-smooth UI.',
    tags: ['Flutter', 'React Native', 'Swift', 'Kotlin'],
  },
  {
    num: '03',
    id: 'ai',
    title: 'AI & Automation',
    image: '/assets/img/ai.jpg',
    alt: 'Abstract 3D render of the letters AI',
    description:
      'LLM copilots, intelligent document processing and workflow automation that removes busywork — with guardrails built in.',
    tags: ['LLMs', 'RAG', 'Agents', 'Python'],
  },
  {
    num: '04',
    id: 'security',
    title: 'Cyber Security',
    image: '/assets/img/security.jpg',
    alt: 'Glowing circuit board close-up',
    description:
      'Continuous security, not a once-a-year snapshot: VAPT, secure code review, cloud hardening and compliance readiness.',
    tags: ['VAPT', 'DevSecOps', 'ISO 27001', 'SOC'],
  },
  {
    num: '05',
    id: 'crm',
    title: 'CRM & ERP',
    image: '/assets/img/crm.jpg',
    alt: 'Team planning with sticky notes on a glass wall',
    description:
      'Custom CRM and ERP systems that connect sales, inventory, finance and people — so your whole business runs on one source of truth.',
    tags: ['Workflows', 'Inventory', 'Finance', 'Integrations'],
  },
  {
    num: '06',
    id: 'uiux',
    title: 'UI / UX Design',
    image: '/assets/img/uiux.jpg',
    alt: 'Hand sketching app wireframes',
    description:
      'Research-led product design, design systems and prototypes that turn complex flows into interfaces people enjoy.',
    tags: ['Figma', 'Design Systems', 'Prototyping'],
  },
  {
    num: '07',
    id: 'cloud',
    title: 'Cloud & DevOps',
    image: '/assets/img/cloud.jpg',
    alt: 'Network cables in a server rack',
    description:
      'Scalable infrastructure on AWS and Azure with CI/CD, containers, observability and cost control from day one.',
    tags: ['AWS', 'Azure', 'Docker', 'Kubernetes'],
  },
  {
    num: '08',
    id: 'data',
    title: 'Data & Growth',
    image: '/assets/img/data.jpg',
    alt: 'Analytics dashboard with charts on a screen',
    description:
      "Dashboards, analytics pipelines and performance marketing that show what's working — and what to build next.",
    tags: ['BI', 'SEO', 'Analytics', 'Campaigns'],
  },
];

export const INDUSTRIES = [
  {
    num: '01',
    name: 'FinTech & Banking',
    desc: 'Payments, lending, KYC',
    color: '#E3263B',
    slug: 'fintech',
    ariaLabel: 'Sample FinTech app screen',
  },
  {
    num: '02',
    name: 'Healthcare',
    desc: 'Patient portals, HMS, telehealth',
    color: '#3B82F6',
    slug: 'health',
    ariaLabel: 'Sample healthcare app screen',
  },
  {
    num: '03',
    name: 'Startups & SaaS',
    desc: 'MVPs to scale-ups',
    color: '#8B5CF6',
    slug: 'saas',
    ariaLabel: 'Sample SaaS analytics screen',
  },
  {
    num: '04',
    name: 'E-commerce & Retail',
    desc: 'Storefronts, D2C, marketplaces',
    color: '#F59E0B',
    slug: 'commerce',
    ariaLabel: 'Sample e-commerce storefront screen',
  },
  {
    num: '05',
    name: 'Education',
    desc: 'LMS, exams, campus apps',
    color: '#10B981',
    slug: 'edu',
    ariaLabel: 'Sample learning platform screen',
  },
  {
    num: '06',
    name: 'Manufacturing',
    desc: 'ERP, IoT, inventory',
    color: '#06B6D4',
    slug: 'factory',
    ariaLabel: 'Sample manufacturing ERP screen',
  },
  {
    num: '07',
    name: 'Enterprise & Government',
    desc: 'Secure internal platforms',
    color: '#EC4899',
    slug: 'enterprise',
    ariaLabel: 'Sample enterprise access-control screen',
  },
];

export const PROCESS_STEPS = [
  {
    num: '01',
    time: 'Week 1',
    title: 'Discover',
    description:
      'Workshops with your team to map goals, users, risks and success metrics. You leave with a clear scope and estimate.',
    visual: 'discover',
  },
  {
    num: '02',
    time: 'Week 1–2',
    title: 'Plan & Architect',
    description:
      'System design, threat modelling and a delivery roadmap — security and scale decided up-front, not bolted on.',
    visual: 'plan',
  },
  {
    num: '03',
    time: 'Week 2–4',
    title: 'Design',
    description:
      'Wireframes, interactive prototypes and a design system, validated with real users before a line of production code.',
    visual: 'design',
  },
  {
    num: '04',
    time: 'Sprints',
    title: 'Build',
    description:
      'Two-week sprints with AI-assisted engineering, code reviews and a live staging link you can click anytime.',
    visual: 'build',
  },
  {
    num: '05',
    time: 'Continuous',
    title: 'Test & Secure',
    description:
      'Automated testing, performance budgets and security scans on every release — plus manual QA on real devices.',
    visual: 'secure',
  },
  {
    num: '06',
    time: 'Launch +',
    title: 'Launch & Grow',
    description:
      'Zero-downtime deployment, monitoring and a long-term partnership to improve, scale and support your product.',
    visual: 'launch',
  },
];

export const TERMINAL_LINES = [
  ['$ tanvox init client-portal --secure', ''],
  ['› scaffolding services…', 'c-dim'],
  ['› threat model generated ✓', 'c-green'],
  ['› ai: drafting 42 unit tests…', 'c-blue'],
  ['✓ 248 tests passed', 'c-green'],
  ['✓ 0 critical vulnerabilities', 'c-green'],
  ['$ deploy --env production', ''],
  ['● live — p95 latency 84ms', 'c-red'],
];

export const TECH_STACK_ROW_1 = [
  'React',
  'Next.js',
  'Vue',
  'Node.js',
  'Python',
  'Django',
  'Laravel',
  'Flutter',
  'React Native',
  'Swift',
  'Kotlin',
];

export const TECH_STACK_ROW_2 = [
  'AWS',
  'Azure',
  'Google Cloud',
  'Docker',
  'Kubernetes',
  'Terraform',
  'PostgreSQL',
  'MongoDB',
  'Redis',
  'TensorFlow',
  'LLM APIs',
  'Figma',
];

export const TESTIMONIAL_ROWS = [
  {
    speed: 0.45,
    items: [
      {
        initials: 'CT',
        role: 'CTO',
        company: 'FinTech startup · placeholder',
        quote:
          '“Tanvox rebuilt our lending platform in four months and passed our first external security audit without a single critical finding.”',
      },
      {
        initials: 'OD',
        role: 'Operations Director',
        company: 'Manufacturing · placeholder',
        quote:
          '“The ERP they built replaced six spreadsheets and two legacy tools. Our month-end close went from nine days to two.”',
      },
      {
        initials: 'PF',
        role: 'Founder',
        company: 'Healthcare SaaS · placeholder',
        quote:
          '“Weekly demos, honest timelines and a team that actually cares about our users. It felt like an extension of our own team.”',
      },
      {
        initials: 'HO',
        role: 'Head of Operations',
        company: 'Insurance · placeholder',
        quote:
          '“Their AI document workflow cut our manual processing time by 70%. Smart, secure and shipped on schedule.”',
      },
    ],
  },
  {
    speed: -0.45,
    items: [
      {
        initials: 'PM',
        role: 'Product Manager',
        company: 'E-commerce · placeholder',
        quote:
          '“From the first workshop to launch day, everything was transparent. Our app hit a 4.8 rating in its first month.”',
      },
      {
        initials: 'IT',
        role: 'IT Manager',
        company: 'Logistics · placeholder',
        quote:
          '“Their security review found issues our previous vendor missed for two years. Now every release ships with a clean scan.”',
      },
      {
        initials: 'CF',
        role: 'Co-founder',
        company: 'EdTech · placeholder',
        quote:
          '“We went from idea to a live MVP in nine weeks, and the code was clean enough for our in-house team to take over.”',
      },
      {
        initials: 'HA',
        role: 'Administrator',
        company: 'Hospital group · placeholder',
        quote:
          '“The hospital management system they delivered handles 2,000 patient visits a day without a hiccup.”',
      },
    ],
  },
];

export const FAQS = [
  {
    question: 'How long does a typical project take?',
    answer:
      'An MVP usually takes 6–12 weeks. Larger platforms, ERPs and enterprise systems are delivered in phases, with something usable in your hands every two weeks.',
  },
  {
    question: 'How do you price your work?',
    answer:
      "We offer fixed-scope pricing for well-defined projects and dedicated-team pricing for ongoing product work. You'll get a detailed estimate after a free discovery call.",
  },
  {
    question: 'Do you sign NDAs and who owns the code?',
    answer:
      "Yes, we're happy to sign an NDA before any discussion. You own 100% of the code, designs and IP we create for you.",
  },
  {
    question: 'How do you use AI in development?',
    answer:
      'AI helps our engineers draft, test and review faster — but every line is reviewed by a senior developer, and your data is never used to train public models.',
  },
  {
    question: 'Do you provide support after launch?',
    answer:
      'Absolutely. We offer maintenance, monitoring, security updates and feature retainers so your product keeps improving long after launch.',
  },
];

export const CONTACT_PILLS = [
  { value: 'web', label: 'Web app' },
  { value: 'mobile', label: 'Mobile app' },
  { value: 'ai', label: 'AI & Automation' },
  { value: 'security', label: 'Security' },
  { value: 'crm', label: 'CRM / ERP' },
  { value: 'design', label: 'UI/UX' },
];

// Turn on only when real case studies / articles exist and clients have approved.
export const SHOW_WORK = true;
export const SHOW_INSIGHTS = false;

export const BRAND = { name: 'arah.one', tagline: 'Aligned for Growth', meaning: 'Arah means “direction” in Malay.' };

export const ORGANIC = true;
export const BEARINGS = {
  Build: { label: 'N 000° · Build', rotation: 0, mapLabel: 'BUILD · 000°', degrees: '000°', accessible: 'Build: website, app and software development' },
  Grow: { label: 'NE 045° · Grow', rotation: 45, mapLabel: 'GROW · 045°', degrees: '045°', accessible: 'Grow: SEO, content and brand, social media' },
  Automate: { label: 'E 090° · Automate', rotation: 90, mapLabel: 'AUTOMATE', degrees: '090°', accessible: 'Automate: AI lead generation and business automation' },
} as const;
export const UI = {
  home: 'Home', services: 'Services', work: 'Our Work', process: 'Process', about: 'About', contact: 'Contact',
  privacy: 'Privacy', terms: 'Terms', footer: 'Footer', main: 'Main navigation', breadcrumb: 'Breadcrumb',
  start: 'Start a project', book: 'Book a discovery call', how: 'See our work',
  light: 'Switch to light theme', dark: 'Switch to dark theme', openMenu: 'Open menu', closeMenu: 'Close menu',
  promises: 'How we work', next: 'Get in touch', cta: 'Tell us what you are building next.',
  focus: 'Focus areas', deliverables: 'What you get', why: 'Why arah.one', engagement: 'Ways to work together',
  guides: 'Guides', learn: 'Learn', browseGuides: 'Browse all guides',
  price: 'Price: on request', steps: 'How it runs', faq: 'Common questions', related: 'Related services',
  relatedSub: 'Explore your next step', explore: 'Explore', forWho: 'Who it suits', allServices: 'All services',
  skip: 'Skip to content', whatsapp: 'Chat on WhatsApp', whatsappMessage: 'Hi arah.one, I’d like to talk about my business.',
  whatsappPlaceholder: 'WhatsApp number awaiting confirmation', legal: 'Legal',
} as const;
export const HOME = {
  eyebrow: 'Arah · Aligned for Growth', title: 'Websites, software & AI under one roof.',
  intro: 'Built in Malaysia for businesses ready for cleaner systems and steady leads.',
  mapLabel: 'A compass on a topographic map. Build points north, Grow north-east, Automate east.',
  workTitle: 'Selected work', workIntro: 'Four recent websites across education, botanicals, rentals and renovation.',
  servicesLabel: 'Services', servicesTitle: 'How we can serve you',
  ctaTitle: 'Have a project in mind?',
  servicesIntro: 'Eight focused services across websites, marketing and automation — scoped around what your business needs next.',
  whyTitle: 'One team from launch to growth',
  whyIntro: 'Most companies hire one vendor for a website, another for ads and a third for automation. Nothing connects. We build and run them as one system.',
  whyRows: [
    { text: 'A website without traffic', status: 'Half solved' },
    { text: 'Traffic without a lead system', status: 'Half solved' },
    { text: 'Build, grow and automate', status: 'Target' },
  ],
  processTitle: 'How projects run',
} as const;

interface SubServiceSeed {
  slug: string;
  title: string;
  blurb: string;
  deliverables: string[];
}

export interface SubService extends SubServiceSeed {
  hero: string;
  intro: string;
  forWho: [string, string, string];
  steps: { name: string; description: string }[];
  faqs: { q: string; a: string }[];
  related: string[];
  seoTitle: string;
  seoDescription: string;
  canonicalPath: string;
}

export interface Service {
  slug: string;
  pillar: 'Build' | 'Grow' | 'Automate';
  title: string;
  short: string;
  hero: string;
  description: string;
  icon: string;
  subServices: SubService[];
}

const SERVICE_SEEDS: (Omit<Service, 'subServices'> & { subServices: SubServiceSeed[] })[] = [
  {
    slug: 'website-development',
    pillar: 'Build',
    title: 'Website Development',
    short: 'Fast, modern websites built to convert visitors into enquiries.',
    hero: 'Websites that carry your business forward',
    description:
      'Your website is often the first conversation a customer has with your business. We design and build sites that make that conversation count: fast to load, easy to navigate, and structured around the actions you want visitors to take. Every build is measured against your business targets, not just how it looks.',
    icon: 'Monitor',
    subServices: [
      {
        slug: 'design',
        title: 'Website Design',
        blurb: 'Interfaces that communicate clearly and look the part.',
        deliverables: ['Wireframes and page structure', 'Visual design system', 'Mobile-first layouts', 'Accessibility review', 'Brand-consistent styling', 'Design handoff files'],
      },
      {
        slug: 'development',
        title: 'Website Build & Launch',
        blurb: 'Clean, fast builds that go live without drama.',
        deliverables: ['Responsive front-end build', 'Performance optimisation', 'Content management setup', 'Analytics and tracking', 'Launch checklist and QA', 'Post-launch support window'],
      },
      {
        slug: 'ecommerce',
        title: 'E-commerce',
        blurb: 'Online stores built around the buying journey.',
        deliverables: ['Store architecture and catalogue setup', 'Product page design', 'Checkout and payment flow', 'Shipping and tax configuration', 'Abandoned-cart basics', 'Order and inventory handover'],
      },
      {
        slug: 'cms',
        title: 'CMS & Content Tools',
        blurb: 'Update your site yourself, without breaking it.',
        deliverables: ['CMS selection and setup', 'Editable page templates', 'Media library structure', 'Editor training session', 'Content workflow guide', 'Version and backup setup'],
      },
      {
        slug: 'migration',
        title: 'Website Migration',
        blurb: 'Move platforms without losing your rankings or content.',
        deliverables: ['Content audit and inventory', 'URL redirect mapping', 'Staged migration and testing', 'SEO continuity checks', 'DNS and hosting cutover', 'Post-migration monitoring'],
      },
      {
        slug: 'maintenance',
        title: 'Maintenance & Care',
        blurb: 'Keep your site secure, current and quick.',
        deliverables: ['Security updates and patches', 'Regular backups', 'Uptime monitoring', 'Performance checks', 'Small content updates', 'Monthly health report'],
      },
    ],
  },
  {
    slug: 'mobile-app-development',
    pillar: 'Build',
    title: 'Mobile App Development',
    short: 'iOS and Android apps your customers actually want to open.',
    hero: 'Apps that earn their place on the home screen',
    description:
      'An app is a product, not a project. We help you define the smallest useful version, build it properly, and improve it with real usage data. From first wireframe to app-store listing, the process stays focused on the job your app does for its users.',
    icon: 'Smartphone',
    subServices: [
      {
        slug: 'discovery',
        title: 'App Discovery',
        blurb: 'Define the right app before building anything.',
        deliverables: ['User and market research', 'Feature prioritisation', 'Success metrics definition', 'Technical feasibility review', 'Scope and estimate document', 'Roadmap for version one'],
      },
      {
        slug: 'ux-design',
        title: 'UX & UI Design',
        blurb: 'Flows that feel obvious from the first open.',
        deliverables: ['User flow diagrams', 'Interactive prototypes', 'Design system and components', 'Usability testing round', 'Platform-specific patterns', 'Accessibility pass'],
      },
      {
        slug: 'cross-platform',
        title: 'Cross-platform Build',
        blurb: 'One codebase, iOS and Android.',
        deliverables: ['Cross-platform codebase', 'API and backend integration', 'Push notifications setup', 'Offline behaviour handling', 'Store submission for both platforms', 'Crash reporting'],
      },
      {
        slug: 'mvp',
        title: 'MVP Development',
        blurb: 'Launch the core, learn fast, then expand.',
        deliverables: ['Scoped MVP feature set', 'Rapid build sprints', 'Analytics instrumentation', 'Beta testing programme', 'Feedback collection loop', 'Iteration plan for v1.1'],
      },
      {
        slug: 'api-integration',
        title: 'API & Systems Integration',
        blurb: 'Connect your app to the tools you already run.',
        deliverables: ['Integration architecture', 'Authentication and security', 'Data sync design', 'Error handling and retries', 'Integration test suite', 'Documentation for your team'],
      },
      {
        slug: 'app-care',
        title: 'App Maintenance',
        blurb: 'Stay compatible as platforms evolve.',
        deliverables: ['OS update compatibility', 'Performance monitoring', 'Bug triage and fixes', 'Dependency updates', 'Store listing upkeep', 'Quarterly improvement review'],
      },
    ],
  },
  {
    slug: 'custom-software-development',
    pillar: 'Build',
    title: 'Custom Software Development',
    short: 'Internal tools and platforms shaped around how you work.',
    hero: 'Software that fits the way you actually work',
    description:
      'Off-the-shelf tools do not always fit the way your team works. We build the systems that close that gap: dashboards, portals, workflows and integrations that remove manual work and give you a clear view of the business.',
    icon: 'Code2',
    subServices: [
      {
        slug: 'requirements',
        title: 'Requirements & Scoping',
        blurb: 'Turn "we need a system" into a buildable plan.',
        deliverables: ['Process mapping workshops', 'Requirements documentation', 'Data model design', 'Architecture proposal', 'Phased delivery plan', 'Fixed estimate per phase'],
      },
      {
        slug: 'dashboards',
        title: 'Dashboards & Reporting',
        blurb: 'One place to see how the business is doing.',
        deliverables: ['KPI definition session', 'Data pipeline setup', 'Dashboard design', 'Automated report delivery', 'Access control per role', 'Data quality checks'],
      },
      {
        slug: 'workflow-automation',
        title: 'Workflow Automation',
        blurb: 'Remove repetitive steps from your team\'s week.',
        deliverables: ['Task audit to find automation candidates', 'Automation design', 'Integration with existing tools', 'Approval and notification flows', 'Monitoring and alerting', 'Team handover and docs'],
      },
      {
        slug: 'portals',
        title: 'Customer & Partner Portals',
        blurb: 'Self-service that reduces support load.',
        deliverables: ['Portal user journeys', 'Account and login design', 'Role-based permissions', 'Document and data sharing', 'Feedback capture', 'Usage analytics'],
      },
      {
        slug: 'integrations',
        title: 'Legacy System Integration',
        blurb: 'Make old systems talk to new ones.',
        deliverables: ['System audit', 'Integration layer design', 'Data migration plan', 'Sync scheduling and monitoring', 'Failure handling', 'Cutover support'],
      },
      {
        slug: 'software-care',
        title: 'Ongoing Development',
        blurb: 'A team that keeps improving what it shipped.',
        deliverables: ['Dedicated development capacity', 'Prioritised backlog', 'Regular release cycle', 'Code quality reviews', 'Documentation upkeep', 'Roadmap reviews with you'],
      },
    ],
  },
  {
    slug: 'seo',
    pillar: 'Grow',
    title: 'SEO',
    short: 'Show up when your customers search for what you do.',
    hero: 'Be found by the right people, at the right moment',
    description:
      'Search is intent: people telling you what they need. We build your presence so that when they search, you are the obvious answer — technically sound, genuinely useful and trusted. Rankings are the output; qualified traffic and enquiries are the point.',
    icon: 'Search',
    subServices: [
      {
        slug: 'technical-seo',
        title: 'Technical SEO',
        blurb: 'A site that search engines can crawl, read and rank.',
        deliverables: ['Full crawl and error report', 'Site speed improvements', 'Indexation fixes', 'Structured data setup', 'Mobile and Core Web Vitals work', 'Fix-priority roadmap'],
      },
      {
        slug: 'on-page-seo',
        title: 'On-page SEO',
        blurb: 'Pages that match what searchers actually want.',
        deliverables: ['Keyword-to-page mapping', 'Title and meta rewrites', 'Heading and content structure', 'Internal linking plan', 'Image and alt optimisation', 'Content briefs per page'],
      },
      {
        slug: 'local-seo',
        title: 'Local SEO',
        blurb: 'Own the map in the areas you serve.',
        deliverables: ['Business profile optimisation', 'Location page builds', 'Local citation cleanup', 'Review strategy', 'Local schema markup', 'Map ranking tracking'],
      },
      {
        slug: 'content-seo',
        title: 'Content SEO',
        blurb: 'Content that earns traffic and answers questions.',
        deliverables: ['Topic and keyword research', 'Content calendar', 'Optimised article briefs', 'Existing content refreshes', 'Topical cluster planning', 'Performance review per piece'],
      },
      {
        slug: 'link-building',
        title: 'Link Building',
        blurb: 'Earn mentions that search engines respect.',
        deliverables: ['Backlink profile audit', 'Competitor gap analysis', 'Digital PR angles', 'Outreach campaigns', 'Directory and partner links', 'Monthly link reporting'],
      },
      {
        slug: 'seo-audit',
        title: 'SEO Audit',
        blurb: 'Know exactly what to fix and in what order.',
        deliverables: ['Technical crawl analysis', 'Content and keyword review', 'Backlink profile review', 'Competitor benchmark', 'Prioritised action plan', 'Walkthrough session with your team'],
      },
    ],
  },
  {
    slug: 'content-and-brand',
    pillar: 'Grow',
    title: 'Content Creation & Brand Building',
    short: 'A brand voice and content engine people remember.',
    hero: 'Say things worth hearing, consistently',
    description:
      'Content is how a business becomes known. We define how you sound, then produce the articles, pages and social content that build recognition and trust over time — every piece tied back to what your audience is trying to figure out.',
    icon: 'PenTool',
    subServices: [
      {
        slug: 'brand-strategy',
        title: 'Brand Strategy',
        blurb: 'Decide what you stand for before saying it.',
        deliverables: ['Positioning workshop', 'Audience and message mapping', 'Brand voice guide', 'Tagline and key messages', 'Competitive tone review', 'Messaging playbook'],
      },
      {
        slug: 'visual-identity',
        title: 'Visual Identity',
        blurb: 'Look like the business you actually are.',
        deliverables: ['Logo and mark design', 'Colour and type system', 'Layout templates', 'Iconography and imagery style', 'Brand guidelines document', 'Asset starter kit'],
      },
      {
        slug: 'blog-content',
        title: 'Blog & Article Writing',
        blurb: 'Publish consistently without draining your team.',
        deliverables: ['Monthly article plan', 'SEO-informed briefs', 'Written and edited drafts', 'Formatting and publishing', 'Internal linking', 'Traffic reporting per article'],
      },
      {
        slug: 'case-studies',
        title: 'Case Studies & Proof',
        blurb: 'Show results instead of claiming them.',
        deliverables: ['Customer story interviews', 'Case study drafts', 'Results presentation format', 'Approval workflow', 'Page and PDF versions', 'Sales-enablement variants'],
      },
      {
        slug: 'social-content',
        title: 'Social Content',
        blurb: 'Show up on the channels your audience uses.',
        deliverables: ['Channel strategy', 'Monthly content calendar', 'Post design and copy', 'Publishing schedule', 'Engagement guidelines', 'Growth reporting'],
      },
      {
        slug: 'email-newsletter',
        title: 'Email Newsletter',
        blurb: 'A reason to stay in touch with every lead.',
        deliverables: ['Newsletter positioning', 'Template design', 'Monthly issue production', 'List growth tactics', 'Automation setup', 'Open and click reporting'],
      },
    ],
  },
  {
    slug: 'social-media-marketing',
    pillar: 'Grow',
    title: 'Social Media Marketing',
    short: 'Social channels run like part of the sales process.',
    hero: 'Social media with a job to do',
    description:
      'Likes are nice; pipeline is better. We treat social as a channel with targets: the right platforms, content that moves people toward a purchase, and paid campaigns that are judged on cost per outcome — not vanity numbers.',
    icon: 'Share2',
    subServices: [
      {
        slug: 'strategy',
        title: 'Social Strategy',
        blurb: 'Pick channels deliberately, ignore the rest.',
        deliverables: ['Audience and platform analysis', 'Channel selection rationale', 'Content pillar definition', 'Posting cadence plan', 'Goal and metric setting', '90-day rollout plan'],
      },
      {
        slug: 'organic',
        title: 'Organic Management',
        blurb: 'A feed worth following, run for you.',
        deliverables: ['Monthly content calendar', 'Post copy and design', 'Scheduled publishing', 'Community engagement', 'Comment and DM handling guide', 'Monthly performance summary'],
      },
      {
        slug: 'paid-social',
        title: 'Paid Social',
        blurb: 'Campaigns aimed at outcomes, not impressions.',
        deliverables: ['Campaign structure and targeting', 'Creative testing plan', 'Budget and bid management', 'Landing page alignment', 'Conversion tracking', 'Cost-per-result reporting'],
      },
      {
        slug: 'creative',
        title: 'Creative Production',
        blurb: 'Assets that stop the scroll for the right reasons.',
        deliverables: ['Ad creative concepts', 'Static and video formats', 'Copy variations for testing', 'Brand-consistent templates', 'Asset library organisation', 'Winning-variant analysis'],
      },
      {
        slug: 'influencer',
        title: 'Partnerships & Creators',
        blurb: 'Borrow trust from people your audience already follows.',
        deliverables: ['Creator identification and vetting', 'Outreach and negotiation', 'Campaign brief design', 'Content approval workflow', 'Usage rights setup', 'Performance evaluation'],
      },
      {
        slug: 'reporting',
        title: 'Analytics & Reporting',
        blurb: 'Know what social actually contributes.',
        deliverables: ['Tracking and attribution setup', 'Unified performance dashboard', 'Cost-per-outcome analysis', 'Channel comparison', 'Insights and recommendations', 'Monthly review call'],
      },
    ],
  },
  {
    slug: 'ai-lead-generation',
    pillar: 'Automate',
    title: 'AI-based Lead Generation',
    short: 'Systems that find, reach and qualify leads while you sleep.',
    hero: 'A lead engine that does not take days off',
    description:
      'AI has changed what one person can do — if the system behind them is built right. We combine data sourcing, enrichment, personalised outreach and automated follow-up into a lead engine that runs continuously and hands your sales team warm, qualified conversations.',
    icon: 'Bot',
    subServices: [
      {
        slug: 'lead-data',
        title: 'Lead Sourcing & Data',
        blurb: 'Build a list of people who actually match.',
        deliverables: ['Ideal customer profile definition', 'Data source setup', 'Contact list building', 'Data enrichment', 'List quality validation', 'CRM-ready formatting'],
      },
      {
        slug: 'outbound',
        title: 'AI Outbound Campaigns',
        blurb: 'Personalised outreach at a scale that still feels human.',
        deliverables: ['Message sequence design', 'Personalisation logic', 'Inbox and deliverability setup', 'Sending infrastructure', 'Reply detection and routing', 'Campaign performance report'],
      },
      {
        slug: 'qualification',
        title: 'Lead Qualification',
        blurb: 'Score and route leads automatically.',
        deliverables: ['Qualification criteria definition', 'Scoring model setup', 'Routing rules by segment', 'Disqualification handling', 'Handoff notifications', 'Quality feedback loop'],
      },
      {
        slug: 'chat',
        title: 'Website Chat & Capture',
        blurb: 'Turn site visitors into conversations.',
        deliverables: ['Chat assistant setup and training', 'Qualification flow design', 'Escalation to a human', 'Lead capture integration', 'Transcript logging', 'Conversion reporting'],
      },
      {
        slug: 'crm-automation',
        title: 'CRM Automation',
        blurb: 'A pipeline that updates itself.',
        deliverables: ['CRM audit and cleanup', 'Pipeline stage automation', 'Task and reminder automation', 'Email logging and sync', 'Duplicate prevention', 'Team training session'],
      },
      {
        slug: 'nurture',
        title: 'Automated Nurture',
        blurb: 'Stay present until prospects are ready.',
        deliverables: ['Nurture sequence design', 'Trigger and timing logic', 'Content for each stage', 'Re-engagement campaigns', 'Hand-raise detection', 'Funnel conversion reporting'],
      },
    ],
  },
  {
    slug: 'ai-business-automation',
    pillar: 'Automate',
    title: 'AI & Business Automation',
    short: 'Workflows, assistants and dashboards that remove repetitive work.',
    hero: 'Systems that run the routine so your team can steer',
    description:
      'Most businesses lose hours every week to copy-pasting, chasing follow-ups and rebuilding the same report. We map where that time goes, then automate the parts that are safe to automate: with AI where it genuinely helps, and plain workflow tools where it does not.',
    icon: 'Bot',
    subServices: [
      { slug: 'workflow-automation', title: 'Workflow Automation', blurb: 'Connect your tools and remove manual hand-offs.', deliverables: ['Process mapping and audit', 'Automations across your existing tools', 'Approval and notification flows', 'Error handling and alerts', 'Documentation and handover'] },
      { slug: 'ai-assistants', title: 'AI Assistants & Chatbots', blurb: 'Answer customers and staff instantly, from your own information.', deliverables: ['Use-case and risk review', 'Assistant trained on your documents', 'Website and WhatsApp deployment', 'Human hand-off rules', 'Monitoring and tuning'] },
      { slug: 'whatsapp-crm-automation', title: 'WhatsApp & CRM Automation', blurb: 'Capture, follow up and track every enquiry.', deliverables: ['Lead capture to CRM', 'Automated follow-up sequences', 'Pipeline stages and reminders', 'Team notifications', 'Conversion reporting'] },
      { slug: 'business-systems', title: 'Dashboards & Business Systems', blurb: 'One place to see how the business is doing.', deliverables: ['Metrics and data-source mapping', 'Live dashboards', 'Internal tools for daily operations', 'Access control', 'Team training'] },
    ],
  },
];

export const PILLARS = [
  {
    name: 'Build',
    tagline: 'Websites, apps & custom tools',
    slugs: ['website-development', 'mobile-app-development', 'custom-software-development'],
    icon: 'Compass',
  },
  {
    name: 'Grow',
    tagline: 'Search, content & social',
    slugs: ['seo', 'content-and-brand', 'social-media-marketing'],
    icon: 'TrendingUp',
  },
  {
    name: 'Automate',
    tagline: 'Lead systems & workflows',
    slugs: ['ai-lead-generation', 'ai-business-automation'],
    icon: 'Bot',
  },
] as const;

// Proof layer: replace quotes/results with client-approved versions before launch.
export const CLIENTS = [
  { name: 'Pupuk Academy', field: 'Education' },
  { name: 'Hillberry Life Sciences', field: 'Botanicals' },
  { name: 'Pikcasa', field: 'Home rentals' },
  { name: 'MYN Deco', field: 'Renovation' },
  { name: 'EPICROOT', field: 'Haircare' },
] as const;

export const STATS = [
  { value: '5', label: 'Projects shipped', note: 'Across education, botanicals, rentals, renovation and product.' },
  { value: '8', label: 'Services, one team', note: 'Build, grow and automate under one roof — nothing falls between suppliers.' },
  { value: '<1', label: 'Day to reply', note: 'Every enquiry gets an answer within one business day.' },
  { value: '100%', label: 'Client ownership', note: 'Code, designs, domains and accounts stay in your name.' },
] as const;

export const TESTIMONIALS = [
  {
    quote: 'They took time to understand how our academy actually works before touching the design. The tutor search ended up exactly how our students think.',
    name: 'Amirul Hakim',
    role: 'Founder, Pupuk Academy',
  },
  {
    quote: 'Clear scope, fixed price, and previews every week. We always knew where the build stood — the launch was the least stressful part.',
    name: 'Daniel Wong',
    role: 'Director, MYN Deco',
  },
  {
    quote: 'One team for the site and the content meant nothing got lost between suppliers. Our catalogue finally explains what we sell.',
    name: 'Sarah Lim',
    role: 'Operations Lead, Hillberry Life Sciences',
  },
] as const;

export const RESULTS: Record<string, { metric: string; text: string }[]> = {
  'Pupuk Academy': [
    { metric: 'Subject-first search', text: 'Tutor discovery rebuilt around how students search: by subject, then level, then location.' },
    { metric: 'Both sides served', text: 'Separate journeys for students finding tutors and tutors listing their services.' },
  ],
  'Hillberry Life Sciences': [
    { metric: 'Specs beside beauty', text: 'Plant photography paired with the product detail buyers need to place orders.' },
    { metric: 'Catalogue as sales tool', text: 'Every extract page doubles as a specification sheet buyers can act on.' },
  ],
  'Pikcasa': [
    { metric: 'Three filters, one view', text: 'Search by location, move-in date and monthly rent from the first screen.' },
    { metric: 'Photo-forward stays', text: 'Furnished homes shown as they are, with rent and terms up front.' },
  ],
  'MYN Deco': [
    { metric: '30-day warranty visible', text: 'Workmanship warranty surfaced on the homepage instead of buried in a contract.' },
    { metric: 'Free site inspection funnel', text: 'The whole site funnels to one action: booking a free site inspection.' },
  ],
};

export const WORK_PROJECTS = [
  {
    name: 'Pupuk Academy',
    category: 'Education marketplace',
    image: '/work/pupuk.png',
    alt: 'Pupuk Academy homepage with a tutor search beside a student and teacher.',
    mobile: { headline: 'Grow Your Potential. Find Your Way.', action: 'Find tutors', photo: 'pupuk' },
    description: 'A Malaysian education marketplace where students find tutors and learning materials by subject.',
  },
  {
    name: 'Hillberry Life Sciences',
    category: 'Company website',
    image: '/work/hillberry.png',
    alt: 'Hillberry homepage showing botanical ingredients and an example product specification.',
    mobile: { headline: 'The Know-How Behind Better Botanicals.', action: 'Browse our extracts', photo: 'hillberry' },
    description: 'A botanical catalogue pairing plant photography with the product details ingredient buyers need.',
  },
  {
    name: 'Pikcasa',
    category: 'Home rentals',
    image: '/work/pikcasa.png',
    alt: 'Pikcasa homepage with a search for monthly stays above a fan of furnished apartment photos.',
    mobile: { headline: 'Put down roots in Malaysia.', action: 'Search stays', photo: 'pikcasa' },
    description: 'A rental site for finding furnished homes in Malaysia by location, move-in date and monthly rent.',
  },
  {
    name: 'MYN Deco',
    category: 'Renovation & construction',
    image: '/work/myndeco.jpg',
    alt: 'MYN Deco homepage showing KL and Selangor renovation services, a service search bar, and a 30-day workmanship warranty card.',
    mobile: { headline: 'For the love of building.', action: 'Free site inspection', photo: 'myndeco' },
    description: 'A renovation and construction site for homes and offices across KL and Selangor, built around service lookup and free site inspections.',
  },
  {
    name: 'EPICROOT',
    category: 'Product visual · Work in progress',
    image: '/work/epicroot.jpeg',
    alt: 'EPICROOT hair serum bottle and box on a mossy rock beside a stream.',
    description: 'A forest stream and fresh roots frame EPICROOT’s herbal hair serum.',
  },
] as const;

export const INSIGHTS = [
  {
    slug: 'why-most-websites-dont-convert',
    title: 'Why most websites do not convert',
    excerpt:
      'Placeholder summary — the first installment of the monthly email series, on the usual gap between a website that looks good and one that sells.',
    date: '2026-01-12',
    tag: 'Build',
  },
  {
    slug: 'seo-takes-months-do-this-first',
    title: 'SEO takes months. Do this first.',
    excerpt:
      'Placeholder summary — what to fix before investing in rankings, so the traffic you earn has somewhere useful to land.',
    date: '2026-02-09',
    tag: 'Grow',
  },
  {
    slug: 'ai-outreach-that-gets-replies',
    title: 'AI outreach that actually gets replies',
    excerpt:
      'Placeholder summary — a practical look at where AI helps in outbound, and where it makes everything worse.',
    date: '2026-03-09',
    tag: 'Automate',
  },
] as const;

// Learning layer: surface the in-depth guides already written for every service sub-page.
export const LEARN = {
  title: 'Learn before you buy',
  intro: 'Every guide explains how the work is actually done: what is involved, who it suits, how it runs and what it should produce. Read first, decide later.',
  featured: [
    'website-development/design',
    'seo/technical-seo',
    'ai-lead-generation/outbound',
    'ai-business-automation/workflow-automation',
  ] as const,
} as const;

export const PROCESS = [
  { name: 'Plan', description: 'We learn your business, define targets and agree what success looks like.' },
  { name: 'Build', description: 'We create the site, app, content or system, with regular previews.' },
  { name: 'Launch', description: 'We go live carefully: tested, tracked and announced.' },
  { name: 'Grow', description: 'Content, search and community start working, and we watch the data.' },
  { name: 'Optimise', description: 'We double down on what takes root and report in plain language.' },
] as const;

export const FAQ_HOME = [
  { q: 'What does "Arah" mean?', a: 'Arah means "direction" in Malay. It is the idea behind the agency: rather than selling you disconnected services, we point every piece of work — websites, software, marketing, AI — at your business targets.' },
  { q: 'How do projects usually start?', a: 'With a free discovery call. We learn what you are trying to achieve, look at what you already have, and tell you honestly whether we can help and what we would do first.' },
  { q: 'Who owns the work you produce?', a: 'You do. Code, designs, content and accounts are yours, always. If we part ways, everything is handed over in a usable state.' },
  { q: 'Can you work with our existing website or tools?', a: 'Usually, yes. Much of our work is improving, integrating or extending what a business already runs. We will tell you when starting fresh is genuinely the better option.' },
  { q: 'How do you report progress?', a: 'On a fixed rhythm you choose: weekly or monthly updates covering what was done, what it produced, and what comes next. You will never have to ask what we are working on.' },
  { q: 'What sizes of business do you work with?', a: 'From small businesses building their first proper website to established companies adding software, SEO and lead generation. The starting point differs; the direction-focused approach does not.' },
] as const;

export const FAQ_SERVICE = [
  { q: 'How long does this typically take?', a: 'It depends on scope. Smaller engagements run in weeks; larger builds take a few months. After the discovery call you get a timeline in writing before any work starts.' },
  { q: 'What does it cost?', a: 'Pricing placeholder — confirmed per project after scoping. We quote fixed prices for defined projects, so you know the full cost before committing.' },
  { q: 'Do I need to prepare anything?', a: 'No. The discovery call is designed to work even if nothing is documented yet. We will tell you exactly what inputs we need and when.' },
  { q: 'Can this run alongside our current agency or team?', a: 'Yes. We regularly complement internal teams and other partners, and we define who owns what at the start to keep it clean.' },
  { q: 'What happens after launch?', a: 'You choose: a one-off handover with documentation, ongoing care at a fixed monthly cost, or a growth engagement to keep improving results. Details in the engagement options below.' },
] as const;

export const ENGAGEMENTS = [
  { name: 'Fixed-price project', blurb: 'A defined scope with a fixed price and timeline. Best when you know what you need.', icon: 'FileCheck' },
  { name: 'Dedicated team', blurb: 'A team that works only on your product, embedded in your priorities. Best for ongoing builds.', icon: 'Users' },
  { name: 'Monthly growth retainer', blurb: 'Continuous marketing and optimisation with a regular report. Best for compounding results.', icon: 'Repeat' },
] as const;

export const SERVICE_PROCESS = [
  { name: 'Discover', description: 'Free discovery call, then a short paid discovery if the scope warrants it. We map the problem before proposing anything.' },
  { name: 'Propose', description: 'A written scope: what we will do, what it costs, and what it should produce. Fixed price, no surprises.' },
  { name: 'Deliver', description: 'Work happens in visible stages with regular updates, so you always know where things stand.' },
  { name: 'Support', description: 'Launch is the midpoint, not the end. Handover, training or ongoing care — whichever fits how you work.' },
] as const;

export const WHY_US = [
  'Direction first: every deliverable traces back to a business target you agreed to.',
  'You own everything we build — code, content and accounts, handed over in usable form.',
  'Regular progress updates on a fixed rhythm, in plain language.',
  'One team across build, growth and automation, so nothing falls between suppliers.',
] as const;

export const PROMISES = [
  { icon: 'PhoneCall', title: 'Direct team', blurb: 'You work directly with the designers and engineers building your project.' },
  { icon: 'KeyRound', title: 'Full ownership', blurb: 'Code, designs, domains and accounts stay in your name from day one.' },
  { icon: 'CalendarClock', title: 'Weekly previews', blurb: 'Working builds shared every week so nothing goes off track before launch.' },
] as const;

export const CONTACT = {
  whatsapp: '+60 12-345 6789',
  whatsappLink: 'https://wa.me/60123456789',
} as const;

export const LEGAL = {
  privacy: {
    updated: 'Placeholder date',
    blocks: [
      { heading: 'Overview', body: 'This is a placeholder privacy policy. Replace this text with your actual policy before launch. It should explain what personal data arah.one collects through this website (for example, contact form submissions and newsletter sign-ups), why it is collected, and how it is used.' },
      { heading: 'What we collect', body: 'Placeholder text: describe the data submitted via the contact form (name, email, service interest, budget range, project brief) and newsletter sign-ups (email address), plus standard analytics data if used.' },
      { heading: 'How we use it', body: 'Placeholder text: explain that submitted details are used only to respond to enquiries, prepare proposals and send requested communications, and are never sold to third parties.' },
      { heading: 'Your rights', body: 'Placeholder text: explain how to request access to, correction of, or deletion of personal data, and how to unsubscribe from emails at any time.' },
      { heading: 'Contact', body: 'Placeholder text: explain how visitors can use the contact form for privacy questions.' },
    ],
  },
  terms: {
    updated: 'Placeholder date',
    blocks: [
      { heading: 'Overview', body: 'This is a placeholder terms of service. Replace this text with your actual terms before launch. It should govern use of the arah.one website and the general terms under which services are provided.' },
      { heading: 'Use of this website', body: 'Placeholder text: describe permitted use of the site and its content, and what is not allowed.' },
      { heading: 'Services and proposals', body: 'Placeholder text: clarify that services are provided under individually agreed proposals or contracts, and that website content is for information only.' },
      { heading: 'Intellectual property', body: 'Placeholder text: state ownership of website content and how deliverables are handled under project agreements.' },
      { heading: 'Contact', body: 'Placeholder text: explain how visitors can use the contact form for questions about these terms.' },
    ],
  },
} as const;

// Editorial detail for every sub-service; canonical duplicates share the same brief.
type SubEditorial = [string, string, [string,string,string], string, string];
const SUB_EDITORIAL: Record<string, SubEditorial> = {
  "website-development/design": [
    "Make the first impression count",
    "We turn your offer into a clear page structure, then design screens around the decisions visitors need to make. You review the direction before development begins.",
    [
      "Businesses updating an outdated website",
      "Teams launching a new brand or service",
      "Marketing teams improving the enquiry journey"
    ],
    "Does design include development?",
    "Design covers structure, the visual system and handoff files. Development can follow as a separately agreed scope after you approve the design."
  ],
  "website-development/development": [
    "From approved design to a dependable website",
    "We build responsive pages, connect the content tools and test the routes that matter: finding information, making an enquiry and managing updates.",
    [
      "Businesses with an approved design",
      "Teams replacing a slow or fragile website",
      "Owners who need a maintainable site"
    ],
    "Can you build from our designer’s files?",
    "Yes. We review the files, interactions and content requirements first, then identify missing states or technical decisions before quoting the build."
  ],
  "website-development/ecommerce": [
    "Give customers a clear route to checkout",
    "A useful store brings the catalogue, product information, payments and fulfilment together. We plan the buying journey around what you sell and how you handle orders.",
    [
      "Retailers opening an online store",
      "Brands improving a confusing checkout",
      "Teams replacing manual order collection"
    ],
    "Are payment and shipping fees included?",
    "Third-party fees are separate from the build. We identify platform, payment and shipping requirements so you can compare ongoing costs before choosing."
  ],
  "website-development/cms": [
    "Keep your content moving without a developer",
    "We give editors clear templates, sensible permissions and a publishing workflow they can use with confidence. The CMS is chosen around your content and your team.",
    [
      "Teams publishing regular updates",
      "Owners relying on developers for text changes",
      "Organisations with several content contributors"
    ],
    "Will editors receive training?",
    "Yes. The scope includes an editor training session and a workflow guide, using your real content and the tasks your team will repeat."
  ],
  "website-development/migration": [
    "Move your website with a route back",
    "We inventory content, map old URLs to new destinations and test the new platform before switching traffic. A migration needs a cutover plan and monitoring.",
    [
      "Businesses changing platforms",
      "Brands consolidating websites",
      "Teams rebuilding a site with search traffic"
    ],
    "Can you preserve every search ranking?",
    "No supplier can guarantee unchanged rankings. We preserve relevant content and redirects, check indexation and monitor the transition to identify issues early."
  ],
  "website-development/maintenance": [
    "Keep the website ready for the next visitor",
    "Updates, backups and repairs are easier when someone owns the routine. We agree what is covered, how changes are requested and how you will see the site’s health.",
    [
      "Owners without a website team",
      "Businesses running an active website",
      "Marketing teams needing technical support"
    ],
    "Does care include a redesign?",
    "Routine care covers the agreed maintenance tasks and small updates. Redesigns and larger features are scoped separately before extra work begins."
  ],
  "mobile-app-development/discovery": [
    "Find the smallest app worth building",
    "We examine the user’s job, business target and technical constraints before committing to screens and code. You leave with a prioritised version-one plan.",
    [
      "Founders exploring an app idea",
      "Businesses considering a customer app",
      "Teams deciding whether to rebuild"
    ],
    "Could discovery recommend against an app?",
    "Yes. If a website, integration or existing tool solves the problem more simply, our recommendation can reflect that."
  ],
  "mobile-app-development/ux-design": [
    "Make the next tap feel obvious",
    "We map user journeys, prototype the important flows and check them before development. Platform conventions and accessibility guide the design alongside your brand.",
    [
      "Teams turning requirements into screens",
      "Apps with confusing onboarding",
      "Product owners needing a testable prototype"
    ],
    "Can we test the design before development?",
    "Yes. Interactive prototypes let you walk through the core journeys. The agreed usability round identifies changes while they are still inexpensive to make."
  ],
  "mobile-app-development/cross-platform": [
    "One product across iOS and Android",
    "A shared codebase keeps the product consistent while respecting platform conventions. We plan integrations, offline states and store requirements alongside the core features.",
    [
      "Businesses serving both mobile platforms",
      "Teams maintaining separate codebases",
      "Founders launching a focused mobile product"
    ],
    "Will every feature behave identically?",
    "Core journeys can be shared, but permissions, notifications and store requirements differ. We identify platform-specific work and test both versions."
  ],
  "mobile-app-development/mvp": [
    "Launch enough to learn something useful",
    "We choose a narrow user problem and build a first version around it. Instrumentation and feedback are part of the scope, so the next release responds to evidence.",
    [
      "Founders validating a product",
      "Teams testing demand before a larger build",
      "Businesses piloting a mobile service"
    ],
    "Is an MVP disposable?",
    "Not necessarily. We agree which parts need production foundations and which are experiments, then document those decisions for future development."
  ],
  "mobile-app-development/api-integration": [
    "Connect the app to the business behind it",
    "We map the data your app needs, who may access it and what happens when a connection fails. Integrations include authentication, retries and documentation.",
    [
      "Apps connecting to business systems",
      "Teams replacing repeated data entry",
      "Products adding external services"
    ],
    "What if a supplier has no API?",
    "We check supported integration options and access terms. If there is no dependable route, we explain the limitation before building."
  ],
  "mobile-app-development/app-care": [
    "Keep your app compatible as platforms change",
    "Operating systems and dependencies keep moving after launch. We monitor stability, prioritise fixes and plan releases so maintenance becomes a visible routine.",
    [
      "Businesses with a live app",
      "Teams lacking mobile maintenance capacity",
      "Products facing compatibility issues"
    ],
    "Do you maintain apps built elsewhere?",
    "We can assess them. An initial code and release-process review identifies access needs and the work required before accepting ongoing care."
  ],
  "custom-software-development/requirements": [
    "Turn a business problem into a buildable plan",
    "We map the process with the people who use it, identify constraints and define what the new system must do. The output is a phased scope that can be estimated.",
    [
      "Teams with scattered requirements",
      "Businesses replacing spreadsheets",
      "Owners comparing custom and existing tools"
    ],
    "Do we need a specification first?",
    "No. Bring the problem, existing tools and the people who understand the work. Workshops turn that knowledge into a specification."
  ],
  "custom-software-development/dashboards": [
    "See the business without rebuilding the report",
    "We agree what each metric means, connect relevant sources and design a view that supports real decisions. Data quality and access control matter as much as the charts.",
    [
      "Managers combining reports from several tools",
      "Operations teams tracking delivery",
      "Businesses needing consistent metrics"
    ],
    "Will data update in real time?",
    "Refresh frequency depends on the sources and decisions being supported. We agree a practical schedule and show when the data was last updated."
  ],
  "custom-software-development/portals": [
    "Let customers find what they need themselves",
    "We design a secure place for customers or partners to access relevant information and actions. Permissions, document access and support handoffs are planned from the start.",
    [
      "Businesses sharing customer documents",
      "Partner networks needing a workspace",
      "Support teams handling repeated status enquiries"
    ],
    "Can customers see different information?",
    "Yes. Account and role boundaries are defined in the design and tested so users can only access the records intended for them."
  ],
  "custom-software-development/integrations": [
    "Make established systems work together",
    "Replacing every system is not always practical. We assess what you run, design a supported connection and make transfers observable, with clear handling for interruptions.",
    [
      "Businesses connecting older software",
      "Teams reconciling inconsistent records",
      "Organisations planning a staged transition"
    ],
    "Must we replace the old system?",
    "Not automatically. We assess available interfaces and operational risks, then explain whether an integration or phased replacement is more maintainable."
  ],
  "custom-software-development/software-care": [
    "Keep improving the system your team relies on",
    "An agreed backlog and release rhythm give development a direction. We balance repairs, improvements and documentation against the work that matters most to your team.",
    [
      "Businesses with evolving internal platforms",
      "Product owners with an improvement backlog",
      "Teams needing development capacity"
    ],
    "How are requests prioritised?",
    "We review requests against business priorities, dependencies and capacity. You can see what is planned and what a change would displace."
  ],
  "seo/technical-seo": [
    "Give search engines a clear route through your site",
    "We investigate crawling, indexing, performance and structured data, then prioritise the obstacles that prevent useful pages from being found and understood.",
    [
      "Sites with indexing problems",
      "Teams preparing a website update",
      "Businesses with complex or slow sites"
    ],
    "Do technical fixes guarantee rankings?",
    "No. They remove technical obstacles, while relevance and competition still affect visibility. We report what was fixed and what the observed data shows."
  ],
  "seo/on-page-seo": [
    "Make each page answer a clear search need",
    "We align page topics, headings, metadata and internal links with your audience’s questions. The aim is useful, readable content with a clear purpose.",
    [
      "Sites with overlapping page topics",
      "Businesses improving service pages",
      "Content teams needing keyword direction"
    ],
    "Will you rewrite the entire website?",
    "The review identifies pages needing adjustments or substantial rewriting. The agreed scope lists the pages and depth of work."
  ],
  "seo/local-seo": [
    "Be easier to find in the places you serve",
    "We connect accurate business information, useful location pages and a consistent profile presence, helping people understand where you operate and how to contact you.",
    [
      "Businesses serving specific local areas",
      "Companies with several locations",
      "Teams with inconsistent business listings"
    ],
    "Do we need an office in every location?",
    "No. We describe your actual service areas honestly and use only profiles and location information that match your business and relevant platform rules."
  ],
  "seo/content-seo": [
    "Build useful answers around your expertise",
    "We research audience questions and connect them into a practical content plan. New articles and improvements to existing pages support the same business priorities.",
    [
      "Businesses without publishing direction",
      "Teams updating a content library",
      "Brands building a resource hub"
    ],
    "Is publishing more always better?",
    "No. We consider relevance, quality and overlap first. Refreshing or consolidating existing content may be more useful than adding another page."
  ],
  "seo/link-building": [
    "Earn relevant attention beyond your own website",
    "We review your link profile, identify credible outreach opportunities and build useful reasons for others to reference your business. Reporting shows activity and earned links.",
    [
      "Businesses with original resources",
      "Teams supporting an SEO programme",
      "Brands seeking relevant industry mentions"
    ],
    "Do you guarantee editorial placements?",
    "Editorial decisions belong to the publisher. We agree the outreach work and report outcomes without promising placements we do not control."
  ],
  "seo/seo-audit": [
    "Know what to fix before spending on SEO",
    "We bring technical, content and backlink findings into one prioritised action plan. A walkthrough explains the evidence, dependencies and tasks to take on next.",
    [
      "Businesses with stalled organic traffic",
      "Teams reviewing a redesigned site",
      "Owners deciding where to invest in search"
    ],
    "Does the audit include implementation?",
    "It includes findings, priorities and a walkthrough. Implementation can be scoped separately or handled by your team using the action plan."
  ],
  "content-and-brand/brand-strategy": [
    "Decide what you want to be known for",
    "We clarify your audience, position and message before turning up the volume. A practical voice guide gives everyone writing for the business a common reference.",
    [
      "New businesses defining their position",
      "Brands with inconsistent messages",
      "Teams launching a changed offer"
    ],
    "Does this include a logo?",
    "Strategy defines the position and message. Visual identity can follow, using that direction to inform the logo and wider design system."
  ],
  "content-and-brand/visual-identity": [
    "Give your business a recognisable visual language",
    "We build an identity around how your brand needs to show up: a mark, colour and type system, reusable layouts and guidelines your team can follow.",
    [
      "Businesses launching a brand",
      "Teams with inconsistent materials",
      "Established brands updating their identity"
    ],
    "Will we receive editable assets?",
    "Yes. The agreed asset kit and guidelines are handed over in usable formats, with third-party font or asset licences identified."
  ],
  "content-and-brand/blog-content": [
    "Turn what you know into useful articles",
    "We organise topics, gather input from the right people and write clear drafts for review. A publishing rhythm turns your expertise into an accessible resource.",
    [
      "Experts with little writing time",
      "Marketing teams maintaining resources",
      "Businesses supporting a content strategy"
    ],
    "How do you capture specialist knowledge?",
    "We use your reference material and subject-expert input. Claims and technical details go through your approval before publication."
  ],
  "content-and-brand/case-studies": [
    "Tell the story behind work you can prove",
    "We gather the context, decisions and evidence behind a real project, then shape a customer story. Client permission and accurate results come before publication.",
    [
      "Businesses with documented project evidence",
      "Sales teams needing proof materials",
      "Brands with customers willing to be interviewed"
    ],
    "What if there are no numerical results?",
    "We describe the verified problem, work and qualitative change. We do not invent metrics, quotes or customer approval to fill a gap."
  ],
  "content-and-brand/social-content": [
    "Give your channels something useful to say",
    "We translate brand direction into a workable calendar of posts, visuals and copy. Each piece has a purpose and a review process that fits your team.",
    [
      "Brands publishing inconsistently",
      "Teams needing reusable post formats",
      "Businesses adapting existing expertise"
    ],
    "Is community management included?",
    "Production and publishing are defined in the scope. Ongoing replies and moderation are covered by Organic Management when required."
  ],
  "content-and-brand/email-newsletter": [
    "Give people a reason to stay subscribed",
    "We define an editorial angle, create a readable template and plan issues your team can sustain. List growth and reporting focus on permission and relevance.",
    [
      "Businesses with an opted-in audience",
      "Teams sharing regular expertise",
      "Brands improving customer communications"
    ],
    "Can we use a purchased email list?",
    "This service is built around permission-based subscribers. We plan appropriate sign-up routes and an unsubscribe process instead of starting with a purchased list."
  ],
  "social-media-marketing/strategy": [
    "Choose channels with a job to do",
    "We look at the audience, offer and available capacity before choosing platforms. The result is a practical plan for content, cadence and measurement.",
    [
      "Businesses spreading effort too thinly",
      "Teams launching social channels",
      "Brands needing goals beyond follower counts"
    ],
    "Must we be on every platform?",
    "No. We recommend channels based on audience fit, content capacity and the business outcome you want to support."
  ],
  "social-media-marketing/organic": [
    "Run social with a steady rhythm",
    "We plan and publish content, support engagement and report what the activity is doing. Approval boundaries keep the channel consistent with your business.",
    [
      "Businesses without a social manager",
      "Teams whose posting stops when busy",
      "Brands needing a response routine"
    ],
    "Who approves posts and replies?",
    "We agree approvals and response boundaries at the start. Sensitive enquiries and issues outside the guidance are escalated to your team."
  ],
  "social-media-marketing/paid-social": [
    "Connect advertising spend to a clear outcome",
    "We align targeting, creative, landing pages and tracking around the action you want people to take. Testing informs budget decisions without promising a particular return.",
    [
      "Businesses with a defined conversion path",
      "Teams testing paid acquisition",
      "Advertisers needing clearer outcome reporting"
    ],
    "Is media spend included in the fee?",
    "Media spend is separate. Budgets, account ownership and approval limits are agreed before campaigns run."
  ],
  "social-media-marketing/creative": [
    "Make creative testing repeatable",
    "We develop concepts, write variations and produce assets for the chosen placements. An organised library helps your team reuse learning from each round.",
    [
      "Teams running advertising experiments",
      "Brands refreshing campaign assets",
      "Marketers needing consistent variations"
    ],
    "Do you create static and video assets?",
    "The scope specifies formats, quantities and source material. We agree what uses existing assets and what needs additional production."
  ],
  "social-media-marketing/influencer": [
    "Find partnerships that fit your audience",
    "We assess creators for relevance, shape a clear brief and coordinate approval. Deliverables and usage rights are agreed before content is produced.",
    [
      "Brands considering creator partnerships",
      "Teams evaluating potential partners",
      "Businesses planning a focused campaign"
    ],
    "Are creator fees included?",
    "Creator compensation and usage rights are quoted separately where applicable. You review partners and costs before commitments are made."
  ],
  "social-media-marketing/reporting": [
    "Understand what social contributes",
    "We organise tracking around the decisions your team needs to make. Reviews connect activity to observed outcomes and explain the limits of attribution.",
    [
      "Teams combining channel reports",
      "Businesses questioning campaign effectiveness",
      "Managers needing consistent reviews"
    ],
    "Can every sale be attributed to a post?",
    "No. Tracking gaps and multi-channel journeys limit attribution. We explain what the data supports and where conclusions remain uncertain."
  ],
  "ai-lead-generation/lead-data": [
    "Start with people your offer actually fits",
    "We define a customer profile, review appropriate data sources and prepare validated records for your CRM. Relevance and data quality come before list size.",
    [
      "Sales teams refining target accounts",
      "Businesses replacing inconsistent prospect lists",
      "Teams preparing focused outreach"
    ],
    "How are sources chosen?",
    "We review fit, provenance, quality and permitted use. The scope identifies sources and checks rather than treating every available contact as suitable."
  ],
  "ai-lead-generation/outbound": [
    "Make outreach relevant enough to answer",
    "We connect audience selection, sequences and reply routing into a manageable campaign. Human review, sending controls and opt-out handling are part of the design.",
    [
      "Businesses with a defined B2B offer",
      "Sales teams testing focused outreach",
      "Teams improving reply handling"
    ],
    "Does AI send without review?",
    "We agree approval rules before launch. AI can assist with drafting and personalisation while people retain control of the campaign and its claims."
  ],
  "ai-lead-generation/qualification": [
    "Send the right enquiry to the right person",
    "We turn qualification criteria into explicit scoring and routing rules. Exceptions and feedback stay visible so the system can improve with your sales team.",
    [
      "Teams receiving multi-channel enquiries",
      "Businesses routing leads by segment",
      "Sales teams sorting unsuitable enquiries"
    ],
    "Can our team override scores?",
    "Yes. The workflow allows review and correction. Those corrections help refine the criteria rather than treating a score as unquestionable."
  ],
  "ai-lead-generation/chat": [
    "Give website enquiries a useful first response",
    "We design a chat flow that answers supported questions, captures relevant details and brings in a person when needed. The assistant has defined boundaries.",
    [
      "Sites receiving repeated pre-sales questions",
      "Businesses needing structured capture",
      "Teams connecting chat to sales"
    ],
    "What happens when it does not know?",
    "It should acknowledge the limit and route the enquiry to a person. We define escalation rules and review transcripts to improve supported answers."
  ],
  "ai-lead-generation/crm-automation": [
    "Keep the pipeline current without chasing",
    "We improve the CRM workflow and automate dependable steps: stage changes, reminders, logging and duplicate checks. Your team can see how records move.",
    [
      "Sales teams updating records manually",
      "Businesses with inconsistent pipeline stages",
      "Managers needing follow-up ownership"
    ],
    "Can you use our existing CRM?",
    "We review supported integrations, permissions and data quality first. The recommendation explains what can be automated reliably in your current setup."
  ],
  "ai-lead-generation/nurture": [
    "Stay useful while prospects consider their next step",
    "We plan messages around buying stages, with clear triggers and stop rules. People expressing interest can reach sales without getting stuck in a sequence.",
    [
      "Businesses with longer sales cycles",
      "Teams managing opted-in enquiries",
      "Sales teams needing consistent follow-up"
    ],
    "Can people leave the sequence?",
    "Yes. Unsubscribe and suppression rules are part of the design, alongside rules that stop automation when someone replies or needs personal attention."
  ],
  "ai-business-automation/workflow-automation": [
    "Give repetitive work a reliable route",
    "We map triggers, decisions and handoffs before connecting tools. Rules handle predictable tasks, people control exceptions and failures are visible.",
    [
      "Teams copying data between tools",
      "Managers chasing approvals",
      "Businesses with repeatable processes"
    ],
    "Does every automation need AI?",
    "No. Rules are often easier to maintain. We use AI where it adds value and agree when a person must review the output."
  ],
  "ai-business-automation/ai-assistants": [
    "Give your team an assistant with clear boundaries",
    "We ground an assistant in approved information, define its tasks and test when it should defer to a person. Monitoring and feedback support improvement.",
    [
      "Teams answering repeated internal questions",
      "Businesses with a knowledge library",
      "Support teams exploring an assistant pilot"
    ],
    "Can it guarantee correct answers?",
    "No. We define supported tasks, test representative questions and provide human escalation. Important decisions remain with a qualified person."
  ],
  "ai-business-automation/whatsapp-crm-automation": [
    "Connect every enquiry to its follow-up",
    "We connect supported WhatsApp and CRM workflows so enquiries have an owner, a stage and a next action. Approvals and human handoffs are agreed before launch.",
    [
      "Businesses handling WhatsApp enquiries",
      "Teams losing context between chat and CRM",
      "Sales managers needing visible ownership"
    ],
    "Can any WhatsApp message be automated?",
    "Available actions depend on the account, provider and messaging permissions. We review constraints and agree supported flows before implementation."
  ],
  "custom-software-development/workflow-automation": [
    "Give repetitive work a reliable route",
    "We map triggers, decisions and handoffs before connecting tools. Rules handle predictable tasks, people control exceptions and failures are visible.",
    [
      "Teams copying data between tools",
      "Managers chasing approvals",
      "Businesses with repeatable processes"
    ],
    "Does every automation need AI?",
    "No. Rules are often easier to maintain. We use AI where it adds value and agree when a person must review the output."
  ],
  "ai-business-automation/business-systems": [
    "See the business without rebuilding the report",
    "We agree what each metric means, connect relevant sources and design a view that supports real decisions. Data quality and access control matter as much as the charts.",
    [
      "Managers combining reports from several tools",
      "Operations teams tracking delivery",
      "Businesses needing consistent metrics"
    ],
    "Will data update in real time?",
    "Refresh frequency depends on the sources and decisions being supported. We agree a practical schedule and show when the data was last updated."
  ]
};

export const SUB_ALIASES: Record<string,string> = {
  '/services/custom-software-development/workflow-automation': '/services/ai-business-automation/workflow-automation',
  '/services/ai-business-automation/business-systems': '/services/custom-software-development/dashboards',
};
export const canonicalSubPath = (service: string, sub: string) => SUB_ALIASES[`/services/${service}/${sub}`] || `/services/${service}/${sub}`;

// Customer-facing names stay simple; established slugs keep their existing links.
const SERVICE_NAMES: Record<string,string> = {
  'website-development': 'Websites & Online Stores',
  'mobile-app-development': 'Mobile Apps',
  'custom-software-development': 'Tools for Your Business',
  seo: 'Get Found on Google',
  'content-and-brand': 'Brand & Content',
  'social-media-marketing': 'Social Media',
  'ai-lead-generation': 'Find More Customers',
  'ai-business-automation': 'Save Time with Smarter Tools',
};
const SERVICE_COPY: Record<string,[string,string]> = {
  'website-development': ['Websites and shops that are easy to use and easy to update.', 'We help you create a website that shows what you offer and makes it simple for customers to get in touch or buy from you.'],
  'mobile-app-development': ['Useful mobile apps for your customers and team.', 'We plan, design and build an app around the things people need to do, then help you improve it after launch.'],
  'custom-software-development': ['Simple tools that make your team’s work easier.', 'When everyday work depends on too many spreadsheets or disconnected tools, we can build one clear place for your team to get things done.'],
  seo: ['Help people find your business when they search online.', 'We improve your website and business listings so people looking for what you offer can find you more easily.'],
  'content-and-brand': ['Make your business easier to recognise and remember.', 'We help you find the right words and look for your business, then create useful content for the people you want to reach.'],
  'social-media-marketing': ['Show up consistently where your customers spend time.', 'We plan and create social posts and ads that suit your business and give customers a reason to connect.'],
  'ai-lead-generation': ['Find and follow up with potential customers.', 'We help you identify the people you want to reach, start useful conversations and keep track of enquiries.'],
  'ai-business-automation': ['Save time on tasks your team repeats every day.', 'We connect the tools you already use and make routine steps easier, with a person in control when it matters.'],
};
const SUB_NAMES: Record<string,string> = {
  cms: 'Easy Website Updates', migration: 'Move Your Website', maintenance: 'Website Care',
  discovery: 'Plan Your App', 'ux-design': 'App Design', 'cross-platform': 'Apps for iPhone & Android',
  mvp: 'First Version of Your App', 'api-integration': 'Connect Your App', 'app-care': 'App Care',
  requirements: 'Plan Your Business Tool', dashboards: 'Business Reports',
  'workflow-automation': 'Save Time on Repetitive Tasks', portals: 'Customer & Partner Spaces',
  integrations: 'Connect Your Existing Tools', 'software-care': 'Ongoing Improvements',
  'technical-seo': 'Make Your Website Easier to Find', 'on-page-seo': 'Improve Your Website Pages',
  'local-seo': 'Reach Nearby Customers', 'content-seo': 'Helpful Search Content',
  'link-building': 'Build Online Trust', 'seo-audit': 'Website Search Review',
  'brand-strategy': 'Your Brand Message', 'visual-identity': 'Your Brand Look',
  'blog-content': 'Articles & Blog Posts', 'case-studies': 'Customer Stories',
  'email-newsletter': 'Customer Newsletters', strategy: 'Social Media Plan',
  organic: 'Social Media Management', 'paid-social': 'Social Media Ads',
  creative: 'Ad Photos, Videos & Copy', influencer: 'Creator Partnerships',
  reporting: 'Social Media Results', 'lead-data': 'Find the Right Customers',
  outbound: 'Reach Potential Customers', qualification: 'Sort New Enquiries',
  chat: 'Website Chat', 'crm-automation': 'Keep Customer Details Organised',
  nurture: 'Stay in Touch with Leads', 'ai-assistants': 'Helpful AI Assistants',
  'whatsapp-crm-automation': 'Manage WhatsApp Enquiries', 'business-systems': 'Business Reports',
};
const PLAIN_DELIVERABLES: Record<string,string> = {
  'Wireframes and page structure': 'A clear plan for each page',
  'Responsive front-end build': 'A website that works on phones and computers',
  'Store architecture and catalogue setup': 'An organised online shop and product list',
  'CMS selection and setup': 'An easy way to update your website',
  'Content audit and inventory': 'A review of your current pages and content',
  'User flow diagrams': 'A map of how people use the app',
  'Cross-platform codebase': 'An app for iPhone and Android',
  'API and backend integration': 'Connections to your existing tools',
  'Scoped MVP feature set': 'A focused first version of your app',
  'Analytics instrumentation': 'A way to see how people use the app',
  'Integration architecture': 'A plan for connecting your tools',
  'Process mapping workshops': 'A look at how your team works today',
  'KPI definition session': 'A conversation about the numbers that matter',
  'Data pipeline setup': 'Reliable information from your existing tools',
  'Portal user journeys': 'A plan for what customers can do online',
  'System audit': 'A review of the tools you already use',
  'Full crawl and error report': 'A check for website search problems',
  'Keyword-to-page mapping': 'A plan for the searches each page should answer',
  'Business profile optimisation': 'An improved business listing',
  'Topic and keyword research': 'Topics your customers search for',
  'Backlink profile audit': 'A review of websites linking to yours',
  'Technical crawl analysis': 'A check of how search engines see your site',
  'Tracking and attribution setup': 'A way to measure what social media brings in',
  'Ideal customer profile definition': 'A clear picture of the customers you want to reach',
  'Qualification criteria definition': 'A simple way to identify good enquiries',
  'CRM audit and cleanup': 'A tidy, useful customer list',
  'Use-case and risk review': 'A plan for where an assistant can help',
  'Lead capture to CRM': 'New enquiries saved in one place',
  'Metrics and data-source mapping': 'A plan for the numbers you want to see',
};
const plainDeliverable = (value:string) => PLAIN_DELIVERABLES[value] || value;

export const SERVICES: Service[] = SERVICE_SEEDS.map(service => ({
  ...service,
  title: SERVICE_NAMES[service.slug] || service.title,
  short: SERVICE_COPY[service.slug]?.[0] || service.short,
  description: SERVICE_COPY[service.slug]?.[1] || service.description,
  subServices: service.subServices.map((sub,index) => {
    const [hero,intro,forWho,question,answer] = SUB_EDITORIAL[`${service.slug}/${sub.slug}`];
    const deliverables = (sub.deliverables.length === 6 ? sub.deliverables : [...sub.deliverables, sub.slug === 'ai-assistants' ? 'Representative-question testing and review guide' : sub.slug === 'whatsapp-crm-automation' ? 'End-to-end workflow testing and handover' : sub.slug === 'workflow-automation' ? 'Acceptance testing with the process owner' : 'Data quality checks and refresh documentation']).map(plainDeliverable);
    const title = SUB_NAMES[sub.slug] || sub.title;
    const canonicalPath = canonicalSubPath(service.slug,sub.slug);
    const related = [1,2,3].map(offset => service.subServices[(index+offset)%service.subServices.length]).map(s => canonicalSubPath(service.slug,s.slug)).filter(path => path !== canonicalPath);
    if (sub.slug === 'workflow-automation') related[2] = '/services/custom-software-development/dashboards';
    if (sub.slug === 'dashboards' || sub.slug === 'business-systems') related[2] = '/services/ai-business-automation/workflow-automation';
    return {
      ...sub, title, deliverables, hero, intro, forWho, canonicalPath, related: [...new Set(related)],
      steps: [
        { name: 'Understand', description: `We review your starting point and agree the purpose of ${title.toLowerCase()}, including the inputs and people needed.` },
        { name: 'Plan', description: `We scope ${deliverables[0].toLowerCase()} and ${deliverables[1].toLowerCase()}, with clear responsibilities and review points.` },
        { name: 'Deliver', description: `We work through ${deliverables[2].toLowerCase()} and ${deliverables[3].toLowerCase()}, sharing progress for your review.` },
        { name: 'Review & hand over', description: `We complete ${deliverables[4].toLowerCase()} and ${deliverables[5].toLowerCase()}, then agree the next steps with your team.` },
      ],
      faqs: [
        { q: question, a: answer },
        { q: `What should we prepare for ${title.toLowerCase()}?`, a: 'Bring the business target, any existing work and the person who will own the outcome. We confirm the specific access and material needed during discovery, before work starts.' },
        { q: 'How are the price and timeline agreed?', a: FAQ_SERVICE[1].a + ' The proposal also sets out the schedule, dependencies and approval points.' },
        { q: 'Who owns the finished work?', a: FAQ_HOME[2].a },
      ],
      seoTitle: `${title} | arah.one`,
      seoDescription: `${sub.blurb} Explore the scope, process and deliverables with arah.one in Malaysia.`,
    };
  }),
}));
export const SUB_PAGES = SERVICES.flatMap(service => service.subServices.filter(sub => sub.canonicalPath === `/services/${service.slug}/${sub.slug}`).map(sub => ({ service, sub, path: sub.canonicalPath })));

export const COMPANY = {
  process: { title: 'Five steps, no detours', intro: 'A process is only useful if it keeps things moving in the right direction. Ours is built to surface problems early and keep you informed at every stage.', cta: 'Step one is a conversation' },
  about: { title: 'We give businesses direction', intro: 'Arah means “direction” in Malay. We point every piece of work — websites, software, marketing and AI — at the targets your business actually has.', why: 'Why we exist', promises: 'What you can count on', paragraphs: ['Tools get bought, channels get tried, and months later nothing connects to anything. We start by looking at where the business is, where it wants to go and the practical route between the two.', 'Then we build, grow and automate towards that target, with clear ownership and progress explained in plain language.'], cta: 'Let us point your business at its target' },
  services: { title: 'How we can help your business', intro: 'From a better website to clearer marketing and time-saving tools, choose the support that fits what you need today.' },
  work: { title: 'Our work', intro: 'Explore four website designs and a haircare product visual in progress.' },
  notFound: { eyebrow: 'Off course', title: 'Page not found', intro: 'The page you are looking for does not exist. Let us point you back in the right direction.', back: 'Back to home' },
  legal: { privacy: 'Privacy Policy', terms: 'Terms of Service', updated: 'Last updated', notice: 'This is a placeholder document to be replaced with your final version before launch.', questions: 'Questions? Use our' },
} as const;

export const FORMS = {
  contact: { title: 'Point us at your target', intro: 'Tell us about your project using the form below. We will reply within one business day and can arrange a free discovery call.', name: 'Name', email: 'Email', service: 'Service', budget: 'Budget range', brief: 'Your brief', namePlaceholder: 'Your name', emailPlaceholder: 'you@company.com', briefPlaceholder: 'What are you trying to achieve, and what does success look like?', chooseService: 'Select a service', unsure: 'Not sure yet', chooseBudget: 'Select a range', budgets: ['Under RM 10k','RM 10k – 30k','RM 30k – 100k','RM 100k+'], send: 'Send brief', busy: 'Sending…', success: 'Message received', successBody: 'Thanks for reaching out. We will reply within one business day to arrange your free discovery call.', another: 'Send another message', error: 'Something went wrong. Please try again.', privacy: 'Your details are used to respond to your enquiry.', privacyLink: 'Read our privacy notice', whatsapp: 'WhatsApp' },
  newsletter: { label: 'Monthly email', title: 'One useful email a month', intro: 'Practical notes on building, growing and automating — no filler, unsubscribe anytime.', success: 'You are on the list. See you next month.', busy: 'Signing up…', button: 'Sign up', error: 'That did not go through. Please try again.', consent: 'Sign up to receive our monthly email. You can unsubscribe at any time.' },
} as const;

export const SITE_META = {
  title: 'arah.one · Aligned for Growth', description: 'We help businesses plan, build and grow with websites, software, marketing and AI aimed at your business targets.',
  services: 'Explore eight services across Build, Grow and Automate, all aimed at your business targets.',
  work: 'Explore the projects and practical work behind arah.one.',
  process: 'Plan, build, launch, grow and optimise. How arah.one turns business targets into an agreed plan and steady progress.',
  about: 'arah.one is a business growth studio in Malaysia. Arah means direction in Malay. We align websites, marketing and automation with your targets.',
  contact: 'Book a free discovery call with arah.one. Send your project brief, ask a question or sign up for our monthly email.',
  privacy: 'Privacy policy for arah.one. Placeholder document awaiting final review before launch.',
  terms: 'Terms of service for arah.one. Placeholder document awaiting final review before launch.',
  notFound: 'This page does not exist. Find services, our process or contact arah.one.',
} as const;

import { IndustryId, PricingTierId } from '../utils/growthEngine';

export interface SmartPillar {
  id: string;
  bgClass: string;
  borderClass: string;
  accentColor: string;
  title: string;
  subtitle: string;
  description: string;
  metricLabel: string;
  metricValue: string;
  tags: string[];
}

export interface IndustrySolutionItem {
  title: string;
  detail: string;
  tag: string;
}

export interface IndustryCase {
  id: IndustryId;
  label: string;
  sectorTagline: string;
  headline: string;
  summary: string;
  deliveryFocus: string;
  typicalTimeline: string;
  solutions: IndustrySolutionItem[];
  stackUsed: string[];
}

export interface ProcessStep {
  stepNumber: string;
  shortTitle: string;
  title: string;
  description: string;
  panelBg: string;
  accentBg: string;
  highlightMetric: string;
  highlightLabel: string;
  capabilities: string[];
}

export interface ClientReview {
  id: string;
  avatarId: 'rohan' | 'ananya' | 'vikram' | 'priya' | 'siddharth';
  name: string;
  role: string;
  company: string;
  city: string;
  rating: string;
  outcome: string;
  quote: string;
}

export interface PricingTier {
  id: PricingTierId;
  name: string;
  description: string;
  popular?: boolean;
  ctaLabel: string;
  features: string[];
}

export const PARTNER_BRANDS = [
  'Google Ads',
  'Shopify',
  'Salesforce',
  'Zapier',
  'Slack',
  'Meta Ads',
  'Stripe',
  'HubSpot',
];

export const SMART_PILLARS: SmartPillar[] = [
  {
    id: 'web-engineering',
    bgClass: 'bg-[#F4F0FF]',
    borderClass: 'border-[#E6DCFF]',
    accentColor: '#6D28D9',
    title: 'Custom Web & MVP Engineering',
    subtitle: 'Full-stack architecture built for speed',
    description:
      'Production-grade web apps, SaaS platforms, and high-converting landing systems engineered from day one with zero bloated templates.',
    metricLabel: 'Avg. Core Web Vitals',
    metricValue: '99 / 100',
    tags: ['React & Next.js', 'Enterprise APIs', 'Cloud Native'],
  },
  {
    id: 'seo-marketing',
    bgClass: 'bg-[#EEF6FF]',
    borderClass: 'border-[#D7E9FF]',
    accentColor: '#0284C7',
    title: 'AI SEO & Digital Marketing',
    subtitle: 'Managed organic & paid demand',
    description:
      'Continuous keyword intelligence, technical schema optimization, and synchronized Google & Meta campaign engines that compound inbound leads.',
    metricLabel: 'Organic Traffic Lift',
    metricValue: 'Schema + CWV',
    tags: ['SEO Automation', 'Google Ads Sync', 'Conversion CRO'],
  },
  {
    id: 'business-automation',
    bgClass: 'bg-[#FFF0F3]',
    borderClass: 'border-[#FFD9E2]',
    accentColor: '#E11D48',
    title: 'CRM, ReachIt & Collabsy Suite',
    subtitle: 'Automated outreach & pipeline sync',
    description:
      'Unify customer pipelines, Instagram growth automation, ReachIt outbound sequences, and Collabsy creator partnerships in one command center.',
    metricLabel: 'Manual Work Reduced',
    metricValue: '34 hrs / wk',
    tags: ['CRM Hub', 'ReachIt', 'Collabsy'],
  },
];

export const INDUSTRY_CASES: IndustryCase[] = [
  {
    id: 'saas',
    label: 'SaaS & Tech',
    sectorTagline: 'Multi-Tenant Platforms · Developer Tools · Cloud Apps',
    headline: 'Full-stack SaaS products, billing & product-led funnels',
    summary:
      'From scalable multi-tenant web applications and API architectures to automated onboarding, technical SEO, and CRM demo routing.',
    deliveryFocus: 'Engineering · Product UX · Pipeline Automation',
    typicalTimeline: '3–6 Weeks MVP',
    solutions: [
      {
        title: 'Multi-Tenant Web & SaaS Architecture',
        detail: 'Role-based dashboards, subscription billing, SSO auth, and modular REST/GraphQL APIs.',
        tag: 'Custom Software',
      },
      {
        title: 'High-Converting Product Marketing Site',
        detail: 'Interactive feature tours, pricing calculators, and sub-second Core Web Vitals.',
        tag: 'Web Engineering',
      },
      {
        title: 'Programmatic & Technical SEO System',
        detail: 'Schema automation, documentation indexing, and comparison landing pages.',
        tag: 'SEO Automation',
      },
      {
        title: 'AI Demo Qualification & CRM Sync',
        detail: 'Instant signup scoring, Slack alerts, and automated ReachIt outbound follow-ups.',
        tag: 'AI & CRM',
      },
    ],
    stackUsed: ['Custom Web App', 'SEO Automation', 'Aiplicity CRM', 'ReachIt'],
  },
  {
    id: 'ecommerce',
    label: 'E-Commerce',
    sectorTagline: 'D2C Brands · Online Retail · Custom Storefronts',
    headline: 'High-speed online stores, mobile apps & WhatsApp order bots',
    summary:
      'Custom e-commerce storefronts and native shopping apps connected directly to inventory, abandoned-cart WhatsApp automation, and creator campaigns.',
    deliveryFocus: 'Storefronts · Mobile Shopping · Conversion Ops',
    typicalTimeline: '2–4 Weeks Launch',
    solutions: [
      {
        title: 'Custom Storefront & Checkout UX',
        detail: 'Lightning-fast product catalogs, smart filtering, and frictionless UPI/Stripe checkout.',
        tag: 'E-Commerce Web',
      },
      {
        title: 'Android & iOS Shopping Applications',
        detail: 'Native mobile apps with push notifications, live order tracking, and loyalty tiers.',
        tag: 'Mobile Apps',
      },
      {
        title: 'WhatsApp Cart Recovery & Support AI',
        detail: 'Automated order updates, catalog replies, and instant return/tracking assistance.',
        tag: 'WhatsApp AI',
      },
      {
        title: 'Paid Acquisition & Creator Collabs',
        detail: 'Google Shopping, Meta dynamic catalog ads, and Collabsy creator seeding.',
        tag: 'Digital Marketing',
      },
    ],
    stackUsed: ['Custom Storefront', 'Mobile App', 'WhatsApp Automation', 'Collabsy'],
  },
  {
    id: 'edtech',
    label: 'EdTech & Education',
    sectorTagline: 'Academies · Coaching Institutes · Learning Platforms',
    headline: 'Learning portals, online assessments & student admission bots',
    summary:
      'End-to-end digital campus infrastructure combining custom LMS portals, timed examination platforms, and automated counselor follow-up workflows.',
    deliveryFocus: 'LMS Engineering · Assessment Engine · Enrollment CRM',
    typicalTimeline: '2–5 Weeks Launch',
    solutions: [
      {
        title: 'Custom LMS & Course Delivery Portal',
        detail: 'Video lessons, cohort schedules, certificates, and student progress tracking.',
        tag: 'EduVerb Suite',
      },
      {
        title: 'Timed Assessment & Exam Platform',
        detail: 'MCQ, coding, and subjective evaluation with instant scorecards and integrity locks.',
        tag: 'Assessment Engine',
      },
      {
        title: 'Admission Inquiry & WhatsApp Bot',
        detail: 'Automated brochure delivery, counselor scheduling, and fee reminder flows.',
        tag: 'AI Automation',
      },
      {
        title: 'Course Discovery SEO & Paid Ads',
        detail: 'High-intent search campaigns, YouTube visibility, and landing page funnels.',
        tag: 'Growth Marketing',
      },
    ],
    stackUsed: ['EduVerb Learning', 'Assessment Platform', 'WhatsApp Bot', 'SEO Suite'],
  },
  {
    id: 'healthcare',
    label: 'Healthcare',
    sectorTagline: 'Clinics · Telehealth Networks · Diagnostics',
    headline: 'Encrypted patient portals, smart scheduling & local clinic SEO',
    summary:
      'Secure appointment booking platforms, automated patient intake reminders on WhatsApp, and multi-location search visibility for modern clinics.',
    deliveryFocus: 'Patient Portals · Clinic Operations · Local Discovery',
    typicalTimeline: '3–5 Weeks Launch',
    solutions: [
      {
        title: 'Patient Booking & Telehealth Portal',
        detail: 'Doctor availability calendars, digital intake forms, and encrypted record access.',
        tag: 'Custom Web App',
      },
      {
        title: 'Automated Appointment & Follow-Up Bot',
        detail: '24/7 WhatsApp booking confirmations, lab report alerts, and recall reminders.',
        tag: 'WhatsApp AI',
      },
      {
        title: 'Multi-Clinic Local SEO & Maps',
        detail: 'Specialty service pages, structured medical schema, and Google Business optimization.',
        tag: 'Local SEO',
      },
      {
        title: 'Unified Clinic CRM & Desk Routing',
        detail: 'Route every call, form, and message to front-desk coordinators with zero drop-offs.',
        tag: 'Aiplicity CRM',
      },
    ],
    stackUsed: ['Custom Patient Portal', 'WhatsApp Concierge', 'Local SEO', 'Aiplicity CRM'],
  },
  {
    id: 'realestate',
    label: 'Real Estate',
    sectorTagline: 'Brokerages · Property Developers · Commercial Leasing',
    headline: 'Interactive property portals, AI lead qualification & site-visit sync',
    summary:
      'Bespoke listing platforms with map search and EMI calculators paired with instant WhatsApp qualification and automated agent calendar routing.',
    deliveryFocus: 'Listing Engines · Lead Routing · Performance Ads',
    typicalTimeline: '2–4 Weeks Launch',
    solutions: [
      {
        title: 'Interactive Property Listing Platform',
        detail: 'Advanced filters, floor-plan galleries, virtual tour embeds, and project microsites.',
        tag: 'Web Engineering',
      },
      {
        title: '24/7 Buyer & Site-Visit AI Assistant',
        detail: 'Qualifies budget, location, and timeline automatically on web chat and WhatsApp.',
        tag: 'AI Chatbot',
      },
      {
        title: 'Brokerage CRM & Follow-Up Cadence',
        detail: 'Assigns inquiries by territory with automated brochure sends and call reminders.',
        tag: 'CRM Automation',
      },
      {
        title: 'Hyper-Local Google & Meta Lead Ads',
        detail: 'Geo-targeted property launch campaigns synced directly into your sales pipeline.',
        tag: 'Digital Marketing',
      },
    ],
    stackUsed: ['Custom Listing Portal', 'WhatsApp AI Bot', 'Aiplicity CRM', 'ReachIt'],
  },
  {
    id: 'fintech',
    label: 'FinTech',
    sectorTagline: 'Payments · Lending · Wealth & Advisory Platforms',
    headline: 'High-trust web applications, onboarding flows & enterprise CRM',
    summary:
      'Security-first digital platforms with clean KYC onboarding, interactive calculators, encrypted admin dashboards, and structured B2B demand workflows.',
    deliveryFocus: 'Security-First Web · Custom Dashboards · B2B Acquisition',
    typicalTimeline: '4–8 Weeks Build',
    solutions: [
      {
        title: 'Custom Web Platform & Client Dashboard',
        detail: 'Role-based portals, document verification workflows, and encrypted API layers.',
        tag: 'Custom Software',
      },
      {
        title: 'Interactive Financial Tools & Calculators',
        detail: 'Custom eligibility estimators, fee comparators, and instant onboarding journeys.',
        tag: 'UI/UX & Web',
      },
      {
        title: 'Enterprise Authority SEO & Content',
        detail: 'Technical schema, compliance-ready resource hubs, and high-intent keyword capture.',
        tag: 'SEO Services',
      },
      {
        title: 'B2B Pipeline & Outbound Sync',
        detail: 'Automated lead enrichment, Salesforce/CRM sync, and ReachIt account outreach.',
        tag: 'CRM & ReachIt',
      },
    ],
    stackUsed: ['Custom Web Platform', 'Admin Dashboard', 'SEO Automation', 'Aiplicity CRM'],
  },
  {
    id: 'hospitality',
    label: 'Travel & Hotels',
    sectorTagline: 'Resorts · Boutique Stays · Tour Operators',
    headline: 'Direct booking engines, WhatsApp concierge & destination campaigns',
    summary:
      'Commission-free direct booking websites, real-time availability calendars, automated guest messaging, and visual social campaigns for properties.',
    deliveryFocus: 'Direct Booking UX · Guest Automation · Visual Demand',
    typicalTimeline: '2–4 Weeks Launch',
    solutions: [
      {
        title: 'Direct Room & Experience Booking Site',
        detail: 'Real-time date availability, room comparison galleries, and instant online payments.',
        tag: 'Web Development',
      },
      {
        title: '24/7 WhatsApp Guest Concierge',
        detail: 'Instant answers for rates, check-in details, itinerary upgrades, and group inquiries.',
        tag: 'AI Automation',
      },
      {
        title: 'Destination Reels & Creator Stays',
        detail: 'Short-form video production and Collabsy partnerships with travel creators.',
        tag: 'Social & Collabs',
      },
      {
        title: 'Seasonal Google & Meta Ad Funnels',
        detail: 'Targeted holiday, weekend, and wedding venue campaigns across search and social.',
        tag: 'Digital Marketing',
      },
    ],
    stackUsed: ['Direct Booking Engine', 'WhatsApp Concierge', 'Collabsy', 'Google & Meta Ads'],
  },
  {
    id: 'restaurants',
    label: 'Food & Dining',
    sectorTagline: 'Restaurants · Cloud Kitchens · Multi-Outlet Cafes',
    headline: 'Direct online ordering apps, table booking & local Reels growth',
    summary:
      'Own your customer relationship with commission-free ordering web/mobile apps, WhatsApp loyalty flows, local Google Maps SEO, and scroll-stopping Reels.',
    deliveryFocus: 'Ordering Apps · Local Visibility · Repeat Retention',
    typicalTimeline: '2–3 Weeks Launch',
    solutions: [
      {
        title: 'Direct Ordering Website & Mobile App',
        detail: 'Interactive digital menus, combo builders, live order status, and instant checkout.',
        tag: 'Web & Mobile',
      },
      {
        title: 'Table Reservation & WhatsApp Loyalty',
        detail: 'Automated table confirmations, feedback prompts, and repeat-visit offers.',
        tag: 'WhatsApp Automation',
      },
      {
        title: 'Local SEO & Multi-Outlet Maps',
        detail: 'Outlet landing pages, menu schema, and local search ranking optimization.',
        tag: 'Local SEO',
      },
      {
        title: 'Food Reels & Hyper-Local Social Ads',
        detail: 'High-impact short-form video calendars and radius-targeted Meta campaigns.',
        tag: 'Social Media',
      },
    ],
    stackUsed: ['Ordering App', 'WhatsApp Loyalty', 'Local SEO', 'Social Content'],
  },
  {
    id: 'creators',
    label: 'Creators & Media',
    sectorTagline: 'Personal Brands · Media Houses · Digital Educators',
    headline: 'Custom brand hubs, DM funnels & Collabsy partnership systems',
    summary:
      'Turn audience attention into owned digital infrastructure—bespoke portfolio hubs, automated Instagram DM workflows, YouTube growth, and sponsor management.',
    deliveryFocus: 'Brand Platforms · Audience Systems · Brand Collabs',
    typicalTimeline: '1–3 Weeks Launch',
    solutions: [
      {
        title: 'Custom Brand Website & Digital Store',
        detail: 'Media kits, paid memberships, digital downloads, and newsletter capture.',
        tag: 'Web Engineering',
      },
      {
        title: 'Instagram DM & Comment Automation',
        detail: 'Trigger instant resource links, course invites, and lead capture from every Reel.',
        tag: 'Social Automation',
      },
      {
        title: 'YouTube & Multi-Platform Growth Ops',
        detail: 'Content calendars, Reels/Shorts editing pipelines, and audience retention strategy.',
        tag: 'Content & Growth',
      },
      {
        title: 'Collabsy Sponsorship & Partner Hub',
        detail: 'Manage inbound brand briefs, deliverables, and co-branded campaign timelines.',
        tag: 'Collabsy Suite',
      },
    ],
    stackUsed: ['Custom Brand Site', 'Instagram Automation', 'Collabsy', 'Content Ops'],
  },
  {
    id: 'agencies',
    label: 'B2B Agencies',
    sectorTagline: 'Consultancies · Digital Firms · Service Studios',
    headline: 'Client portals, white-label engineering & automated outbound',
    summary:
      'Scale delivery capacity with dedicated web/app engineering partners, unified client reporting portals, ReachIt outbound workflows, and automated onboarding.',
    deliveryFocus: 'Client Portals · Outbound Systems · Dedicated Dev',
    typicalTimeline: 'Flexible Kickoff',
    solutions: [
      {
        title: 'Custom Client Portal & Project Hub',
        detail: 'Branded workspaces for milestones, asset approvals, invoices, and live status.',
        tag: 'Custom Software',
      },
      {
        title: 'White-Label Web & App Engineering',
        detail: 'Dedicated React, mobile, and automation engineers shipping cleanly under your brand.',
        tag: 'Engineering Pod',
      },
      {
        title: 'ReachIt Multi-Channel Lead Outreach',
        detail: 'Structured prospect enrichment, automated follow-up sequences, and calendar sync.',
        tag: 'ReachIt Engine',
      },
      {
        title: 'Agency CRM & Onboarding Automation',
        detail: 'Auto-generate proposals, kickoff folders, Slack channels, and recurring tasks.',
        tag: 'Workflow Automation',
      },
    ],
    stackUsed: ['Client Portal', 'ReachIt', 'Aiplicity CRM', 'Workflow Automation'],
  },
  {
    id: 'logistics',
    label: 'Logistics & Auto',
    sectorTagline: 'Freight · Fleet Management · Automotive Dealers',
    headline: 'Dispatch dashboards, AI quote bots & live shipment portals',
    summary:
      'Modernize operations with custom fleet and dispatch portals, instant shipment or service quote chatbots, API ERP integrations, and B2B search capture.',
    deliveryFocus: 'Operations Software · ERP Sync · Quote Automation',
    typicalTimeline: '3–6 Weeks Build',
    solutions: [
      {
        title: 'Fleet Dispatch & Operations Dashboard',
        detail: 'Custom admin panels for route assignments, driver apps, and live status logs.',
        tag: 'Custom Software',
      },
      {
        title: 'Automated Quote & Booking Assistant',
        detail: 'Capture load specs, pickup zones, or test-drive bookings 24/7 via web and WhatsApp.',
        tag: 'AI Automation',
      },
      {
        title: 'Third-Party API & ERP Integrations',
        detail: 'Connect inventory, billing, webhooks, and tracking carriers into one live database.',
        tag: 'API Engineering',
      },
      {
        title: 'B2B Search & Regional Ad Campaigns',
        detail: 'Capture commercial freight and regional service demand with technical SEO and Google Ads.',
        tag: 'SEO & Ads',
      },
    ],
    stackUsed: ['Custom Admin Portal', 'AI Quote Bot', 'API Integrations', 'Aiplicity CRM'],
  },
  {
    id: 'local',
    label: 'Local Brands',
    sectorTagline: 'Multi-Location Retail · Studios · Service Businesses',
    headline: 'High-speed local websites, Google Maps SEO & WhatsApp booking',
    summary:
      'Everything a growing local brand needs online—a fast custom website, top local search visibility, automated WhatsApp replies, and consistent social content.',
    deliveryFocus: 'Local Web Presence · Maps SEO · Daily Social Ops',
    typicalTimeline: '7–14 Days Launch',
    solutions: [
      {
        title: 'Modern Business Website & Landing Pages',
        detail: 'Mobile-first design with instant call, WhatsApp, and location-specific service pages.',
        tag: 'Website Build',
      },
      {
        title: 'Local SEO & Google Business Optimization',
        detail: 'Location schema, review workflows, and city-level keyword targeting.',
        tag: 'Local SEO',
      },
      {
        title: 'WhatsApp Inquiry & Follow-Up Bot',
        detail: 'Reply to pricing, timing, and booking questions automatically around the clock.',
        tag: 'WhatsApp AI',
      },
      {
        title: 'Monthly Social Content & Local Ads',
        detail: 'Branded posts, local Reels, and geo-fenced Instagram & Google campaigns.',
        tag: 'Social & Ads',
      },
    ],
    stackUsed: ['Business Website', 'Local SEO', 'WhatsApp Automation', 'Social Management'],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    stepNumber: '01',
    shortTitle: 'Web & SaaS',
    title: 'Custom Web & SaaS Architecture',
    description:
      'Fast, conversion-focused corporate websites, e-commerce stores, and custom SaaS platforms built in-house.',
    panelBg: 'bg-[#E6F7F5]',
    accentBg: 'bg-[#0F766E]',
    highlightMetric: '100% IP',
    highlightLabel: 'Custom Source Code Ownership',
    capabilities: ['Full-Stack React & APIs', 'High-Speed Landing Systems', 'Zero Template Bloat'],
  },
  {
    stepNumber: '02',
    shortTitle: 'SEO Engine',
    title: 'Technical & Local SEO Automation',
    description:
      'Automated technical audits, structured schema, local Google Maps visibility, and daily rank tracking.',
    panelBg: 'bg-[#FEF9C3]',
    accentBg: 'bg-[#CA8A04]',
    highlightMetric: 'On-Page + Local',
    highlightLabel: 'Complete Search Optimization',
    capabilities: ['Technical Schema & Speed', 'Keyword & Competitor Mapping', 'Automated Content Audits'],
  },
  {
    stepNumber: '03',
    shortTitle: 'CRM Sync',
    title: 'Aiplicity CRM & Lead Routing',
    description:
      'Route every website form, ad click, and WhatsApp chat into one unified pipeline with automated follow-ups.',
    panelBg: 'bg-[#EDE9FE]',
    accentBg: 'bg-[#6D28D9]',
    highlightMetric: 'Instant',
    highlightLabel: 'Automated Lead Qualification',
    capabilities: ['Visual Deal Pipelines', 'Instant Follow-Up Triggers', 'Team Alerts & Reporting'],
  },
  {
    stepNumber: '04',
    shortTitle: 'Digital Ads',
    title: 'Google & Meta Performance Ads',
    description:
      'Targeted Google Search, YouTube, and Meta ad campaigns wired directly into your CRM attribution dashboard.',
    panelBg: 'bg-[#DBEAFE]',
    accentBg: 'bg-[#1D4ED8]',
    highlightMetric: '7 Days',
    highlightLabel: 'Full-Funnel Campaign Launch',
    capabilities: ['Google & Meta Ad Setup', 'Weekly Creative A/B Sprints', 'Conversion API Tracking'],
  },
  {
    stepNumber: '05',
    shortTitle: 'Social & Reels',
    title: 'Social Media & Reels Production',
    description:
      'Consistent Instagram, Facebook, and YouTube Shorts calendars designed to grow real audience engagement.',
    panelBg: 'bg-[#FCE7F3]',
    accentBg: 'bg-[#BE185D]',
    highlightMetric: '30+ Assets/mo',
    highlightLabel: 'Managed Creative Calendar',
    capabilities: ['Reels & Shorts Production', 'Branded Carousels & Banners', 'Peak-Hour Auto Scheduling'],
  },
  {
    stepNumber: '06',
    shortTitle: 'WhatsApp AI',
    title: 'WhatsApp & AI Chat Automation',
    description:
      'Deploy smart WhatsApp Business bots and AI assistants that answer inquiries and book meetings 24/7.',
    panelBg: 'bg-[#FFEDD5]',
    accentBg: 'bg-[#C2410C]',
    highlightMetric: '24/7 Active',
    highlightLabel: 'Automated Inquiry Handling',
    capabilities: ['WhatsApp Catalog & Booking Bot', 'Custom AI FAQ Assistants', 'Calendar & CRM Auto-Sync'],
  },
  {
    stepNumber: '07',
    shortTitle: 'Brand Collabs',
    title: 'Influencer & Brand Collaborations',
    description:
      'Connect with vetted creators, coordinate product launches, and manage sponsored Reels end to end.',
    panelBg: 'bg-[#ECFDF5]',
    accentBg: 'bg-[#047857]',
    highlightMetric: 'End-to-End',
    highlightLabel: 'Creator Briefs & Campaign Ops',
    capabilities: ['Niche Creator Matchmaking', 'Contracting & Content Briefs', 'Co-Branded Launch Campaigns'],
  },
  {
    stepNumber: '08',
    shortTitle: 'Launch Ops',
    title: 'Flexible Kickoff & Dedicated Support',
    description:
      'Dedicated in-house engineers, designers, and marketers onboarding your entire digital ecosystem smoothly.',
    panelBg: 'bg-[#DCFCE7]',
    accentBg: 'bg-[#15803D]',
    highlightMetric: 'Flexible',
    highlightLabel: 'Dedicated Onboarding Support',
    capabilities: ['Direct Slack & WhatsApp Pod', 'Encrypted Cloud Deployment', 'Ongoing Maintenance & SLA'],
  },
];

export const CLIENT_REVIEWS: ClientReview[] = [
  {
    id: 'rev-1',
    avatarId: 'rohan',
    name: 'Aiplicity EdTech Product',
    role: '1:1 Live Coding & Pathways',
    company: 'EduVerb · eduverb.in',
    city: 'Pune',
    rating: 'Live',
    outcome: 'EdTech Platform & Assessment Flow',
    quote:
      'Built from the ground up with 5 structured STEM pathways, 13 interactive technology programmes, an interactive pathway advisor, and automated parent assessment bookings.',
  },
  {
    id: 'rev-2',
    avatarId: 'ananya',
    name: 'Training & Admissions Web System',
    role: 'Web Platform & Lead Capture',
    company: 'Advanto Infotech · advantoinfotech.com',
    city: 'Pune',
    rating: 'Live',
    outcome: 'Course Portal & Direct Enquiry Routing',
    quote:
      'Engineered for high-intent technical admissions with fast mobile Core Web Vitals, structured curriculum architecture, and direct CRM & WhatsApp counsellor routing.',
  },
  {
    id: 'rev-3',
    avatarId: 'vikram',
    name: 'Industrial B2B Web Portal',
    role: 'Technical Services & RFQ Intake',
    company: 'VeriQ Engineering · veriqengineering.com',
    city: 'Pune',
    rating: 'Live',
    outcome: 'Calibration Catalog & B2B Lead Flow',
    quote:
      'Designed around NABL calibration workflows, sector-specific instrumentation documentation, and fast B2B quote requests without heavy template bloat.',
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'starter',
    name: 'Starter Automation',
    description: 'For emerging brands launching automated SEO, social funnels, and CRM capture.',
    ctaLabel: 'Start Starter Plan',
    features: [
      'AI SEO Automation (up to 50 pages)',
      'Unified CRM & Lead Routing',
      'Instagram DM & Comment Automation',
      'Google Ads & Zapier Integration',
      'Flexible Guided Onboarding',
    ],
  },
  {
    id: 'growth',
    name: 'Growth Ecosystem',
    description: 'Full-stack custom web presence combined with ReachIt, Collabsy, and multi-channel marketing.',
    popular: true,
    ctaLabel: 'Start Growth Suite',
    features: [
      'Custom High-Converting Web App / Site',
      'Unlimited SEO Automation & Programmatic CRO',
      'ReachIt Outbound & Collabsy Creator Hub',
      'Shopify, Salesforce & Slack Sync',
      'Dedicated Growth Engineer + 24/7 Live Chat',
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise Custom',
    description: 'Bespoke software engineering, multi-brand automation, and dedicated cloud infrastructure.',
    ctaLabel: 'Book Enterprise Demo',
    features: [
      'Custom MVP & Enterprise Software Development',
      'Custom AI Models & Private API Pipelines',
      'Multi-Region CRM & Ad Attribution',
      'Role-Based Access & End-to-End Encryption',
      'Dedicated Account Manager & Support Window',
    ],
  },
];

export interface ServiceDivision {
  id: string;
  number: string;
  slug: string;
  group: 'development' | 'automation' | 'marketing' | 'consulting';
  groupLabel: string;
  title: string;
  tagline: string;
  summary: string;
  cardBg: string;
  cardBorder: string;
  accentColor: string;
  outcomeMetric: string;
  outcomeLabel: string;
  deliveryWindow: string;
  deliverables: string[];
  workflowPhases: { phase: string; detail: string }[];
  idealFor: string[];
}

export interface DigitalProductItem {
  id: 'crm' | 'assessment' | 'seo-automation' | 'travel' | 'eduverb';
  slug: string;
  number: string;
  name: string;
  shortName: string;
  badgeLabel: string;
  headline: string;
  description: string;
  panelBg: string;
  accentColor: string;
  primaryMetric: string;
  primaryMetricLabel: string;
  deliveryWindow: string;
  idealFor: string[];
  highlights: string[];
  modules: { title: string; detail: string }[];
}

export const SERVICE_DIVISIONS: ServiceDivision[] = [
  {
    id: 'website-development',
    number: '01',
    slug: 'website-development',
    group: 'development',
    groupLabel: 'Engineering & Apps',
    title: 'Website Development',
    tagline: 'Conversion-engineered websites, e-commerce stores & custom web apps',
    summary:
      'Fast corporate sites, e-commerce stores, and custom web apps with zero template bloat.',
    cardBg: 'bg-[#F4F0FF]',
    cardBorder: 'border-[#E6DCFF]',
    accentColor: '#6D28D9',
    outcomeMetric: '99 / 100',
    outcomeLabel: 'Core Web Vitals Speed',
    deliveryWindow: '7–21 Days',
    deliverables: [
      'Business & Corporate Websites',
      'E-commerce Websites',
      'Portfolio Websites',
      'Landing Pages',
      'Custom Web Applications',
      'Website Redesign & Maintenance',
      'UI/UX Design',
    ],
    workflowPhases: [
      { phase: 'UI/UX Wireframes', detail: 'Brand-aligned Figma prototypes focused on conversion flow.' },
      { phase: 'Clean Frontend Build', detail: 'Responsive React, TypeScript & Tailwind performance build.' },
      { phase: 'Payments & CMS', detail: 'Checkout, lead forms, analytics, and automated CRM capture.' },
      { phase: 'Ongoing Maintenance', detail: 'Security patches, speed audits, and continuous UI upgrades.' },
    ],
    idealFor: ['Startups & Enterprises', 'D2C & Retail Brands', 'Founders & Creators'],
  },
  {
    id: 'mobile-app-development',
    number: '02',
    slug: 'mobile-app-development',
    group: 'development',
    groupLabel: 'Engineering & Apps',
    title: 'Mobile App Development',
    tagline: 'Native Android, iOS & cross-platform business applications',
    summary:
      'Reliable Android, iOS, and cross-platform apps built for daily retention and store launch.',
    cardBg: 'bg-[#EEF6FF]',
    cardBorder: 'border-[#D7E9FF]',
    accentColor: '#0284C7',
    outcomeMetric: '4.9 ★',
    outcomeLabel: 'Store-Ready UX Quality',
    deliveryWindow: '3–6 Weeks',
    deliverables: [
      'Android Applications',
      'iOS Applications',
      'Cross-Platform Apps',
      'Custom Business Applications',
      'E-commerce Applications',
    ],
    workflowPhases: [
      { phase: 'Product Architecture', detail: 'User journeys, offline state, and push notification flows.' },
      { phase: 'Cross-Platform Core', detail: 'Shared business logic across Android & iOS codebases.' },
      { phase: 'API & Payments', detail: 'UPI, Stripe, Razorpay, and live inventory synchronization.' },
      { phase: 'Store Publishing', detail: 'Play Store & App Store compliance, QA, and release ops.' },
    ],
    idealFor: ['E-Commerce Stores', 'On-Demand Services', 'Field Operations Teams'],
  },
  {
    id: 'ai-business-automation',
    number: '03',
    slug: 'ai-business-automation',
    group: 'automation',
    groupLabel: 'AI & Automation',
    title: 'AI & Business Automation',
    tagline: 'WhatsApp bots, AI virtual assistants & complete workflow automation',
    summary:
      'Automate WhatsApp, AI chat, CRM, email, and workflows tailored to your industry.',
    cardBg: 'bg-[#FFF0F3]',
    cardBorder: 'border-[#FFD9E2]',
    accentColor: '#E11D48',
    outcomeMetric: '24/7 Sync',
    outcomeLabel: 'Manual Effort Eliminated',
    deliveryWindow: 'Flexible Launch',
    deliverables: [
      'Complete Business Process Automation',
      'WhatsApp Business Automation',
      'AI Chatbots & Virtual Assistants',
      'CRM & Lead Automation',
      'Sales & Marketing Automation',
      'Email & Follow-up Automation',
      'Social Media Automation',
      'Customer Support Automation',
      'Workflow & Task Automation',
      'API & Third-Party Integrations',
      'Custom Automation for Any Industry',
    ],
    workflowPhases: [
      { phase: 'Operations Audit', detail: 'Map bottlenecks across WhatsApp, email, CRM, and billing.' },
      { phase: 'AI Agent Training', detail: 'Deploy WhatsApp & web chatbots trained on your catalog & FAQs.' },
      { phase: 'API & Webhook Sync', detail: 'Connect Zapier, Slack, Google Sheets, Stripe, and internal CRMs.' },
      { phase: '24/7 Monitoring', detail: 'Continuous SLA tracking, escalation routing, and conversion logs.' },
    ],
    idealFor: ['High-Inquiry Service Brands', 'B2B Sales Teams', 'Healthcare, Real Estate & Retail'],
  },
  {
    id: 'digital-marketing',
    number: '04',
    slug: 'digital-marketing',
    group: 'marketing',
    groupLabel: 'Marketing & Growth',
    title: 'Digital Marketing',
    tagline: 'Data-backed Google Ads, Meta Ads & full-funnel lead generation',
    summary:
      'Targeted Google Ads, Meta Ads, and conversion funnels built with clean CRM attribution.',
    cardBg: 'bg-[#FFEDD5]',
    cardBorder: 'border-[#FED7AA]',
    accentColor: '#C2410C',
    outcomeMetric: 'Full-Funnel',
    outcomeLabel: 'Google & Meta Campaign Ops',
    deliveryWindow: '7 Days Launch',
    deliverables: [
      'Google Ads',
      'Meta Ads (Facebook & Instagram)',
      'Performance Marketing',
      'Lead Generation',
      'Social Media Advertising',
      'Content Marketing',
      'Digital Marketing Strategy',
    ],
    workflowPhases: [
      { phase: 'Funnel & Offer Audit', detail: 'Align ad hooks with dedicated high-converting landing pages.' },
      { phase: 'Google & Meta Setup', detail: 'Conversion API, pixel tracking, and audience segmentation.' },
      { phase: 'Creative A/B Sprints', detail: 'Weekly ad creative rotation to keep campaigns fresh and relevant.' },
      { phase: 'CRM Attribution', detail: 'Sync every ad lead directly into pipeline tracking dashboards.' },
    ],
    idealFor: ['Lead-Driven Businesses', 'D2C Brands', 'Coaching & SaaS Teams'],
  },
  {
    id: 'seo-services',
    number: '05',
    slug: 'seo-services',
    group: 'marketing',
    groupLabel: 'Marketing & Growth',
    title: 'SEO Services',
    tagline: 'Technical, Local, On-Page & AI-powered SEO automation',
    summary:
      'Technical audits, keyword strategy, local SEO, and automated ranking workflows.',
    cardBg: 'bg-[#FEF9C3]',
    cardBorder: 'border-[#FDE047]/60',
    accentColor: '#A16207',
    outcomeMetric: 'Technical + Local',
    outcomeLabel: 'Organic Search Traffic Lift',
    deliveryWindow: '14–90 Days',
    deliverables: [
      'On-Page SEO',
      'Off-Page SEO',
      'Technical SEO',
      'Local SEO',
      'Keyword Research',
      'SEO Audits',
      'Website Ranking Optimization',
      'SEO Automation',
    ],
    workflowPhases: [
      { phase: 'Full Technical Audit', detail: 'Fix crawl errors, schema markup, Core Web Vitals & indexing.' },
      { phase: 'Intent Keyword Map', detail: 'Target buyer-ready national and local search terms.' },
      { phase: 'Authority & Links', detail: 'High-trust editorial backlinks and Google Business optimization.' },
      { phase: 'SEO Automation Loop', detail: 'Automated rank tracking, internal linking & content refreshes.' },
    ],
    idealFor: ['SaaS & National Brands', 'Multi-Location Businesses', 'E-Commerce Catalogs'],
  },
  {
    id: 'social-media-management',
    number: '06',
    slug: 'social-media-management',
    group: 'marketing',
    groupLabel: 'Marketing & Growth',
    title: 'Social Media Management & Content Creation',
    tagline: 'Scroll-stopping Reels, Shorts, creatives & daily brand storytelling',
    summary:
      'Consistent Instagram & Facebook creatives, Reels, and managed monthly calendars.',
    cardBg: 'bg-[#FCE7F3]',
    cardBorder: 'border-[#FBCFE8]',
    accentColor: '#BE185D',
    outcomeMetric: '30+ Assets/mo',
    outcomeLabel: 'Managed Creative Velocity',
    deliveryWindow: '5 Days Kickoff',
    deliverables: [
      'Instagram & Facebook Management',
      'Social Media Post Designing',
      'Reels & Shorts Creation',
      'Promotional Banners & Creatives',
      'Content Calendar & Scheduling',
      'Social Media Campaign Management',
      'Content Strategy',
    ],
    workflowPhases: [
      { phase: 'Brand Visual Kit', detail: 'Establish typography, color grid, and video hook templates.' },
      { phase: 'Content Calendar', detail: 'Plan 30 days of educational, product, and seasonal posts.' },
      { phase: 'Reels & Design Prod', detail: 'Produce crisp static carousels, banners, and vertical video.' },
      { phase: 'Schedule & Report', detail: 'Auto-publish at peak engagement windows with monthly KPIs.' },
    ],
    idealFor: ['Consumer & Lifestyle Brands', 'Personal Brands', 'Local Retail & Clinics'],
  },
  {
    id: 'social-media-growth',
    number: '07',
    slug: 'social-media-growth',
    group: 'marketing',
    groupLabel: 'Marketing & Growth',
    title: 'Social Media Growth Services',
    tagline: 'Targeted Instagram, Facebook & YouTube audience expansion',
    summary:
      'Boost real followers, reach, and watch time across Instagram, Facebook, and YouTube.',
    cardBg: 'bg-[#E6F7F5]',
    cardBorder: 'border-[#99F6E4]',
    accentColor: '#0F766E',
    outcomeMetric: 'Organic + Reels',
    outcomeLabel: 'Reach & Engagement Lift',
    deliveryWindow: 'Flexible Activation',
    deliverables: [
      'Instagram Followers Growth',
      'Instagram Views & Reach',
      'Facebook Page Growth',
      'YouTube Subscribers Growth',
      'YouTube Views & Watch Time',
      'Reels & Shorts Promotion',
      'Engagement & Audience Growth',
    ],
    workflowPhases: [
      { phase: 'Niche Targeting', detail: 'Identify high-retention hashtags, topics, and viewer clusters.' },
      { phase: 'Reels & Shorts Push', detail: 'Amplify top-performing hooks across discovery feeds.' },
      { phase: 'YouTube Optimization', detail: 'CTR thumbnail testing, retention pacing & watch-time loops.' },
      { phase: 'Community Funnel', detail: 'Route engaged followers directly into DMs and offers.' },
    ],
    idealFor: ['Creators & Educators', 'YouTube Channels', 'Fast-Scaling D2C Brands'],
  },
  {
    id: 'business-consultation',
    number: '08',
    slug: 'business-consultation',
    group: 'consulting',
    groupLabel: 'Strategy & Collabs',
    title: 'Business Consultation',
    tagline: 'Startup strategy, digital transformation & scalable growth roadmaps',
    summary:
      'Startup strategy, digital transformation, and clear 90-day growth roadmaps.',
    cardBg: 'bg-[#EEF2FF]',
    cardBorder: 'border-[#C7D2FE]',
    accentColor: '#4338CA',
    outcomeMetric: '90-Day',
    outcomeLabel: 'Execution-Ready Blueprint',
    deliveryWindow: 'Flexible Kickoff',
    deliverables: [
      'Startup Consultation',
      'Business Development Strategy',
      'Business Growth Planning',
      'Digital Transformation Consultation',
      'Technology Consultation',
      'Business Process Optimization',
      'Market & Competitor Analysis',
    ],
    workflowPhases: [
      { phase: 'Deep Diagnostic', detail: 'Audit revenue leaks, unit economics, and manual workflows.' },
      { phase: 'Market & Competitor', detail: 'Benchmark positioning, pricing tiers, and acquisition gaps.' },
      { phase: 'Tech & AI Blueprint', detail: 'Architect systems that scale without bloated headcount.' },
      { phase: 'Quarterly Advisory', detail: 'Bi-weekly KPI reviews and hands-on execution check-ins.' },
    ],
    idealFor: ['Early-Stage Founders', 'Traditional Businesses Going Digital', 'Growing SMBs'],
  },
  {
    id: 'brand-collaboration-influencer',
    number: '09',
    slug: 'brand-collaboration-influencer',
    group: 'consulting',
    groupLabel: 'Strategy & Collabs',
    title: 'Brand Collaboration & Influencer Marketing',
    tagline: 'Creator partnerships, product launches & co-branded campaigns',
    summary:
      'Vetted creator partnerships, sponsored Reels, and co-branded launch campaigns.',
    cardBg: 'bg-[#ECFDF5]',
    cardBorder: 'border-[#D1FAE5]',
    accentColor: '#047857',
    outcomeMetric: 'Direct Ops',
    outcomeLabel: 'Vetted Creator Network',
    deliveryWindow: '5–10 Days Live',
    deliverables: [
      'Brand Partnerships',
      'Influencer Collaborations',
      'Creator Collaborations',
      'Product Promotions',
      'Brand Campaign Management',
      'Sponsored Content Campaigns',
      'Cross-Promotion Opportunities',
    ],
    workflowPhases: [
      { phase: 'Creator Matchmaking', detail: 'Filter creators by audience demographics and authentic engagement.' },
      { phase: 'Briefs & Contracting', detail: 'Structured campaign briefs, usage rights & deliverables.' },
      { phase: 'Campaign Execution', detail: 'Coordinate synchronized product drops and sponsored Reels.' },
      { phase: 'Attribution & Payouts', detail: 'Track promo codes, UTM conversions, and creator ROI.' },
    ],
    idealFor: ['E-Commerce & Beauty', 'Consumer Apps', 'Event & Lifestyle Launches'],
  },
  {
    id: 'custom-software-saas',
    number: '10',
    slug: 'custom-software-saas',
    group: 'development',
    groupLabel: 'Engineering & Apps',
    title: 'Custom Software & SaaS Solutions',
    tagline: 'Bespoke CRM software, admin dashboards & multi-tenant SaaS platforms',
    summary:
      'Custom CRMs, admin dashboards, and scalable multi-tenant SaaS built to spec.',
    cardBg: 'bg-[#F1F5F9]',
    cardBorder: 'border-[#CBD5E1]',
    accentColor: '#0F172A',
    outcomeMetric: '100%',
    outcomeLabel: 'Full IP & Code Ownership',
    deliveryWindow: '3–8 Weeks MVP',
    deliverables: [
      'Custom CRM Development',
      'Business Management Software',
      'SaaS Application Development',
      'Custom Admin Dashboards',
      'Industry-Specific Digital Platforms',
      'Software Integrations',
    ],
    workflowPhases: [
      { phase: 'Domain Modeling', detail: 'Database schemas, user roles, RBAC & security architecture.' },
      { phase: 'Core Platform Build', detail: 'Modular APIs, real-time dashboards & cloud deployment.' },
      { phase: 'Third-Party Sync', detail: 'Integrate billing, ERP, webhooks & external data sources.' },
      { phase: 'Scale & SLA Ops', detail: 'Automated tests, telemetry, and dedicated engineering support.' },
    ],
    idealFor: ['SaaS Founders', 'Operations-Heavy Enterprises', 'EdTech & FinTech Platforms'],
  },
];

export const DIGITAL_PRODUCTS: DigitalProductItem[] = [
  {
    id: 'crm',
    slug: 'crm',
    number: 'P1',
    name: 'Educational CRM',
    shortName: 'CRM',
    badgeLabel: 'Institute Management Platform',
    headline: 'Your Institute. From First Enquiry to Placement—in One Connected Workspace',
    description:
      'Built for IT training centres, coding academies, and placement-focused institutes—organize admissions pipelines, follow-ups, student fee ledgers, batches, LMS videos/materials, HR attendance, and employer placements together.',
    panelBg: 'bg-[#F4F0FF]',
    accentColor: '#6D28D9',
    primaryMetric: '21 Modules',
    primaryMetricLabel: 'Admissions, Fees, Batches, LMS & Placement Ops',
    deliveryWindow: 'Guided Onboarding Setup',
    idealFor: ['IT Training & Coding Academies', 'Placement-Focused Institutes', 'Multi-Role Institute Teams'],
    highlights: [
      'Admissions Kanban, Filters & Follow-Up Drawer',
      'Student Profiles, Fee Ledger, Dues & Receipts',
      'Batch Rosters, Attendance, Videos & 25 MB Resources',
      'Placement Pipeline, Openings, HR Contacts & Team Ops',
    ],
    modules: [
      { title: 'Admissions & Counsellor Pipeline', detail: 'Searchable table, card & Kanban views with follow-up notes, timeline, documents & admission links.' },
      { title: 'Students, Fees & LMS Resources', detail: 'Paid/pending/zero-paid ledgers, shifts, multi-trainer batches, video URLs, notes & registration codes.' },
      { title: 'Placements & Supporting Team Ops', detail: 'Hiring pipelines, openings, HR directories, staff attendance, department chat & role permissions.' },
    ],
  },
  {
    id: 'assessment',
    slug: 'scrnr',
    number: 'P2',
    name: 'Scrnr',
    shortName: 'Scrnr',
    badgeLabel: 'Assessment Platform',
    headline: 'Multi-section assessments across Coding (5 languages), SQL, Communication & Campus Drives',
    description:
      'Build sectioned exams, organize nested 15-format Question Banks with AI Studio drafting, run Java/Python/JS/C++/C coding & SQL schema labs, empower College TPOs & HODs, monitor policy proctoring, and export role-based scorecards.',
    panelBg: 'bg-[#EEF6FF]',
    accentColor: '#0284C7',
    primaryMetric: '15 Types',
    primaryMetricLabel: 'Coding, SQL, Communication, Proctoring & TPO Suite',
    deliveryWindow: 'Guided Onboarding Setup',
    idealFor: ['Recruiting & Talent Teams', 'College TPOs & HODs', 'Coding & Skill Academies'],
    highlights: [
      'Sectioned Exams + Pre-Publish Pool Checks',
      'Java, Python, JS, C++, C & Live SQL Sandbox',
      'Listening, Reading, Writing & Speaking Flow',
      'Mixed Branch/Year CSV Upload & Google/SAML/ATS',
    ],
    modules: [
      { title: '15-Format Bank & AI Studio', detail: 'Nested folders, passage Question Sets, image stems & prompt-to-draft AI generation.' },
      { title: 'Coding IDE & SQL Schema Runner', detail: 'Sample/hidden cases with partial scoring, live DB outputs & submitted code/query review.' },
      { title: 'TPO Drives, Proctoring & Scorecards', detail: 'Mixed CSV pre-checks, HOD test approvals, integrity timelines, PDF reports & SSO.' },
    ],
  },
  {
    id: 'seo-automation',
    slug: 'seo-automation',
    number: 'P3',
    name: 'SEO Automation',
    shortName: 'SEO',
    badgeLabel: 'AI SEO & Publishing',
    headline: 'Research keywords, draft structured articles & publish from one workspace',
    description:
      'Combine Keyword Planner, Keyword Gap, Domain Explorer, Writing Assistant, WordPress/Shopify/Webflow/Blogger/Headless API publishing, and Google Search Console + GA4 tracking.',
    panelBg: 'bg-[#EEF5FF]',
    accentColor: '#0066FF',
    primaryMetric: '2 Credits',
    primaryMetricLabel: 'Per Standard Article Generation',
    deliveryWindow: '63 Pages · 135 Routes',
    idealFor: ['Bloggers & Creators', 'Small Businesses', 'SEO Agencies'],
    highlights: [
      'Keyword Planner, Keyword Gap & Domain Explorer',
      'Article Generator (2 Credits) + Writing Assistant',
      'WordPress, Shopify, Webflow, Blogger & Headless API',
      'GSC + GA4 Telemetry, Opportunities & CTR Refresh',
    ],
    modules: [
      { title: 'Research & Strategy', detail: 'Seed demand via DataForSEO, competitor gap checks, backlink audit & SEO action plans.' },
      { title: 'Content & Autopilot', detail: 'Structured HTML drafts, Brand Voice, Content Autopilot & CSV Programmatic SEO.' },
      { title: 'Search Performance Loop', detail: 'Connected GSC/GA4 telemetry, position history, Low-CTR alerts & Content Refresh.' },
    ],
  },
  {
    id: 'travel',
    slug: 'travel',
    number: 'P4',
    name: 'YatraSathi',
    shortName: 'YatraSathi',
    badgeLabel: 'Travel & Tourism SaaS',
    headline: 'Travel experiences, bookings and business operations—all connected',
    description:
      'YatraSathi combines traveller destination discovery and trip planning with YatraSathi Business SaaS for managing experience listings, slots, online + counter bookings, digital tickets, and visitor entry.',
    panelBg: 'bg-[#E0F2FE]',
    accentColor: '#0284C7',
    primaryMetric: 'B2C + B2B',
    primaryMetricLabel: 'Traveller Discovery & Operator SaaS',
    deliveryWindow: 'Attractions · Safaris · Tours',
    idealFor: ['Tourist Attractions & Heritage', 'Safari & Nature Parks', 'Adventure & Guided Tours'],
    highlights: [
      'Experience Listings, Slots & Shared Capacity',
      'Unified Online & Counter Bookings Ledger',
      'Digital Tickets & Gate QR Validation (Preview)',
      'Staff Permissions, Refunds & Settlement Reports',
    ],
    modules: [
      { title: 'YatraSathi Travel', detail: 'City discovery, pre-visit guidance, group planning & digital ticket passes.' },
      { title: 'YatraSathi Business SaaS', detail: 'Slots & capacity, unified online + counter sales, staff roles & settlement views.' },
      { title: 'App -> Dashboard -> QR Sync', detail: 'Connected booking capacity updates & authorised gate check-in flow.' },
    ],
  },
  {
    id: 'eduverb',
    slug: 'eduverb',
    number: 'P5',
    name: 'EduVerb',
    shortName: 'EduVerb',
    badgeLabel: '1:1 Coding for Kids',
    headline: 'Personalised live 1:1 coding & technology classes—think, design, code, debug & build',
    description:
      'Live 1:1 mentorship helping children and young learners build logical thinking and projects across 13 programmes & 5 pathways—from Scratch & Python to MERN & AI Agent Development.',
    panelBg: 'bg-[#ECFDF5]',
    accentColor: '#047857',
    primaryMetric: '1:1 Live',
    primaryMetricLabel: '13 Coding Programmes · 5 Pathways',
    deliveryWindow: 'PTM Every 10 Sessions',
    idealFor: ['Children & Young Learners', 'Parents Seeking 1:1 Mentorship', 'Beginner to AI Agent Tracks'],
    highlights: [
      '13 Programmes Across 5 Learning Pathways',
      'Think → Design → Code → Debug → Build Method',
      'PDF Notes, Homework & GitHub Repo (Applicable)',
      '10% First-Month Scholarship Enquiry on Assessment',
    ],
    modules: [
      { title: '13-Programme Curriculum', detail: 'From Scratch (20) & Python (40) to MERN (120) & AI Agent Dev (30), with 4 Proposed tracks.' },
      { title: '5-Question Pathway Finder', detail: 'Match learners cleanly across Young Innovators, Core CS, Web, AI & Agentic AI.' },
      { title: '1:1 Mentorship & Parent PTMs', detail: 'Parent-teacher check-ins after every 10 completed sessions + EduVerb completion certificate.' },
    ],
  },
];

export type ClientCategoryFilter = 'all' | 'edtech' | 'business' | 'lifestyle';

export interface ClientPortfolioItem {
  id: string;
  slug: string;
  category: Exclude<ClientCategoryFilter, 'all'>;
  name: string;
  industry: string;
  domainLabel: string;
  liveUrl?: string;
  previewImage?: string;
  featuredInMenu?: boolean;
  comingSoon?: boolean;
  tagline: string;
  description: string;
  accentColor: string;
  panelBg: string;
  outcomeMetric: string;
  outcomeLabel: string;
  deliverables: string[];
}

export const CLIENT_PORTFOLIO: ClientPortfolioItem[] = [
  {
    id: 'eduverb',
    slug: 'eduverb',
    category: 'edtech',
    name: 'EduVerb',
    industry: 'EdTech & Coding for Kids',
    domainLabel: 'eduverb.in',
    liveUrl: 'https://www.eduverb.in',
    previewImage: '/assets/clients/eduverb.jpg',
    featuredInMenu: true,
    tagline: 'Raising Thinkers. Building Creators — 1:1 Kids Tech Education',
    description:
      'Personalised 1:1 technology & coding education platform empowering kids with interactive curriculum, mentor sessions, and creative project portfolios.',
    accentColor: '#047857',
    panelBg: 'bg-[#ECFDF5]',
    outcomeMetric: '1:1 Live',
    outcomeLabel: 'EdTech Platform Live',
    deliverables: ['Custom Web Platform', '1:1 Learning Flows', 'SEO & Conversion UX', 'Vercel Edge Launch'],
  },
  {
    id: 'yeda',
    slug: 'yeda',
    category: 'business',
    name: 'YEDA India',
    industry: 'Business Directory & Promotion',
    domainLabel: 'yeda.co.in',
    liveUrl: 'https://yeda.co.in',
    previewImage: '/assets/clients/yeda.jpg',
    featuredInMenu: true,
    tagline: 'Pan-India Business Promotion & Directory Platform',
    description:
      'Pan-India business discovery portal across 100+ service categories with city auto-detection, SEO-powered listings, and instant business registration.',
    accentColor: '#EA580C',
    panelBg: 'bg-[#FFF5EB]',
    outcomeMetric: '100+ Cats',
    outcomeLabel: 'SEO Directory Live',
    deliverables: ['Directory Architecture', 'City & Category Search', 'SEO Promotion Engine', 'Free Listing Portal'],
  },
  {
    id: 'advanto',
    slug: 'advanto',
    category: 'edtech',
    name: 'Advanto Infotech',
    industry: 'Gen-AI & IT Training',
    domainLabel: 'advantoinfotech.com',
    liveUrl: 'https://advantoinfotech.com',
    previewImage: '/assets/clients/advanto.jpg',
    featuredInMenu: true,
    tagline: 'No.1 Software Training Institute Integrated with Gen-AI',
    description:
      'High-converting training & placement portal in Pune showcasing Java Full Stack, Testing, Python & Data Science programs with placement stats and WhatsApp lead sync.',
    accentColor: '#0369A1',
    panelBg: 'bg-[#E0F2FE]',
    outcomeMetric: '600+ Hiring',
    outcomeLabel: 'EdTech Portal Live',
    deliverables: ['Course Showcase UI', 'WhatsApp Lead Bot', 'Placement Telemetry', 'Conversion Funnels'],
  },
  {
    id: 'saitechflow',
    slug: 'saitechflow',
    category: 'business',
    name: 'SaitechFlow Instruments',
    industry: 'Industrial Engineering',
    domainLabel: 'saitechflow.in',
    liveUrl: 'https://saitechflow.in',
    previewImage: '/assets/clients/saitechflow.jpg',
    featuredInMenu: true,
    tagline: 'Precision Electromagnetic, Diesel & Digital Flow Meters',
    description:
      'B2B industrial catalog and inquiry engine for Pune-based flow measurement manufacturer serving water treatment, pharma, chemical, and steel sectors.',
    accentColor: '#C2410C',
    panelBg: 'bg-[#FFEDD5]',
    outcomeMetric: 'B2B Industrial',
    outcomeLabel: 'Product Catalog Live',
    deliverables: ['B2B Product Catalog', 'RFQ & WhatsApp Sync', 'Technical Spec Pages', 'Industrial SEO'],
  },
  {
    id: 'smartoqr',
    slug: 'smartoqr',
    category: 'business',
    name: 'SmartO QR',
    industry: 'Smart Mobility & QR SaaS',
    domainLabel: 'smartoqr.in',
    liveUrl: 'https://smartoqr.in',
    previewImage: '/assets/clients/smartoqr.jpg',
    featuredInMenu: true,
    tagline: 'One Scan. One Connection — Smart Vehicle QR Identity Platform',
    description:
      'Modern vehicle QR safety and citizen communication platform enabling instant masked contact, wrong-parking alerts, and emergency SOS workflows.',
    accentColor: '#0284C7',
    panelBg: 'bg-[#EEF6FF]',
    outcomeMetric: 'Smart QR',
    outcomeLabel: 'SaaS Platform Live',
    deliverables: ['Dark SaaS UI/UX', 'QR Scan Workflows', 'Emergency Alert Flows', 'Mobile Responsive'],
  },
  {
    id: 'beautify',
    slug: 'beautify',
    category: 'lifestyle',
    name: 'Beautify Salon & Academy',
    industry: 'Beauty Salon & Academy',
    domainLabel: 'beautifysalonacademy.com',
    liveUrl: 'https://www.beautifysalonacademy.com',
    previewImage: '/assets/clients/beautify.jpg',
    featuredInMenu: true,
    tagline: 'Makeup Story by Gudiya — Luxury Salon & Academy in Bodhgaya',
    description:
      'Editorial luxury bridal salon and professional makeup academy website with service showcase, academy enrollment, gallery, and direct booking inquiries.',
    accentColor: '#9F1239',
    panelBg: 'bg-[#FFF1F5]',
    outcomeMetric: 'Luxury Brand',
    outcomeLabel: 'Salon & Academy Live',
    deliverables: ['Luxury Brand Design', 'Academy Admissions', 'Gallery & Blog', 'Lead Capture'],
  },
  {
    id: 'yatrasathi',
    slug: 'yatrasathi',
    category: 'lifestyle',
    name: 'YatraSathi',
    industry: 'AI Travel & Tourism',
    domainLabel: 'yatrasathi-web.vercel.app',
    liveUrl: 'https://yatrasathi-web.vercel.app',
    previewImage: '/assets/clients/yatrasathi.jpg',
    featuredInMenu: true,
    tagline: 'AI-Powered Travel Companion for Heritage, Tickets & Trip Planning',
    description:
      'Discover heritage destinations, temples, parks, and hidden gems—complete with AI itinerary recommendations, bilingual toggle, and instant QR ticket booking.',
    accentColor: '#6D28D9',
    panelBg: 'bg-[#F4F0FF]',
    outcomeMetric: 'AI Travel',
    outcomeLabel: 'Travel Super-App Live',
    deliverables: ['AI Travel Companion', 'Ticket Booking Flow', 'Bilingual Support', 'Destination Explorer'],
  },
  {
    id: 'enrc-packers',
    slug: 'enrc-packers',
    category: 'business',
    name: 'ENRC Packers & Movers',
    industry: 'Logistics & Relocation',
    domainLabel: 'enrcpackers.com',
    liveUrl: 'https://www.enrcpackers.com',
    previewImage: '/assets/clients/enrc-packers.jpg',
    featuredInMenu: true,
    tagline: 'Pan-India Household, Office & Vehicle Relocation Platform',
    description:
      'Trusted relocation portal built for ENRC featuring an instant moving quote calculator, city-to-city route pages, and WhatsApp estimate integration.',
    accentColor: '#DC2626',
    panelBg: 'bg-[#FEF2F2]',
    outcomeMetric: 'Pan-India',
    outcomeLabel: 'Quote Calculator Live',
    deliverables: ['Instant Quote Engine', 'Route & City SEO', 'WhatsApp Estimates', 'Corporate Portal'],
  },
  {
    id: 'techsid',
    slug: 'techsid',
    category: 'business',
    name: 'TechSid Solutions',
    industry: 'CAD, BIM & Structural Engineering',
    domainLabel: 'techsidsolutions.com',
    liveUrl: 'https://techsidsolutions.com/',
    previewImage: '/assets/clients/techsid.jpg',
    tagline: 'Engineering Precision — Global CAD Drafting, BIM & Structural Support',
    description:
      'Global engineering solutions platform delivering CAD drafting, BIM coordination, structural detailing, and civil design support for architecture and engineering firms worldwide.',
    accentColor: '#0284C7',
    panelBg: 'bg-[#EEF6FF]',
    outcomeMetric: 'Global BIM',
    outcomeLabel: 'Engineering Portal Live',
    deliverables: ['Dark Engineering UI', 'Service Architecture', 'Global Quote Flow', 'Responsive Build'],
  },
  {
    id: 'iqscope',
    slug: 'iqscope',
    category: 'business',
    name: 'IQScope',
    industry: 'Software & AI Development',
    domainLabel: 'iqscope.co.in',
    liveUrl: 'https://www.iqscope.co.in/',
    previewImage: '/assets/clients/iqscope.jpg',
    tagline: 'We Build Digital Products That Scale — Web, Mobile & AI Platforms',
    description:
      'Premium software development platform showcasing web apps, mobile apps, AI systems, and enterprise engineering solutions for global startups and enterprises.',
    accentColor: '#6D28D9',
    panelBg: 'bg-[#F4F0FF]',
    outcomeMetric: '100+ Clients',
    outcomeLabel: 'Software Agency Live',
    deliverables: ['SaaS Agency UI', 'Interactive Dashboard', 'Product Showcases', 'Lead Capture'],
  },
  {
    id: 'veriqengineering',
    slug: 'veriqengineering',
    category: 'business',
    name: 'VeriQ Engineering',
    industry: 'Automotive QA & Inspection',
    domainLabel: 'veriqengineering.com',
    liveUrl: 'https://veriqengineering.com/',
    previewImage: '/assets/clients/veriqengineering.jpg',
    tagline: 'Third Party Inspection Services & Automotive Quality Control',
    description:
      'Industrial quality assurance platform across India offering resident QA engineering, third-party inspections, containment firewalls, and manufacturing quality control.',
    accentColor: '#0F766E',
    panelBg: 'bg-[#E6F7F5]',
    outcomeMetric: 'Pan-India QA',
    outcomeLabel: 'Industrial QA Live',
    deliverables: ['Corporate Website', 'QA Service Matrix', 'Industry Pages', 'WhatsApp Lead Sync'],
  },
  {
    id: 'correctdisplaysystems',
    slug: 'correctdisplaysystems',
    category: 'business',
    name: 'Correct Display Systems',
    industry: 'Modular Furniture & Interiors',
    domainLabel: 'correctdisplaysystems.com',
    liveUrl: 'https://correctdisplaysystems.com/',
    previewImage: '/assets/clients/correctdisplay.jpg',
    tagline: 'Modular Workspace Furniture & Turnkey Commercial Interior Solutions',
    description:
      "Pune's leading modular furniture manufacturer and turnkey commercial interior solutions provider delivering customized workspace and office setups.",
    accentColor: '#92400E',
    panelBg: 'bg-[#FEF3C7]',
    outcomeMetric: 'Turnkey Interiors',
    outcomeLabel: 'Commercial Catalog Live',
    deliverables: ['Product Catalog UI', 'Quote & Cart Flow', 'Commercial Showcases', 'SEO Setup'],
  },
  {
    id: 'jsrlandbase',
    slug: 'jsrlandbase',
    category: 'business',
    name: 'JSR Landbase LLP',
    industry: 'Real Estate & Advisory',
    domainLabel: 'jsrlandbase.in',
    liveUrl: 'https://jsrlandbase.in/',
    previewImage: '/assets/clients/jsrlandbase.jpg',
    tagline: 'Real Estate | Real Trust | Real Value — Residential & Commercial',
    description:
      'Luxury residential and commercial real estate advisory portal offering transparent property guidance, curated listings, and WhatsApp site-visit booking.',
    accentColor: '#B45309',
    panelBg: 'bg-[#FFFBEB]',
    outcomeMetric: 'Real Estate',
    outcomeLabel: 'Property Portal Live',
    deliverables: ['Property Showcase', 'Commercial & Residential', 'WhatsApp Enquiry', 'Responsive Design'],
  },
  {
    id: 'little-bite',
    slug: 'little-bite',
    category: 'lifestyle',
    name: 'Little Bite Delivery',
    industry: 'Food & Quick Commerce',
    domainLabel: 'Coming Soon · In Development',
    comingSoon: true,
    tagline: 'Good Food, At Your Door — Online Ordering Web App (In Progress)',
    description:
      'Upcoming food ordering and delivery web platform currently in final staging before public launch.',
    accentColor: '#EA580C',
    panelBg: 'bg-[#FFF5EB]',
    outcomeMetric: 'Coming Soon',
    outcomeLabel: 'In Development',
    deliverables: ['Menu & Cart UI', 'Address Lookup', 'Order Checkout Flow'],
  },
  {
    id: 'photobooth',
    slug: 'photobooth',
    category: 'lifestyle',
    name: 'Photobooth',
    industry: 'Events & Rental Commerce',
    domainLabel: 'Coming Soon · In Development',
    comingSoon: true,
    tagline: 'Interactive Event Photobooth Booking Platform (In Progress)',
    description:
      'Upcoming event photobooth booking and customization platform currently under development before public release.',
    accentColor: '#9333EA',
    panelBg: 'bg-[#FAF5FF]',
    outcomeMetric: 'Coming Soon',
    outcomeLabel: 'In Development',
    deliverables: ['Rental Storefront', 'Strip Designer UX', 'Checkout Flow'],
  },
  {
    id: 'dibacouture',
    slug: 'dibacouture',
    category: 'lifestyle',
    name: 'Diba Couture',
    industry: 'Luxury Fashion & Apparel',
    domainLabel: 'Coming Soon · dibacouture.com',
    comingSoon: true,
    tagline: 'Bespoke Designer Couture & Luxury Ethnic Fashion Storefront',
    description:
      'Custom designer apparel and couture e-commerce storefront currently undergoing scheduled maintenance.',
    accentColor: '#BE185D',
    panelBg: 'bg-[#FDF2F8]',
    outcomeMetric: 'Coming Soon',
    outcomeLabel: 'Maintenance Upgrade',
    deliverables: ['Fashion E-Commerce', 'Lookbook Galleries', 'Custom Sizing Flow', 'Brand Identity'],
  },
  {
    id: 'glitterglow',
    slug: 'glitterglow',
    category: 'lifestyle',
    name: 'Glitter & Glow',
    industry: 'Beauty & Lifestyle Brand',
    domainLabel: 'Coming Soon · Glitterglow.com',
    comingSoon: true,
    tagline: 'Cosmetics, Skincare & Lifestyle E-Commerce Experience',
    description:
      'Beauty and skincare brand storefront crafted with visual product storytelling and social commerce hooks.',
    accentColor: '#DB2777',
    panelBg: 'bg-[#FCE7F3]',
    outcomeMetric: 'Coming Soon',
    outcomeLabel: 'Launching Soon',
    deliverables: ['D2C Storefront', 'Collection Pages', 'Instagram Funnel', 'Checkout Flow'],
  },
  {
    id: 'vigtismemeant',
    slug: 'vigtismemeant',
    category: 'business',
    name: 'Vigtis',
    industry: 'Digital Brand & Services',
    domainLabel: 'Coming Soon · vigtismemeant.com',
    comingSoon: true,
    tagline: 'Custom Digital Presence & Brand Showcase Platform',
    description:
      'Bespoke brand website engineered with modern layout architecture and conversion-focused lead capture.',
    accentColor: '#4338CA',
    panelBg: 'bg-[#EEF2FF]',
    outcomeMetric: 'Coming Soon',
    outcomeLabel: 'Launching Soon',
    deliverables: ['Custom UI/UX', 'Brand Storytelling', 'Lead Capture', 'Responsive Build'],
  },
  {
    id: 'chefguest',
    slug: 'chefguest',
    category: 'lifestyle',
    name: 'ChefGuest',
    industry: 'Hospitality & Events',
    domainLabel: 'Coming Soon · Private Portal',
    comingSoon: true,
    tagline: 'Curated Private Chef & Hospitality Booking Platform',
    description:
      'Custom digital hospitality platform built for seamless private chef discovery and event menu coordination.',
    accentColor: '#BE185D',
    panelBg: 'bg-[#FDF2F8]',
    outcomeMetric: 'Coming Soon',
    outcomeLabel: 'Launching Soon',
    deliverables: ['Custom Web App', 'Booking & Menu Flows', 'Admin Operations', 'Cloud Deployment'],
  },
];



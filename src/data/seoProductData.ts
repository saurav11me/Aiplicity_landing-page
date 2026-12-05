export interface SeoCapabilityItem {
  number: string;
  title: string;
  category: 'research' | 'creation' | 'publishing' | 'optimization';
  badge: string;
  dependency?: string;
  summary: string;
  points: string[];
}

export interface SeoIntegrationItem {
  id: string;
  name: string;
  tag: string;
  accent: string;
  surface: string;
  detail: string;
  capabilities: string[];
  setupNote: string;
}

export interface SeoBillingPlan {
  id: 'starter' | 'pro' | 'agency';
  name: string;
  badge?: string;
  priceInrMonthly: number;
  priceUsdMonthly: number;
  creditsPerMonth: number;
  standardArticles: number;
  idealFor: string;
  features: string[];
}

export const SEO_ARTICLE_CREDIT_COST = 2;

export const SEO_BILLING_PLANS: SeoBillingPlan[] = [
  {
    id: 'starter',
    name: 'Starter',
    priceInrMonthly: 1499,
    priceUsdMonthly: 19,
    creditsPerMonth: 30,
    standardArticles: 15,
    idealFor: 'Solo bloggers, creators & single-site founders starting consistent publishing',
    features: [
      '30 monthly credits (up to 15 standard articles @ 2 credits each)',
      'Keyword Planner, Writing Assistant & Single-Page Site Audit',
      'Draft saving, clean HTML copy & manual export without CMS',
      'Connect WordPress, Shopify, Webflow, Blogger or Custom API',
    ],
  },
  {
    id: 'pro',
    name: 'Small Business',
    badge: 'Most Popular',
    priceInrMonthly: 2999,
    priceUsdMonthly: 39,
    creditsPerMonth: 80,
    standardArticles: 40,
    idealFor: 'Growing businesses & SaaS brands scaling SEO research, drafts & search refreshes',
    features: [
      '80 monthly credits (up to 40 standard articles @ 2 credits each)',
      'Keyword Gap, Domain Explorer, Content Autopilot & Programmatic SEO',
      'Google Search Console & GA4 telemetry + Rank Snapshot History',
      'SEO Opportunities, CTR Optimizer, Local SEO & Brand Voice profiles',
    ],
  },
  {
    id: 'agency',
    name: 'Agency',
    badge: 'Multi-Website',
    priceInrMonthly: 4999,
    priceUsdMonthly: 59,
    creditsPerMonth: 150,
    standardArticles: 75,
    idealFor: 'Agencies & content teams managing multiple client properties & headless routes',
    features: [
      '150 monthly credits (up to 75 standard articles @ 2 credits each)',
      'Manage multiple client websites, Brand Voices & Author profiles',
      'Backlink Gap/Audit, Content Refresh workflows & Shopify optimization',
      'Headless REST Pull & Publish API (x-aiplicity-api-key) for custom sites',
    ],
  },
];

export const SEO_DURATION_OPTIONS = [
  { months: 1 as const, label: 'Monthly', discount: 0 },
  { months: 3 as const, label: '3 Months', discount: 0.1 },
  { months: 6 as const, label: '6 Months', discount: 0.2 },
  { months: 12 as const, label: 'Annual', discount: 0.3 },
];

export interface SeoWalkthroughStage {
  step: string;
  shortTitle: string;
  title: string;
  subtitle: string;
  detail: string;
  highlights: string[];
}

export const SEO_WALKTHROUGH_STAGES: SeoWalkthroughStage[] = [
  {
    step: '01',
    shortTitle: 'Add Website',
    title: 'Connect Website or Start With a Clean Workspace',
    subtitle: 'Multi-Site Context · Optional CMS Connection',
    detail:
      'Add one or multiple websites with brand voice, target niche, and author context. You do not have to connect a CMS on day one—teams can start immediately inside the manual writing & export workspace.',
    highlights: [
      'Manage multiple domains from a unified workspace switcher',
      'Configure Brand Voice, author profiles & target audience rules',
      'Start writing without CMS tokens via Draft Library & HTML export',
    ],
  },
  {
    step: '02',
    shortTitle: 'Keyword Research',
    title: 'Find Demand With Planner, Gap & Domain Explorer',
    subtitle: 'Volume · Difficulty · CPC · Intent · CSV Export',
    detail:
      'Turn a seed topic into prioritized keyword opportunities filtered by country and language. Compare your domain against competitors in Keyword Gap, inspect Domain Explorer rankings, and map an AI-assisted SEO Strategy.',
    highlights: [
      'Seed keyword suggestions, volume, difficulty, CPC & intent (via DataForSEO)',
      'Competitor missing keyword discovery & Backlink Gap / Audit checks',
      'Build structured topic action plans in SEO Strategy Builder',
    ],
  },
  {
    step: '03',
    shortTitle: 'Generate & Edit',
    title: 'Generate Structured Articles & Refine Before Publish',
    subtitle: '2 Credits per Standard Article · Writing Assistant',
    detail:
      'Generate full HTML-ready articles with meta description, headings, FAQ/summary blocks, internal link suggestions, and external references. Review readability, heading hierarchy, and keyword usage inside Writing Assistant before publishing.',
    highlights: [
      'Structured article + meta description generation saved straight to Drafts',
      'Real-time Writing Assistant checks for readability, H1-H3 & keyword density',
      'Topic queues via Content Autopilot & bulk rows via Programmatic SEO',
    ],
  },
  {
    step: '04',
    shortTitle: 'Publish / Export',
    title: 'Ship to WordPress, Shopify, Webflow, Blogger or Custom API',
    subtitle: 'CMS Integrations · Headless Webhook · Clean HTML',
    detail:
      'Publish approved posts directly to connected CMS platforms with categories, media, and Yoast/Rank Math meta fields—or pull pending posts from custom Next.js/React/Node sites via authenticated Headless API.',
    highlights: [
      'WordPress App Password sync with Yoast & Rank Math SEO fields',
      'Shopify blogs, Webflow CMS collections & Google OAuth Blogger paths',
      'Headless /api/v1/publish/headless endpoint or one-click HTML copy/download',
    ],
  },
  {
    step: '05',
    shortTitle: 'Measure & Improve',
    title: 'Track GSC/GA4 Signals & Trigger CTR / Content Refresh',
    subtitle: 'Observed & Heuristic Signals · Iterative Growth Loop',
    detail:
      'Connect Google Search Console and GA4 to view traffic, queries, and position history. Spot low CTR, ranking declines, missing metadata, or failed jobs inside SEO Opportunities, then test CTR title variants or refresh articles.',
    highlights: [
      'GSC & GA4 property dashboards + stored average-position snapshots',
      'Actionable Low-CTR, Striking Distance & Ranking Decline opportunity alerts',
      'AI title/meta variant testing & Content Refresh regeneration workflows',
    ],
  },
];

export const SEO_SIX_PILLARS: {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  bullets: string[];
  dependency?: string;
}[] = [
  {
    id: 'keyword-research',
    eyebrow: '01 · Research Suite',
    title: 'Keyword Research & Gap Discovery',
    description:
      'Inspect search volume, keyword difficulty, CPC, and search intent with country/language filters, competitor gap comparisons, Domain Explorer pages, and CSV exports.',
    dependency: 'Requires DataForSEO connection',
    bullets: [
      'Keyword Planner seed expansion + CSV export',
      'Competitor Keyword Gap & Domain Explorer rankings',
      'Backlink Gap & referring domain audit checks',
    ],
  },
  {
    id: 'ai-articles',
    eyebrow: '02 · Creation Engine',
    title: 'Structured AI Articles & Bulk Workflows',
    description:
      'Convert topics, brand voice settings, and keyword targets into structured articles, meta descriptions, FAQ blocks, and saved drafts at 2 credits per standard generation.',
    bullets: [
      'Structured headings, meta description, schema & FAQ/summary blocks',
      'Internal link suggestions, external citations & optional AI cover image',
      'Content Autopilot schedules & CSV-driven Programmatic SEO',
    ],
  },
  {
    id: 'writing-assistant',
    eyebrow: '03 · Editorial Control',
    title: 'Writing Assistant & Articles Library',
    description:
      'Audit existing or generated copy before it goes live. Inspect readability scores, H1-H3 hierarchy, keyword placement, HTML preview, copy, and download.',
    bullets: [
      'Readability, heading tree & focus keyword usage feedback',
      'Brand Voice tuning, author attribution & translation workflows',
      'Draft/published status filtering, live preview & clean HTML export',
    ],
  },
  {
    id: 'publishing',
    eyebrow: '04 · Multi-Channel Shipping',
    title: 'CMS Publishing & Headless API',
    description:
      'Push articles directly to connected blogs or retrieve pending drafts on custom sites without rebuilding your publishing stack.',
    bullets: [
      'WordPress App Password + categories, media & Yoast/Rank Math fields',
      'Shopify blog publishing, Webflow CMS items & Blogger OAuth',
      'Custom Website API (/api/v1/publish/headless) + manual HTML export',
    ],
  },
  {
    id: 'page-audit',
    eyebrow: '05 · Technical Check',
    title: 'Single-Page Site Audit & On-Page Checks',
    description:
      'Scan any supplied URL for core on-page health across metadata tags, heading hierarchy, canonical setup, directives, language attributes, and image alt coverage.',
    bullets: [
      'Title tag, meta description & canonical tag presence checks',
      'H1-H3 heading structure & missing image alt text detection',
      'Robots meta, page language & AI-search content readiness signals',
    ],
  },
  {
    id: 'search-performance',
    eyebrow: '06 · Feedback Loop',
    title: 'Search Performance, Opportunities & Refresh',
    description:
      'Pull connected Google Search Console and GA4 metrics into one workspace to monitor position snapshots, spot low-CTR pages, and refresh declining content.',
    dependency: 'Requires GSC & GA4 connection',
    bullets: [
      'GSC clicks, impressions & GA4 traffic inside your dashboard',
      'Position snapshot history in Rank Tracker',
      'CTR Optimizer variants & Content Refresh workflows',
    ],
  },
];

export const SEO_ALL_CAPABILITIES: SeoCapabilityItem[] = [
  {
    number: '01',
    title: 'Website Workspace',
    category: 'publishing',
    badge: 'Multi-Site Hub',
    summary: 'Manage multiple websites from one dashboard—or start writing and exporting without connecting any CMS first.',
    points: [
      'Separate workspace settings per website domain',
      'Start immediately in writing & export mode before CMS linking',
      'Brand Voice and Author profiles saved at workspace level',
    ],
  },
  {
    number: '02',
    title: 'Keyword Planner',
    category: 'research',
    badge: 'DataForSEO Powered',
    dependency: 'Requires DataForSEO connection',
    summary: 'Discover seed keyword suggestions with search volume, difficulty, CPC, and intent—filtered by country and language.',
    points: [
      'Country & language localized demand lookups',
      'Search volume, difficulty score, CPC & search intent columns',
      'One-click CSV export or send directly into Article Generation',
    ],
  },
  {
    number: '03',
    title: 'Keyword Gap',
    category: 'research',
    badge: 'Competitor Diff',
    summary: 'Compare your website domain against competitor URLs to surface keywords they rank for that your site misses.',
    points: [
      'Domain vs competitor keyword overlap and missing terms',
      'Prioritize commercial or informational terms ready for new drafts',
      'Feed discovered gap terms straight into SEO Strategy & drafts',
    ],
  },
  {
    number: '04',
    title: 'Domain Explorer',
    category: 'research',
    badge: 'Domain Snapshot',
    summary: 'Inspect a domain’s ranked keywords, ranking pages, and backlink summary inside the research console.',
    points: [
      'Ranked keyword footprint & top visible page URLs',
      'Backlink overview and authority reference summary',
      'Evaluate niche competitors before planning topic clusters',
    ],
  },
  {
    number: '05',
    title: 'Backlink Gap & Audit',
    category: 'research',
    badge: 'Link Intelligence',
    dependency: 'Requires provider connection',
    summary: 'Analyze existing backlinks pointing to your property and discover referring domains linking to competitors.',
    points: [
      'Compare competitor referring domains vs your backlink profile',
      'Review backlink anchor & referring domain audit signals',
      'Identify link prospects while monitoring link quality',
    ],
  },
  {
    number: '06',
    title: 'SEO Strategy Builder',
    category: 'research',
    badge: 'Action Plan',
    summary: 'Turn keyword, domain, and opportunity research into a structured AI-assisted SEO action roadmap.',
    points: [
      'Organize research priorities into actionable topic targets',
      'Align content production order across your workspace queue',
      'Pair search intent targets with internal linking goals',
    ],
  },
  {
    number: '07',
    title: 'Article Generation',
    category: 'creation',
    badge: '2 Credits / Article',
    summary: 'Generate structured articles with meta descriptions using your topic, keyword, and workspace brand context.',
    points: [
      'Costs 2 credits per standard article generation (billing aligned)',
      'Includes meta description, FAQ/summary blocks, schema & references',
      'Save directly as Draft inside Articles Library for human editing',
    ],
  },
  {
    number: '08',
    title: 'Writing Assistant',
    category: 'creation',
    badge: 'Pre-Publish QA',
    summary: 'Check any draft or pasted copy for readability, heading hierarchy, keyword usage, and targeted improvements.',
    points: [
      'Evaluate H1-H3 structure & topic keyword placement',
      'Spot dense paragraphs with readability score guidance',
      'Refine Brand Voice alignment before CMS push',
    ],
  },
  {
    number: '09',
    title: 'Articles Library',
    category: 'publishing',
    badge: 'Drafts & Exports',
    summary: 'View draft and published articles in one library with live preview, clean HTML copy, and download controls.',
    points: [
      'Switch between Draft and Published article states',
      'Inspect rendered HTML preview & metadata fields cleanly',
      'Copy formatted HTML or download drafts for manual publishing',
    ],
  },
  {
    number: '10',
    title: 'Content Autopilot',
    category: 'creation',
    badge: 'Scheduled Queue',
    summary: 'Queue topics ahead of time and run background generation or publishing pipelines across configured websites.',
    points: [
      'Maintain topic backlogs across websites and pipelines',
      'Trigger scheduled background generation & publishing jobs',
      'Monitor job completion or failures directly in SEO Opportunities',
    ],
  },
  {
    number: '11',
    title: 'Programmatic SEO',
    category: 'creation',
    badge: 'CSV / Structured Bulk',
    summary: 'Generate multiple structured location, comparison, or service pages from CSV sheets or structured data inputs.',
    points: [
      'Upload CSV rows or structured field templates per campaign',
      'Generate localized or attribute-driven drafts cleanly',
      'Pair cleanly with Local SEO and internal link mapping',
    ],
  },
  {
    number: '12',
    title: 'Site Audit (Single URL)',
    category: 'optimization',
    badge: 'On-Page Checks',
    summary: 'Check a supplied web page for title tag, meta description, H1-H3 hierarchy, canonical, robots, language & image alt attributes.',
    points: [
      'Title & meta description length and presence validation',
      'H1-H3 structure, canonical URL & robots directive inspection',
      'Page language attribute + missing image alt checks + Image SEO',
    ],
  },
  {
    number: '13',
    title: 'Search Performance',
    category: 'optimization',
    badge: 'GSC + GA4 Sync',
    dependency: 'Requires GSC & GA4 connection',
    summary: 'Bring connected Google Search Console and Google Analytics 4 telemetry into your Aiplicity SEO dashboard.',
    points: [
      'Track impressions, clicks, CTR & organic page sessions',
      'Filter performance per connected website workspace',
      'Connect performance drops directly to Content Refresh triggers',
    ],
  },
  {
    number: '14',
    title: 'Rank Tracker',
    category: 'optimization',
    badge: 'Snapshot History',
    summary: 'Store historical average-position snapshots from connected Search Console data to review ranking direction over time.',
    points: [
      'Record timestamped keyword average-position snapshots',
      'Compare earlier vs latest observed SERP positions cleanly',
      'Feed rank declines into prioritized SEO Opportunities',
    ],
  },
  {
    number: '15',
    title: 'SEO Opportunities',
    category: 'optimization',
    badge: 'Signal Queue',
    summary: 'Surface actionable workspace tasks across Low CTR, Ranking Decline, Striking Distance, Missing Metadata & Failed Jobs.',
    points: [
      'Labels signals transparently as Observed vs Heuristic',
      'Detects pages with high impressions but low click-through rate',
      'Links straight to CTR Optimizer or Content Refresh flows',
    ],
  },
  {
    number: '16',
    title: 'CTR Optimizer',
    category: 'optimization',
    badge: 'Title & Meta Variants',
    summary: 'Generate stronger meta title and description variants grounded in existing page copy and Search Console metrics.',
    points: [
      'Compare current title/meta against suggested higher-clarity variants',
      'Prioritize URLs sitting in positions 4-15 (Striking Distance)',
      'Apply refined metadata updates cleanly before republishing',
    ],
  },
  {
    number: '17',
    title: 'Content Refresh & Add-Ons',
    category: 'optimization',
    badge: 'Local · Shopify · Translate',
    summary: 'Regenerate outdated drafts alongside Brand Voice, Local SEO, Shopify optimization, Translation, Schema & AI Cover Images.',
    points: [
      'Refresh declining pages while retaining core URL intent',
      'Generate FAQ/summary blocks, structured schema & internal links',
      'Optional Hugging Face / AI image cover, Image SEO & multi-language translation',
    ],
  },
];

export const SEO_INTEGRATIONS: SeoIntegrationItem[] = [
  {
    id: 'wordpress',
    name: 'WordPress',
    tag: 'Application Password Sync',
    accent: '#0066FF',
    surface: 'border-[#DCE6FF] bg-[radial-gradient(circle_at_15%_15%,#EEF5FF_0%,#F6F8FF_58%,#FFFFFF_100%)]',
    detail: 'Connect self-hosted WordPress sites via REST Application Passwords without fragile plugins.',
    capabilities: [
      'Publish or push drafts directly to WordPress REST API',
      'Assign WordPress categories & upload featured media',
      'Send Yoast SEO & Rank Math focus keyword + meta description fields',
    ],
    setupNote: 'Requires WordPress site URL + username + Application Password.',
  },
  {
    id: 'shopify',
    name: 'Shopify',
    tag: 'Storefront Blog & Ecom SEO',
    accent: '#059669',
    surface: 'border-[#CFEFE4] bg-[radial-gradient(circle_at_15%_15%,#ECFDF5_0%,#F4FBF8_58%,#FFFFFF_100%)]',
    detail: 'Publish blog articles to Shopify stores and run storefront optimization paths.',
    capabilities: [
      'Publish formatted blog articles straight to Shopify Blogs',
      'Run Shopify Optimization checks on store pages & metadata',
      'Connect store Brand Voice & product internal linking targets',
    ],
    setupNote: 'Requires Shopify Admin API token & store handle.',
  },
  {
    id: 'webflow',
    name: 'Webflow',
    tag: 'CMS Collection Publishing',
    accent: '#6D28D9',
    surface: 'border-[#E6DCFF] bg-[radial-gradient(circle_at_15%_15%,#F4F0FF_0%,#F9F6FF_58%,#FFFFFF_100%)]',
    detail: 'Push generated articles and metadata directly into configured Webflow CMS Collections.',
    capabilities: [
      'Map title, rich-text body, slug & meta fields to Collection items',
      'Maintain consistent article layout inside existing Webflow templates',
      'Export HTML or regenerate directly from Articles Library',
    ],
    setupNote: 'Requires Webflow API token & target CMS Collection ID.',
  },
  {
    id: 'blogger',
    name: 'Blogger',
    tag: 'Google OAuth Publishing',
    accent: '#D97706',
    surface: 'border-[#FDEAD7] bg-[radial-gradient(circle_at_15%_15%,#FFF7ED_0%,#FFFAF3_58%,#FFFFFF_100%)]',
    detail: 'Discover connected blogs via Google OAuth lookup and publish formatted posts directly.',
    capabilities: [
      'Authorized Google OAuth blog discovery & selection',
      'Push structured HTML articles & labels cleanly',
      'Review status and edit inside Articles Library before posting',
    ],
    setupNote: 'Requires Google account authorization with Blogger access.',
  },
  {
    id: 'manual-export',
    name: 'Manual Workspace & HTML Export',
    tag: 'Zero CMS Setup Needed',
    accent: '#0284C7',
    surface: 'border-[#BAE6FD] bg-[radial-gradient(circle_at_15%_15%,#E0F2FE_0%,#F2FAFF_58%,#FFFFFF_100%)]',
    detail: 'Start researching keywords, saving drafts, and exporting clean HTML even if you never connect a CMS.',
    capabilities: [
      'Full Keyword Research, Writing Assistant & Draft storage with zero CMS keys',
      'One-click HTML copy with clean H1-H3 semantic tags & FAQ/Schema blocks',
      'Download complete article files for manual upload anywhere',
    ],
    setupNote: 'Available immediately on every plan—no external credentials required.',
  },
  {
    id: 'custom-headless',
    name: 'Custom Websites / Headless API',
    tag: 'POST /api/v1/publish/headless',
    accent: '#090F2E',
    surface: 'border-[#CBD5E1] bg-[radial-gradient(circle_at_15%_15%,#F1F5F9_0%,#F8FAFC_58%,#FFFFFF_100%)]',
    detail: 'Connect Next.js, React, Remix, Astro, or custom Node backends using workspace API keys.',
    capabilities: [
      'Authenticate via x-aiplicity-api-key header with rate-limit protection',
      'Pull queued articles via get_pending_posts or push sanitized payloads',
      'Clean server-side HTML sanitization included on API responses',
    ],
    setupNote: 'Custom sites must implement storage/route rendering for pulled payloads.',
  },
  {
    id: 'google-search-analytics',
    name: 'Google Search Console & GA4',
    tag: 'Observed Telemetry Loop',
    accent: '#2563EB',
    surface: 'border-[#DBEAFE] bg-[radial-gradient(circle_at_15%_15%,#EFF6FF_0%,#F8FAFF_58%,#FFFFFF_100%)]',
    detail: 'Bring search clicks, impressions, position history, and GA4 traffic into Aiplicity Opportunities.',
    capabilities: [
      'Property-level Search Performance & Rank Tracker history snapshots',
      'Feeds Low CTR, Striking Distance & Ranking Decline detection',
      'Measures changes after CTR Optimizer & Content Refresh updates',
    ],
    setupNote: 'Requires Google OAuth property connection in workspace settings.',
  },
];

export const SEO_USE_CASES = [
  {
    persona: 'Solo Bloggers & Niche Publishers',
    tagline: 'From blank page to clean HTML or WordPress/Blogger draft in minutes',
    highlight: 'Starter Plan · ₹1,499 / $19 · 30 Credits (15 Articles)',
    features: [
      'Use Keyword Planner + SEO Strategy to validate topics before writing',
      'Generate structured drafts with FAQ blocks, AI cover images & references',
      'Review readability in Writing Assistant & export HTML without any CMS',
    ],
  },
  {
    persona: 'Small Businesses & Shopify Stores',
    tagline: 'Capture commercial, Local SEO & ecommerce demand from one dashboard',
    highlight: 'Small Business · ₹2,999 / $39 · 80 Credits (40 Articles)',
    features: [
      'Spot missing competitor keywords via Keyword Gap & Domain Explorer',
      'Run Local SEO, Shopify Optimization & Single-Page Site Audit checks',
      'Use GSC + CTR Optimizer & Content Refresh to defend top pages',
    ],
  },
  {
    persona: 'Digital & SEO Agencies',
    tagline: 'Operate multi-website workspaces, Brand Voices & automated pipelines cleanly',
    highlight: 'Agency Plan · ₹4,999 / $59 · 150 Credits (75 Articles)',
    features: [
      'Manage multiple client domains, Brand Voices & author profiles separately',
      'Scale CSV-driven Programmatic SEO & scheduled Content Autopilot pipelines',
      'Ship via WordPress, Webflow, Shopify or Custom Headless REST API',
    ],
  },
];

export const SEO_SAMPLE_EDITOR_DATA = {
  seedKeyword: 'whatsapp crm automation for coaching institutes',
  volume: '1,900 / mo',
  difficulty: 'KD 28 (Accessible)',
  intent: 'Commercial Investigation',
  creditsUsed: '2 Credits (Standard Article)',
  beforeTitle: 'CRM Software Features and Guide for Coaching Centers',
  afterTitle: 'WhatsApp CRM Automation for Coaching Institutes: Workflows, Fees & Lead Sync',
  beforeMeta: 'Learn about CRM tools that help institutes manage students.',
  afterMeta:
    'Discover how coaching institutes automate inquiry replies, demo reminders, and fee follow-ups inside a connected WhatsApp CRM workflow.',
  editorFixes: [
    {
      label: 'Readability & Structure',
      before: 'Long 140-word intro · 2 H2s missing target entities',
      after: 'Readable Grade 8 flow · Clear H1 → 4 H2 → H3 & FAQ block',
      badge: 'Fixed in Writing Assistant',
    },
    {
      label: 'On-Page SEO & Metadata',
      before: 'Title lacked primary keyword & clear benefit (52 chars generic)',
      after: 'Focused 74-char title + 148-char meta description + FAQPage JSON-LD',
      badge: 'CTR Variant Applied',
    },
    {
      label: 'Internal Links & Citations',
      before: '0 internal anchors · unverified external claims removed',
      after: '3 internal workspace links + external reference slots + schema ready',
      badge: 'AI-Search Ready Structure',
    },
  ],
};

export const SEO_FAQS = [
  {
    question: 'Do I need to connect WordPress or another CMS before using SEO Automation?',
    answer:
      'No. You can add a website workspace immediately without connecting any CMS—run keyword research, generate drafts, polish them with Writing Assistant, preview HTML, and copy or download articles for manual publishing whenever ready.',
  },
  {
    question: 'How does the monthly pricing and credit math work across plans?',
    answer:
      'Billing matches checkout code cleanly: Starter (₹1,499 / $19 per month) includes 30 credits, Small Business (₹2,999 / $39 per month) includes 80 credits, and Agency (₹4,999 / $59 per month) includes 150 credits. Each standard article generation uses 2 credits—giving up to 15, 40, or 75 standard articles per month, with 10% (3m), 20% (6m), or 30% (12m) multi-month billing discounts.',
  },
  {
    question: 'Which integrations require third-party APIs or account connections?',
    answer:
      'Keyword Planner and Backlink Gap/Audit depend on connected provider credentials such as DataForSEO, while Search Performance and Rank Tracker read data from your connected Google Search Console and GA4 properties. Optional AI cover image generation relies on configured provider tokens, and CMS publishing uses your site tokens (WordPress Application Passwords, Shopify/Webflow APIs, Blogger OAuth, or x-aiplicity-api-key for Custom Headless websites).',
  },
  {
    question: 'How does Custom Website / Headless publishing work?',
    answer:
      'Custom Next.js, React, Remix, Astro, or Node sites connect via the POST /api/v1/publish/headless endpoint using your x-aiplicity-api-key header. Your site can pull pending articles (get_pending_posts) or receive sanitized HTML, title, slug, meta description, and category payloads, then store and render them inside your own app routes.',
  },
  {
    question: 'What features are currently excluded or honestly scoped on this platform?',
    answer:
      'We avoid promising unverified capabilities: live ChatGPT mention tracking, GEO response simulations, social auto-distribution, AdSense estimates, and Job Board APIs are retired. White-label setup, team approval flows, scheduled branded reports, and per-integration live delivery should be validated with your signed-in workspace account before production reliance.',
  },
];


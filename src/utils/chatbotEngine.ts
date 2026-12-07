import { DIGITAL_PRODUCTS, SERVICE_DIVISIONS } from '../data/aiplicityData';

export interface ChatbotActionLink {
  label: string;
  path: string;
}

export interface ChatbotReply {
  answer: string;
  suggestions?: string[];
  links?: ChatbotActionLink[];
  showLeadFormPrompt?: boolean;
}

export const OFFICIAL_SUPPORT_EMAIL = 'enquire@aiplicity.io';

export const CHATBOT_QUICK_QUESTIONS: string[] = [
  'What services does Aiplicity offer?',
  'Tell me about CRM, Scrnr & SEO products',
  'Do you build WhatsApp & AI chatbots?',
  'How do pricing & custom quotes work?',
  'Tell me about EduVerb & YatraSathi',
  'How can I contact your team?',
];

const PRODUCT_LINK_KEYWORDS: { keys: string[]; slug: string; summary: string }[] = [
  {
    keys: ['crm', 'institute', 'admission', 'coaching', 'erp', 'attendance', 'fee', 'placement'],
    slug: 'crm',
    summary:
      'Aiplicity Educational CRM & Institute ERP covers inquiry/lead pipelines, fee & payment tracking, batch LMS & attendance, student/parent/staff portals, exams, and placement workflows.',
  },
  {
    keys: ['scrnr', 'assessment', 'coding test', 'sql test', 'hiring test', 'exam', 'tpo', 'proctor'],
    slug: 'scrnr',
    summary:
      'Scrnr is our unified assessment & campus drive platform across 12+ modules with 15 question formats (MCQ, coding in Java/Python/C/C++/JS, SQL), AI Studio generation, proctoring, and TPO/HOD workflows.',
  },
  {
    keys: ['seo automation', 'seo tool', 'keyword planner', 'rank tracker', 'autopilot', 'article generator', 'content autopilot'],
    slug: 'seo-automation',
    summary:
      'Aiplicity AI SEO Research & Publishing Platform combines Keyword Planner, Keyword Gap, Site Audit, Search Console/GA4 telemetry, Content Autopilot (2 credits per full article + images), and direct CMS publishing.',
  },
  {
    keys: ['yatrasathi', 'yatra', 'travel', 'tourism', 'ticket', 'hotel', 'heritage', 'venue'],
    slug: 'travel',
    summary:
      'YatraSathi connects travellers with experiences & digital entry tickets alongside YatraSathi Business software for tourism venues to manage dates, capacity, online/counter bookings, and settlements.',
  },
  {
    keys: ['eduverb', 'kids', 'coding class', 'scratch', 'python for kids', 'mentorship', 'scholarship', 'pathway'],
    slug: 'eduverb',
    summary:
      'EduVerb delivers live 1:1 coding & tech mentorship across 13 programmes and 5 pathways (Scratch, Python, Java, C++, MERN, AI Agents) using Think → Design → Code → Debug → Build, plus a free initial assessment & 10% first-month scholarship enquiry.',
  },
];

export function generateChatbotReply(rawQuestion: string): ChatbotReply {
  const q = rawQuestion.trim().toLowerCase();

  if (!q) {
    return {
      answer:
        'Ask me anything about Aiplicity websites, mobile apps, AI automation, digital marketing, pricing, or our 5 proprietary products (CRM, Scrnr, SEO Platform, YatraSathi, EduVerb).',
      suggestions: CHATBOT_QUICK_QUESTIONS.slice(0, 4),
    };
  }

  // Greetings
  if (/^(hi|hello|hey|namaste|hii+|good\s*(morning|afternoon|evening))\b/.test(q) && q.split(/\s+/).length <= 4) {
    return {
      answer: `Hello! I'm the Aiplicity assistant. I can answer questions about our 10 engineering & growth services, 5 SaaS platforms, client builds, or custom project quotes. For detailed assistance anytime, email ${OFFICIAL_SUPPORT_EMAIL}.`,
      suggestions: CHATBOT_QUICK_QUESTIONS.slice(0, 4),
    };
  }

  // Contact / Human Help / Email / Location
  if (
    /(contact|email|mail|support|help|reach|address|location|pune|office|call|phone|human|team|talk|baat|sampark)/.test(
      q
    )
  ) {
    return {
      answer: `You can reach the Aiplicity engineering & advisory desk directly at ${OFFICIAL_SUPPORT_EMAIL} (www.aiplicity.io). Our headquarters is at Lane No. 2, Karve Nagar, Pune, Maharashtra—serving businesses across India, Dubai, and London. You can also submit a quick callback request right here inside chat.`,
      links: [
        { label: 'Open Contact Page', path: '/contact' },
        { label: 'View Solutions Desk', path: '/solutions' },
      ],
      showLeadFormPrompt: true,
      suggestions: ['What services do you offer?', 'How do custom quotes work?'],
    };
  }

  // Product overview query
  if (/(all products|5 products|saas suite|digital products|products offer|what products|tell me about crm)/.test(q)) {
    return {
      answer:
        'Aiplicity offers 5 flagship platforms: (1) Educational CRM & ERP, (2) Scrnr Assessment Platform, (3) AI SEO Research & Publishing, (4) YatraSathi Travel & Business SaaS, and (5) EduVerb 1:1 Coding for Kids. Each can be deployed standalone or customized with full brand integration.',
      links: [
        { label: 'Explore All 5 Products', path: '/products' },
        { label: 'Open CRM', path: '/products/crm' },
        { label: 'Open Scrnr', path: '/products/scrnr' },
      ],
      suggestions: [
        'Tell me about EduVerb & YatraSathi',
        'How do pricing & custom quotes work?',
      ],
    };
  }

  // Specific product matches
  for (const prod of PRODUCT_LINK_KEYWORDS) {
    if (prod.keys.some((k) => q.includes(k))) {
      const matched = DIGITAL_PRODUCTS.find((p) => p.slug === prod.slug);
      return {
        answer: `${prod.summary} Need custom deployment details or a walkthrough? Reach out to ${OFFICIAL_SUPPORT_EMAIL} or request a demo directly here.`,
        links: [
          {
            label: `Explore ${matched?.shortName || prod.slug}`,
            path: `/products/${prod.slug}`,
          },
          { label: 'View All Products', path: '/products' },
        ],
        showLeadFormPrompt: true,
        suggestions: ['How do custom quotes work?', 'Contact / Email Desk'],
      };
    }
  }

  // WhatsApp & AI Automation
  if (/(whatsapp|automation|bot|chatbot|ai agent|workflow|n8n|zapier|auto\s*reply)/.test(q)) {
    const div = SERVICE_DIVISIONS.find((d) => d.id === 'ai-business-automation');
    return {
      answer: `${div?.summary || 'We build official WhatsApp Business Cloud API bots, custom AI assistants, and automated CRM/email workflows.'} Everything connects seamlessly with your website, Meta/Google lead forms, and CRM so zero inquiries drop. We configure rollout timelines flexibly around your business readiness.`,
      links: [
        { label: 'AI & Automation Blueprint', path: '/services/ai-business-automation' },
        { label: 'All Solutions', path: '/solutions' },
      ],
      showLeadFormPrompt: true,
      suggestions: ['Website & Mobile Apps', 'How do pricing & custom quotes work?'],
    };
  }

  // Website / App / Software Development
  if (/(website|web app|ecommerce|e-commerce|mobile app|android|ios|react|next|custom software|saas dev|landing page|portfolio|banwana|banana)/.test(q)) {
    return {
      answer:
        'Our in-house engineers build custom React/Next.js websites, e-commerce platforms, Android & iOS mobile apps, and multi-role SaaS portals—never bloated templates. You receive 100% source code, Git repository, domain, and cloud account ownership.',
      links: [
        { label: 'Website Development', path: '/services/website-development' },
        { label: 'Mobile Apps', path: '/services/mobile-app-development' },
        { label: 'Custom SaaS', path: '/services/custom-software-saas' },
      ],
      showLeadFormPrompt: true,
      suggestions: ['See Live Client Work', 'How do pricing & custom quotes work?'],
    };
  }

  // Marketing / SEO / Social / Influencers
  if (/(seo|rank|google ads|meta ads|facebook|instagram|reel|shorts|youtube|marketing|social media|influencer|creator|follower|growth)/.test(q)) {
    return {
      answer:
        'We run Technical/Local SEO, Google & Meta Performance Ads, daily Reels & social creative calendars, organic reach scaling across Instagram & YouTube, plus vetted creator/influencer collaborations (Collabsy).',
      links: [
        { label: 'SEO Services', path: '/services/seo-services' },
        { label: 'Digital Marketing', path: '/services/digital-marketing' },
        { label: 'Creator Collaborations', path: '/services/brand-collaboration-influencer' },
      ],
      suggestions: ['AI SEO Platform', 'How do pricing & custom quotes work?'],
    };
  }

  // Pricing / Cost / Plans / Timeline
  if (/(price|pricing|cost|charge|fee|budget|plan|quote|kitna|paisa|rate|how much|timeline|time|fast|kab|start)/.test(q)) {
    return {
      answer: `We offer flexible monthly growth plans (Starter Automation, Growth Ecosystem, Enterprise Custom) as well as fixed-scope project quotes tailored to your exact features and scale. Kickoff and onboarding schedules stay completely flexible to suit your calendar. For a custom estimate, send your requirements here or email ${OFFICIAL_SUPPORT_EMAIL}.`,
      links: [
        { label: 'View Pricing & FAQ', path: '/pricing' },
        { label: 'Book Consultation', path: '/contact' },
      ],
      showLeadFormPrompt: true,
      suggestions: ['What services does Aiplicity offer?', 'Explore All 5 Products'],
    };
  }

  // Clients / Portfolio / Reviews / About
  if (/(client|portfolio|work|project|example|case study|review|trust|about|company|founder|who is)/.test(q)) {
    return {
      answer:
        'Founded in 2022 in Karve Nagar, Pune by Saurav Sagar, Aiplicity has shipped 30+ custom websites, mobile apps, and AI/SaaS platforms—including EduVerb, YatraSathi, Advanto, SaiTechFlow, SmartoQR, ENRC Packers, IQScope, VeriQ Engineering, and more. Every custom build includes 100% code & IP handover.',
      links: [
        { label: 'Our Clients Gallery', path: '/clients' },
        { label: 'About Aiplicity', path: '/about' },
      ],
      suggestions: ['What services does Aiplicity offer?', 'Contact / Email Desk'],
    };
  }

  // All 10 Services general query
  if (/(service|offer|kya karte|capabilities|what do you do|consult|advisory)/.test(q)) {
    return {
      answer:
        'Aiplicity offers 10 core in-house services: (1) Website Development, (2) Mobile App Dev, (3) AI & WhatsApp Automation, (4) Digital Marketing, (5) SEO Services, (6) Social Media Management, (7) Social Growth, (8) Business Consultation, (9) Brand & Influencer Collabs, and (10) Custom Software & SaaS.',
      links: [
        { label: 'Browse All 10 Services', path: '/services' },
        { label: 'Explore Industry Solutions', path: '/solutions' },
      ],
      suggestions: [
        'Tell me about CRM, Scrnr & SEO products',
        'How do pricing & custom quotes work?',
      ],
    };
  }

  // Smart fallback with clear email help pointer + quick inquiry option
  return {
    answer: `Great question! Aiplicity specializes in custom web/mobile software, WhatsApp & AI workflows, SEO & digital marketing, and 5 proprietary SaaS products (CRM, Scrnr, SEO Automation, YatraSathi, EduVerb). For a detailed technical or commercial answer tailored to your exact case, please email us at ${OFFICIAL_SUPPORT_EMAIL} or submit a quick question below.`,
    links: [
      { label: 'Explore Solutions', path: '/solutions' },
      { label: 'Open Contact Desk', path: '/contact' },
    ],
    showLeadFormPrompt: true,
    suggestions: CHATBOT_QUICK_QUESTIONS.slice(0, 3),
  };
}


import { CLIENT_PORTFOLIO, DIGITAL_PRODUCTS, SERVICE_DIVISIONS } from '../data/aiplicityData';
import { SERVICE_SEO_PROFILES } from '../data/serviceSeoData';
import { CRM_FAQS } from '../data/crmProductData';
import { SCRNR_FAQS } from '../data/scrnrProductData';
import { SEO_FAQS } from '../data/seoProductData';
import { YATRA_FAQS } from '../data/yatraProductData';
import { EDUVERB_FAQS } from '../data/eduverbProductData';
import { AppRoute } from './router';

export interface RouteSeoMetadata {
  title: string;
  description: string;
  canonicalPath: string;
  keywords?: string[];
  structuredData: Record<string, unknown>[];
}

const SITE_ORIGIN = 'https://www.aiplicity.io';

const BASE_ORG_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Aiplicity',
  url: SITE_ORIGIN,
  foundingDate: '2022',
  founder: {
    '@type': 'Person',
    name: 'Saurav Sagar',
    jobTitle: 'Founder',
  },
  email: 'enquire@aiplicity.io',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Lane No. 2, Karve Nagar',
    addressLocality: 'Pune',
    addressRegion: 'Maharashtra',
    addressCountry: 'IN',
  },
};

export function resolveRouteSeo(route: AppRoute): RouteSeoMetadata {
  switch (route.page) {
    case 'services': {
      return {
        title: 'Our Services — Web Development, AI Automation, SEO & SaaS | Aiplicity',
        description:
          'Explore Aiplicity’s full-stack services across custom website development, mobile apps, WhatsApp & AI automation, technical SEO, social growth, and SaaS engineering.',
        canonicalPath: '/services',
        keywords: [
          'website development agency pune',
          'ai automation agency india',
          'whatsapp business api services',
          'technical seo services india',
          'custom saas development company',
        ],
        structuredData: [
          BASE_ORG_SCHEMA,
          {
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: 'Aiplicity Full-Stack Services',
            description:
              'Complete engineering, AI automation, digital marketing, and business consultation services delivered by Aiplicity since 2022.',
            url: `${SITE_ORIGIN}/services`,
          },
          {
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            itemListElement: SERVICE_DIVISIONS.map((div, index) => ({
              '@type': 'ListItem',
              position: index + 1,
              name: div.title,
              url: `${SITE_ORIGIN}/services/${div.slug}`,
            })),
          },
        ],
      };
    }

    case 'service-detail': {
      const division = SERVICE_DIVISIONS.find((d) => d.slug === route.slug);
      const seoProfile = SERVICE_SEO_PROFILES[route.slug];
      if (division && seoProfile) {
        return {
          title: seoProfile.metaTitle,
          description: seoProfile.metaDescription,
          canonicalPath: `/services/${division.slug}`,
          keywords: [seoProfile.primaryKeyword, ...seoProfile.secondaryKeywords],
          structuredData: [
            {
              '@context': 'https://schema.org',
              '@type': 'Service',
              name: division.title,
              serviceType: seoProfile.primaryKeyword,
              description: seoProfile.metaDescription,
              url: `${SITE_ORIGIN}/services/${division.slug}`,
              areaServed: ['India', 'Pune', 'Dubai', 'London'],
              provider: BASE_ORG_SCHEMA,
            },
            {
              '@context': 'https://schema.org',
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_ORIGIN },
                { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE_ORIGIN}/services` },
                {
                  '@type': 'ListItem',
                  position: 3,
                  name: division.title,
                  item: `${SITE_ORIGIN}/services/${division.slug}`,
                },
              ],
            },
            {
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: seoProfile.faqs.map((faq) => ({
                '@type': 'Question',
                name: faq.question,
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: faq.answer,
                },
              })),
            },
          ],
        };
      }
      return resolveRouteSeo({ page: 'services' });
    }

    case 'products':
    case 'product-detail': {
      const prod =
        route.page === 'product-detail'
          ? DIGITAL_PRODUCTS.find((p) => p.slug === route.slug)
          : undefined;
      if (prod?.slug === 'crm') {
        return {
          title: 'Institute Management Platform — Admissions CRM, LMS & Placements | Aiplicity',
          description:
            'Your Institute from first enquiry to placement: manage admissions pipelines, student records, fee ledgers, batches, LMS videos & materials, HR, and placements in one connected workspace.',
          canonicalPath: '/products/crm',
          keywords: [
            'institute management platform',
            'admissions crm for training institutes',
            'coaching lms and fee ledger software',
            'placement crm software',
            'student management system india',
          ],
          structuredData: [
            {
              '@context': 'https://schema.org',
              '@type': 'SoftwareApplication',
              name: 'Aiplicity Institute Management Platform (CRM + LMS + Placements)',
              applicationCategory: 'BusinessApplication',
              operatingSystem: 'Web Browser',
              description:
                'Unified institute operations platform covering Admissions CRM, Student Directory, Fee Ledgers, Batches, Chapter Video & Study Resource LMS, Placement CRM, Staff Attendance & Team Chat.',
              url: `${SITE_ORIGIN}/products/crm`,
              provider: BASE_ORG_SCHEMA,
            },
            {
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: CRM_FAQS.map((faq) => ({
                '@type': 'Question',
                name: faq.question,
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: faq.answer,
                },
              })),
            },
          ],
        };
      }
      if (prod?.slug === 'scrnr') {
        return {
          title: 'Scrnr Assessment Platform — Coding, SQL, Communication & TPO Suites | Aiplicity',
          description:
            'Run multi-section tests with 15 question types, browser Coding (Java, Python, JS, C++, C) & SQL labs, Listening/Speaking evaluation, AI Studio, TPO/HOD mixed CSV workspaces, policy proctoring, and ATS/SAML integrations.',
          canonicalPath: '/products/scrnr',
          keywords: [
            'online coding assessment platform',
            'sql skill testing software',
            'college tpo campus drive platform',
            'communication skills test platform',
            'proctored exam software india',
          ],
          structuredData: [
            {
              '@context': 'https://schema.org',
              '@type': 'SoftwareApplication',
              name: 'Scrnr Assessment Platform by Aiplicity',
              applicationCategory: 'EducationalApplication',
              operatingSystem: 'Web Browser',
              description:
                'Enterprise assessment & campus drive platform supporting 15 question formats, 5 coding languages, SQL schema testing, communication rubrics, TPO/HOD workspaces, policy proctoring, and Google/SAML/ATS integrations.',
              url: `${SITE_ORIGIN}/products/scrnr`,
              provider: BASE_ORG_SCHEMA,
            },
            {
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: SCRNR_FAQS.map((faq) => ({
                '@type': 'Question',
                name: faq.question,
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: faq.answer,
                },
              })),
            },
          ],
        };
      }
      if (prod?.slug === 'seo-automation') {
        return {
          title: 'AI SEO Research, Content & Publishing Platform | Aiplicity',
          description:
            'Research keywords, generate structured articles, publish to WordPress, Shopify, Webflow, Blogger or custom Headless APIs, and improve via Google Search Console and GA4.',
          canonicalPath: '/products/seo-automation',
          keywords: [
            'ai seo research platform',
            'ai article generator and publisher',
            'wordpress seo automation api',
            'google search console ctr optimizer',
            'keyword gap and rank tracker saas',
          ],
          structuredData: [
            {
              '@context': 'https://schema.org',
              '@type': 'SoftwareApplication',
              name: 'Aiplicity SEO Automation — AI SEO Research, Content & Publishing Platform',
              applicationCategory: 'BusinessApplication',
              operatingSystem: 'Web Browser',
              description:
                'Unified SEO workspace covering Website setup, Keyword Planner & Gap, Domain Explorer, 2-credit Article Generation, Writing Assistant, WordPress/Shopify/Webflow/Blogger/Headless publishing, Site Audit & GSC/GA4 insights.',
              url: `${SITE_ORIGIN}/products/seo-automation`,
              provider: BASE_ORG_SCHEMA,
            },
            {
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: SEO_FAQS.map((faq) => ({
                '@type': 'Question',
                name: faq.question,
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: faq.answer,
                },
              })),
            },
          ],
        };
      }
      if (prod?.slug === 'travel' || (route.page === 'product-detail' && route.slug === 'yatrasathi')) {
        return {
          title: 'YatraSathi — Travel Discovery & Tourism Business SaaS | Aiplicity',
          description:
            'Travel experiences, bookings and business operations—all connected. Combine YatraSathi Travel discovery with ongoing YatraSathi Business SaaS for listings, slots, counter bookings & QR entry.',
          canonicalPath: '/products/travel',
          keywords: [
            'tourism business management saas',
            'attraction ticketing and qr entry software',
            'safari park booking management system',
            'yatrasathi travel and business platform',
            'experience operator booking ledger',
          ],
          structuredData: [
            {
              '@context': 'https://schema.org',
              '@type': 'SoftwareApplication',
              name: 'YatraSathi — Travel & Tourism Business SaaS Platform',
              applicationCategory: 'BusinessApplication',
              operatingSystem: 'Web Browser',
              description:
                'Dual-product travel technology platform connecting traveller experience discovery with ongoing business SaaS for slot capacity, online + counter bookings, digital tickets, staff permissions & settlement reports.',
              url: `${SITE_ORIGIN}/products/travel`,
              provider: BASE_ORG_SCHEMA,
            },
            {
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: YATRA_FAQS.map((faq) => ({
                '@type': 'Question',
                name: faq.question,
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: faq.answer,
                },
              })),
            },
          ],
        };
      }
      if (prod?.slug === 'eduverb') {
        return {
          title: 'EduVerb — Personalised Live 1:1 Coding Classes for Kids | Aiplicity',
          description:
            'Raising Thinkers. Building Creators. Live 1:1 kids coding across 13 programmes & 5 pathways using Think -> Design -> Code -> Debug -> Build, with parent-teacher reviews every 10 sessions.',
          canonicalPath: '/products/eduverb',
          keywords: [
            '1 on 1 coding classes for kids',
            'eduverb coding pathway finder',
            'scratch python java web coding kids',
            'live coding mentorship india',
            'ai agent development course kids',
          ],
          structuredData: [
            {
              '@context': 'https://schema.org',
              '@type': 'EducationalApplication',
              name: 'EduVerb — Personalised 1:1 Kids Coding & Technology Education',
              applicationCategory: 'EducationalApplication',
              operatingSystem: 'Web Browser',
              description:
                'Live 1:1 kids coding mentorship covering 13 coding programmes across 5 learning pathways, PDF study material, GitHub portfolios on applicable tracks, certificates & parent meetings every 10 sessions.',
              url: `${SITE_ORIGIN}/products/eduverb`,
              provider: BASE_ORG_SCHEMA,
            },
            {
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: EDUVERB_FAQS.map((faq) => ({
                '@type': 'Question',
                name: faq.question,
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: faq.answer,
                },
              })),
            },
          ],
        };
      }
      return {
        title: prod
          ? `${prod.name} (${prod.badgeLabel}) — White-Label SaaS Suite | Aiplicity`
          : 'Digital Products — Educational CRM, Scrnr, SEO Automation, Travel & EduVerb | Aiplicity',
        description: prod
          ? prod.description
          : 'Deploy ready-to-launch Aiplicity SaaS products: Institute Management CRM, Scrnr assessments, SEO Automation, Travel Super Website, and EduVerb coding for kids.',
        canonicalPath: prod ? `/products/${prod.slug}` : '/products',
        structuredData: [BASE_ORG_SCHEMA],
      };
    }

    case 'clients': {
      const client = route.highlightSlug
        ? CLIENT_PORTFOLIO.find((c) => c.slug === route.highlightSlug)
        : undefined;
      return {
        title: client
          ? `${client.name} Case Preview — Client Showcase | Aiplicity`
          : 'Our Clients & Featured Delivered Websites | Aiplicity',
        description: client
          ? client.description
          : 'Inspect live previews from 30+ custom websites, SaaS platforms, and AI automation stacks shipped by Aiplicity since 2022.',
        canonicalPath: client ? `/clients/${client.slug}` : '/clients',
        structuredData: [BASE_ORG_SCHEMA],
      };
    }

    case 'about':
      return {
        title: 'About Aiplicity — Engineering Autonomous AI & Software Since 2022',
        description:
          'Founded in 2022 at Lane No. 2, Karve Nagar, Pune — Aiplicity builds custom websites, mobile apps, WhatsApp automation, and SaaS suites across India, Dubai & London.',
        canonicalPath: '/about',
        structuredData: [BASE_ORG_SCHEMA],
      };

    case 'solutions':
      return {
        title: 'Industry Solutions & Digital Transformation Consultation | Aiplicity',
        description:
          'Tailored software, AI automation, and digital growth blueprints across SaaS, E-Commerce, EdTech, Healthcare, Real Estate, and FinTech.',
        canonicalPath: '/solutions',
        structuredData: [BASE_ORG_SCHEMA],
      };

    case 'pricing':
      return {
        title: 'Project Pricing & Dedicated Engineering Retainers | Aiplicity',
        description:
          'Transparent monthly retainers and fixed-scope build packages with 100% source code ownership and flexible guided onboarding.',
        canonicalPath: '/pricing',
        structuredData: [BASE_ORG_SCHEMA],
      };

    case 'contact':
      return {
        title: 'Book Discovery Consultation & Project Quote | Aiplicity',
        description:
          'Speak with our Pune engineering & growth team at Lane No. 2, Karve Nagar, Pune for custom websites, mobile apps, SEO, and AI workflows.',
        canonicalPath: '/contact',
        structuredData: [BASE_ORG_SCHEMA],
      };

    default:
      return {
        title: 'Aiplicity — Software Development, AI Automation & Digital Marketing Agency',
        description:
          "Aiplicity's in-house developers and marketers build custom websites, mobile apps, WhatsApp automation, SEO systems, CRM, and EduVerb products.",
        canonicalPath: '/',
        structuredData: [BASE_ORG_SCHEMA],
      };
  }
}

export function applyRouteSeo(route: AppRoute): void {
  if (typeof document === 'undefined') return;
  const meta = resolveRouteSeo(route);

  document.title = meta.title;

  const setMetaContent = (selector: string, attrName: 'name' | 'property', key: string, content: string) => {
    let el = document.querySelector<HTMLMetaElement>(selector);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attrName, key);
      document.head.appendChild(el);
    }
    el.setAttribute('content', content);
  };

  setMetaContent('meta[name="description"]', 'name', 'description', meta.description);
  setMetaContent('meta[property="og:title"]', 'property', 'og:title', meta.title);
  setMetaContent('meta[property="og:description"]', 'property', 'og:description', meta.description);

  if (meta.keywords?.length) {
    setMetaContent('meta[name="keywords"]', 'name', 'keywords', meta.keywords.join(', '));
  }

  let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  const baseOrigin =
    typeof window !== 'undefined' && window.location.hostname === 'www.aiplicity.io'
      ? window.location.origin
      : SITE_ORIGIN;
  canonical.setAttribute('href', `${baseOrigin}${meta.canonicalPath}`);

  let ldScript = document.getElementById('aiplicity-ldjson') as HTMLScriptElement | null;
  if (!ldScript) {
    ldScript = document.createElement('script');
    ldScript.id = 'aiplicity-ldjson';
    ldScript.type = 'application/ld+json';
    document.head.appendChild(ldScript);
  }
  ldScript.textContent = JSON.stringify(
    meta.structuredData.length === 1 ? meta.structuredData[0] : meta.structuredData
  );
}


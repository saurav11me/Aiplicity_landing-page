export type IndustryId =
  | 'saas'
  | 'ecommerce'
  | 'edtech'
  | 'healthcare'
  | 'realestate'
  | 'fintech'
  | 'hospitality'
  | 'restaurants'
  | 'creators'
  | 'agencies'
  | 'logistics'
  | 'local';

export type ServiceCategory = 'all' | 'engineering' | 'marketing' | 'automation';

export type BillingCycle = 'monthly' | 'annual';

export type PricingTierId = 'starter' | 'growth' | 'enterprise';

export interface GrowthProjection {
  normalizedDomain: string;
  industryLabel: string;
  projectedTrafficLiftPct: number;
  projectedLeadMultiplier: string;
  estimatedHoursSavedWeekly: number;
  projectedPipeline90Days: string;
  recommendedStack: string[];
  onboardingWindow: string;
}

export interface LeadFormInput {
  fullName: string;
  email: string;
  website: string;
  serviceFocus: string;
  notes?: string;
}

export interface LeadFormErrors {
  fullName?: string;
  email?: string;
  website?: string;
  serviceFocus?: string;
}

export interface PricingQuote {
  tierId: PricingTierId;
  billingCycle: BillingCycle;
  monthlyEquivalent: number;
  billedAmount: number;
  annualSavings: number;
}

const INDUSTRY_MULTIPLIERS: Record<
  IndustryId,
  { label: string; trafficLift: number; leadMult: string; hoursSaved: number; basePipeline: number; stack: string[] }
> = {
  saas: {
    label: 'SaaS & Tech',
    trafficLift: 245,
    leadMult: '3.4x',
    hoursSaved: 32,
    basePipeline: 185000,
    stack: ['Custom Web App', 'SEO Automation', 'CRM Pipeline', 'ReachIt'],
  },
  ecommerce: {
    label: 'E-Commerce',
    trafficLift: 310,
    leadMult: '4.1x',
    hoursSaved: 28,
    basePipeline: 240000,
    stack: ['Shopify Integration', 'Digital Marketing', 'Collabsy', 'Instagram Automation'],
  },
  edtech: {
    label: 'EdTech & Education',
    trafficLift: 285,
    leadMult: '3.9x',
    hoursSaved: 35,
    basePipeline: 170000,
    stack: ['EduVerb Learning', 'Assessment Platform', 'WhatsApp Enrollment Bot'],
  },
  healthcare: {
    label: 'Healthcare',
    trafficLift: 190,
    leadMult: '2.8x',
    hoursSaved: 26,
    basePipeline: 145000,
    stack: ['Custom Client Portal', 'SEO Automation', 'CRM Booking Sync'],
  },
  realestate: {
    label: 'Real Estate',
    trafficLift: 225,
    leadMult: '3.2x',
    hoursSaved: 30,
    basePipeline: 320000,
    stack: ['Custom Listing Engine', 'Business Automation', 'ReachIt', 'CRM'],
  },
  fintech: {
    label: 'FinTech',
    trafficLift: 175,
    leadMult: '2.6x',
    hoursSaved: 34,
    basePipeline: 290000,
    stack: ['Enterprise Web Architecture', 'SEO Automation', 'Salesforce CRM'],
  },
  hospitality: {
    label: 'Travel & Hotels',
    trafficLift: 260,
    leadMult: '3.5x',
    hoursSaved: 29,
    basePipeline: 195000,
    stack: ['Direct Booking Engine', 'Google & Meta Ads', 'WhatsApp Concierge'],
  },
  restaurants: {
    label: 'Food & Dining',
    trafficLift: 240,
    leadMult: '3.3x',
    hoursSaved: 25,
    basePipeline: 120000,
    stack: ['Ordering App & Web', 'Local SEO & Maps', 'Instagram Reels & Offers'],
  },
  creators: {
    label: 'Creators & Media',
    trafficLift: 380,
    leadMult: '4.6x',
    hoursSaved: 24,
    basePipeline: 110000,
    stack: ['Collabsy Hub', 'Instagram Automation', 'Custom Brand Site'],
  },
  agencies: {
    label: 'B2B Agencies',
    trafficLift: 265,
    leadMult: '3.7x',
    hoursSaved: 38,
    basePipeline: 215000,
    stack: ['ReachIt Outreach', 'CRM', 'Business Automation', 'White-Label Web'],
  },
  logistics: {
    label: 'Logistics & Auto',
    trafficLift: 205,
    leadMult: '2.9x',
    hoursSaved: 36,
    basePipeline: 260000,
    stack: ['Fleet & Dispatch Portal', 'AI Quote Automation', 'CRM Pipeline'],
  },
  local: {
    label: 'Local Brands',
    trafficLift: 215,
    leadMult: '3.0x',
    hoursSaved: 22,
    basePipeline: 95000,
    stack: ['Local SEO Automation', 'Google Ads Sync', 'Instagram Automation'],
  },
};

const TIER_MONTHLY_PRICES: Record<PricingTierId, number> = {
  starter: 499,
  growth: 1299,
  enterprise: 2999,
};

export function normalizeDomainInput(raw: string): string {
  const trimmed = raw.trim().toLowerCase();
  if (!trimmed) return '';
  const withoutProtocol = trimmed.replace(/^https?:\/\//, '').replace(/^www\./, '');
  const hostOnly = withoutProtocol.split('/')[0].split('?')[0].trim();
  return hostOnly;
}

export function isValidDomainOrBrand(raw: string): boolean {
  const normalized = normalizeDomainInput(raw);
  if (normalized.length < 2) return false;
  // Allow either domain-like strings (example.com) or clean brand handles (@brand / brandname)
  return /^[a-z0-9@][a-z0-9._-]{1,62}$/i.test(normalized);
}

export function calculateGrowthProjection(
  domainInput: string,
  industry: IndustryId = 'saas'
): GrowthProjection | null {
  if (!isValidDomainOrBrand(domainInput)) {
    return null;
  }
  const normalized = normalizeDomainInput(domainInput);
  const config = INDUSTRY_MULTIPLIERS[industry];

  // Deterministic subtle variation based on domain characters so different inputs yield realistic distinct figures
  let charSum = 0;
  for (let i = 0; i < normalized.length; i += 1) {
    charSum += normalized.charCodeAt(i);
  }
  const variancePct = (charSum % 25) - 10; // -10% to +14%
  const trafficLift = Math.max(120, config.trafficLift + variancePct);
  const pipelineValue = Math.round((config.basePipeline * (1 + variancePct / 100)) / 1000) * 1000;

  return {
    normalizedDomain: normalized,
    industryLabel: config.label,
    projectedTrafficLiftPct: trafficLift,
    projectedLeadMultiplier: config.leadMult,
    estimatedHoursSavedWeekly: config.hoursSaved,
    projectedPipeline90Days: `$${pipelineValue.toLocaleString('en-US')}`,
    recommendedStack: config.stack,
    onboardingWindow: 'Flexible guided onboarding',
  };
}

export function calculatePricing(tierId: PricingTierId, billingCycle: BillingCycle): PricingQuote {
  const baseMonthly = TIER_MONTHLY_PRICES[tierId];
  if (billingCycle === 'annual') {
    const discountedMonthly = Math.round(baseMonthly * 0.8); // 20% annual discount
    const annualTotal = discountedMonthly * 12;
    const annualSavings = (baseMonthly - discountedMonthly) * 12;
    return {
      tierId,
      billingCycle,
      monthlyEquivalent: discountedMonthly,
      billedAmount: annualTotal,
      annualSavings,
    };
  }
  return {
    tierId,
    billingCycle,
    monthlyEquivalent: baseMonthly,
    billedAmount: baseMonthly,
    annualSavings: 0,
  };
}

export function validateLeadForm(input: LeadFormInput): {
  valid: boolean;
  errors: LeadFormErrors;
} {
  const errors: LeadFormErrors = {};

  if (!input.fullName || input.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!input.email || !emailRegex.test(input.email.trim())) {
    errors.email = 'Please enter a valid work email address.';
  }

  if (!input.website || !isValidDomainOrBrand(input.website)) {
    errors.website = 'Enter a valid website domain or brand name (e.g. acme.io).';
  }

  if (!input.serviceFocus || input.serviceFocus.trim().length === 0) {
    errors.serviceFocus = 'Please select your primary goal.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export type ServiceGroupFilter =
  | 'all'
  | 'development'
  | 'automation'
  | 'marketing'
  | 'consulting';

export interface FilterableServiceDivision {
  id: string;
  slug: string;
  group: Exclude<ServiceGroupFilter, 'all'>;
  title: string;
  summary: string;
  deliverables: string[];
}

export function filterServiceDivisions<T extends FilterableServiceDivision>(
  divisions: T[],
  group: ServiceGroupFilter,
  query: string
): T[] {
  const q = query.trim().toLowerCase();
  return divisions.filter((item) => {
    if (group !== 'all' && item.group !== group) {
      return false;
    }
    if (!q) return true;
    const inTitle = item.title.toLowerCase().includes(q);
    const inSummary = item.summary.toLowerCase().includes(q);
    const inDeliverables = item.deliverables.some((d) => d.toLowerCase().includes(q));
    return inTitle || inSummary || inDeliverables;
  });
}

export interface ContactFormInput {
  fullName: string;
  email: string;
  phone: string;
  companyOrWebsite: string;
  selectedService: string;
  projectNotes: string;
}

export interface ContactFormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  selectedService?: string;
  projectNotes?: string;
}

export function validateContactForm(input: ContactFormInput): {
  valid: boolean;
  errors: ContactFormErrors;
} {
  const errors: ContactFormErrors = {};

  if (!input.fullName || input.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!input.email || !emailRegex.test(input.email.trim())) {
    errors.email = 'Please enter a valid work email address.';
  }

  if (input.phone && input.phone.trim().length > 0) {
    const digits = input.phone.replace(/\D/g, '');
    if (digits.length < 7 || digits.length > 15) {
      errors.phone = 'Enter a valid phone or WhatsApp number (7–15 digits).';
    }
  }

  if (!input.selectedService || input.selectedService.trim().length === 0) {
    errors.selectedService = 'Please choose a service or product track.';
  }

  if (!input.projectNotes || input.projectNotes.trim().length < 10) {
    errors.projectNotes = 'Please share a brief overview (at least 10 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}


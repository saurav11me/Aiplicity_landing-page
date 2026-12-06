import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  Copy,
  FileText,
  Globe,
  Layers,
  Mail,
  MapPin,
  Search,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { DIGITAL_PRODUCTS } from '../data/aiplicityData';
import {
  SEO_ALL_CAPABILITIES,
  SEO_ARTICLE_CREDIT_COST,
  SEO_BILLING_PLANS,
  SEO_DURATION_OPTIONS,
  SEO_FAQS,
  SEO_INTEGRATIONS,
  SEO_SAMPLE_EDITOR_DATA,
  SEO_SIX_PILLARS,
  SEO_USE_CASES,
} from '../data/seoProductData';
import { buildProductDetailPath } from '../utils/router';
import {
  buildMailtoInquiryUrl,
  ContactSubmissionPayload,
  splitEmailOrPhone,
  submitContactInquiry,
} from '../utils/contactSubmit';
import {
  GlossyAnalyticsPulseIcon,
  GlossyCodeTerminalIcon,
  GlossyGlobeAdsIcon,
  GlossyGrowthOrbIcon,
  GlossyRocketEngineIcon,
  GlossySaaSModuleIcon,
  GlossySeoLensIcon,
  GlossySparkleGemIcon,
} from './Brand3DIcons';
import {
  SeoHeroDashboardVisual,
  SeoWorkspaceWalkthrough,
} from './SeoWorkspacePreview';
import {
  SeoNarrativeAndBentoSection,
  SeoStickyWalkthroughSection,
} from './SeoScrollSections';

interface SeoProductPageProps {
  onNavigate: (path: string) => void;
  onOpenLeadModal: (prefillService?: string) => void;
}

const PILLAR_ICONS = [
  GlossySeoLensIcon,
  GlossySparkleGemIcon,
  GlossySaaSModuleIcon,
  GlossyCodeTerminalIcon,
  GlossyRocketEngineIcon,
  GlossyAnalyticsPulseIcon,
];

const PILLAR_SURFACES = [
  'border-[#BAE6FD] bg-[radial-gradient(circle_at_15%_14%,#E0F2FE_0%,#EFF6FF_58%,#FFFFFF_100%)]',
  'border-[#E6DCFF] bg-[radial-gradient(circle_at_15%_14%,#F4F0FF_0%,#F8F5FF_58%,#FFFFFF_100%)]',
  'border-[#DCE5FA] bg-[radial-gradient(circle_at_15%_14%,#EEF5FF_0%,#F5F9FF_58%,#FFFFFF_100%)]',
  'border-[#CFEFE4] bg-[radial-gradient(circle_at_15%_14%,#ECFDF5_0%,#F4FBF8_58%,#FFFFFF_100%)]',
  'border-[#FDEAD7] bg-[radial-gradient(circle_at_15%_14%,#FFF7ED_0%,#FFFAF3_58%,#FFFFFF_100%)]',
  'border-[#FFE1E8] bg-[radial-gradient(circle_at_15%_14%,#FFF0F4_0%,#FFF7F9_58%,#FFFFFF_100%)]',
];

const CAPABILITY_TABS: {
  id: 'all' | 'research' | 'creation' | 'publishing' | 'optimization';
  label: string;
}[] = [
  { id: 'all', label: 'All 17 Capabilities' },
  { id: 'research', label: 'Research & Gap' },
  { id: 'creation', label: 'Articles & Bulk' },
  { id: 'publishing', label: 'Websites & Library' },
  { id: 'optimization', label: 'Audit, GSC & Refresh' },
];

export const SeoProductPage: React.FC<SeoProductPageProps> = ({
  onNavigate,
  onOpenLeadModal,
}) => {
  const [capFilter, setCapFilter] = useState<'all' | 'research' | 'creation' | 'publishing' | 'optimization'>('all');
  const [showAllCapabilities, setShowAllCapabilities] = useState(false);
  const [draftPreviewMode, setDraftPreviewMode] = useState<'edited' | 'original'>('edited');
  const [htmlCopied, setHtmlCopied] = useState(false);

  const [currency, setCurrency] = useState<'INR' | 'USD'>('INR');
  const [durationMonths, setDurationMonths] = useState<1 | 3 | 6 | 12>(1);
  const [openFaq, setOpenFaq] = useState<number>(0);

  const [fullName, setFullName] = useState('');
  const [websiteDomain, setWebsiteDomain] = useState('');
  const [emailOrPhone, setEmailOrPhone] = useState('');
  const [cmsTarget, setCmsTarget] = useState('WordPress (App Password)');
  const [selectedPlan, setSelectedPlan] = useState<'Starter' | 'Small Business' | 'Agency'>('Small Business');
  const [formSubmitting, setFormSubmitting] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formError, setFormError] = useState('');
  const [submittedRef, setSubmittedRef] = useState('');
  const [submittedPayload, setSubmittedPayload] = useState<ContactSubmissionPayload | null>(null);

  const otherProducts = DIGITAL_PRODUCTS.filter((p) => p.id !== 'seo-automation');

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleCopyArticleHtml = () => {
    setHtmlCopied(true);
    window.setTimeout(() => setHtmlCopied(false), 1800);
  };

  const activeDuration = SEO_DURATION_OPTIONS.find((d) => d.months === durationMonths) || SEO_DURATION_OPTIONS[0];

  const filteredCapabilities =
    capFilter === 'all'
      ? SEO_ALL_CAPABILITIES
      : SEO_ALL_CAPABILITIES.filter((c) => c.category === capFilter);

  const displayedCapabilities = showAllCapabilities ? filteredCapabilities : filteredCapabilities.slice(0, 6);

  const handleDemoSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (fullName.trim().length < 2 || !websiteDomain.trim()) {
      setFormError('Please enter your name, website URL or brand, and work email/phone.');
      return;
    }
    const { email, phone } = splitEmailOrPhone(emailOrPhone);
    const digits = (phone || '').replace(/\D/g, '').length;
    if (!email && digits < 7) {
      setFormError('Please enter a valid work email address or mobile number.');
      return;
    }
    setFormError('');
    setFormSubmitting(true);
    const payload: ContactSubmissionPayload = {
      fullName: fullName.trim(),
      email,
      phone,
      contact: emailOrPhone.trim(),
      companyOrWebsite: websiteDomain.trim(),
      selectedService: 'AI SEO Research & Publishing Platform (Digital Product)',
      projectNotes: `SEO Platform Demo | Plan: ${selectedPlan} (${durationMonths} mo / ${currency}) | CMS Target: ${cmsTarget}`,
      sourcePage: '/products/seo-automation',
    };
    try {
      const res = await submitContactInquiry(payload);
      setSubmittedPayload(payload);
      setSubmittedRef(res.referenceId);
      setFormSubmitted(true);
    } finally {
      setFormSubmitting(false);
    }
  };

  return (
    <article className="bg-white pb-20 overflow-x-clip">
      {/* 1. HERO WITH DASHBOARD PREVIEW */}
      <section className="pt-8 sm:pt-12 pb-14 bg-[radial-gradient(circle_at_14%_12%,#EEF5FF_0%,#F6F1FF_45%,#FFF4EF_84%,#FFFFFF_100%)] border-b border-[#DCE5FA]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-medium text-slate-500">
              <button type="button" onClick={() => onNavigate('/')} className="hover:text-[#090F2E] cursor-pointer">
                Home
              </button>
              <span aria-hidden="true">/</span>
              <button
                type="button"
                onClick={() => onNavigate('/products')}
                className="hover:text-[#090F2E] cursor-pointer"
              >
                Products
              </button>
              <span aria-hidden="true">/</span>
              <span className="text-[#090F2E] font-semibold">AI SEO Research &amp; Publishing</span>
            </nav>

            <button
              type="button"
              onClick={() => onNavigate('/products')}
              className="text-xs font-bold text-[#0066FF] hover:underline cursor-pointer"
            >
              ← All 5 Products
            </button>
          </div>

          <div className="mt-7 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 bg-white/90 border border-[#DCE5FA] shadow-xs px-3.5 py-1.5 rounded-full text-xs font-bold text-[#0066FF]">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span>Product P3 · AI SEO Research, Content &amp; Publishing</span>
              </div>

              <h1
                className="font-display text-[clamp(2.05rem,4.1vw,3.45rem)] font-extrabold text-[#090F2E] tracking-tight leading-[1.07]"
                style={{ textWrap: 'balance' }}
              >
                Research keywords. Create content.{' '}
                <span className="bg-gradient-to-r from-[#0066FF] via-[#6D28D9] to-[#E11D48] bg-clip-text text-transparent">
                  Publish and improve
                </span>{' '}
                from one workspace.
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                Aiplicity helps businesses and agencies turn SEO research into structured articles,
                publish to connected websites, and track results with Google Search Console and
                Analytics.
              </p>

              <div className="flex flex-wrap gap-2 text-xs font-semibold text-[#090F2E]">
                {[
                  'Keyword Research & Gap',
                  '2 Credits / Standard Article',
                  'WP · Shopify · Webflow · Blogger · Headless',
                  'GSC & GA4 Signal Loop',
                ].map((chip) => (
                  <span
                    key={chip}
                    className="inline-flex items-center gap-1.5 bg-white border border-[#DCE5FA] rounded-full px-3 py-1.5 shadow-2xs"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>{chip}</span>
                  </span>
                ))}
              </div>

              <div className="pt-1 flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() => scrollToSection('seo-demo-form')}
                  className="inline-flex items-center justify-center gap-2 aiplicity-btn-primary text-white text-sm sm:text-base font-bold px-6 py-3.5 rounded-2xl cursor-pointer"
                >
                  <span>Create your first draft</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('seo-workflow')}
                  className="inline-flex items-center justify-center gap-2 bg-white hover:bg-[#F8FAFF] text-[#090F2E] border border-[#DCE5FA] text-sm sm:text-base font-bold px-6 py-3.5 rounded-2xl cursor-pointer shadow-xs"
                >
                  <span>See how it works</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <SeoHeroDashboardVisual onExploreClick={() => scrollToSection('seo-workspace-preview')} />
            </div>
          </div>

          {/* Quick Jump Strip */}
          <div className="mt-10 pt-6 border-t border-[#DCE5FA]/80 flex flex-wrap items-center gap-2 text-xs">
            <span className="font-bold text-slate-500 mr-1">Explore sections:</span>
            {[
              { id: 'seo-workflow', label: 'Website → Measure Walkthrough' },
              { id: 'seo-workspace-preview', label: 'Interactive Sandbox' },
              { id: 'seo-pillars', label: '6 Core Features' },
              { id: 'seo-article-preview', label: 'Draft & Editor Diff' },
              { id: 'seo-integrations', label: 'Integrations' },
              { id: 'seo-pricing', label: 'Pricing & Credits' },
              { id: 'seo-faqs', label: 'FAQs' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className="px-3 py-1.5 rounded-full bg-white hover:bg-[#090F2E] hover:text-white text-[#090F2E] border border-[#DCE5FA] font-semibold transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 2. WEBSITE -> KEYWORD -> DRAFT -> PUBLISH -> MEASURE WALKTHROUGH */}
      <SeoStickyWalkthroughSection onCreateDraft={() => scrollToSection('seo-demo-form')} />

      {/* SIGNATURE SCROLL WORD REVEAL & ASYMMETRIC BENTO */}
      <SeoNarrativeAndBentoSection onCreateDraft={() => scrollToSection('seo-demo-form')} />

      {/* INTERACTIVE FULL-WIDTH WORKSPACE SANDBOX */}
      <SeoWorkspaceWalkthrough onStartDraftClick={() => scrollToSection('seo-demo-form')} />

      {/* 3. SIX MAIN FEATURE CARDS + ALL 17 CAPABILITIES */}
      <section
        id="seo-pillars"
        className="py-16 sm:py-20 bg-[radial-gradient(circle_at_85%_10%,#EEF5FF_0%,#F6F1FF_42%,#FFFFFF_90%)] border-b border-slate-200"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#0066FF] bg-white border border-[#DCE5FA] px-3.5 py-1.5 rounded-full">
              <Layers className="w-3.5 h-3.5" />
              <span>6 Core SEO Pillars + Full 17-Capability Workspace</span>
            </div>
            <h2
              className="mt-3 font-display text-[clamp(1.85rem,3.4vw,2.75rem)] font-extrabold text-[#090F2E] tracking-tight leading-[1.1]"
              style={{ textWrap: 'balance' }}
            >
              Six Core Engines Backed by 63 Workspace Pages &amp; 135 API Routes
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              Every module in Aiplicity SEO connects research, structured AI writing, quality
              checks, publishing, and Search Console feedback without switching tools.
            </p>
          </div>

          {/* Six Main Feature Cards */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SEO_SIX_PILLARS.map((pillar, idx) => {
              const Icon3D = PILLAR_ICONS[idx % PILLAR_ICONS.length];
              const surface = PILLAR_SURFACES[idx % PILLAR_SURFACES.length];
              return (
                <motion.div
                  key={pillar.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.32, delay: idx * 0.04 }}
                  className={`rounded-[28px] border ${surface} p-6 sm:p-7 flex flex-col justify-between shadow-[0_18px_40px_-22px_rgba(9,15,46,0.14)]`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <Icon3D className="w-11 h-11 shrink-0 drop-shadow-sm" />
                      <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-white/95 border border-[#DCE5FA] text-[#090F2E]">
                        {pillar.eyebrow}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-xl font-extrabold text-[#090F2E] leading-snug">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {pillar.description}
                    </p>

                    <div className="mt-4 rounded-2xl bg-white/90 border border-white p-4 space-y-2.5 shadow-2xs">
                      {pillar.bullets.map((pt) => (
                        <div key={pt} className="flex items-start gap-2 text-xs text-slate-700 leading-relaxed">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 mt-0.5 shrink-0" />
                          <span>{pt}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {pillar.dependency && (
                    <div className="mt-4 pt-3 border-t border-black/5 text-[11px] font-semibold text-amber-800">
                      Dependency Note: {pillar.dependency}
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* Complete Filterable 17-Capability Inventory */}
          <div id="seo-capabilities" className="mt-16 pt-12 border-t border-[#DCE5FA]">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
              <div>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#090F2E] tracking-tight">
                  Complete 17-Module Codebase Capability Index
                </h3>
                <p className="mt-1.5 text-sm text-slate-600">
                  Filter research, creation, publishing, and Search Console optimization modules.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {CAPABILITY_TABS.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => {
                      setCapFilter(t.id);
                      if (t.id !== 'all') setShowAllCapabilities(true);
                    }}
                    className={`px-3.5 py-2 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                      capFilter === t.id
                        ? 'bg-[#090F2E] text-white border-[#090F2E] shadow-xs'
                        : 'bg-white text-slate-700 border-[#DCE5FA] hover:border-[#0066FF]'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-7 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {displayedCapabilities.map((cap) => (
                <div
                  key={cap.number}
                  data-seo-capability-card
                  className="rounded-3xl bg-white border border-[#DCE5FA] p-5 flex flex-col justify-between shadow-2xs"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-nums text-xs font-extrabold text-[#0066FF] bg-[#EEF5FF] px-2.5 py-1 rounded-lg">
                        Module {cap.number}
                      </span>
                      <span className="text-[11px] font-semibold text-slate-500">{cap.badge}</span>
                    </div>
                    <h4 className="mt-3 text-base font-extrabold text-[#090F2E]">{cap.title}</h4>
                    <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">{cap.summary}</p>
                    <div className="mt-3.5 space-y-1.5">
                      {cap.points.map((pt) => (
                        <div key={pt} className="flex items-start gap-2 text-xs text-slate-700">
                          <Check className="w-3.5 h-3.5 text-emerald-600 mt-0.5 shrink-0" />
                          <span>{pt}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  {cap.dependency && (
                    <div className="mt-3 pt-2.5 border-t border-slate-100 text-[11px] font-semibold text-amber-700">
                      {cap.dependency}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {filteredCapabilities.length > 6 && (
              <div className="mt-7 text-center">
                <button
                  type="button"
                  onClick={() => setShowAllCapabilities((prev) => !prev)}
                  className="inline-flex items-center gap-2 bg-white hover:bg-[#090F2E] hover:text-white text-[#090F2E] border border-[#DCE5FA] text-xs font-bold px-5 py-3 rounded-xl transition-colors cursor-pointer shadow-xs"
                >
                  <span>
                    {showAllCapabilities
                      ? 'Show Top 6 Capabilities'
                      : `Inspect All ${filteredCapabilities.length} Workspace Capabilities`}
                  </span>
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 4. REAL GENERATED ARTICLE PREVIEW & EDITOR REVISIONS */}
      <section id="seo-article-preview" className="py-16 sm:py-20 bg-white border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0066FF]">
                Strongest Workflow Proof · Seed Keyword to Saved Draft
              </span>
              <h2 className="mt-2 font-display text-[clamp(1.8rem,3.4vw,2.75rem)] font-extrabold text-[#090F2E] tracking-tight leading-[1.1]">
                Generated Article Preview &amp; Writing Assistant Diff
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-slate-600">
                Inspect how a seed keyword turns into a structured draft (<strong>2 credits</strong>), gets refined
                for readability, H1–H3 tags &amp; CTR metadata, and exports as clean HTML or CMS post.
              </p>
            </div>

            <div className="inline-flex p-1 rounded-xl bg-[#F4F7FF] border border-[#DCE5FA] self-start lg:self-auto">
              <button
                type="button"
                onClick={() => setDraftPreviewMode('edited')}
                className={`px-4 py-2 rounded-lg text-xs font-bold cursor-pointer ${
                  draftPreviewMode === 'edited' ? 'bg-[#090F2E] text-white' : 'text-slate-600'
                }`}
              >
                Edited &amp; Ready to Publish
              </button>
              <button
                type="button"
                onClick={() => setDraftPreviewMode('original')}
                className={`px-4 py-2 rounded-lg text-xs font-bold cursor-pointer ${
                  draftPreviewMode === 'original' ? 'bg-[#0066FF] text-white' : 'text-slate-600'
                }`}
              >
                Initial Draft Baseline
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left: Structured Draft Preview */}
            <div className="lg:col-span-7 rounded-[28px] border border-[#DCE5FA] bg-[radial-gradient(circle_at_12%_12%,#EEF5FF_0%,#FFFFFF_65%)] p-6 sm:p-8 shadow-sm flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-mono font-bold text-[#0066FF] bg-white border border-[#DCE5FA] px-3 py-1 rounded-lg">
                    <Search className="w-3.5 h-3.5" />
                    <span>Keyword: {SEO_SAMPLE_EDITOR_DATA.seedKeyword}</span>
                  </span>
                  <span className="px-3 py-1 rounded-lg bg-emerald-50 text-emerald-700 font-bold">
                    {SEO_SAMPLE_EDITOR_DATA.creditsUsed}
                  </span>
                </div>

                <div className="rounded-2xl bg-white border border-[#DCE5FA] p-5 space-y-3">
                  <div>
                    <div className="text-[10px] font-bold uppercase text-slate-400">Meta Title Tag</div>
                    <h3 className="text-lg sm:text-xl font-extrabold text-[#090F2E] mt-0.5">
                      {draftPreviewMode === 'edited'
                        ? SEO_SAMPLE_EDITOR_DATA.afterTitle
                        : SEO_SAMPLE_EDITOR_DATA.beforeTitle}
                    </h3>
                  </div>

                  <div>
                    <div className="text-[10px] font-bold uppercase text-slate-400">Meta Description</div>
                    <p className="text-xs sm:text-sm text-slate-600 mt-0.5 leading-relaxed">
                      {draftPreviewMode === 'edited'
                        ? SEO_SAMPLE_EDITOR_DATA.afterMeta
                        : SEO_SAMPLE_EDITOR_DATA.beforeMeta}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 space-y-2 text-xs text-slate-700">
                    <div className="font-bold text-[#090F2E]">Generated Heading &amp; Schema Structure:</div>
                    <div className="rounded-xl bg-[#F8FAFF] border border-[#E7EEFA] p-3 font-mono text-[11px] space-y-1 text-[#090F2E]">
                      <div>H1: {SEO_SAMPLE_EDITOR_DATA.afterTitle}</div>
                      <div className="pl-3 text-slate-600">H2: Why Manual Spreadsheets Break Inquiry Follow-Ups</div>
                      <div className="pl-3 text-slate-600">H2: WhatsApp Auto-Capture → Counsellor SLA Assignment</div>
                      <div className="pl-3 text-slate-600">H2: Syncing Fee Ledgers, Demo Attendance &amp; Batch Alerts</div>
                      <div className="pl-3 text-[#0066FF]">+ FAQ / Summary Block · Schema JSON-LD · Internal Link Anchors</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-[#DCE5FA] flex flex-wrap items-center justify-between gap-3">
                <div className="text-xs text-slate-500">
                  Saved inside Articles Library · Ready for WordPress, Headless API or HTML Download
                </div>
                <button
                  type="button"
                  onClick={handleCopyArticleHtml}
                  className="inline-flex items-center gap-1.5 bg-[#090F2E] text-white text-xs font-bold px-4 py-2 rounded-xl cursor-pointer hover:opacity-90"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>{htmlCopied ? 'Clean HTML Copied!' : 'Copy Clean HTML'}</span>
                </button>
              </div>
            </div>

            {/* Right: Editor & CTR Revisions Panel */}
            <div className="lg:col-span-5 rounded-[28px] bg-[#090F2E] text-white border border-[#223069] p-6 sm:p-7 flex flex-col justify-between space-y-5">
              <div>
                <div className="text-xs font-bold text-[#38BDF8] uppercase tracking-wider">
                  Writing Assistant · CTR Optimizer · Content Refresh
                </div>
                <h3 className="mt-1.5 text-xl font-extrabold">
                  Transparent Pre-Publish Revisions
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
                  See exactly what changed between the raw first draft and the edited,
                  schema-structured version before pushing to your CMS.
                </p>

                <div className="mt-5 space-y-3">
                  {SEO_SAMPLE_EDITOR_DATA.editorFixes.map((item) => (
                    <div key={item.label} className="rounded-2xl bg-white/[0.06] border border-white/10 p-3.5 space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-white">{item.label}</span>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#0066FF]/30 text-sky-200">
                          {item.badge}
                        </span>
                      </div>
                      <div className="text-[11px] text-rose-200/90 line-through">Before: {item.before}</div>
                      <div className="text-[11px] text-emerald-300 font-semibold">After: {item.after}</div>
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => scrollToSection('seo-demo-form')}
                className="w-full rounded-xl bg-white text-[#090F2E] text-xs font-extrabold py-3 flex items-center justify-center gap-1.5 cursor-pointer hover:bg-sky-50"
              >
                <span>Create your first draft in Workspace</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. VERIFIED INTEGRATIONS */}
      <section id="seo-integrations" className="py-16 sm:py-20 bg-[#F7F9FF] border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-10">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#0066FF] bg-white border border-[#DCE5FA] px-3.5 py-1.5 rounded-full">
                <Globe className="w-3.5 h-3.5" />
                <span>CMS, Headless API &amp; Google Property Integrations</span>
              </div>
              <h2 className="mt-3 font-display text-[clamp(1.8rem,3.3vw,2.65rem)] font-extrabold text-[#090F2E] tracking-tight">
                Publish Where Your Content Lives—Or Start Without a CMS
              </h2>
            </div>

            <div className="rounded-2xl bg-amber-50 border border-amber-200 px-4 py-3 text-xs text-amber-900 max-w-md">
              <strong className="font-bold">Integration Verification Scope:</strong> Publishing code paths for WordPress, Shopify, Webflow, Blogger, and Headless API are verified in code; confirm live site delivery with your connected credentials before enabling Autopilot.
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SEO_INTEGRATIONS.map((intg) => (
              <div
                key={intg.id}
                className={`rounded-[26px] border ${intg.surface} p-6 flex flex-col justify-between shadow-2xs`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-lg font-extrabold text-[#090F2E]">{intg.name}</h3>
                    <span
                      className="text-[10px] font-bold px-2.5 py-1 rounded-full text-white shrink-0"
                      style={{ backgroundColor: intg.accent }}
                    >
                      {intg.tag}
                    </span>
                  </div>
                  <p className="mt-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed">{intg.detail}</p>
                  <div className="mt-4 space-y-2">
                    {intg.capabilities.map((cap) => (
                      <div key={cap} className="flex items-start gap-2 text-xs text-[#090F2E]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 mt-0.5 shrink-0" />
                        <span>{cap}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="mt-4 pt-3 border-t border-black/10 text-[11px] text-slate-500 font-medium">
                  {intg.setupNote}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. USE CASES FOR BLOGGERS, SMALL BUSINESSES & AGENCIES */}
      <section id="seo-use-cases" className="py-16 sm:py-20 bg-white border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="max-w-3xl mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0066FF]">
              Built for Every Publishing Team
            </span>
            <h2 className="mt-2 font-display text-[clamp(1.8rem,3.3vw,2.65rem)] font-extrabold text-[#090F2E] tracking-tight">
              Tailored Workflows for Bloggers, Small Businesses &amp; SEO Agencies
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              Includes specialized modules for Brand Voice, Author Profiles, Local SEO, Shopify Optimization,
              Image SEO, Translation &amp; AI Cover Images.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SEO_USE_CASES.map((uc, idx) => (
              <div
                key={uc.persona}
                className={`rounded-[28px] border p-6 sm:p-7 flex flex-col justify-between ${
                  idx === 1
                    ? 'bg-[#090F2E] text-white border-[#1E2E70] shadow-lg'
                    : 'bg-[radial-gradient(circle_at_15%_15%,#EEF5FF_0%,#FFFFFF_75%)] border-[#DCE5FA] text-[#090F2E]'
                }`}
              >
                <div>
                  <div
                    className={`text-xs font-bold ${
                      idx === 1 ? 'text-[#38BDF8]' : 'text-[#0066FF]'
                    }`}
                  >
                    {uc.highlight}
                  </div>
                  <h3 className="mt-2 text-xl font-extrabold">{uc.persona}</h3>
                  <p
                    className={`mt-2 text-xs sm:text-sm leading-relaxed ${
                      idx === 1 ? 'text-slate-300' : 'text-slate-600'
                    }`}
                  >
                    {uc.tagline}
                  </p>

                  <div className="mt-5 space-y-2.5">
                    {uc.features.map((feat) => (
                      <div key={feat} className="flex items-start gap-2 text-xs leading-relaxed">
                        <CheckCircle2
                          className={`w-4 h-4 mt-0.5 shrink-0 ${
                            idx === 1 ? 'text-emerald-400' : 'text-emerald-600'
                          }`}
                        />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => scrollToSection('seo-demo-form')}
                  className={`mt-6 w-full py-2.5 rounded-xl text-xs font-bold cursor-pointer ${
                    idx === 1
                      ? 'bg-white text-[#090F2E] hover:bg-sky-50'
                      : 'bg-[#090F2E] text-white hover:opacity-95'
                  }`}
                >
                  Create your first draft →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. PRICING & CREDITS EXPLANATION */}
      <section
        id="seo-pricing"
        className="py-16 sm:py-20 bg-[radial-gradient(circle_at_50%_0%,#EEF5FF_0%,#FFFFFF_70%)] border-b border-slate-200"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#0066FF] bg-white border border-[#DCE5FA] px-3.5 py-1.5 rounded-full">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Billing-Matched Pricing · {SEO_ARTICLE_CREDIT_COST} Credits per Standard Article</span>
            </div>
            <h2 className="mt-3 font-display text-[clamp(1.85rem,3.4vw,2.75rem)] font-extrabold text-[#090F2E] tracking-tight">
              Simple Monthly Plans Aligned Directly With Platform Credits
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600">
              Each standard article generation costs <strong>{SEO_ARTICLE_CREDIT_COST} credits</strong>. Multi-month billing includes up to 30% savings (3m -10%, 6m -20%, 12m -30%).
            </p>

            {/* Currency + Billing Duration Controls */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <div className="inline-flex p-1 rounded-xl bg-white border border-[#DCE5FA] shadow-2xs">
                {(['INR', 'USD'] as const).map((cur) => (
                  <button
                    key={cur}
                    type="button"
                    onClick={() => setCurrency(cur)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                      currency === cur ? 'bg-[#090F2E] text-white' : 'text-slate-600'
                    }`}
                  >
                    {cur === 'INR' ? '₹ INR (Razorpay)' : '$ USD (Stripe)'}
                  </button>
                ))}
              </div>

              <div className="inline-flex flex-wrap p-1 rounded-xl bg-white border border-[#DCE5FA] shadow-2xs gap-1">
                {SEO_DURATION_OPTIONS.map((opt) => (
                  <button
                    key={opt.months}
                    type="button"
                    onClick={() => setDurationMonths(opt.months)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                      durationMonths === opt.months ? 'bg-[#0066FF] text-white' : 'text-slate-600'
                    }`}
                  >
                    {opt.label}
                    {opt.discount > 0 ? ` (-${Math.round(opt.discount * 100)}%)` : ''}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {SEO_BILLING_PLANS.map((plan) => {
              const basePrice = currency === 'INR' ? plan.priceInrMonthly : plan.priceUsdMonthly;
              const unitMonthly = Math.floor(basePrice * (1 - activeDuration.discount));
              const isHighlight = plan.id === 'pro';

              return (
                <div
                  key={plan.id}
                  data-seo-plan-card
                  className={`rounded-[28px] border p-6 sm:p-7 flex flex-col justify-between ${
                    isHighlight
                      ? 'bg-[#090F2E] text-white border-[#1E2E70] shadow-[0_24px_60px_-20px_rgba(9,15,46,0.45)]'
                      : 'bg-white text-[#090F2E] border-[#DCE5FA] shadow-xs'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-xl font-extrabold">{plan.name}</h3>
                      {plan.badge && (
                        <span
                          className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${
                            isHighlight ? 'bg-[#0066FF] text-white' : 'bg-[#EEF5FF] text-[#0066FF]'
                          }`}
                        >
                          {plan.badge}
                        </span>
                      )}
                    </div>

                    <div className="mt-4 flex items-baseline gap-1.5">
                      <span className="font-display text-3xl sm:text-4xl font-extrabold font-mono-nums">
                        {currency === 'INR' ? `₹${unitMonthly.toLocaleString('en-IN')}` : `$${unitMonthly}`}
                      </span>
                      <span className={`text-xs ${isHighlight ? 'text-slate-300' : 'text-slate-500'}`}>
                        / month{durationMonths > 1 ? ` · billed ${durationMonths}m` : ''}
                      </span>
                    </div>

                    <div
                      className={`mt-3 rounded-xl px-3.5 py-2.5 text-xs font-bold flex items-center justify-between ${
                        isHighlight
                          ? 'bg-white/10 text-sky-200 border border-white/10'
                          : 'bg-[#F4F7FF] text-[#090F2E] border border-[#DCE5FA]'
                      }`}
                    >
                      <span>{plan.creditsPerMonth} monthly credits</span>
                      <span>Up to {plan.standardArticles} articles/mo</span>
                    </div>

                    <p
                      className={`mt-3 text-xs leading-relaxed ${
                        isHighlight ? 'text-slate-300' : 'text-slate-600'
                      }`}
                    >
                      {plan.idealFor}
                    </p>

                    <div className="mt-5 space-y-2.5">
                      {plan.features.map((feat) => (
                        <div key={feat} className="flex items-start gap-2 text-xs leading-relaxed">
                          <CheckCircle2
                            className={`w-4 h-4 mt-0.5 shrink-0 ${
                              isHighlight ? 'text-emerald-400' : 'text-emerald-600'
                            }`}
                          />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSelectedPlan(plan.name as 'Starter' | 'Small Business' | 'Agency');
                      scrollToSection('seo-demo-form');
                    }}
                    className={`mt-6 w-full py-3 rounded-xl text-xs sm:text-sm font-bold cursor-pointer ${
                      isHighlight
                        ? 'aiplicity-btn-primary text-white'
                        : 'bg-[#090F2E] text-white hover:opacity-90'
                    }`}
                  >
                    Select {plan.name} &amp; Create First Draft →
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. FAQS & CREATE YOUR FIRST DRAFT FORM */}
      <section id="seo-faqs" className="py-16 sm:py-20 bg-white border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* FAQs + Honest Scope Box */}
          <div className="lg:col-span-6 space-y-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#0066FF]">
                Setup, Credits &amp; Publishing FAQs
              </span>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-[#090F2E] tracking-tight">
                Setup, Credits, CMS Sync &amp; Scope Transparency
              </h2>
            </div>

            <div className="space-y-3 pt-2">
              {SEO_FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.question}
                    className="rounded-2xl border border-slate-200 bg-[#FAFBFD] overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                    >
                      <span className="text-sm font-bold text-[#090F2E]">{faq.question}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#0066FF] shrink-0 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3 bg-white">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="rounded-2xl bg-[#F4F7FF] border border-[#DCE5FA] p-4 flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-[#0066FF] shrink-0 mt-0.5" />
              <div className="text-xs text-slate-600 leading-relaxed">
                <strong className="text-[#090F2E]">Evidence &amp; Retired Module Scope:</strong>{' '}
                Capability list is mapped directly from Aiplicity SEO codebase (63 dashboard pages &amp; 135 API routes). Retired features (ChatGPT live mention tracker, GEO simulator, social auto-distribution, AdSense estimates, Job Board APIs) are excluded cleanly without unverified promises.
              </div>
            </div>
          </div>

          {/* Right Form: Create Your First Draft / Walkthrough */}
          <div id="seo-demo-form" className="lg:col-span-6">
            <div className="rounded-[30px] p-[2px] bg-gradient-to-br from-[#0066FF] via-[#6D28D9] to-[#E11D48] shadow-[0_28px_65px_-22px_rgba(0,102,255,0.28)]">
              <div className="rounded-[28px] bg-white p-6 sm:p-8">
                <div className="inline-flex items-center gap-2 text-xs font-bold text-[#0066FF] bg-[#EEF5FF] px-3 py-1 rounded-full">
                  <span>Start Your First SEO Workspace &amp; Draft</span>
                </div>
                <h3 className="mt-3 font-display text-2xl font-extrabold text-[#090F2E]">
                  Create Your First Draft or Book Live Setup
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-slate-600">
                  Share your domain and publishing target (<strong>Starter</strong>, <strong>Small Business</strong>, or <strong>Agency</strong>)
                  and we will walk you through keyword research, draft creation &amp; integration testing.
                </p>

                {formSubmitted ? (
                  <div className="mt-6 rounded-2xl bg-emerald-50 border border-emerald-200 p-6 text-center space-y-3">
                    <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                    {submittedRef && (
                      <div className="inline-block font-mono text-[11px] font-bold text-[#0066FF] bg-white px-3 py-1 rounded-full border border-[#DCE5FA]">
                        Reference: {submittedRef}
                      </div>
                    )}
                    <div className="text-base font-extrabold text-[#090F2E]">
                      SEO Platform Request Received
                    </div>
                    <p className="text-xs text-slate-600">
                      Thank you, <strong>{fullName}</strong>! Your walkthrough brief for{' '}
                      <strong>{websiteDomain}</strong> ({selectedPlan} · {cmsTarget}) has been sent
                      to enquire@aiplicity.io.
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                      {submittedPayload && (
                        <a
                          href={buildMailtoInquiryUrl(submittedPayload, submittedRef || 'AIPL-SEO')}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-white border border-[#DCE5FA] px-3.5 py-2 text-xs font-bold text-[#0066FF]"
                        >
                          Email Brief Directly
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => {
                          setFormSubmitted(false);
                          setSubmittedRef('');
                        }}
                        className="text-xs font-bold text-[#090F2E] hover:underline cursor-pointer"
                      >
                        Submit another website
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleDemoSubmit} className="mt-5 space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-[#090F2E] mb-1">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. Rohan Kulkarni"
                        className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-[#090F2E] focus:outline-none focus:border-[#0066FF]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#090F2E] mb-1">
                        Website Domain *
                      </label>
                      <input
                        type="text"
                        value={websiteDomain}
                        onChange={(e) => setWebsiteDomain(e.target.value)}
                        placeholder="e.g. https://yourcompany.com"
                        className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-[#090F2E] focus:outline-none focus:border-[#0066FF]"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label className="block text-xs font-bold text-[#090F2E] mb-1">
                          Work Email or Phone *
                        </label>
                        <input
                          type="text"
                          value={emailOrPhone}
                          onChange={(e) => setEmailOrPhone(e.target.value)}
                          placeholder="growth@company.com / +91..."
                          className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-[#090F2E] focus:outline-none focus:border-[#0066FF]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-[#090F2E] mb-1">
                          Publishing Setup
                        </label>
                        <select
                          value={cmsTarget}
                          onChange={(e) => setCmsTarget(e.target.value)}
                          className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm text-[#090F2E] bg-white focus:outline-none focus:border-[#0066FF]"
                        >
                          <option>WordPress (App Password)</option>
                          <option>Shopify Store Blog</option>
                          <option>Webflow CMS</option>
                          <option>Blogger (Google OAuth)</option>
                          <option>Custom Website / Headless API</option>
                          <option>Manual HTML Export (No CMS)</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <div className="block text-xs font-bold text-[#090F2E] mb-1.5">
                        Preferred Plan
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {(['Starter', 'Small Business', 'Agency'] as const).map((p) => (
                          <button
                            key={p}
                            type="button"
                            onClick={() => setSelectedPlan(p)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                              selectedPlan === p
                                ? 'bg-[#090F2E] text-white border-[#090F2E]'
                                : 'bg-white text-slate-600 border-slate-200 hover:border-[#0066FF]'
                            }`}
                          >
                            {p}
                          </button>
                        ))}
                      </div>
                    </div>

                    {formError && <p className="text-xs font-semibold text-rose-600">{formError}</p>}

                    <button
                      type="submit"
                      disabled={formSubmitting}
                      className="w-full aiplicity-btn-primary text-white text-sm font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                    >
                      <span>{formSubmitting ? 'Submitting Request...' : 'Create your first draft'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    <div className="pt-2 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-[#0066FF]" /> Lane No. 2, Karve Nagar, Pune
                      </span>
                      <span className="flex items-center gap-1">
                        <Mail className="w-3.5 h-3.5 text-[#0066FF]" /> enquire@aiplicity.io
                      </span>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EXPLORE OTHER SAAS PRODUCTS */}
      <section className="pt-14 max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-display text-2xl font-extrabold text-[#090F2E] tracking-tight">
            Explore Other Aiplicity SaaS Products
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('/products')}
            className="text-sm font-bold text-[#0066FF] hover:underline cursor-pointer"
          >
            View all 5 products →
          </button>
        </div>
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {otherProducts.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(buildProductDetailPath(item.slug))}
              className="text-left rounded-2xl border border-[#DCE5FA] bg-[#F8FAFF] hover:bg-white hover:border-[#0066FF] p-5 transition-all cursor-pointer group"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono-nums font-bold px-2.5 py-1 rounded-lg bg-[#090F2E] text-white">
                  {item.number}
                </span>
                <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#0066FF]" />
              </div>
              <div className="mt-3 text-base font-extrabold text-[#090F2E] group-hover:text-[#0066FF]">
                {item.name}
              </div>
              <div className="text-xs text-slate-500 mt-0.5">{item.badgeLabel}</div>
            </button>
          ))}
        </div>
      </section>
    </article>
  );
};


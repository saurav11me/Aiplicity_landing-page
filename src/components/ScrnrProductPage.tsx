import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Layers,
  Mail,
  MapPin,
} from 'lucide-react';
import { DIGITAL_PRODUCTS, DigitalProductItem } from '../data/aiplicityData';
import {
  SCRNR_FAQS,
  SCRNR_FEATURE_MODULES,
  SCRNR_QUESTION_TYPES,
  SCRNR_ROLE_CARDS,
  ScrnrFeatureModule,
} from '../data/scrnrProductData';
import { buildProductDetailPath } from '../utils/router';
import {
  buildMailtoInquiryUrl,
  ContactSubmissionPayload,
  splitEmailOrPhone,
  submitContactInquiry,
} from '../utils/contactSubmit';
import {
  ScrnrHeroDashboardVisual,
  ScrnrWorkspaceWalkthrough,
} from './ScrnrWorkspacePreview';
import {
  ScrnrNarrativeAndBentoSection,
  ScrnrStickyLifecycleSection,
} from './ScrnrScrollSections';
import {
  GlossyAnalyticsPulseIcon,
  GlossyBotVisorIcon,
  GlossyCodeTerminalIcon,
  GlossyCreatorCollabIcon,
  GlossySaaSModuleIcon,
  GlossyShieldBadgeIcon,
  GlossyStarMedalIcon,
} from './Brand3DIcons';

interface ScrnrProductPageProps {
  onNavigate: (path: string) => void;
  onOpenLeadModal: (prefillService?: string) => void;
}

const INVENTORY_CATEGORIES: Array<'All' | ScrnrFeatureModule['category']> = [
  'All',
  'Authoring & AI',
  'Technical & Comm',
  'Campus & TPO',
  'Proctoring & Reports',
  'Org & SSO/ATS',
];

const CATEGORY_STYLE: Record<
  ScrnrFeatureModule['category'],
  { bg: string; border: string; Icon: React.FC<{ className?: string }> }
> = {
  'Authoring & AI': {
    bg: 'bg-[radial-gradient(circle_at_16%_14%,#E0F2FE_0%,#F4EEFF_65%,#FFFFFF_100%)]',
    border: 'border-[#BAE6FD]',
    Icon: GlossyBotVisorIcon,
  },
  'Technical & Comm': {
    bg: 'bg-[radial-gradient(circle_at_16%_14%,#EEF5FF_0%,#E0F2FE_65%,#FFFFFF_100%)]',
    border: 'border-[#DCE5FF]',
    Icon: GlossyCodeTerminalIcon,
  },
  'Campus & TPO': {
    bg: 'bg-[radial-gradient(circle_at_16%_14%,#FFF3E8_0%,#FCE7F3_65%,#FFFFFF_100%)]',
    border: 'border-[#F6DDD6]',
    Icon: GlossyCreatorCollabIcon,
  },
  'Proctoring & Reports': {
    bg: 'bg-[radial-gradient(circle_at_16%_14%,#ECFDF5_0%,#E6F7FF_65%,#FFFFFF_100%)]',
    border: 'border-[#CFEFE4]',
    Icon: GlossyAnalyticsPulseIcon,
  },
  'Org & SSO/ATS': {
    bg: 'bg-[radial-gradient(circle_at_16%_14%,#F0F9FF_0%,#EEF2FF_65%,#FFFFFF_100%)]',
    border: 'border-[#DCE5FA]',
    Icon: GlossyShieldBadgeIcon,
  },
};

const ROLE_3D_ICONS = [
  GlossySaaSModuleIcon,
  GlossyCreatorCollabIcon,
  GlossyCodeTerminalIcon,
  GlossyStarMedalIcon,
];

const ORG_TYPE_OPTIONS = [
  'Company Recruiting / Talent Team',
  'College / University TPO & Placement Cell',
  'Training Academy / EdTech Assessment Team',
  'Enterprise IT & Multi-Campus',
];

const DEMO_FOCUS_AREAS = [
  'Coding & SQL Labs',
  '15 Question Formats & AI Studio',
  'Communication & Speech',
  'TPO / HOD Mixed CSV Workspace',
  'Proctoring, Scorecards & SSO/ATS',
];

export const ScrnrProductPage: React.FC<ScrnrProductPageProps> = ({
  onNavigate,
  onOpenLeadModal,
}) => {
  const [categoryFilter, setCategoryFilter] = useState<'All' | ScrnrFeatureModule['category']>('All');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Focused demo enquiry form
  const [name, setName] = useState('');
  const [orgName, setOrgName] = useState('');
  const [contact, setContact] = useState('');
  const [orgType, setOrgType] = useState(ORG_TYPE_OPTIONS[0]);
  const [selectedAreas, setSelectedAreas] = useState<string[]>([
    'Coding & SQL Labs',
    'TPO / HOD Mixed CSV Workspace',
  ]);
  const [formError, setFormError] = useState<string | null>(null);
  const [formSubmitting, setFormSubmitting] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [submittedRef, setSubmittedRef] = useState('');
  const [submittedPayload, setSubmittedPayload] = useState<ContactSubmissionPayload | null>(null);

  const otherProducts: DigitalProductItem[] = DIGITAL_PRODUCTS.filter((p) => p.id !== 'assessment');
  const filteredModules =
    categoryFilter === 'All'
      ? SCRNR_FEATURE_MODULES
      : SCRNR_FEATURE_MODULES.filter((m) => m.category === categoryFilter);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const toggleArea = (area: string) => {
    setSelectedAreas((prev) =>
      prev.includes(area) ? prev.filter((item) => item !== area) : [...prev, area]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setFormError('Please enter your full name.');
      return;
    }
    if (orgName.trim().length < 2) {
      setFormError('Please enter your company or college name.');
      return;
    }
    const { email, phone } = splitEmailOrPhone(contact);
    const digits = (phone || '').replace(/\D/g, '').length;
    if (!email && digits < 7) {
      setFormError('Please enter a valid work email address or mobile number.');
      return;
    }
    setFormError(null);
    setFormSubmitting(true);
    const payload: ContactSubmissionPayload = {
      fullName: name.trim(),
      email,
      phone,
      contact: contact.trim(),
      companyOrWebsite: orgName.trim(),
      selectedService: 'Scrnr Assessment Platform (Digital Product)',
      projectNotes: `Scrnr Demo Request | Organization Type: ${orgType} | Capabilities: ${selectedAreas.join(', ') || 'Full Assessment Suite'}`,
      sourcePage: '/products/scrnr',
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
      {/* 1. Luminous Hero Section */}
      <section className="relative pt-10 pb-14 bg-[radial-gradient(circle_at_15%_12%,#E0F2FE_0%,#EEF5FF_42%,#F5F0FF_84%,#FFFFFF_100%)] border-b border-[#DCE5FA] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none -top-24 left-1/3 w-[680px] h-[320px] absolute rounded-full bg-gradient-to-r from-[#0284C7]/16 via-[#0066FF]/14 to-[#6D28D9]/14 blur-3xl"
        />

        <div className="relative z-10 max-w-[1220px] mx-auto px-4 sm:px-6">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center justify-between gap-3 text-xs font-medium text-slate-500"
          >
            <div className="flex items-center gap-2">
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/');
                }}
                className="hover:text-[#090F2E]"
              >
                Home
              </a>
              <span aria-hidden="true">/</span>
              <a
                href="/products"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/products');
                }}
                className="hover:text-[#090F2E]"
              >
                Products
              </a>
              <span aria-hidden="true">/</span>
              <span className="text-[#090F2E] font-semibold">Scrnr Assessment Platform</span>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('/products')}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0284C7] hover:text-[#0066FF] cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>All 5 Products</span>
            </button>
          </nav>

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6"
            >
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full bg-white/95 border border-[#DCE5FA] px-3.5 py-1.5 text-xs font-bold text-[#0284C7] shadow-xs">
                <span>Product P2 · Scrnr Assessment Suite</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#090F2E]">15 Question Types · TPO &amp; Company Drives</span>
              </div>

              <h1
                className="mt-4 font-display text-[clamp(2.1rem,4vw,3.45rem)] font-extrabold text-[#090F2E] tracking-tight leading-[1.07]"
                style={{ textWrap: 'balance' }}
              >
                Assess Skills Across{' '}
                <span className="bg-gradient-to-r from-[#0284C7] via-[#0066FF] to-[#6D28D9] bg-clip-text text-transparent">
                  Coding, SQL, Communication &amp; Campus Drives.
                </span>
              </h1>

              <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                Build multi-section tests, manage nested question banks with 15 formats, run live
                Java/Python/JS/C++/C and SQL tests, empower College TPOs &amp; HODs, monitor policy
                proctoring, and export role-based scorecards.
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {[
                  '15 Question Formats',
                  '5 Coding Runners + SQL',
                  'TPO & HOD Workspace',
                  'Google / SAML & ATS Routes',
                ].map((pill) => (
                  <span
                    key={pill}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white/95 border border-[#DCE5FA] px-3 py-1 text-xs font-semibold text-[#090F2E]"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>{pill}</span>
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                <button
                  type="button"
                  onClick={() => scrollToSection('scrnr-demo-form')}
                  className="inline-flex items-center justify-center gap-2 aiplicity-btn-primary text-white text-sm font-bold px-6 py-3.5 rounded-xl cursor-pointer shadow-lg shadow-[#0066FF]/20"
                >
                  <span>Book Scrnr Walkthrough</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('scrnr-workspace-preview')}
                  className="inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-[#090F2E] border border-[#DCE5FA] text-sm font-bold px-5 py-3.5 rounded-xl transition-colors cursor-pointer"
                >
                  <span>Explore Live Sandbox</span>
                </button>
              </div>
            </motion.div>

            {/* Right Interactive Hero Workstation Preview */}
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6"
            >
              <ScrnrHeroDashboardVisual
                onExploreClick={() => scrollToSection('scrnr-workspace-preview')}
              />
            </motion.div>
          </div>

          <div className="mt-8 pt-6 border-t border-[#DCE5FA] flex flex-wrap items-center gap-2 text-xs font-bold">
            <span className="text-slate-500 mr-1">Jump to:</span>
            {[
              { label: 'Interactive Sandbox', target: 'scrnr-workspace-preview' },
              { label: 'Execution Bento', target: 'scrnr-bento' },
              { label: '6-Stage Flow', target: 'scrnr-workflow' },
              { label: 'All 12 Modules', target: 'scrnr-modules' },
              { label: 'Roles & Readiness', target: 'scrnr-roles' },
              { label: 'FAQs', target: 'scrnr-faqs' },
              { label: 'Book Demo', target: 'scrnr-demo-form' },
            ].map((navItem) => (
              <button
                key={navItem.target}
                type="button"
                onClick={() => scrollToSection(navItem.target)}
                className="px-3 py-1.5 rounded-xl bg-white/95 border border-[#DCE5FA] text-[#090F2E] hover:border-[#0284C7] hover:text-[#0284C7] transition-colors cursor-pointer"
              >
                {navItem.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Interactive 6-Module SaaS Workspace Explorer */}
      <ScrnrWorkspaceWalkthrough />

      {/* 3. Homepage-Matched Sticky Word Reveal + 3D Asymmetric Bento */}
      <ScrnrNarrativeAndBentoSection onScrollToDemo={() => scrollToSection('scrnr-demo-form')} />

      {/* 4. Sticky 6-Stage Lifecycle 3D Dock */}
      <ScrnrStickyLifecycleSection onScrollToDemo={() => scrollToSection('scrnr-demo-form')} />

      {/* 5. Dark Supported 15 Question Formats Wall */}
      <section className="relative py-18 bg-[#070B24] text-white border-b border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3.5 py-1 text-xs font-bold text-[#38BDF8]">
            Comprehensive Assessment Format Library
          </span>
          <h2 className="mt-3 font-display text-2xl sm:text-4xl font-extrabold tracking-tight">
            All 15 Question Types Included Out of the Box
          </h2>
          <p className="mt-2.5 text-sm text-slate-300 max-w-2xl mx-auto">
            Mix objective, coding, live SQL schema, workplace judgment, reading comprehension, and
            audio/speaking formats inside any multi-section exam.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-2.5">
            {SCRNR_QUESTION_TYPES.map((qType) => (
              <span
                key={qType}
                className="px-4 py-2 rounded-xl bg-white/[0.07] border border-white/15 text-xs sm:text-sm font-bold text-white"
              >
                {qType}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Complete 12-Module Radial Pastel Directory */}
      <section
        id="scrnr-modules"
        className="py-20 bg-[radial-gradient(circle_at_15%_15%,#E0F2FE_0%,#F6F0FF_52%,#FFF5F0_100%)] border-b border-[#DCE5FA]"
      >
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6 space-y-16">
          <div>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#DCE5FA] px-3.5 py-1 text-xs font-bold text-[#0284C7]">
                  Complete 12-Module Platform Specification
                </span>
                <h2 className="mt-3 font-display text-2xl sm:text-4xl font-extrabold text-[#090F2E] tracking-tight">
                  Everything You Can Build &amp; Manage in Scrnr
                </h2>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {INVENTORY_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategoryFilter(cat)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer transition-colors ${
                      categoryFilter === cat
                        ? 'bg-[#090F2E] text-white shadow-sm'
                        : 'bg-white border border-[#DCE5FA] text-slate-600 hover:text-[#090F2E]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredModules.map((mod, idx) => {
                const style = CATEGORY_STYLE[mod.category];
                const ModIcon = style.Icon;
                return (
                  <motion.div
                    key={mod.id}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.05 }}
                    transition={{ duration: 0.35, delay: Math.min(idx * 0.03, 0.2) }}
                    className={`rounded-[28px] border ${style.border} ${style.bg} p-6 shadow-[0_18px_44px_-22px_rgba(9,15,46,0.16)] flex flex-col justify-between hover:border-[#0284C7] transition-colors`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <ModIcon className="w-10 h-10 shrink-0 drop-shadow-sm" />
                        <span className="px-2.5 py-1 rounded-full bg-white/95 border border-[#DCE5FA] text-[#090F2E] text-[10px] font-extrabold">
                          {mod.number} · {mod.title}
                        </span>
                      </div>
                      <h3 className="mt-4 text-base sm:text-lg font-extrabold text-[#090F2E] leading-snug">
                        {mod.headline}
                      </h3>
                      <div className="mt-4 rounded-2xl bg-white/95 border border-white p-3.5 space-y-2 text-xs text-[#090F2E]">
                        {mod.bullets.map((b) => (
                          <div key={b} className="flex items-start gap-2 font-medium">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 mt-0.5 shrink-0" />
                            <span>{b}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="mt-4 text-[11px] font-semibold text-slate-600">{mod.note}</div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* 4 Role Workspaces + Provider Configuration Readiness */}
          <div id="scrnr-roles" className="space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {SCRNR_ROLE_CARDS.map((card, idx) => {
                const RIcon = ROLE_3D_ICONS[idx % ROLE_3D_ICONS.length];
                return (
                  <div
                    key={card.role}
                    className="rounded-[26px] bg-white/95 border border-[#DCE5FA] p-5 shadow-sm flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <RIcon className="w-10 h-10 shrink-0" />
                        <span className="px-2.5 py-0.5 rounded-full bg-[#E0F2FE] text-[#0284C7] text-[10px] font-bold">
                          {card.badge}
                        </span>
                      </div>
                      <h3 className="mt-3 text-base font-extrabold text-[#090F2E]">{card.role}</h3>
                      <p className="mt-2 text-xs text-slate-600 leading-relaxed">{card.summary}</p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap gap-1.5">
                      {card.tags.map((t) => (
                        <span
                          key={t}
                          className="px-2 py-0.5 rounded-md bg-[#F8FAFF] border border-[#DCE5FA] text-[10px] font-bold text-[#090F2E]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="rounded-[28px] bg-[#090F2E] text-white border border-[#223069] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="max-w-3xl space-y-2">
                <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#38BDF8]">
                  <Layers className="w-4 h-4" />
                  <span>Transparent Configuration &amp; Enterprise Setup Notes</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  <strong>Provider Integrations Confirmed at Onboarding:</strong> AI Studio question
                  generation and Speaking / Read-Aloud speech transcription require configured
                  provider credentials per organization. Organization-level Google Workspace SSO,
                  SAML sign-in, and ATS webhook delivery endpoints are wired on the backend and
                  activated with your IT admin keys.
                </p>
              </div>
              <button
                type="button"
                onClick={() => scrollToSection('scrnr-demo-form')}
                className="shrink-0 bg-white text-[#090F2E] text-xs sm:text-sm font-bold px-5 py-3 rounded-xl cursor-pointer self-start lg:self-auto"
              >
                Request Sandbox Credentials →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 7. FAQs & Focused Scrnr Demo Booking Form */}
      <section id="scrnr-faqs" className="py-20 bg-white">
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-wider text-[#0284C7]">
              Scrnr Frequently Asked Questions
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-[#090F2E]">
              Coding Runners, Mixed Campus CSVs, Proctoring &amp; SSO FAQs
            </h2>

            <div className="mt-6 space-y-3">
              {SCRNR_FAQS.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={faq.question}
                    className="rounded-2xl border border-[#DCE5FA] bg-[#F8FAFF] overflow-hidden"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left font-bold text-sm text-[#090F2E] cursor-pointer"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#0284C7] shrink-0 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-[#DCE5FA] pt-3 bg-white">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Demo Booking Form */}
          <div
            id="scrnr-demo-form"
            className="lg:col-span-6 rounded-[30px] p-[2px] bg-gradient-to-br from-[#0284C7] via-[#0066FF] to-[#6D28D9] shadow-[0_24px_60px_-20px_rgba(9,15,46,0.3)]"
          >
            <div className="rounded-[28px] bg-white p-6 sm:p-8">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#E0F2FE] px-3 py-1 text-xs font-bold text-[#0284C7]">
                Book Scrnr Live Platform Demo
              </div>
              <h3 className="mt-3 text-xl sm:text-2xl font-extrabold text-[#090F2E]">
                Launch Skills Tests, Campus Drives &amp; Coding Labs on Scrnr
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm text-slate-600">
                Share your recruiting or college TPO workflow requirements for a live demo of test
                authoring, SQL/Coding runners, AI Studio &amp; enterprise integrations.
              </p>

              {formSubmitted ? (
                <div className="mt-6 rounded-2xl bg-emerald-50 border border-emerald-200 p-6 text-center space-y-3">
                  <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
                  {submittedRef && (
                    <div className="inline-block font-mono text-[11px] font-bold text-[#0284C7] bg-white px-3 py-1 rounded-full border border-[#BAE6FD]">
                      Reference: {submittedRef}
                    </div>
                  )}
                  <div className="text-base font-extrabold text-[#090F2E]">
                    Scrnr Walkthrough Requested
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600">
                    Thank you, <strong>{name}</strong>! Your Scrnr demo inquiry for{' '}
                    <strong>{orgName}</strong> ({orgType}) via <strong>{contact}</strong> has been
                    submitted to enquire@aiplicity.io.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                    {submittedPayload && (
                      <a
                        href={buildMailtoInquiryUrl(submittedPayload, submittedRef || 'AIPL-SCRNR')}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-white border border-[#BAE6FD] px-3.5 py-2 text-xs font-bold text-[#0284C7]"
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
                      Submit another demo request
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                  <div>
                    <label
                      htmlFor="scrnr-demo-name"
                      className="block text-xs font-bold text-[#090F2E] mb-1.5"
                    >
                      Your Full Name *
                    </label>
                    <input
                      id="scrnr-demo-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Neha Deshmukh"
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-[#090F2E] focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="scrnr-demo-org"
                      className="block text-xs font-bold text-[#090F2E] mb-1.5"
                    >
                      Company / College / Institute Name *
                    </label>
                    <input
                      id="scrnr-demo-org"
                      type="text"
                      value={orgName}
                      onChange={(e) => setOrgName(e.target.value)}
                      placeholder="e.g. Vishwakarma Institute TPO / FinEdge Talent"
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-[#090F2E] focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label
                        htmlFor="scrnr-demo-contact"
                        className="block text-xs font-bold text-[#090F2E] mb-1.5"
                      >
                        Work Email or Phone *
                      </label>
                      <input
                        id="scrnr-demo-contact"
                        type="text"
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                        placeholder="tpo@college.edu / +91..."
                        className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-[#090F2E] focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="scrnr-demo-type"
                        className="block text-xs font-bold text-[#090F2E] mb-1.5"
                      >
                        Primary Workspace Role
                      </label>
                      <select
                        id="scrnr-demo-type"
                        value={orgType}
                        onChange={(e) => setOrgType(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-[#090F2E] focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
                      >
                        {ORG_TYPE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <div className="text-xs font-bold text-[#090F2E] mb-1.5">
                      Capabilities to Focus On
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {DEMO_FOCUS_AREAS.map((area) => {
                        const checked = selectedAreas.includes(area);
                        return (
                          <button
                            key={area}
                            type="button"
                            onClick={() => toggleArea(area)}
                            className={`px-3 py-1.5 rounded-lg text-[11px] font-bold border transition-colors cursor-pointer ${
                              checked
                                ? 'bg-[#090F2E] text-white border-[#090F2E]'
                                : 'bg-slate-50 text-slate-600 border-slate-200'
                            }`}
                          >
                            {checked ? `✓ ${area}` : area}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {formError && (
                    <div className="rounded-xl bg-rose-50 border border-rose-200 px-3.5 py-2 text-xs font-semibold text-rose-700">
                      {formError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={formSubmitting}
                    className="w-full aiplicity-btn-primary text-white text-sm font-bold py-3.5 rounded-xl cursor-pointer shadow-lg shadow-[#0066FF]/20 disabled:opacity-60"
                  >
                    {formSubmitting ? 'Submitting Demo Request...' : 'Schedule Live Scrnr Demo →'}
                  </button>

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#0284C7]" />
                      Lane No. 2, Karve Nagar, Pune, Maharashtra
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Mail className="w-3.5 h-3.5 text-[#0284C7]" />
                      enquire@aiplicity.io
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Explore Other Aiplicity Products */}
      <section className="max-w-[1220px] mx-auto px-4 sm:px-6 pt-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-2xl font-extrabold text-[#090F2E] tracking-tight">
            Explore Other Aiplicity SaaS Products
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('/products')}
            className="text-sm font-bold text-[#0284C7] hover:text-[#0066FF] cursor-pointer"
          >
            Open Digital Products Hub →
          </button>
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {otherProducts.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-[#DCE5FA] bg-[#F8FAFF] hover:bg-white p-5 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-bold text-[#0284C7]">
                  <span>{item.number}</span>
                  <span>{item.badgeLabel}</span>
                </div>
                <div className="mt-2 text-base font-extrabold text-[#090F2E]">{item.name}</div>
                <p className="mt-1 text-xs text-slate-600 line-clamp-2">{item.headline}</p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-200 flex items-center justify-between">
                <a
                  href={buildProductDetailPath(item.slug)}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(buildProductDetailPath(item.slug));
                  }}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#090F2E] hover:text-[#0284C7]"
                >
                  <span>Explore product</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => onOpenLeadModal(item.name)}
                  className="text-[11px] font-bold text-[#0284C7] hover:underline cursor-pointer"
                >
                  Demo
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </article>
  );
};


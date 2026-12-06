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
  CRM_AUDIENCE_ROLES,
  CRM_FAQS,
  CRM_FEATURE_INVENTORY,
  CRM_SCOPE_READINESS,
  CrmFeatureModule,
} from '../data/crmProductData';
import { buildProductDetailPath } from '../utils/router';
import {
  buildMailtoInquiryUrl,
  ContactSubmissionPayload,
  splitEmailOrPhone,
  submitContactInquiry,
} from '../utils/contactSubmit';
import {
  CrmHeroDashboardVisual,
  CrmWorkspaceWalkthrough,
} from './CrmDashboardPreview';
import {
  CrmDarkParallaxSection,
  CrmNarrativeAndBentoSection,
  CrmStickyLifecycleSection,
} from './CrmScrollSections';
import {
  GlossyAnalyticsPulseIcon,
  GlossyBotVisorIcon,
  GlossySaaSModuleIcon,
  GlossyShieldBadgeIcon,
  GlossyStarMedalIcon,
  GlossyWorkflowIcon,
} from './Brand3DIcons';

interface CrmProductPageProps {
  onNavigate: (path: string) => void;
  onOpenLeadModal: (prefillService?: string) => void;
}

const INVENTORY_CATEGORIES: Array<'All' | CrmFeatureModule['category']> = [
  'All',
  'Admissions',
  'Students & Fees',
  'Batches & LMS',
  'Placements',
  'Team Ops',
];

const CATEGORY_CARD_STYLE: Record<
  CrmFeatureModule['category'],
  { bg: string; border: string; Icon: React.FC<{ className?: string }> }
> = {
  Admissions: {
    bg: 'bg-[radial-gradient(circle_at_16%_14%,#EEF5FF_0%,#F4EEFF_64%,#FFFFFF_100%)]',
    border: 'border-[#DCE5FF]',
    Icon: GlossyWorkflowIcon,
  },
  'Students & Fees': {
    bg: 'bg-[radial-gradient(circle_at_16%_14%,#ECFDF5_0%,#E6F7FF_64%,#FFFFFF_100%)]',
    border: 'border-[#CFEFE4]',
    Icon: GlossyAnalyticsPulseIcon,
  },
  'Batches & LMS': {
    bg: 'bg-[radial-gradient(circle_at_16%_14%,#F4EEFF_0%,#EAF2FF_64%,#FFFFFF_100%)]',
    border: 'border-[#E5DCFA]',
    Icon: GlossySaaSModuleIcon,
  },
  Placements: {
    bg: 'bg-[radial-gradient(circle_at_16%_14%,#FFF3E8_0%,#FCE7F3_64%,#FFFFFF_100%)]',
    border: 'border-[#F6DDD6]',
    Icon: GlossyStarMedalIcon,
  },
  'Team Ops': {
    bg: 'bg-[radial-gradient(circle_at_16%_14%,#F0F9FF_0%,#EEF2FF_64%,#FFFFFF_100%)]',
    border: 'border-[#DCE5FA]',
    Icon: GlossyShieldBadgeIcon,
  },
};

const AUDIENCE_3D_ICONS = [
  GlossyStarMedalIcon,
  GlossySaaSModuleIcon,
  GlossyWorkflowIcon,
  GlossyAnalyticsPulseIcon,
  GlossyBotVisorIcon,
  GlossyShieldBadgeIcon,
  GlossyShieldBadgeIcon,
];

const STUDENT_COUNT_OPTIONS = [
  'Under 200 students',
  '200 – 1,000 students',
  '1,000 – 5,000 students',
  '5,000+ students',
];

const DEMO_INTEREST_MODULES = [
  'Admissions CRM',
  'Student & Fee Ledger',
  'Batches & LMS',
  'Placement CRM',
  'Team Chat & Roles',
];

export const CrmProductPage: React.FC<CrmProductPageProps> = ({
  onNavigate,
  onOpenLeadModal,
}) => {
  const [inventoryCategory, setInventoryCategory] = useState<'All' | CrmFeatureModule['category']>('All');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Focused demo enquiry form
  const [name, setName] = useState('');
  const [instituteName, setInstituteName] = useState('');
  const [contact, setContact] = useState('');
  const [studentCount, setStudentCount] = useState(STUDENT_COUNT_OPTIONS[1]);
  const [selectedModules, setSelectedModules] = useState<string[]>([
    'Admissions CRM',
    'Batches & LMS',
    'Placement CRM',
  ]);
  const [formError, setFormError] = useState<string | null>(null);
  const [formSubmitting, setFormSubmitting] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [submittedRef, setSubmittedRef] = useState('');
  const [submittedPayload, setSubmittedPayload] = useState<ContactSubmissionPayload | null>(null);

  const otherProducts: DigitalProductItem[] = DIGITAL_PRODUCTS.filter((p) => p.id !== 'crm');

  const filteredModules =
    inventoryCategory === 'All'
      ? CRM_FEATURE_INVENTORY
      : CRM_FEATURE_INVENTORY.filter((m) => m.category === inventoryCategory);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const toggleModuleFocus = (mod: string) => {
    setSelectedModules((prev) =>
      prev.includes(mod) ? prev.filter((item) => item !== mod) : [...prev, mod]
    );
  };

  const handleDemoSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setFormError('Please enter your full name.');
      return;
    }
    if (instituteName.trim().length < 2) {
      setFormError('Please enter your institute or training academy name.');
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
      companyOrWebsite: instituteName.trim(),
      selectedService: 'Aiplicity Educational CRM (Digital Product)',
      projectNotes: `CRM Workspace Walkthrough | Active team/students: ${studentCount} | Focus modules: ${selectedModules.join(', ') || 'Full Suite'}`,
      sourcePage: '/products/crm',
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
      {/* 1. Luminous Brand-Template Hero Section */}
      <section className="relative pt-10 pb-14 bg-[radial-gradient(circle_at_15%_12%,#EEF5FF_0%,#F6F1FF_44%,#FFF5F0_84%,#FFFFFF_100%)] border-b border-[#DCE5FA] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none -top-24 left-1/3 w-[680px] h-[320px] absolute rounded-full bg-gradient-to-r from-[#0066FF]/15 via-[#6D28D9]/14 to-[#FF6B2C]/12 blur-3xl"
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
              <span className="text-[#090F2E] font-semibold">Institute Management Platform</span>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('/products')}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0066FF] hover:text-[#5B3DF5] cursor-pointer"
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
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full bg-white/95 border border-[#DCE5FA] px-3.5 py-1.5 text-xs font-bold text-[#6D28D9] shadow-xs">
                <span>Product P1 · Institute Management Platform</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#0066FF]">Admissions CRM · LMS · Placements</span>
              </div>

              <h1
                className="mt-4 font-display text-[clamp(2.1rem,4vw,3.45rem)] font-extrabold text-[#090F2E] tracking-tight leading-[1.07]"
                style={{ textWrap: 'balance' }}
              >
                Your Institute. From First{' '}
                <span className="bg-gradient-to-r from-[#007BFF] via-[#6D28D9] to-[#FF6B2C] bg-clip-text text-transparent">
                  Enquiry to Placement.
                </span>
              </h1>

              <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                Admissions pipelines, student profiles, fee ledgers, batches, LMS videos &amp; study
                resources, staff ops, and employer placements organized inside one workspace—built for
                IT training centres and coding academies.
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {[
                  'Institute Directors',
                  'Admission Counsellors',
                  'Accounts & Operations',
                  'Trainers & Placement Cells',
                ].map((role) => (
                  <span
                    key={role}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white/95 border border-[#DCE5FA] px-3 py-1 text-xs font-semibold text-[#090F2E]"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>{role}</span>
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                <button
                  type="button"
                  onClick={() => scrollToSection('crm-demo-form')}
                  className="inline-flex items-center justify-center gap-2 aiplicity-btn-primary text-white text-sm font-bold px-6 py-3.5 rounded-xl cursor-pointer shadow-lg shadow-[#0066FF]/20"
                >
                  <span>Book a Demo</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('crm-dashboard-preview')}
                  className="inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-[#090F2E] border border-[#DCE5FA] text-sm font-bold px-5 py-3.5 rounded-xl transition-colors cursor-pointer"
                >
                  <span>Explore Live Dashboard</span>
                </button>
              </div>
            </motion.div>

            {/* Realistic SaaS Workspace Frame Right Visual */}
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6"
            >
              <CrmHeroDashboardVisual
                onExploreClick={() => scrollToSection('crm-dashboard-preview')}
              />
            </motion.div>
          </div>

          <div className="mt-8 pt-6 border-t border-[#DCE5FA] flex flex-wrap items-center gap-2 text-xs font-bold">
            <span className="text-slate-500 mr-1">Jump to:</span>
            {[
              { label: 'Live SaaS Dashboard', target: 'crm-dashboard-preview' },
              { label: '3D Ecosystem Bento', target: 'crm-bento' },
              { label: '5-Stage Lifecycle', target: 'workflow' },
              { label: 'Deep Pillars', target: 'batches-and-placements' },
              { label: 'All 21 Modules', target: 'feature-inventory' },
              { label: 'FAQs', target: 'faqs' },
              { label: 'Book a Demo', target: 'crm-demo-form' },
            ].map((navItem) => (
              <button
                key={navItem.target}
                type="button"
                onClick={() => scrollToSection(navItem.target)}
                className="px-3 py-1.5 rounded-xl bg-white/95 border border-[#DCE5FA] text-[#090F2E] hover:border-[#0066FF] hover:text-[#0066FF] transition-colors cursor-pointer"
              >
                {navItem.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Realistic Interactive Super Admin Workspace Dashboard (Sidebar + Top Search + 6 Modules) */}
      <CrmWorkspaceWalkthrough />

      {/* 3. Homepage-Matched Sticky Word-by-Word Reveal + Asymmetric 3D Bento Grid */}
      <div id="crm-bento">
        <CrmNarrativeAndBentoSection onScrollToDemo={() => scrollToSection('crm-demo-form')} />
      </div>

      {/* 4. Homepage-Matched Sticky 3D Dock 5-Stage Institute Lifecycle Stepper */}
      <CrmStickyLifecycleSection onScrollToDemo={() => scrollToSection('crm-demo-form')} />

      {/* 5. Dark #070B24 Parallax Pillars Band */}
      <CrmDarkParallaxSection onScrollToDemo={() => scrollToSection('crm-demo-form')} />

      {/* 6. Radial Pastel Complete 21-Module Directory (Filterable Cards with Glossy Brand3D Icons) */}
      <section
        id="feature-inventory"
        className="py-20 bg-[radial-gradient(circle_at_15%_15%,#EEF5FF_0%,#F6F0FF_50%,#FFF5F0_100%)] border-b border-[#DCE5FA]"
      >
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6 space-y-16">
          <div>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#DCE5FA] px-3.5 py-1 text-xs font-bold text-[#0066FF]">
                  Verified 21-Module Feature Inventory
                </span>
                <h2 className="mt-3 font-display text-2xl sm:text-4xl font-extrabold text-[#090F2E] tracking-tight">
                  Every Screen Inside the Workspace
                </h2>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {INVENTORY_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setInventoryCategory(cat)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer transition-colors ${
                      inventoryCategory === cat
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
                const style = CATEGORY_CARD_STYLE[mod.category];
                const ModIcon = style.Icon;
                return (
                  <motion.div
                    key={mod.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.05 }}
                    transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.2) }}
                    className={`rounded-[28px] border ${style.border} ${style.bg} p-6 shadow-[0_18px_44px_-22px_rgba(9,15,46,0.16)] flex flex-col justify-between hover:border-[#0066FF] transition-colors`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <ModIcon className="w-10 h-10 shrink-0 drop-shadow-sm" />
                        <span className="px-2.5 py-1 rounded-full bg-white/95 border border-[#DCE5FA] text-[#090F2E] text-[10px] font-extrabold">
                          {mod.moduleName}
                        </span>
                      </div>
                      <h3 className="mt-4 text-base sm:text-lg font-extrabold text-[#090F2E] leading-snug">
                        {mod.headline}
                      </h3>
                      <div className="mt-4 rounded-2xl bg-white/90 border border-white p-3.5 space-y-2 text-xs text-[#090F2E]">
                        {mod.capabilities.map((cap) => (
                          <div key={cap} className="flex items-start gap-2 font-medium">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 mt-0.5 shrink-0" />
                            <span>{cap}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="mt-4 text-[11px] font-semibold text-slate-600">
                      {mod.workflowNote}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* 7 Buyer Personas Bento Cards */}
          <div>
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-wider text-[#6D28D9]">
                Who This Platform Is Built For
              </p>
              <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-extrabold text-[#090F2E]">
                Designed for Every Decision-Maker &amp; Team Role
              </h2>
            </div>

            <div className="mt-7 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {CRM_AUDIENCE_ROLES.map((aud, idx) => {
                const AudIcon = AUDIENCE_3D_ICONS[idx % AUDIENCE_3D_ICONS.length];
                return (
                  <motion.div
                    key={aud.role}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.05 }}
                    transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.2) }}
                    className="rounded-[26px] bg-white/95 border border-[#DCE5FA] p-6 shadow-sm flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <AudIcon className="w-10 h-10 shrink-0" />
                        <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 text-[#6D28D9] text-[10px] font-bold">
                          {aud.badge}
                        </span>
                      </div>
                      <h3 className="mt-3 text-lg font-extrabold text-[#090F2E]">{aud.role}</h3>
                      <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {aud.primaryValue}
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap gap-1.5">
                      {aud.keyModules.map((km) => (
                        <span
                          key={km}
                          className="px-2 py-0.5 rounded-md bg-[#F8FAFF] border border-[#DCE5FA] text-[10px] font-bold text-[#090F2E]"
                        >
                          {km}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Transparent Readiness & Onboarding Confirmation Check */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {CRM_SCOPE_READINESS.map((block) => (
              <div
                key={block.area}
                className={`rounded-[28px] p-6 sm:p-7 border shadow-md ${
                  block.tone === 'ready'
                    ? 'bg-white border-emerald-200'
                    : 'bg-[#090F2E] text-white border-[#223069]'
                }`}
              >
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider">
                  <Layers
                    className={`w-4 h-4 ${
                      block.tone === 'ready' ? 'text-emerald-600' : 'text-[#38BDF8]'
                    }`}
                  />
                  <span>{block.area}</span>
                </div>
                <ul className="mt-4 space-y-2.5 text-xs sm:text-sm">
                  {block.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className={`w-4 h-4 mt-0.5 shrink-0 ${
                          block.tone === 'ready' ? 'text-emerald-600' : 'text-[#38BDF8]'
                        }`}
                      />
                      <span className={block.tone === 'ready' ? 'text-slate-700' : 'text-slate-200'}>
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FAQs + Focused B2B Demo Booking Form */}
      <section id="faqs" className="py-20 bg-white">
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-wider text-[#0066FF]">
              Questions Before You Get Started?
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-[#090F2E]">
              Setup, Migration, Video Hosting &amp; Roles FAQs
            </h2>

            <div className="mt-6 space-y-3">
              {CRM_FAQS.map((faq, idx) => {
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
                        className={`w-4 h-4 text-[#0066FF] shrink-0 transition-transform ${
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

          {/* Gradient-Bordered Demo Form */}
          <div
            id="crm-demo-form"
            className="lg:col-span-6 rounded-[30px] p-[2px] bg-gradient-to-br from-[#0066FF] via-[#6D28D9] to-[#FF6B2C] shadow-[0_24px_60px_-20px_rgba(9,15,46,0.3)]"
          >
            <div className="rounded-[28px] bg-white p-6 sm:p-8">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#EEF5FF] px-3 py-1 text-xs font-bold text-[#0066FF]">
                Book Live Workspace Walkthrough
              </div>
              <h3 className="mt-3 text-xl sm:text-2xl font-extrabold text-[#090F2E]">
                Explore a More Connected Way to Run Your Institute
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm text-slate-600">
                Share your institute details for a tailored walkthrough covering lead pipelines, fee
                ledgers, batch LMS, placements &amp; commercial pricing.
              </p>

              {formSubmitted ? (
                <div className="mt-6 rounded-2xl bg-emerald-50 border border-emerald-200 p-6 text-center space-y-3">
                  <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
                  {submittedRef && (
                    <div className="inline-block font-mono text-[11px] font-bold text-[#0066FF] bg-white px-3 py-1 rounded-full border border-[#DCE5FA]">
                      Reference: {submittedRef}
                    </div>
                  )}
                  <div className="text-base font-extrabold text-[#090F2E]">
                    Demo Request Received
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600">
                    Thank you, <strong>{name}</strong>! Your walkthrough brief for{' '}
                    <strong>{instituteName}</strong> ({studentCount}) via <strong>{contact}</strong>{' '}
                    has been submitted to enquire@aiplicity.io.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                    {submittedPayload && (
                      <a
                        href={buildMailtoInquiryUrl(submittedPayload, submittedRef || 'AIPL-CRM')}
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
                      Submit another institute inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleDemoSubmit} noValidate className="mt-6 space-y-4">
                  <div>
                    <label
                      htmlFor="crm-demo-name"
                      className="block text-xs font-bold text-[#090F2E] mb-1.5"
                    >
                      Your Full Name *
                    </label>
                    <input
                      id="crm-demo-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Rajesh Kulkarni"
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-[#090F2E] focus:outline-none focus:ring-2 focus:ring-[#0066FF]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="crm-demo-institute"
                      className="block text-xs font-bold text-[#090F2E] mb-1.5"
                    >
                      Institute / Academy Name *
                    </label>
                    <input
                      id="crm-demo-institute"
                      type="text"
                      value={instituteName}
                      onChange={(e) => setInstituteName(e.target.value)}
                      placeholder="e.g. CodeForge Training Institute"
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-[#090F2E] focus:outline-none focus:ring-2 focus:ring-[#0066FF]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label
                        htmlFor="crm-demo-contact"
                        className="block text-xs font-bold text-[#090F2E] mb-1.5"
                      >
                        Work Email or Phone *
                      </label>
                      <input
                        id="crm-demo-contact"
                        type="text"
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                        placeholder="director@institute.in / +91..."
                        className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-[#090F2E] focus:outline-none focus:ring-2 focus:ring-[#0066FF]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="crm-demo-count"
                        className="block text-xs font-bold text-[#090F2E] mb-1.5"
                      >
                        Approx. Student Count
                      </label>
                      <select
                        id="crm-demo-count"
                        value={studentCount}
                        onChange={(e) => setStudentCount(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-[#090F2E] focus:outline-none focus:ring-2 focus:ring-[#0066FF]"
                      >
                        {STUDENT_COUNT_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <div className="text-xs font-bold text-[#090F2E] mb-1.5">
                      Modules to Highlight in Demo
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {DEMO_INTEREST_MODULES.map((mod) => {
                        const checked = selectedModules.includes(mod);
                        return (
                          <button
                            key={mod}
                            type="button"
                            onClick={() => toggleModuleFocus(mod)}
                            className={`px-3 py-1.5 rounded-lg text-[11px] font-bold border transition-colors cursor-pointer ${
                              checked
                                ? 'bg-[#090F2E] text-white border-[#090F2E]'
                                : 'bg-slate-50 text-slate-600 border-slate-200'
                            }`}
                          >
                            {checked ? `✓ ${mod}` : mod}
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
                    {formSubmitting ? 'Submitting Demo Request...' : 'Book Live Institute Demo →'}
                  </button>

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#0066FF]" />
                      Lane No. 2, Karve Nagar, Pune, Maharashtra
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Mail className="w-3.5 h-3.5 text-[#0066FF]" />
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
            className="text-sm font-bold text-[#0066FF] hover:text-[#5B3DF5] cursor-pointer"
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
                <div className="flex items-center justify-between text-xs font-bold text-[#0066FF]">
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
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#090F2E] hover:text-[#0066FF]"
                >
                  <span>Explore product</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => onOpenLeadModal(item.name)}
                  className="text-[11px] font-bold text-[#0066FF] hover:underline cursor-pointer"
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

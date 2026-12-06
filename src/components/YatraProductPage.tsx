import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Compass,
  ExternalLink,
  Layers,
  Mail,
  MapPin,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Ticket,
} from 'lucide-react';
import { DIGITAL_PRODUCTS } from '../data/aiplicityData';
import {
  YATRASATHI_LIVE_DISCOVERY_URL,
  YATRA_AUDIENCE_CORE,
  YATRA_BUSINESS_FEATURES,
  YATRA_COMMERCIAL_ITEMS,
  YATRA_DUAL_PLATFORM_ROWS,
  YATRA_FAQS,
  YATRA_FUTURE_EXPANSION,
  YATRA_TRAVELLER_FEATURES,
} from '../data/yatraProductData';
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
  GlossyShieldBadgeIcon,
  GlossySparkleGemIcon,
} from './Brand3DIcons';
import {
  YatraConnectedWorkspaceSection,
  YatraHeroDualPreview,
} from './YatraWorkspacePreview';
import {
  YatraNarrativeAndBentoSection,
  YatraStickyHowItWorksSection,
} from './YatraScrollSections';

interface YatraProductPageProps {
  onNavigate: (path: string) => void;
  onOpenLeadModal: (prefillService?: string) => void;
}

const BIZ_3D_ICONS = [
  GlossySaaSModuleIcon,
  GlossyGrowthOrbIcon,
  GlossyRocketEngineIcon,
  GlossyCodeTerminalIcon,
  GlossyShieldBadgeIcon,
  GlossyAnalyticsPulseIcon,
  GlossyGlobeAdsIcon,
  GlossySparkleGemIcon,
];

const BIZ_SURFACES = [
  'border-[#BAE6FD] bg-[radial-gradient(circle_at_15%_14%,#E0F2FE_0%,#EFF6FF_58%,#FFFFFF_100%)]',
  'border-[#E6DCFF] bg-[radial-gradient(circle_at_15%_14%,#F4F0FF_0%,#F8F5FF_58%,#FFFFFF_100%)]',
  'border-[#DCE5FA] bg-[radial-gradient(circle_at_15%_14%,#EEF5FF_0%,#F5F9FF_58%,#FFFFFF_100%)]',
  'border-[#CFEFE4] bg-[radial-gradient(circle_at_15%_14%,#ECFDF5_0%,#F4FBF8_58%,#FFFFFF_100%)]',
  'border-[#FDEAD7] bg-[radial-gradient(circle_at_15%_14%,#FFF7ED_0%,#FFFAF3_58%,#FFFFFF_100%)]',
  'border-[#FFE1E8] bg-[radial-gradient(circle_at_15%_14%,#FFF0F4_0%,#FFF7F9_58%,#FFFFFF_100%)]',
];

export const YatraProductPage: React.FC<YatraProductPageProps> = ({
  onNavigate,
  onOpenLeadModal,
}) => {
  const [openFaq, setOpenFaq] = useState<number>(0);

  const [contactName, setContactName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [businessType, setBusinessType] = useState('Tourist attraction / heritage venue');
  const [city, setCity] = useState('');
  const [emailOrPhone, setEmailOrPhone] = useState('');
  const [venueCount, setVenueCount] = useState('1 venue');
  const [formSubmitting, setFormSubmitting] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formError, setFormError] = useState('');
  const [submittedRef, setSubmittedRef] = useState('');
  const [submittedPayload, setSubmittedPayload] = useState<ContactSubmissionPayload | null>(null);

  const otherProducts = DIGITAL_PRODUCTS.filter((p) => p.id !== 'travel');

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleDemoSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (contactName.trim().length < 2 || !businessName.trim() || !city.trim()) {
      setFormError('Please enter your name, business name, city, and work email/phone.');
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
      fullName: contactName.trim(),
      email,
      phone,
      contact: emailOrPhone.trim(),
      companyOrWebsite: businessName.trim(),
      selectedService: 'YatraSathi Travel & Business SaaS (Digital Product)',
      projectNotes: `YatraSathi Business Demo | Category: ${businessType} | Venues: ${venueCount} | City: ${city.trim()}`,
      sourcePage: '/products/travel',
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
      {/* 1. HERO + SUB-NAVIGATION BAR */}
      <section className="pt-8 sm:pt-10 pb-14 bg-[radial-gradient(circle_at_14%_12%,#E0F2FE_0%,#F6F1FF_45%,#FFF4EF_84%,#FFFFFF_100%)] border-b border-[#DCE5FA]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          {/* Breadcrumb + Product Mini Nav matching user's 6-link spec */}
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
              <span className="text-[#090F2E] font-semibold">YatraSathi Travel &amp; Business SaaS</span>
            </nav>

            <button
              type="button"
              onClick={() => onNavigate('/products')}
              className="text-xs font-bold text-[#0066FF] hover:underline cursor-pointer"
            >
              ← All 5 Products
            </button>
          </div>

          {/* Product Bar: Logo · For Travellers · For Businesses · How It Works · Pricing · FAQs + Buttons */}
          <div className="mt-5 rounded-2xl bg-white/95 backdrop-blur-sm border border-[#DCE5FA] px-4 py-3 shadow-xs flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <GlossyGlobeAdsIcon className="w-7 h-7 shrink-0" />
              <div>
                <div className="text-xs font-extrabold text-[#090F2E] leading-none">YatraSathi</div>
                <div className="text-[10px] font-semibold text-[#0066FF]">B2B SaaS + B2C Travel</div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs font-semibold text-[#090F2E]">
              {[
                { id: 'yatra-travellers', label: 'For Travellers' },
                { id: 'yatra-businesses', label: 'For Businesses' },
                { id: 'yatra-how-it-works', label: 'How It Works' },
                { id: 'yatra-pricing', label: 'Pricing' },
                { id: 'yatra-faqs', label: 'FAQs' },
              ].map((navItem) => (
                <button
                  key={navItem.id}
                  type="button"
                  onClick={() => scrollToSection(navItem.id)}
                  className="px-2.5 py-1.5 rounded-lg hover:bg-[#F2F6FF] hover:text-[#0066FF] transition-colors cursor-pointer"
                >
                  {navItem.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => onOpenLeadModal('YatraSathi Partner Login & Onboarding Request')}
                className="px-3 py-1.5 rounded-xl border border-[#DCE5FA] bg-[#F8FAFF] hover:bg-white text-xs font-bold text-[#090F2E] cursor-pointer"
              >
                Partner Login
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('yatra-demo-form')}
                className="px-3.5 py-1.5 rounded-xl aiplicity-btn-primary text-white text-xs font-bold cursor-pointer"
              >
                Request a Demo
              </button>
            </div>
          </div>

          {/* 2. HERO CONTENT */}
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 bg-white/90 border border-[#BAE6FD] shadow-2xs px-3.5 py-1.5 rounded-full text-xs font-bold text-[#0284C7]">
                <Compass className="w-3.5 h-3.5" />
                <span>Product P4 · Travel Technology &amp; Tourism SaaS</span>
              </div>

              <h1
                className="font-display text-[clamp(2.05rem,4vw,3.35rem)] font-extrabold text-[#090F2E] tracking-tight leading-[1.08]"
                style={{ textWrap: 'balance' }}
              >
                Travel experiences, bookings and{' '}
                <span className="bg-gradient-to-r from-[#0284C7] via-[#0066FF] to-[#6D28D9] bg-clip-text text-transparent">
                  business operations—all connected.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                YatraSathi helps travellers discover places and plan their visits, while giving
                tourism businesses one workspace to manage availability, bookings, digital tickets
                and visitor entry.
              </p>

              <div className="flex flex-wrap gap-2 text-xs font-semibold text-[#090F2E]">
                {[
                  'YatraSathi Travel (Discovery & Booking)',
                  'YatraSathi Business (SaaS Operations)',
                  'Online + Counter + QR Gate Preview',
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
                  onClick={() => scrollToSection('yatra-demo-form')}
                  className="inline-flex items-center justify-center gap-2 aiplicity-btn-primary text-white text-sm sm:text-base font-bold px-6 py-3.5 rounded-2xl cursor-pointer"
                >
                  <span>Request a Business Demo</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href={YATRASATHI_LIVE_DISCOVERY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-white hover:bg-[#F8FAFF] text-[#090F2E] border border-[#DCE5FA] text-sm sm:text-base font-bold px-6 py-3.5 rounded-2xl shadow-xs"
                >
                  <span>Explore YatraSathi</span>
                  <ExternalLink className="w-4 h-4 text-[#0066FF]" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <YatraHeroDualPreview onExploreClick={() => scrollToSection('yatra-connected-example')} />
            </div>
          </div>
        </div>
      </section>

      {/* 3. TWO PRODUCTS. ONE CONNECTED PLATFORM */}
      <section className="py-16 sm:py-20 bg-white border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0066FF]">
              Two Connected Products
            </span>
            <h2 className="mt-2 font-display text-[clamp(1.85rem,3.4vw,2.75rem)] font-extrabold text-[#090F2E] tracking-tight">
              Two products. One connected platform.
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600">
              YatraSathi combines traveller discovery &amp; booking with ongoing management software
              built for tourism operators.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {/* For Travellers */}
            <div className="rounded-[28px] border border-[#BAE6FD] bg-[radial-gradient(circle_at_15%_15%,#E0F2FE_0%,#F8FAFF_68%,#FFFFFF_100%)] p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2 text-xs font-extrabold text-[#0284C7] uppercase">
                    <Smartphone className="w-4 h-4" />
                    <span>YatraSathi Travel · For Travellers</span>
                  </div>
                  <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-white text-[#090F2E] border border-[#BAE6FD]">
                    Discovery Web Live
                  </span>
                </div>
                <h3 className="mt-3 text-2xl font-extrabold text-[#090F2E]">
                  Plan better outings around time &amp; budget
                </h3>

                <div className="mt-5 space-y-3">
                  {YATRA_DUAL_PLATFORM_ROWS.map((row) => (
                    <div
                      key={row.traveller}
                      className="rounded-2xl bg-white/95 border border-white p-3.5 flex items-center gap-3 shadow-2xs text-sm font-semibold text-[#090F2E]"
                    >
                      <span className="w-6 h-6 rounded-lg bg-[#E0F2FE] text-[#0284C7] flex items-center justify-center shrink-0">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </span>
                      <span>{row.traveller}</span>
                    </div>
                  ))}
                </div>
              </div>

              <a
                href={YATRASATHI_LIVE_DISCOVERY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 text-xs font-extrabold text-[#0066FF] hover:underline self-start"
              >
                <span>Open YatraSathi Discovery Site</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* For Tourism Businesses */}
            <div className="rounded-[28px] bg-[#090F2E] text-white border border-[#223069] p-6 sm:p-8 shadow-[0_24px_60px_-20px_rgba(9,15,46,0.45)] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2 text-xs font-extrabold text-[#38BDF8] uppercase">
                    <Building2 className="w-4 h-4" />
                    <span>YatraSathi Business · For Tourism Businesses</span>
                  </div>
                  <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-200">
                    Ongoing SaaS Product
                  </span>
                </div>
                <h3 className="mt-3 text-2xl font-extrabold">
                  Run availability, bookings &amp; visitor entry daily
                </h3>

                <div className="mt-5 space-y-3">
                  {YATRA_DUAL_PLATFORM_ROWS.map((row) => (
                    <div
                      key={row.business}
                      className="rounded-2xl bg-white/[0.06] border border-white/10 p-3.5 flex items-center gap-3 text-sm font-semibold text-white"
                    >
                      <span className="w-6 h-6 rounded-lg bg-[#0066FF]/30 text-[#38BDF8] flex items-center justify-center shrink-0">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </span>
                      <span>{row.business}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => scrollToSection('yatra-demo-form')}
                className="mt-6 inline-flex items-center gap-2 text-xs font-extrabold text-[#38BDF8] hover:underline cursor-pointer self-start"
              >
                <span>Request a Business Demo</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* NARRATIVE & ASYMMETRIC BENTO + HOW IT WORKS */}
      <YatraNarrativeAndBentoSection onRequestDemo={() => scrollToSection('yatra-demo-form')} />

      {/* 8. CONNECTED EXPERIENCE EXAMPLE + INTERACTIVE DASHBOARD */}
      <YatraConnectedWorkspaceSection onRequestDemo={() => scrollToSection('yatra-demo-form')} />

      {/* 4. TRAVEL APP FEATURES: EVERYTHING YOU NEED TO PLAN A BETTER DAY OUT */}
      <section
        id="yatra-travellers"
        className="py-16 sm:py-20 bg-[radial-gradient(circle_at_15%_15%,#EEF5FF_0%,#FFFFFF_70%)] border-b border-slate-200"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#0284C7] bg-white border border-[#BAE6FD] px-3.5 py-1.5 rounded-full">
                <Compass className="w-3.5 h-3.5" />
                <span>YatraSathi Travel · Visitor Experience</span>
              </div>
              <h2 className="mt-3 font-display text-[clamp(1.85rem,3.4vw,2.75rem)] font-extrabold text-[#090F2E] tracking-tight">
                Everything you need to plan a better day out.
              </h2>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-800 bg-amber-50 border border-amber-200 px-3 py-2 rounded-xl">
                <Clock className="w-3.5 h-3.5 shrink-0" />
                <span>Android &amp; iOS Apps: Coming soon</span>
              </span>
              <button
                type="button"
                onClick={() => onOpenLeadModal('YatraSathi App Waitlist')}
                className="inline-flex items-center justify-center gap-2 bg-[#090F2E] hover:opacity-90 text-white text-xs font-bold px-4 py-2.5 rounded-xl cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
                <span>Join the app waitlist</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {YATRA_TRAVELLER_FEATURES.map((feat, idx) => (
              <div
                key={feat.title}
                className={`rounded-[26px] border ${
                  BIZ_SURFACES[idx % BIZ_SURFACES.length]
                } p-6 flex flex-col justify-between shadow-2xs`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold text-[#0066FF] bg-white border border-[#DCE5FA] px-2.5 py-1 rounded-full">
                      {feat.tag}
                    </span>
                    <span
                      className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                        feat.status === 'Live Concept'
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-amber-50 text-amber-800'
                      }`}
                    >
                      {feat.status}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-extrabold text-[#090F2E]">
                    {feat.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {feat.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. BUSINESS SAAS FEATURES */}
      <section id="yatra-businesses" className="py-16 sm:py-20 bg-white border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="max-w-3xl mb-10">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#0066FF] bg-[#EEF5FF] border border-[#DCE5FA] px-3.5 py-1.5 rounded-full">
              <Layers className="w-3.5 h-3.5" />
              <span>YatraSathi Business SaaS · Operator Suite</span>
            </div>
            <h2 className="mt-3 font-display text-[clamp(1.85rem,3.4vw,2.75rem)] font-extrabold text-[#090F2E] tracking-tight">
              Run your tourism business from one workspace.
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600">
              Manage venue details, date-wise capacity, counter sales, digital entry passes, staff
              permissions, refunds, and financial settlements without fragmented spreadsheets.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {YATRA_BUSINESS_FEATURES.map((item, idx) => {
              const Icon3D = BIZ_3D_ICONS[idx % BIZ_3D_ICONS.length];
              const surface = BIZ_SURFACES[idx % BIZ_SURFACES.length];
              return (
                <motion.div
                  key={item.number}
                  data-yatra-business-card
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.3, delay: idx * 0.04 }}
                  className={`rounded-[26px] border ${surface} p-5 flex flex-col justify-between shadow-2xs`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <Icon3D className="w-10 h-10 shrink-0 drop-shadow-sm" />
                      <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-white border border-[#DCE5FA] text-[#090F2E]">
                        {item.statusLabel}
                      </span>
                    </div>

                    <h3 className="mt-3.5 font-display text-base font-extrabold text-[#090F2E]">
                      {item.number} · {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                      {item.description}
                    </p>

                    <div className="mt-3.5 space-y-1.5">
                      {item.points.map((pt) => (
                        <div key={pt} className="flex items-start gap-2 text-[11px] text-[#090F2E]">
                          <Check className="w-3 h-3 text-emerald-600 mt-0.5 shrink-0" />
                          <span>{pt}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. WHO IT IS FOR + FUTURE EXPANSION */}
      <section className="py-16 sm:py-20 bg-[#F7F9FF] border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-10">
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0066FF]">
              Focused Launch Audience
            </span>
            <h2 className="mt-2 font-display text-[clamp(1.8rem,3.3vw,2.65rem)] font-extrabold text-[#090F2E] tracking-tight">
              Built First for Ticketed Experiences &amp; Venue Operations
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              Our first release focuses directly on tourism operators needing slot capacity, web +
              counter sync, and digital entry tickets.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {YATRA_AUDIENCE_CORE.map((aud) => (
              <div
                key={aud.title}
                className="rounded-3xl bg-white border border-[#DCE5FA] p-5 flex flex-col justify-between shadow-2xs"
              >
                <div>
                  <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-[#EEF5FF] text-[#0066FF]">
                    {aud.tag}
                  </span>
                  <h3 className="mt-3 text-base font-extrabold text-[#090F2E]">{aud.title}</h3>
                  <p className="mt-2 text-xs text-slate-600 leading-relaxed">{aud.detail}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Honest Future Expansion Separation for Hotels & Cab Fleets */}
          <div className="rounded-[26px] bg-white border border-amber-200 p-6 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-amber-800">
                  Future Expansion · Roadmap Scope
                </div>
                <h3 className="text-lg font-extrabold text-[#090F2E] mt-0.5">
                  Dedicated Verticals Planned After Experience Workflows Mature
                </h3>
              </div>
              <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
                Planned
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {YATRA_FUTURE_EXPANSION.map((exp) => (
                <div key={exp.title} className="rounded-2xl bg-[#FFFDF7] border border-amber-200/80 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-extrabold text-[#090F2E]">{exp.title}</span>
                    <span className="text-[10px] font-bold text-amber-800">{exp.status}</span>
                  </div>
                  <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">{exp.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. HOW IT WORKS STICKY STEPPER */}
      <YatraStickyHowItWorksSection onRequestDemo={() => scrollToSection('yatra-demo-form')} />

      {/* 9. PRICING / COMMERCIAL MODEL */}
      <section
        id="yatra-pricing"
        className="py-16 sm:py-20 bg-[radial-gradient(circle_at_50%_0%,#EEF5FF_0%,#FFFFFF_75%)] border-b border-slate-200"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="rounded-[32px] bg-[#090F2E] text-white border border-[#223069] p-7 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-[0_28px_70px_-24px_rgba(9,15,46,0.5)]">
            <div className="lg:col-span-6 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#38BDF8] bg-white/10 px-3.5 py-1.5 rounded-full">
                <Ticket className="w-3.5 h-3.5" />
                <span>Commercial Model · Custom Evaluation</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                A plan that fits your operations.
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
                Tell us about your venues, booking volumes and entry requirements. We’ll help you
                evaluate the right setup for your business.
              </p>
              <button
                type="button"
                onClick={() => scrollToSection('yatra-demo-form')}
                className="inline-flex items-center gap-2 aiplicity-btn-primary text-white text-sm font-bold px-6 py-3.5 rounded-xl cursor-pointer"
              >
                <span>Discuss Pricing</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {YATRA_COMMERCIAL_ITEMS.map((item) => (
                <div key={item.title} className="rounded-2xl bg-white/[0.06] border border-white/10 p-4">
                  <div className="text-xs font-extrabold text-[#38BDF8]">{item.title}</div>
                  <p className="mt-1.5 text-xs text-slate-300 leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 10 & 11. FAQS + FINAL CTA FORM + COMPANY DIRECTORY PROFILE */}
      <section id="yatra-faqs" className="py-16 sm:py-20 bg-white border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* 8 FAQs + SaaS Directory Description Card */}
          <div className="lg:col-span-6 space-y-5">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#0066FF]">
                YatraSathi Frequently Asked Questions
              </span>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-[#090F2E] tracking-tight">
                Traveller Web, Business SaaS, Counter Bookings &amp; App Status
              </h2>
            </div>

            <div className="space-y-3">
              {YATRA_FAQS.map((faq, idx) => {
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

            {/* Company Profile & Directory Summary Block */}
            <div className="rounded-2xl bg-[#F4F7FF] border border-[#DCE5FA] p-5 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-[#0066FF]">
                <span>Travel Technology / Tourism SaaS</span>
                <span className="text-[#090F2E]">B2B SaaS + B2C Travel Marketplace</span>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed">
                YatraSathi is a travel technology platform combining destination discovery and
                experience booking with SaaS tools for tourism businesses. Its business platform
                is designed to manage listings, availability, bookings, digital tickets, visitor
                entry and operational reporting through a connected workspace.
              </p>
              <div className="text-xs font-extrabold text-[#090F2E]">
                Tagline: Discover experiences. Manage bookings. Welcome travellers.
              </div>
            </div>
          </div>

          {/* Final Call To Action Demo Form */}
          <div id="yatra-demo-form" className="lg:col-span-6">
            <div className="rounded-[30px] p-[2px] bg-gradient-to-br from-[#0284C7] via-[#0066FF] to-[#6D28D9] shadow-[0_28px_65px_-22px_rgba(0,102,255,0.28)]">
              <div className="rounded-[28px] bg-white p-6 sm:p-8">
                <div className="inline-flex items-center gap-2 text-xs font-bold text-[#0066FF] bg-[#EEF5FF] px-3 py-1 rounded-full">
                  <span>YatraSathi Business Onboarding</span>
                </div>
                <h3 className="mt-3 font-display text-2xl font-extrabold text-[#090F2E]">
                  Bring your experiences and operations together.
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-slate-600">
                  Discover how YatraSathi can support your tourism business.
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
                      Business Demo Request Received
                    </div>
                    <p className="text-xs text-slate-600">
                      Thank you, <strong>{contactName}</strong>! Your YatraSathi demo brief for{' '}
                      <strong>{businessName}</strong> ({venueCount} in {city}) has been sent to
                      enquire@aiplicity.io.
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                      {submittedPayload && (
                        <a
                          href={buildMailtoInquiryUrl(submittedPayload, submittedRef || 'AIPL-YATRA')}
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
                        Submit another venue
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleDemoSubmit} className="mt-5 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label className="block text-xs font-bold text-[#090F2E] mb-1">
                          Name *
                        </label>
                        <input
                          type="text"
                          value={contactName}
                          onChange={(e) => setContactName(e.target.value)}
                          placeholder="e.g. Siddharth Verma"
                          className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-[#090F2E] focus:outline-none focus:border-[#0066FF]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#090F2E] mb-1">
                          Business name *
                        </label>
                        <input
                          type="text"
                          value={businessName}
                          onChange={(e) => setBusinessName(e.target.value)}
                          placeholder="e.g. Rajgir Heritage Parks"
                          className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-[#090F2E] focus:outline-none focus:border-[#0066FF]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label className="block text-xs font-bold text-[#090F2E] mb-1">
                          Business type
                        </label>
                        <select
                          value={businessType}
                          onChange={(e) => setBusinessType(e.target.value)}
                          className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm text-[#090F2E] bg-white focus:outline-none focus:border-[#0066FF]"
                        >
                          <option>Tourist attraction / heritage venue</option>
                          <option>Safari park / nature experience</option>
                          <option>Adventure / activity operator</option>
                          <option>Guided tour / local experience</option>
                          <option>Other tourism operator (Planned)</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-[#090F2E] mb-1">
                          City *
                        </label>
                        <input
                          type="text"
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          placeholder="e.g. Rajgir / Pune / Jaipur"
                          className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-[#090F2E] focus:outline-none focus:border-[#0066FF]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label className="block text-xs font-bold text-[#090F2E] mb-1">
                          Work email / phone *
                        </label>
                        <input
                          type="text"
                          value={emailOrPhone}
                          onChange={(e) => setEmailOrPhone(e.target.value)}
                          placeholder="ops@venue.com / +91..."
                          className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-[#090F2E] focus:outline-none focus:border-[#0066FF]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-[#090F2E] mb-1">
                          Number of venues
                        </label>
                        <select
                          value={venueCount}
                          onChange={(e) => setVenueCount(e.target.value)}
                          className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm text-[#090F2E] bg-white focus:outline-none focus:border-[#0066FF]"
                        >
                          <option>1 venue</option>
                          <option>2–5 venues</option>
                          <option>6+ venues</option>
                        </select>
                      </div>
                    </div>

                    {formError && <p className="text-xs font-semibold text-rose-600">{formError}</p>}

                    <button
                      type="submit"
                      disabled={formSubmitting}
                      className="w-full aiplicity-btn-primary text-white text-sm font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                    >
                      <span>{formSubmitting ? 'Submitting Demo Request...' : 'Request a Demo'}</span>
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


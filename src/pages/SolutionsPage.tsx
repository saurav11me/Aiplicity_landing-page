import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  Handshake,
  Mail,
  MapPin,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import {
  GlossyAnalyticsPulseIcon,
  GlossyBotVisorIcon,
  GlossyCodeTerminalIcon,
} from '../components/Brand3DIcons';
import { ConsultationFormCard } from '../components/ConsultationFormCard';
import { IndustryShowcaseSection } from '../components/IndustryShowcaseSection';
import { DIGITAL_PRODUCTS, SERVICE_DIVISIONS } from '../data/aiplicityData';
import { buildProductDetailPath, buildServicePath } from '../utils/router';

interface SolutionsPageProps {
  onNavigate: (path: string) => void;
  onOpenLeadModal: (prefillService?: string) => void;
}

const GROWTH_TRACKS = [
  {
    step: '01',
    badge: 'Startup MVP',
    title: 'Web Platform & Lead Engine',
    summary: 'Custom website or app, technical SEO setup, and WhatsApp inquiry intake.',
    timeline: '7–21 Days',
    serviceFocus: 'Website Development',
    cardClass: 'bg-white border-slate-200/90 hover:border-purple-300',
    accentClass: 'text-[#6D28D9] bg-purple-50 border-purple-200',
  },
  {
    step: '02',
    badge: 'Growth Ops',
    title: 'AI Workflows & CRM Pipeline',
    summary: '24/7 WhatsApp qualification, CRM routing, and compounding acquisition campaigns.',
    timeline: '2–4 Weeks',
    serviceFocus: 'AI & Business Automation',
    cardClass: 'bg-white border-slate-200/90 hover:border-sky-300',
    accentClass: 'text-sky-700 bg-sky-50 border-sky-200',
  },
  {
    step: '03',
    badge: 'Enterprise',
    title: 'Custom SaaS & Full IP Stack',
    summary: 'Multi-role portals, assessment/booking platforms, and full source ownership.',
    timeline: '4–8 Weeks',
    serviceFocus: 'Custom Software & SaaS Development',
    cardClass: 'bg-white border-slate-200/90 hover:border-emerald-300',
    accentClass: 'text-emerald-700 bg-emerald-50 border-emerald-200',
  },
];

const SOLUTION_PILLARS = [
  {
    title: 'Custom Web, Apps & Portals',
    subtitle: 'Full-Stack Engineering · 100% IP',
    description:
      'High-speed corporate sites, e-commerce builds, mobile apps, and custom SaaS dashboards built cleanly without bloated templates.',
    points: ['React, Next.js & Mobile Builds', 'Clean GitHub & Cloud Handover', 'Conversion-Engineered UX'],
    serviceFocus: 'Website Development',
    bgClass: 'bg-[#F4F0FF] border-[#E6DCFF]',
    Icon: GlossyCodeTerminalIcon,
  },
  {
    title: 'AI, WhatsApp & CRM Automation',
    subtitle: '24/7 Operations · Zero Lead Leakage',
    description:
      'Automate repetitive follow-ups, booking confirmations, and support replies using connected WhatsApp workflows and CRM stages.',
    points: ['WhatsApp AI Qualification Bots', 'CRM Lead & Fee Pipelines', 'Automated Support Triage'],
    serviceFocus: 'AI & Business Automation',
    bgClass: 'bg-[#EEF6FF] border-[#D7E9FF]',
    Icon: GlossyBotVisorIcon,
  },
  {
    title: 'SEO & Full-Funnel Acquisition',
    subtitle: 'Search & Demand · Compounding ROI',
    description:
      'Pair clean technical SEO and content velocity with targeted Google and Meta campaigns built around measurable pipeline conversion.',
    points: ['Technical SEO & Schema Architecture', 'Editorial & Programmatic Content', 'Performance Ad Funnels'],
    serviceFocus: 'SEO Services',
    bgClass: 'bg-[#EDFBF5] border-[#D1F5E3]',
    Icon: GlossyAnalyticsPulseIcon,
  },
];

export const SolutionsPage: React.FC<SolutionsPageProps> = ({
  onNavigate,
  onOpenLeadModal,
}) => {
  const [selectedFormService, setSelectedFormService] = useState<string>(
    'Website Development'
  );

  const consultationDivision = SERVICE_DIVISIONS.find(
    (d) => d.id === 'business-consultation'
  );
  const collabDivision = SERVICE_DIVISIONS.find(
    (d) => d.id === 'brand-collaboration-influencer'
  );

  const scrollToForm = (prefillService?: string) => {
    if (prefillService) {
      setSelectedFormService(prefillService);
    }
    if (typeof document !== 'undefined') {
      document.getElementById('solutions-contact-form')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <div className="bg-white min-h-screen overflow-x-clip">
      {/* 1. Clean Light Centered Hero + 3-Stage Track Strip */}
      <section className="pt-12 pb-12 sm:pt-16 sm:pb-14 bg-[#FAFAFC] border-b border-slate-200/80">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-purple-200/80 text-xs font-semibold text-[#6D28D9]">
            <Sparkles className="w-3.5 h-3.5" />
            Industry Transformations · Business Consultation · Brand Partnerships
          </div>

          <h1
            className="mt-4 font-display text-[clamp(2.1rem,4vw,3.4rem)] font-extrabold text-[#090F2E] tracking-tight leading-[1.08] max-w-3xl mx-auto"
            style={{ textWrap: 'balance' }}
          >
            Built for startups, high-growth brands &amp; enterprises
          </h1>

          <p className="mt-3.5 text-base sm:text-[17px] text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Explore real architecture blueprints across 12 industries—plus dedicated
            Business Consultation, Brand Collaboration engines, and one integrated
            contact desk.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={() => onOpenLeadModal('Complete Business Growth Bundle')}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#6D28D9] to-[#4F46E5] px-6 py-3.5 text-sm font-bold text-white shadow-sm hover:opacity-95 transition-all cursor-pointer"
            >
              <span>Get started free</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => scrollToForm()}
              className="inline-flex items-center gap-2 rounded-full bg-white border border-slate-200 hover:border-purple-300 px-6 py-3.5 text-sm font-semibold text-[#090F2E] transition-colors cursor-pointer"
            >
              <span>Book Solution Consultation</span>
            </button>
          </div>

          {/* Compact 3-Stage Track Strip */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
            {GROWTH_TRACKS.map((track) => (
              <button
                key={track.step}
                type="button"
                onClick={() => scrollToForm(track.serviceFocus)}
                className={`group rounded-2xl border p-5 transition-all duration-200 cursor-pointer flex flex-col justify-between ${track.cardClass}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border text-[11px] font-bold whitespace-nowrap ${track.accentClass}`}
                    >
                      {track.step} · {track.badge}
                    </span>
                    <span className="text-[11px] font-semibold text-slate-500 whitespace-nowrap shrink-0">
                      {track.timeline}
                    </span>
                  </div>
                  <h2 className="mt-3 font-display text-base font-extrabold text-[#090F2E]">
                    {track.title}
                  </h2>
                  <p className="mt-1 text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                    {track.summary}
                  </p>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#6D28D9] group-hover:translate-x-0.5 transition-transform">
                  Configure this track <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Signature Interactive 12-Industry Showcase */}
      <IndustryShowcaseSection
        onOpenLeadModal={(prefill) => {
          if (prefill) setSelectedFormService(prefill);
          onOpenLeadModal(prefill);
        }}
      />

      {/* 3. Clean Core Solution Pillars & Connected Proprietary Platforms */}
      <section className="py-16 bg-white border-b border-slate-100">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 space-y-10">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#6D28D9]">
              Core Capabilities
            </p>
            <h2
              className="mt-2 font-display text-[clamp(1.75rem,3.2vw,2.5rem)] font-extrabold text-[#090F2E] tracking-tight leading-tight"
              style={{ textWrap: 'balance' }}
            >
              Three core pillars tailored to your roadmap
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600">
              Start with one urgent deliverable or combine engineering, automation,
              and SEO into a single coordinated build.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SOLUTION_PILLARS.map((pillar) => {
              const IconComp = pillar.Icon;
              return (
                <div
                  key={pillar.title}
                  className={`rounded-3xl border p-6 sm:p-7 flex flex-col justify-between ${pillar.bgClass}`}
                >
                  <div>
                    <div className="w-12 h-12 rounded-2xl bg-white border border-white/80 shadow-xs flex items-center justify-center">
                      <IconComp className="w-9 h-9" />
                    </div>
                    <p className="mt-4 text-[11px] font-bold uppercase tracking-wider text-[#6D28D9]">
                      {pillar.subtitle}
                    </p>
                    <h3 className="mt-1 font-display text-xl font-extrabold text-[#090F2E]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {pillar.description}
                    </p>

                    <ul className="mt-4 space-y-2">
                      {pillar.points.map((pt) => (
                        <li
                          key={pt}
                          className="flex items-center gap-2 text-xs sm:text-sm font-medium text-[#090F2E]"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#6D28D9] shrink-0" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => scrollToForm(pillar.serviceFocus)}
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-[#090F2E] hover:text-[#6D28D9] transition-colors cursor-pointer"
                  >
                    <span>Discuss {pillar.title.split('&')[0].trim()}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>

          {/* Compact Connected Aiplicity Platforms Strip */}
          <div className="rounded-2xl bg-[#F8FAFF] border border-[#E2EAF8] p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#5B3DF5]">
                Proprietary SaaS Suite
              </p>
              <p className="text-sm font-semibold text-[#090F2E] mt-0.5">
                Deploy Aiplicity&apos;s own platforms alongside custom solution builds
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {DIGITAL_PRODUCTS.map((product) => (
                <button
                  key={product.id}
                  type="button"
                  onClick={() => onNavigate(buildProductDetailPath(product.slug))}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-[#090F2E] text-xs font-bold text-[#090F2E] hover:text-white border border-slate-200 transition-colors cursor-pointer"
                >
                  <span>{product.shortName}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Signature Consultation & Brand Collaborations Split + Roadmap Banner */}
      <section className="py-16 max-w-[1160px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {consultationDivision && (
            <div className="rounded-3xl bg-[#EEF2FF] border border-[#C7D2FE] p-7 sm:p-9 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-[#4338CA] text-white flex items-center justify-center">
                    <Briefcase className="w-5 h-5" />
                  </div>
                  <span className="px-3 py-1 rounded-full bg-white/80 border border-[#C7D2FE] text-xs font-semibold text-[#4338CA]">
                    {consultationDivision.deliveryWindow}
                  </span>
                </div>
                <h2 className="mt-5 font-display text-2xl font-extrabold text-[#090F2E] tracking-tight">
                  {consultationDivision.title}
                </h2>
                <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
                  {consultationDivision.summary}
                </p>

                <ul className="mt-5 space-y-2.5">
                  {consultationDivision.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-sm text-[#090F2E]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#4338CA] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate(buildServicePath(consultationDivision.slug))}
                  className="inline-flex items-center gap-2 bg-[#090F2E] text-white text-sm font-semibold px-5 py-3 rounded-xl cursor-pointer hover:opacity-95"
                >
                  <span>Explore Consultation</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToForm(consultationDivision.title)}
                  className="inline-flex items-center gap-2 bg-white text-[#090F2E] border border-slate-200 hover:border-[#4338CA] text-sm font-semibold px-5 py-3 rounded-xl cursor-pointer"
                >
                  <span>Book Strategy Call</span>
                </button>
              </div>
            </div>
          )}

          {collabDivision && (
            <div className="rounded-3xl bg-[#ECFDF5] border border-[#D1FAE5] p-7 sm:p-9 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-[#047857] text-white flex items-center justify-center">
                    <Handshake className="w-5 h-5" />
                  </div>
                  <span className="px-3 py-1 rounded-full bg-white/80 border border-[#A7F3D0] text-xs font-semibold text-[#047857]">
                    {collabDivision.deliveryWindow}
                  </span>
                </div>
                <h2 className="mt-5 font-display text-2xl font-extrabold text-[#090F2E] tracking-tight">
                  {collabDivision.title}
                </h2>
                <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
                  {collabDivision.summary}
                </p>

                <ul className="mt-5 space-y-2.5">
                  {collabDivision.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-sm text-[#090F2E]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#047857] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate(buildServicePath(collabDivision.slug))}
                  className="inline-flex items-center gap-2 bg-[#090F2E] text-white text-sm font-semibold px-5 py-3 rounded-xl cursor-pointer hover:opacity-95"
                >
                  <span>Explore Collaborations</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToForm(collabDivision.title)}
                  className="inline-flex items-center gap-2 bg-white text-[#090F2E] border border-slate-200 hover:border-[#047857] text-sm font-semibold px-5 py-3 rounded-xl cursor-pointer"
                >
                  <span>Launch Creator Campaign</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Clean Dark 90-Day Growth Roadmap Banner */}
        <div className="mt-10 rounded-3xl bg-[#090F2E] text-white p-7 sm:p-9 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex items-start sm:items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#0066FF] to-[#6D28D9] flex items-center justify-center shrink-0">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-extrabold">
                Need a custom technology + growth plan?
              </h3>
              <p className="text-sm text-slate-300 mt-0.5">
                Get a tailored 90-day engineering, automation &amp; marketing roadmap
                within 48 hours.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => scrollToForm('Complete Business Growth Bundle')}
            className="aiplicity-btn-primary inline-flex items-center gap-2 text-sm font-semibold px-6 py-3.5 rounded-xl shrink-0 cursor-pointer whitespace-nowrap"
          >
            <span>Book Discovery Session</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* 5. Embedded Solutions Consultation & Contact Form */}
      <section
        id="solutions-contact-form"
        className="py-16 bg-[#F8FAFF] border-t border-[#E4ECFA]"
      >
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-5 space-y-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#6D28D9]">
                Solution Inquiry Desk
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-[#090F2E] tracking-tight leading-tight">
                Start your solution consultation directly here
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                Pick the track, service division, or proprietary platform you want
                to discuss—you&apos;ll get an instant reference ID and follow-up
                within 48 hours.
              </p>
            </div>

            <div className="rounded-2xl bg-white border border-slate-200/90 p-5 space-y-1">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#6D28D9]">
                Selected Focus In Form
              </p>
              <p className="font-display text-base font-extrabold text-[#090F2E]">
                {selectedFormService}
              </p>
            </div>

            <div className="rounded-2xl bg-white border border-slate-200/90 p-5 space-y-3 text-sm text-slate-600">
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#6D28D9] shrink-0" />
                <a
                  href="mailto:enquire@aiplicity.io"
                  className="font-semibold text-[#090F2E] hover:text-[#6D28D9]"
                >
                  enquire@aiplicity.io
                </a>
                <span className="text-slate-300">·</span>
                <a
                  href="mailto:hello@aiplicity.io"
                  className="hover:text-[#6D28D9]"
                >
                  hello@aiplicity.io
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#6D28D9] shrink-0 mt-0.5" />
                <span>Lane No. 2, Karve Nagar, Pune, Maharashtra</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ConsultationFormCard
              defaultService={selectedFormService}
              sourcePage="Solutions Page (/solutions)"
              badgeText="Solutions Desk · Direct Engineering Brief"
              heading="Request Your Solution & Growth Plan"
              subheading="Share your scope below—we verify your brief and respond via email or WhatsApp within 48 hours."
              onExploreServices={() => onNavigate('/services')}
            />
          </div>
        </div>
      </section>
    </div>
  );
};

import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Layers,
  Mail,
  MapPin,
  Sparkles,
} from 'lucide-react';
import {
  AiplicityScaleEmblemIcon,
  GlossyAnalyticsPulseIcon,
  GlossyBotVisorIcon,
  GlossyCodeTerminalIcon,
  GlossyCreatorCollabIcon,
  GlossyRocketEngineIcon,
  GlossySaaSModuleIcon,
  GlossySparkleGemIcon,
} from '../components/Brand3DIcons';
import { ConsultationFormCard } from '../components/ConsultationFormCard';
import { IndustryShowcaseSection } from '../components/IndustryShowcaseSection';
import {
  SolutionsDeliveryStepperSection,
  SolutionsNarrativeAndBentoSection,
} from '../components/SolutionsScrollSections';
import { DIGITAL_PRODUCTS, SERVICE_DIVISIONS } from '../data/aiplicityData';
import { buildProductDetailPath, buildServicePath } from '../utils/router';

interface SolutionsPageProps {
  onNavigate: (path: string) => void;
  onOpenLeadModal: (prefillService?: string) => void;
}

type BlueprintModeId = 'launch' | 'scale' | 'enterprise';
type MatrixFilter = 'all' | 'development' | 'automation' | 'marketing' | 'consulting';

interface BlueprintMode {
  id: BlueprintModeId;
  tabLabel: string;
  eyebrow: string;
  title: string;
  summary: string;
  deliveryWindow: string;
  defaultServiceOption: string;
  layers: { name: string; role: string }[];
  pairedProductSlugs: string[];
  outcomeMetric: string;
  outcomeLabel: string;
}

const BLUEPRINT_MODES: BlueprintMode[] = [
  {
    id: 'launch',
    tabLabel: 'Startup Launch Pod',
    eyebrow: 'MVP · Brand Site · Lead Engine',
    title: 'Web Platform + Search + WhatsApp Intake',
    summary:
      'Built for emerging brands launching fast: custom React/Next.js frontend, technical SEO architecture, and automated lead routing.',
    deliveryWindow: '14–21 Days',
    defaultServiceOption: 'Website Development',
    layers: [
      { name: 'Custom Web & Landing Architecture', role: 'Core UX & Performance' },
      { name: 'Technical SEO & Schema Blueprint', role: 'Organic Search Readiness' },
      { name: 'WhatsApp & Inquiry Capture Flow', role: 'Zero-Leak Lead Intake' },
    ],
    pairedProductSlugs: ['seo-automation', 'eduverb'],
    outcomeMetric: '99 / 100',
    outcomeLabel: 'Target Core Web Vitals & Search Ready',
  },
  {
    id: 'scale',
    tabLabel: 'Scale-Up AI & CRM',
    eyebrow: 'WhatsApp AI · CRM · Full-Funnel Ads',
    title: 'Autonomous Follow-Up + Multi-Channel Acquisition',
    summary:
      'Designed for growing institutes, clinics, and D2C teams that need 24/7 qualification, CRM pipelines, and compounding SEO content.',
    deliveryWindow: '2–4 Weeks',
    defaultServiceOption: 'AI & Business Automation',
    layers: [
      { name: 'WhatsApp Bot & Support Workflows', role: '24/7 Qualification' },
      { name: 'Institute / Sales CRM & Fee Ops', role: 'Pipeline Governance' },
      { name: 'Programmatic SEO & Meta/Google Ads', role: 'Predictable Demand' },
    ],
    pairedProductSlugs: ['crm', 'seo-automation', 'scrnr'],
    outcomeMetric: '24 / 7',
    outcomeLabel: 'Automated Lead Response Coverage',
  },
  {
    id: 'enterprise',
    tabLabel: 'Enterprise Custom SaaS',
    eyebrow: 'Dedicated Cloud · Multi-Role Portals',
    title: 'Proprietary Software, Assessment & Booking Stacks',
    summary:
      'For enterprises building internal ERPs, proctored assessment engines, or destination commerce software with full IP ownership.',
    deliveryWindow: '4–8 Weeks',
    defaultServiceOption: 'Custom Software & SaaS Development',
    layers: [
      { name: 'Multi-Tenant SaaS & RBAC Portals', role: '100% IP Ownership' },
      { name: 'AI Workflows, Webhooks & Billing Sync', role: 'Cross-System Automation' },
      { name: 'High-Availability Test & Operations Suite', role: 'Enterprise Reliability' },
    ],
    pairedProductSlugs: ['scrnr', 'travel', 'crm'],
    outcomeMetric: '100% IP',
    outcomeLabel: 'Source & Cloud Ownership',
  },
];

const MATRIX_FILTERS: { id: MatrixFilter; label: string }[] = [
  { id: 'all', label: 'All 10 Divisions' },
  { id: 'development', label: 'Engineering & SaaS' },
  { id: 'automation', label: 'AI & Automation' },
  { id: 'marketing', label: 'SEO & Growth' },
  { id: 'consulting', label: 'Advisory & Creators' },
];

const QUICK_JUMP_LINKS = [
  { id: 'solutions-bento', label: 'Architecture' },
  { id: 'solutions-industries', label: 'Industries' },
  { id: 'solutions-matrix', label: '10×5 Matrix' },
  { id: 'solutions-process', label: '4-Stage Delivery' },
  { id: 'solutions-contact-form', label: 'Consultation' },
];

export const SolutionsPage: React.FC<SolutionsPageProps> = ({
  onNavigate,
  onOpenLeadModal,
}) => {
  const [activeBlueprintId, setActiveBlueprintId] = useState<BlueprintModeId>('launch');
  const [matrixFilter, setMatrixFilter] = useState<MatrixFilter>('all');
  const [selectedFormService, setSelectedFormService] = useState<string>(
    'Website Development'
  );

  const activeBlueprint = useMemo(
    () =>
      BLUEPRINT_MODES.find((mode) => mode.id === activeBlueprintId) ??
      BLUEPRINT_MODES[0],
    [activeBlueprintId]
  );

  const pairedProducts = useMemo(
    () =>
      DIGITAL_PRODUCTS.filter((p) =>
        activeBlueprint.pairedProductSlugs.includes(p.slug)
      ),
    [activeBlueprint]
  );

  const filteredDivisions = useMemo(() => {
    if (matrixFilter === 'all') return SERVICE_DIVISIONS;
    return SERVICE_DIVISIONS.filter((d) => d.group === matrixFilter);
  }, [matrixFilter]);

  const consultationDiv = useMemo(
    () =>
      SERVICE_DIVISIONS.find((d) => d.id === 'business-consultation') ??
      SERVICE_DIVISIONS[0],
    []
  );

  const influencerDiv = useMemo(
    () =>
      SERVICE_DIVISIONS.find((d) => d.id === 'brand-collaboration-influencer') ??
      SERVICE_DIVISIONS[1],
    []
  );

  const scrollToSection = (sectionId: string) => {
    if (typeof document === 'undefined') return;
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  const prefillAndScrollToForm = (serviceOption: string) => {
    setSelectedFormService(serviceOption);
    scrollToSection('solutions-contact-form');
  };

  const renderDivisionIcon = (group: string) => {
    switch (group) {
      case 'development':
        return <GlossyCodeTerminalIcon className="w-10 h-10" />;
      case 'automation':
        return <GlossyBotVisorIcon className="w-10 h-10" />;
      case 'marketing':
        return <GlossyAnalyticsPulseIcon className="w-10 h-10" />;
      default:
        return <GlossySparkleGemIcon className="w-10 h-10" />;
    }
  };

  return (
    <div className="bg-white min-h-screen overflow-x-clip">
      {/* 1. Ambient Split Hero + Interactive Solution Architecture Preview */}
      <section className="relative pt-14 pb-16 sm:pt-20 sm:pb-24 px-5 sm:px-8 border-b border-slate-100 overflow-hidden bg-gradient-to-b from-[#FAF8FF] via-white to-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[900px] h-[420px] rounded-full opacity-60 blur-3xl"
          style={{
            background:
              'radial-gradient(circle at 30% 40%, rgba(109,40,217,0.16), transparent 60%), radial-gradient(circle at 75% 35%, rgba(56,189,248,0.14), transparent 55%)',
          }}
        />

        <div className="relative max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Hero Copy & Quick Actions */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-purple-200/80 shadow-xs text-[12px] font-semibold tracking-wider uppercase text-[#6D28D9]">
              <Sparkles className="w-3.5 h-3.5" />
              10 Service Divisions · 5 SaaS Platforms · 1 Execution Pod
            </div>

            <h1 className="font-display font-bold text-[38px] sm:text-[50px] lg:text-[54px] text-[#050517] leading-[1.06] tracking-[-0.03em]">
              Technology & Growth Solutions Built to{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6D28D9] via-[#4F46E5] to-[#0EA5E9]">
                Compound
              </span>
            </h1>

            <p className="text-[16px] sm:text-[18px] text-[#475569] leading-[1.68] max-w-xl">
              From production React web applications and native mobile products
              to WhatsApp AI workflows, technical SEO, and dedicated proprietary
              SaaS—every solution shares one unified delivery architecture.
            </p>

            {/* Primary CTA Cluster */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <button
                type="button"
                onClick={() => scrollToSection('solutions-contact-form')}
                className="inline-flex items-center gap-2 px-7 py-4 rounded-full text-[15px] font-bold text-white bg-gradient-to-r from-[#6D28D9] to-[#4F46E5] shadow-[0_14px_30px_-8px_rgba(109,40,217,0.45)] hover:opacity-95 transition-all cursor-pointer"
              >
                Book Solution Consultation
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onOpenLeadModal(activeBlueprint.defaultServiceOption)}
                className="inline-flex items-center gap-2 px-6 py-4 rounded-full text-[15px] font-semibold text-[#050517] bg-white border border-slate-200 hover:border-purple-300 hover:bg-[#FAF8FF] transition-all cursor-pointer shadow-xs"
              >
                Get Started Free
              </button>
            </div>

            {/* Section Anchor Pill Strip */}
            <div className="pt-3 border-t border-slate-200/70">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2.5">
                Jump To Section
              </p>
              <div className="flex flex-wrap gap-2">
                {QUICK_JUMP_LINKS.map((anchor) => (
                  <button
                    key={anchor.id}
                    type="button"
                    onClick={() => scrollToSection(anchor.id)}
                    className="px-3.5 py-1.5 rounded-full text-[12px] font-medium bg-slate-100 hover:bg-purple-50 text-slate-700 hover:text-[#6D28D9] border border-transparent hover:border-purple-200 transition-colors cursor-pointer"
                  >
                    {anchor.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Interactive 3-Mode Solution Architecture Preview */}
          <div className="lg:col-span-6">
            <div className="rounded-[28px] bg-[#050517] text-white p-5 sm:p-7 border border-white/10 shadow-[0_30px_70px_-20px_rgba(5,5,23,0.45)]">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/10">
                <div className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-wider text-purple-300">
                  <Layers className="w-4 h-4 text-[#A78BFA]" />
                  Interactive Stack Configurator
                </div>
                <span className="text-[12px] font-semibold px-3 py-1 rounded-full bg-white/10 text-emerald-300">
                  Delivery: {activeBlueprint.deliveryWindow}
                </span>
              </div>

              {/* Mode Selector Tabs */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 my-4">
                {BLUEPRINT_MODES.map((mode) => {
                  const isActive = mode.id === activeBlueprint.id;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => setActiveBlueprintId(mode.id)}
                      className={`text-left px-3.5 py-2.5 rounded-xl text-[12px] font-semibold transition-all cursor-pointer border ${
                        isActive
                          ? 'bg-gradient-to-r from-[#6D28D9] to-[#4F46E5] text-white border-purple-400/50 shadow-md'
                          : 'bg-white/[0.04] text-slate-300 border-white/10 hover:bg-white/[0.09]'
                      }`}
                    >
                      {mode.tabLabel}
                    </button>
                  );
                })}
              </div>

              {/* Active Architecture Blueprint Display */}
              <div className="rounded-2xl bg-[#0D1126] border border-white/10 p-5 space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex-1 min-w-[220px]">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-cyan-300">
                      {activeBlueprint.eyebrow}
                    </p>
                    <h2 className="font-display font-bold text-[20px] sm:text-[22px] text-white mt-1 leading-snug">
                      {activeBlueprint.title}
                    </h2>
                  </div>
                  <div className="rounded-xl bg-white/[0.06] border border-white/10 px-3.5 py-2 sm:text-right shrink-0">
                    <div className="font-display font-bold text-[18px] text-white leading-none">
                      {activeBlueprint.outcomeMetric}
                    </div>
                    <div className="text-[11px] text-slate-400 mt-1">
                      {activeBlueprint.outcomeLabel}
                    </div>
                  </div>
                </div>

                <p className="text-[13.5px] text-slate-300 leading-relaxed">
                  {activeBlueprint.summary}
                </p>

                {/* Engineering & Automation Layers */}
                <div className="space-y-2">
                  {activeBlueprint.layers.map((layer, idx) => (
                    <div
                      key={layer.name}
                      className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="w-6 h-6 rounded-full bg-purple-500/20 text-purple-300 text-[11px] font-bold flex items-center justify-center shrink-0">
                          0{idx + 1}
                        </span>
                        <span className="text-[13px] font-medium text-white truncate">
                          {layer.name}
                        </span>
                      </div>
                      <span className="text-[11px] font-semibold text-cyan-300 shrink-0">
                        {layer.role}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Connected Aiplicity Platforms */}
                <div className="pt-2 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
                      Compatible Platforms:
                    </span>
                    {pairedProducts.map((prod) => (
                      <button
                        key={prod.slug}
                        type="button"
                        onClick={() => onNavigate(buildProductDetailPath(prod.slug))}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/10 hover:bg-purple-500/30 text-[11px] font-semibold text-white transition-colors cursor-pointer"
                      >
                        {prod.shortName}
                        <ArrowUpRight className="w-3 h-3" />
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      prefillAndScrollToForm(activeBlueprint.defaultServiceOption)
                    }
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-white text-[#050517] hover:bg-purple-100 text-[12px] font-bold transition-colors cursor-pointer shrink-0"
                  >
                    Pre-fill Brief
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Scroll Narrative Word Reveal + 3-Tab Asymmetric Architecture Bento */}
      <SolutionsNarrativeAndBentoSection
        onRequestRoadmap={() =>
          prefillAndScrollToForm('Complete Business Growth Bundle')
        }
      />

      {/* 3. Industry Verticals Showcase */}
      <div id="solutions-industries">
        <IndustryShowcaseSection
          onOpenLeadModal={(prefill) => {
            if (prefill) {
              setSelectedFormService(prefill);
            }
            onOpenLeadModal(prefill);
          }}
        />
      </div>

      {/* 4. Dark Midnight-Navy Unified 10×5 Cross-Product & Service Matrix */}
      <section
        id="solutions-matrix"
        className="py-20 sm:py-24 px-5 sm:px-8 bg-[#050517] text-white relative overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[960px] h-[360px] rounded-full opacity-35 blur-3xl"
          style={{
            background:
              'radial-gradient(circle at 50% 20%, rgba(109,40,217,0.45), transparent 70%)',
          }}
        />

        <div className="relative max-w-[1280px] mx-auto space-y-12">
          {/* Header + Filter Controls */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-[12px] font-semibold uppercase tracking-wider text-purple-300">
                <GlossyRocketEngineIcon className="w-4 h-4" />
                Unified Execution Matrix
              </div>
              <h2 className="font-display font-bold text-[30px] sm:text-[42px] leading-[1.1] tracking-tight text-white">
                10 Service Divisions × 5 Proprietary Platforms
              </h2>
              <p className="text-[15.5px] sm:text-[17px] text-slate-300 leading-relaxed">
                Explore every specialized engineering, automation, and digital growth
                capability—or pair any service division with Aiplicity&apos;s own SaaS
                products.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {MATRIX_FILTERS.map((filter) => {
                const active = matrixFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    onClick={() => setMatrixFilter(filter.id)}
                    className={`px-4 py-2 rounded-full text-[13px] font-semibold transition-all cursor-pointer border ${
                      active
                        ? 'bg-gradient-to-r from-[#6D28D9] to-[#4F46E5] text-white border-purple-400 shadow-lg'
                        : 'bg-white/[0.06] text-slate-300 border-white/10 hover:bg-white/[0.12]'
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Service Divisions Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredDivisions.map((division) => (
              <article
                key={division.id}
                className="group rounded-3xl bg-[#0D1126] border border-white/10 hover:border-purple-400/50 p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-0.5"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-white/[0.06] border border-white/10 flex items-center justify-center shrink-0">
                        {renderDivisionIcon(division.group)}
                      </div>
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-purple-300">
                          Division {division.number} · {division.groupLabel}
                        </span>
                        <h3 className="font-display font-bold text-[19px] text-white leading-snug mt-0.5">
                          {division.title}
                        </h3>
                      </div>
                    </div>
                  </div>

                  <p className="text-[13.5px] text-slate-300 leading-relaxed">
                    {division.summary}
                  </p>

                  <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-2xl bg-white/[0.04] border border-white/10">
                    <div>
                      <div className="text-[11px] text-slate-400">
                        {division.outcomeLabel}
                      </div>
                      <div className="font-display font-bold text-[16px] text-emerald-300">
                        {division.outcomeMetric}
                      </div>
                    </div>
                    <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white/10 text-slate-200">
                      {division.deliveryWindow}
                    </span>
                  </div>

                  <div className="space-y-1.5 pt-1">
                    {division.deliverables.slice(0, 3).map((item) => (
                      <div
                        key={item}
                        className="flex items-center gap-2 text-[12.5px] text-slate-200"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                        <span className="truncate">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-5 mt-5 border-t border-white/10 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigate(buildServicePath(division.slug))}
                    className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-purple-300 hover:text-white transition-colors cursor-pointer"
                  >
                    Service Details
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => prefillAndScrollToForm(division.title)}
                    className="px-3.5 py-1.5 rounded-full text-[12px] font-bold bg-white text-[#050517] hover:bg-purple-100 transition-colors cursor-pointer"
                  >
                    Configure
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* Connected Proprietary Platforms Strip */}
          <div className="pt-8 border-t border-white/10 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center">
                  <GlossySaaSModuleIcon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-[20px] text-white">
                    Connected Proprietary SaaS Products
                  </h3>
                  <p className="text-[13px] text-slate-400">
                    Deploy ready-to-run platforms alongside your custom solution stack.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('/products')}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-[12.5px] font-semibold text-white transition-colors cursor-pointer self-start sm:self-auto"
              >
                View All 5 Platforms
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {DIGITAL_PRODUCTS.map((product) => (
                <div
                  key={product.id}
                  className="rounded-2xl bg-white/[0.05] border border-white/10 hover:border-cyan-400/50 p-4 flex flex-col justify-between transition-all"
                >
                  <div className="space-y-2">
                    <span className="inline-block text-[10.5px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-200">
                      {product.badgeLabel}
                    </span>
                    <h4 className="font-display font-bold text-[15.5px] text-white leading-snug">
                      {product.shortName}
                    </h4>
                    <p className="text-[12px] text-slate-300 leading-relaxed line-clamp-2">
                      {product.headline}
                    </p>
                  </div>

                  <div className="pt-4 mt-4 border-t border-white/10 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => onNavigate(buildProductDetailPath(product.slug))}
                      className="text-[12px] font-semibold text-cyan-300 hover:text-white inline-flex items-center gap-1 cursor-pointer"
                    >
                      Explore
                      <ArrowUpRight className="w-3 h-3" />
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        prefillAndScrollToForm(`${product.name} (Digital Product)`)
                      }
                      className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white/10 hover:bg-white text-white hover:text-[#050517] transition-colors cursor-pointer"
                    >
                      Pair Stack
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. 4-Stage Sticky Delivery Stepper */}
      <SolutionsDeliveryStepperSection
        onRequestRoadmap={() =>
          prefillAndScrollToForm('Industry Solutions & Custom Stack')
        }
      />

      {/* 6. Upgraded Advisory & Creator Collaboration Spotlight Cards */}
      <section className="py-16 sm:py-24 px-5 sm:px-8 bg-white border-t border-slate-100">
        <div className="max-w-[1280px] mx-auto space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2.5">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-purple-50 border border-purple-100 text-[12px] font-semibold uppercase tracking-wider text-[#6D28D9]">
              Strategic Advisory &amp; Brand Ecosystems
            </span>
            <h2 className="font-display font-bold text-[28px] sm:text-[38px] text-[#050517] tracking-tight leading-tight">
              Need Strategy Clarity or Creator Scale Before Coding?
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
            {/* Business Consultation Card */}
            <div className="relative rounded-[28px] bg-gradient-to-br from-[#F4F0FF] via-white to-[#EEF6FF] border border-[#E6DCFF] p-7 sm:p-9 overflow-hidden shadow-xs flex flex-col justify-between">
              <div className="space-y-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-white border border-purple-100 shadow-xs flex items-center justify-center shrink-0">
                    <AiplicityScaleEmblemIcon className="w-14 h-14" />
                  </div>
                  <span className="px-3 py-1 rounded-full bg-white border border-purple-200/80 text-[11.5px] font-semibold text-[#6D28D9]">
                    {consultationDiv.deliveryWindow} · Division {consultationDiv.number}
                  </span>
                </div>

                <div>
                  <h3 className="font-display font-bold text-[24px] sm:text-[26px] text-[#050517] leading-tight">
                    {consultationDiv.title}
                  </h3>
                  <p className="text-[14.5px] text-[#475569] mt-2 leading-relaxed">
                    {consultationDiv.tagline}. {consultationDiv.summary}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {consultationDiv.deliverables.slice(0, 4).map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-2 px-3.5 py-2.5 rounded-xl bg-white/90 border border-purple-100/80 text-[13px] font-medium text-[#1E293B]"
                    >
                      <Check className="w-4 h-4 text-[#6D28D9] shrink-0 mt-0.5" />
                      <span className="leading-snug">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-purple-200/60 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => prefillAndScrollToForm(consultationDiv.title)}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#050517] hover:bg-[#1E1B4B] text-white text-[13.5px] font-bold transition-colors cursor-pointer"
                >
                  Schedule Advisory Session
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate(buildServicePath(consultationDiv.slug))}
                  className="text-[13.5px] font-semibold text-[#6D28D9] hover:text-[#4F46E5] inline-flex items-center gap-1 cursor-pointer"
                >
                  Full Service Blueprint
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Brand Collaboration & Influencer Marketing Card */}
            <div className="relative rounded-[28px] bg-gradient-to-br from-[#FDF2F8] via-white to-[#EDFBF5] border border-pink-100 p-7 sm:p-9 overflow-hidden shadow-xs flex flex-col justify-between">
              <div className="space-y-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-white border border-pink-100 shadow-xs flex items-center justify-center shrink-0">
                    <GlossyCreatorCollabIcon className="w-13 h-13" />
                  </div>
                  <span className="px-3 py-1 rounded-full bg-white border border-pink-200/80 text-[11.5px] font-semibold text-pink-700">
                    {influencerDiv.deliveryWindow} · Division {influencerDiv.number}
                  </span>
                </div>

                <div>
                  <h3 className="font-display font-bold text-[24px] sm:text-[26px] text-[#050517] leading-tight">
                    {influencerDiv.title}
                  </h3>
                  <p className="text-[14.5px] text-[#475569] mt-2 leading-relaxed">
                    {influencerDiv.tagline}. {influencerDiv.summary}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {influencerDiv.deliverables.slice(0, 4).map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-2 px-3.5 py-2.5 rounded-xl bg-white/90 border border-pink-100 text-[13px] font-medium text-[#1E293B]"
                    >
                      <Check className="w-4 h-4 text-pink-600 shrink-0 mt-0.5" />
                      <span className="leading-snug">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-pink-200/60 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => prefillAndScrollToForm(influencerDiv.title)}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#050517] hover:bg-[#1E1B4B] text-white text-[13.5px] font-bold transition-colors cursor-pointer"
                >
                  Plan Creator Campaign
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate(buildServicePath(influencerDiv.slug))}
                  className="text-[13.5px] font-semibold text-pink-700 hover:text-pink-900 inline-flex items-center gap-1 cursor-pointer"
                >
                  Full Service Blueprint
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Embedded Solutions Consultation & Contact Form */}
      <section
        id="solutions-contact-form"
        className="py-16 sm:py-24 px-5 sm:px-8 bg-[#F8F9FE] border-t border-slate-200/80"
      >
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Solution Consultation Desk Panel */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-purple-100/80 border border-purple-200 text-[12px] font-semibold uppercase tracking-wider text-[#6D28D9]">
                Solution Architecture Desk
              </span>
              <h2 className="font-display font-bold text-[30px] sm:text-[38px] text-[#050517] tracking-tight leading-[1.12]">
                Design Your Exact Solution Stack With Us
              </h2>
              <p className="text-[15.5px] text-[#475569] leading-relaxed">
                Whether you need one custom division, a multi-service growth pod,
                or a ready-to-launch Aiplicity SaaS platform, submit your scope and
                get a structured technical roadmap within 48 hours.
              </p>
            </div>

            {/* Active Pre-Selected Solution Indicator */}
            <div className="rounded-2xl bg-white border border-purple-200/80 p-5 shadow-xs space-y-1.5">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#6D28D9]">
                Selected Focus In Form
              </div>
              <div className="font-display font-bold text-[17px] text-[#050517]">
                {selectedFormService}
              </div>
              <p className="text-[12.5px] text-slate-500">
                Change anytime in the dropdown or click &ldquo;Configure&rdquo; on any
                service above.
              </p>
            </div>

            {/* What Happens Next Steps */}
            <div className="rounded-2xl bg-[#050517] text-white p-6 space-y-4">
              <div className="text-[12px] font-semibold uppercase tracking-wider text-purple-300">
                After You Submit
              </div>
              <div className="space-y-3.5">
                {[
                  {
                    num: '01',
                    title: 'Scope & Stack Audit',
                    desc: 'Engineers review your site, bottlenecks, and integration targets.',
                  },
                  {
                    num: '02',
                    title: 'Live Architecture Walkthrough',
                    desc: 'Walk through wireframes, automation flows, and SaaS modules.',
                  },
                  {
                    num: '03',
                    title: 'Fixed-Milestone Execution Plan',
                    desc: 'Receive clear sprint timelines, deliverables, and pricing.',
                  },
                ].map((step) => (
                  <div key={step.num} className="flex items-start gap-3">
                    <span className="w-7 h-7 rounded-full bg-purple-500/25 border border-purple-400/40 text-purple-200 text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {step.num}
                    </span>
                    <div>
                      <div className="text-[14px] font-semibold text-white">
                        {step.title}
                      </div>
                      <div className="text-[12.5px] text-slate-300 leading-snug mt-0.5">
                        {step.desc}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-4 mt-2 border-t border-white/10 space-y-2.5 text-[13px] text-slate-300">
                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-cyan-300 shrink-0" />
                  <a
                    href="mailto:enquire@aiplicity.io"
                    className="hover:text-white underline-offset-2 hover:underline"
                  >
                    enquire@aiplicity.io
                  </a>
                  <span className="text-slate-500">·</span>
                  <a
                    href="mailto:hello@aiplicity.io"
                    className="hover:text-white underline-offset-2 hover:underline"
                  >
                    hello@aiplicity.io
                  </a>
                </div>
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-purple-300 shrink-0 mt-0.5" />
                  <span>Lane No. 2, Karve Nagar, Pune, Maharashtra</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Shared Consultation Form Card */}
          <div className="lg:col-span-7">
            <ConsultationFormCard
              defaultService={selectedFormService}
              sourcePage="Solutions Page (/solutions)"
              badgeText="Solutions Desk · Direct Engineering Brief"
              heading="Start Your Solution Consultation"
              subheading="Pick a division, platform, or combined bundle—get a verified reference ID and direct engineering follow-up."
              onExploreServices={() => scrollToSection('solutions-matrix')}
            />
          </div>
        </div>
      </section>
    </div>
  );
};

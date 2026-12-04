import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Cpu,
  Layers,
  Plus,
  Search,
  Sparkles,
  XCircle,
} from 'lucide-react';
import {
  CLIENT_PORTFOLIO,
  DIGITAL_PRODUCTS,
  SERVICE_DIVISIONS,
  ServiceDivision,
} from '../data/aiplicityData';
import {
  SERVICE_SEO_PROFILES,
  SERVICES_DIRECTORY_FAQS,
} from '../data/serviceSeoData';
import { filterServiceDivisions, ServiceGroupFilter } from '../utils/growthEngine';
import { buildClientPath, buildProductDetailPath, buildServicePath } from '../utils/router';
import {
  GlossyAnalyticsPulseIcon,
  GlossyBotVisorIcon,
  GlossyCodeTerminalIcon,
  GlossyCreatorCollabIcon,
  GlossyGlobeAdsIcon,
  GlossyGrowthOrbIcon,
  GlossyReelsPlayIcon,
  GlossySaaSModuleIcon,
  GlossySeoLensIcon,
  GlossySmartphoneIcon,
} from '../components/Brand3DIcons';
import { ServiceEnquiryForm } from '../components/ServiceEnquiryForm';
import {
  ServiceParallaxProblemsSection,
  ServicesDirectoryEcosystemBand,
  ServiceStickyRoadmapSection,
} from '../components/ServiceScrollSections';
import {
  ServiceHeroVisualShowcase,
  ServicesHubHeroVisual,
} from '../components/ServiceHeroVisuals';

interface ServicesDirectoryPageProps {
  selectedSlug?: string;
  onNavigate: (path: string) => void;
  onOpenLeadModal: (prefillService?: string) => void;
}

const GROUP_FILTERS: { id: ServiceGroupFilter; label: string }[] = [
  { id: 'all', label: 'All Services (10)' },
  { id: 'development', label: 'Web, Mobile & SaaS' },
  { id: 'automation', label: 'AI & Automation' },
  { id: 'marketing', label: 'Marketing, SEO & Social' },
  { id: 'consulting', label: 'Consultation & Collabs' },
];

const DIVISION_3D_ICONS: Record<string, React.FC<{ className?: string }>> = {
  'website-development': GlossyCodeTerminalIcon,
  'mobile-app-development': GlossySmartphoneIcon,
  'ai-business-automation': GlossyBotVisorIcon,
  'digital-marketing': GlossyGlobeAdsIcon,
  'seo-services': GlossySeoLensIcon,
  'social-media-management': GlossyReelsPlayIcon,
  'social-media-growth': GlossyGrowthOrbIcon,
  'business-consultation': GlossyAnalyticsPulseIcon,
  'brand-collaboration-influencer': GlossyCreatorCollabIcon,
  'custom-software-saas': GlossySaaSModuleIcon,
};

export const ServicesDirectoryPage: React.FC<ServicesDirectoryPageProps> = ({
  selectedSlug,
  onNavigate,
  onOpenLeadModal,
}) => {
  const [group, setGroup] = useState<ServiceGroupFilter>('all');
  const [query, setQuery] = useState('');
  const [bundledSlugs, setBundledSlugs] = useState<string[]>([]);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  useEffect(() => {
    setOpenFaqIndex(0);
  }, [selectedSlug]);

  const navigateAnchor = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  const scrollToEnquiry = () => {
    const el = document.getElementById('service-enquiry-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  if (selectedSlug) {
    const division = SERVICE_DIVISIONS.find((d) => d.slug === selectedSlug);
    const seo = SERVICE_SEO_PROFILES[selectedSlug];

    if (!division || !seo) {
      return (
        <section className="py-20 bg-white">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
            <h1 className="text-3xl font-extrabold text-[#090F2E]">Service division not found</h1>
            <p className="mt-2 text-slate-600">
              Browse all 10 Aiplicity service divisions and capabilities below.
            </p>
            <a
              href="/services"
              onClick={(e) => navigateAnchor(e, '/services')}
              className="mt-6 inline-flex items-center gap-2 bg-[#090F2E] text-white text-sm font-semibold px-5 py-3 rounded-xl"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to all services</span>
            </a>
          </div>
        </section>
      );
    }

    const Icon3D = DIVISION_3D_ICONS[division.id] || GlossyCodeTerminalIcon;

    const matchedClients = CLIENT_PORTFOLIO.filter((c) =>
      seo.matchedClientSlugs.includes(c.slug)
    );
    const matchedProducts = DIGITAL_PRODUCTS.filter((p) =>
      seo.matchedProductSlugs.includes(p.slug)
    );

    const sameGroup = SERVICE_DIVISIONS.filter(
      (d) =>
        d.slug !== division.slug &&
        (d.group === division.group || d.id === 'ai-business-automation')
    );
    const extraFill = SERVICE_DIVISIONS.filter(
      (d) => d.slug !== division.slug && !sameGroup.some((r) => r.slug === d.slug)
    );
    const related = [...sameGroup, ...extraFill].slice(0, 3);

    return (
      <article className="bg-white pb-20 overflow-x-clip">
        {/* 1. Luminous Brand-Template Hero Section */}
        <section className="relative pt-10 pb-14 bg-[radial-gradient(circle_at_15%_12%,#EEF5FF_0%,#F6F1FF_44%,#FFF5F0_82%,#FFFFFF_100%)] border-b border-[#DCE5FA] overflow-hidden">
          {/* Brand Logo Palette Ambient Halos */}
          <div
            aria-hidden="true"
            className="pointer-events-none -top-24 left-1/3 w-[680px] h-[320px] absolute rounded-full bg-gradient-to-r from-[#0066FF]/15 via-[#6D28D9]/14 to-[#FF6B2C]/12 blur-3xl"
          />

          <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500"
            >
              <a
                href="/"
                onClick={(e) => navigateAnchor(e, '/')}
                className="hover:text-[#090F2E] transition-colors"
              >
                Home
              </a>
              <span aria-hidden="true">/</span>
              <a
                href="/services"
                onClick={(e) => navigateAnchor(e, '/services')}
                className="hover:text-[#090F2E] transition-colors"
              >
                Services
              </a>
              <span aria-hidden="true">/</span>
              <span className="text-[#090F2E] font-semibold">{division.title}</span>
            </nav>

            <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-6"
              >
                <div className="inline-flex flex-wrap items-center gap-2 rounded-full bg-white/95 border border-[#DCE5FA] px-3.5 py-1.5 text-xs font-bold text-[#0066FF] shadow-xs">
                  <span className="font-mono-nums text-[#090F2E]">Division {division.number}</span>
                  <span aria-hidden="true">·</span>
                  <span>{division.groupLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>Launch in {division.deliveryWindow}</span>
                </div>

                <h1
                  className="mt-4 font-display text-[clamp(2rem,4vw,3.35rem)] font-extrabold text-[#090F2E] tracking-tight leading-[1.08]"
                  style={{ textWrap: 'balance' }}
                >
                  {seo.seoH1}
                </h1>

                <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                  {seo.heroSubcopy}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {division.idealFor.map((audience) => (
                    <span
                      key={audience}
                      className="inline-flex items-center gap-1.5 rounded-full bg-white/90 border border-[#DCE5FA] px-3 py-1 text-xs font-semibold text-[#090F2E]"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>{audience}</span>
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={scrollToEnquiry}
                    className="inline-flex items-center gap-2 aiplicity-btn-primary text-white text-sm font-bold px-6 py-3.5 rounded-xl cursor-pointer shadow-lg shadow-[#0066FF]/20 whitespace-nowrap"
                  >
                    <span>Get Free Quote</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenLeadModal(division.title)}
                    className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 text-[#090F2E] border border-[#DCE5FA] text-sm font-bold px-5 py-3.5 rounded-xl transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Book Quick Call</span>
                  </button>
                </div>

                {/* Inline Verified Benchmarks Strip */}
                <div className="mt-6 grid grid-cols-3 gap-2.5 max-w-lg rounded-2xl bg-white/80 backdrop-blur-sm border border-[#DCE5FA] p-2.5 shadow-2xs">
                  {seo.trustStats.map((st) => (
                    <div key={st.label} className="rounded-xl bg-white/90 px-2.5 py-2 text-center">
                      <div
                        className="font-mono-nums text-xs sm:text-sm font-extrabold"
                        style={{ color: division.accentColor }}
                      >
                        {st.value}
                      </div>
                      <div className="text-[10px] font-medium text-slate-500 leading-tight mt-0.5">
                        {st.label}
                      </div>
                    </div>
                  ))}
                </div>

                <p className="mt-4 text-xs font-medium text-slate-500">
                  Trusted by 500+ brands · 100% Source IP Ownership · Headquartered in Karve Nagar, Pune
                </p>
              </motion.div>

              {/* Right Open Homepage-Grade Hardware & Orbital Studio Composition */}
              <motion.div
                initial={{ opacity: 0, y: 24, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-6"
              >
                <ServiceHeroVisualShowcase division={division} />
              </motion.div>
            </div>

            {/* In-Page Quick Navigation Bar */}
            <div className="mt-8 pt-6 border-t border-[#DCE5FA] flex flex-wrap items-center gap-2 text-xs font-semibold">
              <span className="text-slate-500 mr-1">Jump to:</span>
              {[
                { label: 'Why Aiplicity', href: '#overview' },
                { label: 'Deliverables & Stack', href: '#deliverables' },
                { label: '4-Phase Roadmap', href: '#process' },
                { label: 'Client Proof', href: '#case-proof' },
                { label: 'Comparison', href: '#comparison' },
                { label: 'FAQs', href: '#faq' },
                { label: 'Enquire Now', href: '#service-enquiry-form' },
              ].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="px-3 py-1.5 rounded-xl bg-white/95 border border-[#DCE5FA] text-slate-700 hover:border-[#0066FF] hover:text-[#0066FF] transition-colors shadow-2xs"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* 2. Dark #070B24 Scroll-Parallax Problem-vs-Solution Showcase */}
        <ServiceParallaxProblemsSection
          title={seo.sectionTitleAbout}
          overview={seo.editorialOverview}
          pairs={seo.problemsVsSolutions}
          serviceTitle={division.title}
        />

        {/* 3. Radial Pastel Brand Studio Bento: Capabilities, Deliverables & Tech Stack */}
        <section
          id="deliverables"
          className="relative py-20 border-y border-[#DCE5FA] bg-[radial-gradient(circle_at_16%_14%,#EEF5FF_0%,#F5EEFF_48%,#FFF4EE_100%)] overflow-hidden"
        >
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col md:flex-row md:items-end justify-between gap-4"
            >
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#DCE5FA] px-3 py-1 text-xs font-bold text-[#6D28D9]">
                  Inside This Division
                </span>
                <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold text-[#090F2E] tracking-tight">
                  Complete {division.title} Capabilities &amp; Tech Stack
                </h2>
              </div>
              <button
                type="button"
                onClick={scrollToEnquiry}
                className="text-sm font-bold text-[#0066FF] hover:text-[#5B3DF5] inline-flex items-center gap-1.5 cursor-pointer self-start md:self-auto"
              >
                <span>Request custom scope quote</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>

            {/* Staggered Scroll-In 4 Deep Capability Cards */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
              {seo.capabilityBlocks.map((cap, idx) => (
                <motion.div
                  key={cap.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.38, delay: idx * 0.06 }}
                  className="rounded-3xl bg-white/95 border border-[#DCE5FA] p-6 shadow-[0_18px_40px_-20px_rgba(9,15,46,0.14)] hover:border-[#0066FF] transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-[11px] font-bold text-white bg-gradient-to-r from-[#0066FF] via-[#6D28D9] to-[#FF6B2C] px-3 py-1 rounded-full">
                        {cap.outcomeTag}
                      </span>
                      <span className="font-mono-nums text-xs font-bold text-slate-400">
                        0{idx + 1}
                      </span>
                    </div>
                    <h3 className="mt-3.5 text-lg font-extrabold text-[#090F2E] tracking-tight">
                      {cap.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">{cap.detail}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Deliverables Checklist Grid */}
            <h3 className="mt-12 text-base sm:text-lg font-extrabold text-[#090F2E]">
              Every Included {division.title} Deliverable:
            </h3>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {division.deliverables.map((item, idx) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.3, delay: (idx % 6) * 0.04 }}
                  className="rounded-2xl bg-white border border-[#DCE5FA] px-4 py-3.5 flex items-center justify-between gap-3 shadow-xs"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-6 h-6 rounded-lg bg-[#090F2E] text-white text-[11px] font-mono-nums font-bold flex items-center justify-center shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="text-sm font-bold text-[#090F2E] truncate">{item}</span>
                  </div>
                  <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                </motion.div>
              ))}
            </div>

            {/* Dark Midnight-Navy Tools & Tech Stack Strip */}
            <div className="mt-8 rounded-2xl bg-gradient-to-r from-[#090F2E] via-[#131F58] to-[#231955] text-white border border-[#243478] p-5 flex flex-wrap items-center gap-2.5 shadow-lg">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#7DD3FC] mr-2">
                <Cpu className="w-4 h-4" />
                <span>Tools &amp; Stack:</span>
              </span>
              {seo.techStack.map((tech) => (
                <span
                  key={tech}
                  className="text-xs font-semibold text-white bg-white/10 border border-white/15 px-3 py-1 rounded-lg"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Sticky Scroll-Driven 4-Phase Roadmap (Homepage ProcessScroller Match) */}
        <ServiceStickyRoadmapSection
          division={division}
          Icon3D={Icon3D}
          onScrollToForm={scrollToEnquiry}
        />

        {/* 5. Tinted Studio Live Client Proof & Paired Products */}
        <section
          id="case-proof"
          className="py-16 bg-gradient-to-b from-[#F4F7FF] via-[#FAF6FF] to-white border-b border-[#DCE5FA]"
        >
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#0066FF]">
                  Live Proof &amp; Internal Ecosystem Links
                </p>
                <h2 className="mt-1.5 text-2xl sm:text-3xl font-extrabold text-[#090F2E] tracking-tight">
                  Live Client Websites &amp; Paired Products
                </h2>
              </div>
              <a
                href="/clients"
                onClick={(e) => navigateAnchor(e, '/clients')}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0066FF] hover:text-[#5B3DF5]"
              >
                <span>View all 500+ delivered websites</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {matchedClients.length > 0 && (
              <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                {matchedClients.map((client, idx) => (
                  <motion.a
                    key={client.id}
                    href={buildClientPath(client.slug)}
                    onClick={(e) => navigateAnchor(e, buildClientPath(client.slug))}
                    initial={{ opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.38, delay: idx * 0.08 }}
                    className="group rounded-3xl border border-[#DCE5FA] bg-white overflow-hidden hover:border-[#0066FF] hover:shadow-xl transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="px-3.5 py-2 bg-[#F8FAFF] border-b border-[#E2EAFA] flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1">
                          <span className="w-2 h-2 rounded-full bg-rose-400" />
                          <span className="w-2 h-2 rounded-full bg-amber-400" />
                          <span className="w-2 h-2 rounded-full bg-emerald-400" />
                        </div>
                        <span className="text-[10px] font-mono-nums font-bold text-slate-500 truncate">
                          {client.domainLabel}
                        </span>
                        <span className="text-[10px] font-bold text-[#0066FF]">
                          {client.outcomeMetric}
                        </span>
                      </div>
                      <div className="aspect-[16/10] w-full bg-slate-100 overflow-hidden border-b border-slate-100">
                        {client.previewImage ? (
                          <img
                            src={client.previewImage}
                            alt={`${client.name} ${division.title} live website`}
                            loading="lazy"
                            className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                          />
                        ) : (
                          <div
                            className={`w-full h-full ${client.panelBg} p-5 flex items-center justify-center font-bold text-[#090F2E]`}
                          >
                            {client.name}
                          </div>
                        )}
                      </div>
                      <div className="p-5">
                        <div className="text-[11px] font-bold text-[#6D28D9]">{client.industry}</div>
                        <h3 className="mt-1 text-base font-extrabold text-[#090F2E] group-hover:text-[#0066FF] transition-colors">
                          {client.name}
                        </h3>
                        <p className="mt-1 text-xs text-slate-600 line-clamp-2 leading-relaxed">
                          {client.description}
                        </p>
                      </div>
                    </div>
                    <div className="px-5 py-3 bg-[#F8FAFF] border-t border-[#E2EAFA] flex items-center justify-between text-xs font-bold text-[#090F2E]">
                      <span>Inspect {client.name} preview</span>
                      <ArrowUpRight className="w-4 h-4 text-[#0066FF]" />
                    </div>
                  </motion.a>
                ))}
              </div>
            )}

            {/* Internal Links to Matching Flagship SaaS Products */}
            {matchedProducts.length > 0 && (
              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
                {matchedProducts.map((product) => (
                  <a
                    key={product.id}
                    href={buildProductDetailPath(product.slug)}
                    onClick={(e) => navigateAnchor(e, buildProductDetailPath(product.slug))}
                    className={`group rounded-2xl ${product.panelBg} border border-[#DCE5FA] p-5 flex items-center justify-between gap-4 hover:border-[#0066FF] hover:shadow-md transition-all`}
                  >
                    <div className="min-w-0">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-[#0066FF]">
                        Ready-to-Launch Product · {product.badgeLabel}
                      </div>
                      <h3 className="mt-1 text-base font-extrabold text-[#090F2E] group-hover:text-[#0066FF]">
                        {product.name} — {product.primaryMetric} {product.primaryMetricLabel}
                      </h3>
                      <p className="mt-1 text-xs text-slate-600 line-clamp-2">
                        {product.description}
                      </p>
                    </div>
                    <span className="w-10 h-10 rounded-xl bg-white border border-[#DCE5FA] flex items-center justify-center shrink-0 text-[#090F2E] group-hover:bg-[#0066FF] group-hover:text-white transition-colors shadow-xs">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </a>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Main Content Lower Sections */}
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          {/* 6. Brand-Highlighted Comparison Matrix */}
          <section id="comparison" className="py-16 border-b border-slate-100">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-wider text-[#6D28D9]">
                Agency Benchmark Comparison
              </p>
              <h2 className="mt-1.5 text-2xl sm:text-3xl font-extrabold text-[#090F2E] tracking-tight">
                Traditional Agencies vs Aiplicity In-House Studio
              </h2>
            </div>

            <div className="mt-7 rounded-[28px] p-[2px] bg-gradient-to-br from-[#0066FF]/40 via-[#6D28D9]/40 to-[#FF6B2C]/35 shadow-[0_20px_50px_-24px_rgba(9,15,46,0.18)]">
              <div className="overflow-hidden rounded-[26px] bg-white">
                <div className="grid grid-cols-1 md:grid-cols-12 bg-[#090F2E] text-white px-6 py-4 text-xs font-extrabold uppercase tracking-wider">
                  <div className="md:col-span-3">Evaluation Factor</div>
                  <div className="md:col-span-4 text-slate-400">
                    Typical Freelancer / Legacy Shop
                  </div>
                  <div className="md:col-span-5 text-[#7DD3FC]">Aiplicity In-House Studio</div>
                </div>
                {seo.comparisonRows.map((row, idx) => (
                  <motion.div
                    key={row.criterion}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.3, delay: idx * 0.05 }}
                    className="grid grid-cols-1 md:grid-cols-12 gap-3 px-6 py-4 border-b last:border-b-0 border-slate-100 items-center text-sm"
                  >
                    <div className="md:col-span-3 font-extrabold text-[#090F2E]">
                      {row.criterion}
                    </div>
                    <div className="md:col-span-4 flex items-start gap-2 text-xs sm:text-sm text-slate-500">
                      <XCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                      <span>{row.traditional}</span>
                    </div>
                    <div className="md:col-span-5 flex items-start gap-2 text-xs sm:text-sm font-semibold text-[#090F2E] rounded-xl bg-gradient-to-r from-[#EEF5FF] to-[#F5F0FF] border border-[#DCE5FA] px-3 py-2">
                      <CheckCircle2 className="w-4 h-4 text-[#0066FF] shrink-0 mt-0.5" />
                      <span>{row.aiplicity}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* 7. Pastel Tinted Interactive FAQ Section */}
          <section id="faq" className="py-16">
            <div className="rounded-[32px] bg-[radial-gradient(circle_at_12%_12%,#EEF5FF_0%,#F6F0FF_55%,#FFF4EE_100%)] border border-[#DCE5FA] p-6 sm:p-10">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-wider text-[#0066FF]">
                  Frequently Asked Questions
                </p>
                <h2 className="mt-1.5 text-2xl sm:text-3xl font-extrabold text-[#090F2E] tracking-tight">
                  Common Questions About {division.title}
                </h2>
              </div>

              <div className="mt-7 space-y-3">
                {seo.faqs.map((faq, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div
                      key={faq.question}
                      className={`rounded-2xl border transition-all ${
                        isOpen
                          ? 'border-[#0066FF] bg-white shadow-sm'
                          : 'border-[#DCE5FA] bg-white/80 hover:bg-white'
                      }`}
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                      >
                        <h3 className="text-sm sm:text-base font-extrabold text-[#090F2E]">
                          {faq.question}
                        </h3>
                        <ChevronDown
                          className={`w-4 h-4 text-[#0066FF] shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.2 }}
                            className="overflow-hidden"
                          >
                            <div className="px-6 pb-5 text-sm text-slate-600 leading-relaxed">
                              {faq.answer}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 8. High-Converting Inline Enquiry Form */}
            <ServiceEnquiryForm
              defaultServiceTitle={division.title}
              onNavigate={onNavigate}
            />
          </section>

          {/* 9. Brand-Tinted Internal-Linking Hub */}
          <section className="pt-8 pb-6 border-t border-slate-200">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#090F2E] tracking-tight">
                  Pair {division.title} With Other Aiplicity Divisions
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-slate-500">
                  Explore complementary engineering, automation, and marketing pages across our platform.
                </p>
              </div>
              <a
                href="/services"
                onClick={(e) => navigateAnchor(e, '/services')}
                className="text-sm font-bold text-[#0066FF] hover:underline shrink-0"
              >
                View all 10 divisions →
              </a>
            </div>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
              {related.map((rel) => {
                const RelIcon = DIVISION_3D_ICONS[rel.id] || GlossyCodeTerminalIcon;
                return (
                  <a
                    key={rel.id}
                    href={buildServicePath(rel.slug)}
                    onClick={(e) => navigateAnchor(e, buildServicePath(rel.slug))}
                    className={`group rounded-3xl border ${rel.cardBorder} ${rel.cardBg} hover:border-[#0066FF] hover:shadow-lg p-5 flex flex-col justify-between transition-all`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-mono-nums font-bold text-[#090F2E]">
                          {rel.number} · {rel.groupLabel}
                        </span>
                        <RelIcon className="w-9 h-9 shrink-0" />
                      </div>
                      <h3 className="mt-3 text-lg font-extrabold text-[#090F2E] group-hover:text-[#0066FF]">
                        {rel.title}
                      </h3>
                      <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">{rel.tagline}</p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#090F2E] group-hover:text-[#0066FF]">
                      <span>Explore {rel.title}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </a>
                );
              })}
            </div>

            <nav
              aria-label="All Aiplicity service divisions"
              className="mt-8 rounded-3xl bg-[radial-gradient(circle_at_12%_12%,#EEF5FF_0%,#F6F0FF_55%,#FFF4EE_100%)] border border-[#DCE5FA] p-5 sm:p-6"
            >
              <div className="text-xs font-extrabold uppercase tracking-wider text-[#090F2E] mb-3">
                All 10 Specialized Service Pages · Quick Links
              </div>
              <div className="flex flex-wrap gap-2">
                {SERVICE_DIVISIONS.map((item) => {
                  const isCurrent = item.slug === division.slug;
                  return (
                    <a
                      key={item.id}
                      href={buildServicePath(item.slug)}
                      onClick={(e) => navigateAnchor(e, buildServicePath(item.slug))}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${
                        isCurrent
                          ? 'bg-gradient-to-r from-[#0066FF] via-[#6D28D9] to-[#FF6B2C] text-white border-transparent shadow-sm'
                          : 'bg-white text-slate-700 border-[#DCE5FA] hover:border-[#0066FF] hover:text-[#0066FF]'
                      }`}
                    >
                      {item.number}. {item.title}
                    </a>
                  );
                })}
                <a
                  href="/about"
                  onClick={(e) => navigateAnchor(e, '/about')}
                  className="px-3 py-1.5 rounded-xl text-xs font-bold border bg-[#090F2E] text-white border-[#090F2E] hover:bg-[#141F56]"
                >
                  About Aiplicity (Since 2022)
                </a>
                <a
                  href="/clients"
                  onClick={(e) => navigateAnchor(e, '/clients')}
                  className="px-3 py-1.5 rounded-xl text-xs font-bold border bg-white text-[#0066FF] border-[#0066FF]/35 hover:bg-[#EEF5FF]"
                >
                  500+ Client Work Gallery
                </a>
              </div>
            </nav>
          </section>
        </div>
      </article>
    );
  }

  // Full /services Directory Hub
  const filteredDivisions = filterServiceDivisions<ServiceDivision>(
    SERVICE_DIVISIONS,
    group,
    query
  );

  const toggleBundleItem = (slug: string) => {
    setBundledSlugs((prev) =>
      prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug]
    );
  };

  const bundledTitles = SERVICE_DIVISIONS.filter((d) => bundledSlugs.includes(d.slug)).map(
    (d) => d.title
  );

  const directoryDefaultService =
    bundledTitles.length > 0 ? `Complete Custom Web + AI + Growth Bundle` : 'Website Development';

  return (
    <div className="bg-white pb-20 overflow-x-clip">
      <section className="relative pt-12 pb-14 bg-[radial-gradient(circle_at_15%_12%,#EEF5FF_0%,#F6F1FF_45%,#FFF4EE_85%,#FFFFFF_100%)] border-b border-[#DCE5FA] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none -top-24 left-1/3 w-[680px] h-[300px] absolute rounded-full bg-gradient-to-r from-[#0066FF]/14 via-[#6D28D9]/14 to-[#FF6B2C]/12 blur-3xl"
        />

        <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <a
              href="/"
              onClick={(e) => navigateAnchor(e, '/')}
              className="hover:text-[#090F2E]"
            >
              Home
            </a>
            <span aria-hidden="true">/</span>
            <span className="text-[#090F2E] font-semibold">Services</span>
          </nav>

          <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full bg-white border border-[#DCE5FA] px-3.5 py-1 text-xs font-bold text-[#6D28D9]">
                Aiplicity Services Directory · 10 Divisions · 70+ Capabilities
              </span>
              <h1
                className="mt-3 text-[clamp(2.1rem,4vw,3.3rem)] font-extrabold text-[#090F2E] tracking-tight leading-[1.08]"
                style={{ textWrap: 'balance' }}
              >
                Full-stack web development,{' '}
                <span className="bg-gradient-to-r from-[#007BFF] via-[#6D28D9] to-[#FF6B2C] bg-clip-text text-transparent">
                  AI automation &amp; SEO
                </span>{' '}
                growth services
              </h1>
              <p className="mt-3 text-base sm:text-lg text-slate-600">
                Explore all 10 specialized service pages below, compare deliverables across Web, Mobile,
                WhatsApp Automation, SEO &amp; SaaS, or bundle services into one custom quote.
              </p>
            </div>

            <div className="lg:col-span-6">
              <ServicesHubHeroVisual />
            </div>
          </div>

          <div className="mt-8 flex flex-col xl:flex-row xl:items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label="Filter service divisions"
              className="flex flex-wrap lg:flex-nowrap items-center gap-1 p-1.5 bg-white border border-[#DCE5FA] rounded-2xl w-fit max-w-full shadow-xs"
            >
              {GROUP_FILTERS.map((tab) => {
                const isActive = group === tab.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    aria-selected={isActive}
                    type="button"
                    onClick={() => setGroup(tab.id)}
                    className={`px-3 py-2 rounded-xl text-xs sm:text-[13px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-gradient-to-r from-[#090F2E] to-[#1D2B6B] text-white shadow-sm'
                        : 'text-slate-600 hover:text-[#090F2E] hover:bg-slate-50'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full xl:w-80 shrink-0">
              <label htmlFor="directory-search" className="sr-only">
                Search all Aiplicity services
              </label>
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="directory-search"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search services (CRM, SEO, iOS)..."
                className="w-full bg-white border border-[#DCE5FA] rounded-xl pl-9 pr-3.5 py-2.5 text-sm text-[#090F2E] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0066FF] shadow-xs"
              />
            </div>
          </div>

          {bundledSlugs.length > 0 && (
            <div className="mt-6 rounded-2xl bg-[#090F2E] text-white p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-lg">
              <div className="flex items-start sm:items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#0066FF] to-[#6D28D9] flex items-center justify-center shrink-0">
                  <Layers className="w-4 h-4 text-white" />
                </div>
                <div>
                  <div className="text-sm font-bold">
                    {bundledSlugs.length} Service{bundledSlugs.length > 1 ? 's' : ''} Selected in
                    Custom Scope
                  </div>
                  <div className="text-xs text-slate-300 mt-0.5">{bundledTitles.join(' · ')}</div>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setBundledSlugs([])}
                  className="px-3.5 py-2 rounded-xl border border-white/15 text-xs font-semibold text-slate-300 hover:text-white cursor-pointer"
                >
                  Clear
                </button>
                <button
                  type="button"
                  onClick={() => onOpenLeadModal(bundledTitles.join(', '))}
                  className="aiplicity-btn-primary inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold px-4 py-2 rounded-xl cursor-pointer whitespace-nowrap"
                >
                  <span>Request Bundle Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Brand-Tinted 10 Service Divisions Listing with Staggered Reveal */}
      <section className="pt-12 max-w-[1200px] mx-auto px-4 sm:px-6">
        {filteredDivisions.length === 0 ? (
          <div className="rounded-3xl border border-slate-200 p-12 text-center">
            <p className="text-lg font-bold text-[#090F2E]">No matching services found</p>
            <p className="mt-1 text-sm text-slate-500">
              Try searching a broader keyword or clear your filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setGroup('all');
                setQuery('');
              }}
              className="mt-4 bg-[#090F2E] text-white text-xs font-semibold px-4 py-2.5 rounded-xl cursor-pointer"
            >
              Show all 10 services
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {filteredDivisions.map((division, idx) => {
              const isSelected = bundledSlugs.includes(division.slug);
              const Icon3D = DIVISION_3D_ICONS[division.id] || GlossyCodeTerminalIcon;
              return (
                <motion.article
                  key={division.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.2) }}
                  className={`rounded-3xl border ${division.cardBorder} bg-white overflow-hidden shadow-[0_14px_38px_-22px_rgba(9,15,46,0.14)] hover:border-[#0066FF] transition-all`}
                >
                  {/* Signature Colored Top Division Banner */}
                  <div className={`${division.cardBg} border-b ${division.cardBorder} p-6 sm:p-8`}>
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                      <div className="flex items-start gap-4 max-w-2xl">
                        <Icon3D className="w-12 h-12 shrink-0 drop-shadow-sm hidden sm:block" />
                        <div>
                          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
                            <span
                              className="font-mono-nums font-extrabold px-2 py-0.5 rounded-md bg-white border border-black/5"
                              style={{ color: division.accentColor }}
                            >
                              {division.number}
                            </span>
                            <span className="font-semibold">{division.groupLabel}</span>
                            <span aria-hidden="true">·</span>
                            <span className="font-semibold">{division.deliveryWindow}</span>
                          </div>
                          <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#090F2E] tracking-tight">
                            <a
                              href={buildServicePath(division.slug)}
                              onClick={(e) => navigateAnchor(e, buildServicePath(division.slug))}
                              className="hover:text-[#0066FF] transition-colors"
                            >
                              {division.title}
                            </a>
                          </h2>
                          <p className="mt-1.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                            {division.summary}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => toggleBundleItem(division.slug)}
                          className={`inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-xl border transition-colors cursor-pointer whitespace-nowrap ${
                            isSelected
                              ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                              : 'bg-white border-black/10 text-[#090F2E] hover:bg-white/80'
                          }`}
                        >
                          {isSelected ? (
                            <>
                              <Check className="w-4 h-4" />
                              <span>Added to bundle</span>
                            </>
                          ) : (
                            <>
                              <Plus className="w-4 h-4" />
                              <span>Add to bundle</span>
                            </>
                          )}
                        </button>

                        <a
                          href={buildServicePath(division.slug)}
                          onClick={(e) => navigateAnchor(e, buildServicePath(division.slug))}
                          className="inline-flex items-center gap-1.5 aiplicity-btn-primary text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-xl transition-all whitespace-nowrap shadow-sm"
                        >
                          <span>Explore Full Page</span>
                          <ArrowUpRight className="w-4 h-4" />
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Clean Checklist Deliverables Body */}
                  <ul className="p-6 sm:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-2.5 bg-white">
                    {division.deliverables.map((sub) => (
                      <li key={sub} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                        <span>{sub}</span>
                      </li>
                    ))}
                  </ul>
                </motion.article>
              );
            })}
          </div>
        )}
      </section>

      {/* Dark #070B24 Scroll-Parallax Ecosystem Showcase on Directory */}
      <ServicesDirectoryEcosystemBand />

      {/* Directory FAQs, Form & Products Callout */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="rounded-[32px] bg-[radial-gradient(circle_at_12%_12%,#EEF5FF_0%,#F6F0FF_55%,#FFF4EE_100%)] border border-[#DCE5FA] p-6 sm:p-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#090F2E] tracking-tight">
            Services &amp; Onboarding FAQs
          </h2>
          <div className="mt-6 space-y-3">
            {SERVICES_DIRECTORY_FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={faq.question}
                  className={`rounded-2xl border transition-colors ${
                    isOpen ? 'border-[#0066FF] bg-white shadow-xs' : 'border-[#DCE5FA] bg-white/80'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <h3 className="text-sm sm:text-base font-extrabold text-[#090F2E]">
                      {faq.question}
                    </h3>
                    <ChevronDown
                      className={`w-4 h-4 text-[#0066FF] shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-slate-600 leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <ServiceEnquiryForm
          defaultServiceTitle={directoryDefaultService}
          heading="Need help scoping the right combination of services?"
          subheading="Pick a division or custom bundle and get a transparent technical roadmap, timeline & budget proposal within 4 business hours."
          onNavigate={onNavigate}
        />

        <div className="mt-12 rounded-3xl bg-gradient-to-r from-[#090F2E] via-[#131F58] to-[#231955] text-white border border-[#243478] p-7 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xl">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#38BDF8]">
              <Sparkles className="w-4 h-4" />
              <span>Looking for Aiplicity SaaS Products?</span>
            </div>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight">
              Educational CRM, Scrnr, SEO Automation, Travel &amp; EduVerb
            </h2>
            <p className="mt-1.5 text-sm text-slate-300 max-w-2xl">
              Explore all 5 proprietary software platforms ready for immediate team deployment.
            </p>
          </div>
          <a
            href="/products"
            onClick={(e) => navigateAnchor(e, '/products')}
            className="inline-flex items-center gap-2 aiplicity-btn-primary text-white text-sm font-semibold px-6 py-3.5 rounded-xl transition-all shrink-0 whitespace-nowrap"
          >
            <span>Explore Digital Products</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>
    </div>
  );
};

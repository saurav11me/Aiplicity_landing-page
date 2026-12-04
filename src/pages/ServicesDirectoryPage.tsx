import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Layers,
  Plus,
  Search,
  Sparkles,
} from 'lucide-react';
import { SERVICE_DIVISIONS, ServiceDivision } from '../data/aiplicityData';
import { filterServiceDivisions, ServiceGroupFilter } from '../utils/growthEngine';
import { buildContactPath, buildServicePath } from '../utils/router';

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

export const ServicesDirectoryPage: React.FC<ServicesDirectoryPageProps> = ({
  selectedSlug,
  onNavigate,
  onOpenLeadModal,
}) => {
  const [group, setGroup] = useState<ServiceGroupFilter>('all');
  const [query, setQuery] = useState('');
  const [bundledSlugs, setBundledSlugs] = useState<string[]>([]);

  if (selectedSlug) {
    const division = SERVICE_DIVISIONS.find((d) => d.slug === selectedSlug);
    if (!division) {
      return (
        <section className="py-20 bg-white">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
            <h1 className="text-3xl font-extrabold text-[#090F2E]">Service division not found</h1>
            <p className="mt-2 text-slate-600">
              Browse all 10 Aiplicity service divisions and capabilities below.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('/services')}
              className="mt-6 inline-flex items-center gap-2 bg-[#090F2E] text-white text-sm font-semibold px-5 py-3 rounded-xl cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to all services</span>
            </button>
          </div>
        </section>
      );
    }

    const related = SERVICE_DIVISIONS.filter(
      (d) => d.slug !== division.slug && (d.group === division.group || d.id === 'ai-business-automation')
    ).slice(0, 3);

    return (
      <article className="bg-white pb-20">
        {/* Service Detail Header */}
        <section className="pt-10 pb-14 bg-[#FAFAFC] border-b border-slate-200/80">
          <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-medium text-slate-500">
              <button
                type="button"
                onClick={() => onNavigate('/')}
                className="hover:text-[#090F2E] cursor-pointer"
              >
                Home
              </button>
              <span aria-hidden="true">/</span>
              <button
                type="button"
                onClick={() => onNavigate('/services')}
                className="hover:text-[#090F2E] cursor-pointer"
              >
                Services
              </button>
              <span aria-hidden="true">/</span>
              <span className="text-[#090F2E] font-semibold">{division.title}</span>
            </nav>

            <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                  <span className="font-mono-nums text-[#090F2E]">Division {division.number}</span>
                  <span aria-hidden="true">·</span>
                  <span>{division.groupLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>Launch in {division.deliveryWindow}</span>
                </div>
                <h1
                  className="mt-2.5 text-[clamp(2.1rem,4vw,3.4rem)] font-extrabold text-[#090F2E] tracking-tight leading-[1.08]"
                  style={{ textWrap: 'balance' }}
                >
                  {division.title}
                </h1>
                <p className="mt-3 text-lg font-medium text-slate-700">{division.tagline}</p>
                <p className="mt-3 text-base text-slate-600 leading-relaxed max-w-2xl">
                  {division.summary}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenLeadModal(division.title)}
                    className="inline-flex items-center gap-2 aiplicity-btn-primary text-white text-sm font-semibold px-6 py-3.5 rounded-xl transition-all cursor-pointer"
                  >
                    <span>Book {division.title}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate(buildContactPath(division.title))}
                    className="inline-flex items-center gap-2 bg-white hover:bg-slate-100 text-[#090F2E] border border-slate-200 text-sm font-semibold px-5 py-3.5 rounded-xl transition-colors cursor-pointer"
                  >
                    <span>Send detailed project brief</span>
                  </button>
                </div>
              </div>

              <div className="lg:col-span-4">
                <div className={`rounded-3xl ${division.cardBg} border ${division.cardBorder} p-6 sm:p-7`}>
                  <div className="text-xs font-semibold text-slate-500">Verified Benchmark</div>
                  <div
                    className="mt-2 text-4xl font-extrabold font-mono-nums"
                    style={{ color: division.accentColor }}
                  >
                    {division.outcomeMetric}
                  </div>
                  <div className="mt-1 text-sm font-semibold text-[#090F2E]">
                    {division.outcomeLabel}
                  </div>

                  <div className="mt-6 pt-5 border-t border-black/10 space-y-2">
                    <div className="text-xs font-semibold text-slate-600">Ideal For:</div>
                    {division.idealFor.map((audience) => (
                      <div key={audience} className="flex items-center gap-2 text-sm text-[#090F2E]">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>{audience}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Complete Deliverables List */}
        <section className="py-16 max-w-[1160px] mx-auto px-4 sm:px-6">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#090F2E] tracking-tight">
              Complete {division.title} Deliverables
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              Every specialized capability included inside our {division.title} division.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {division.deliverables.map((item, idx) => (
              <div
                key={item}
                className="rounded-2xl bg-[#FAFAFC] border border-slate-200 p-5 flex items-start justify-between gap-3"
              >
                <div className="flex items-start gap-3">
                  <span className="text-xs font-mono-nums font-bold text-slate-400 mt-0.5">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div className="text-sm font-bold text-[#090F2E]">{item}</div>
                </div>
                <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              </div>
            ))}
          </div>

          {/* 4-Phase Delivery Roadmap */}
          <div className="mt-16">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#090F2E] tracking-tight">
              How Aiplicity executes in 4 structured phases
            </h2>
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {division.workflowPhases.map((step, idx) => (
                <div
                  key={step.phase}
                  className="rounded-2xl bg-white border border-slate-200 p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="text-xs font-mono-nums font-bold text-[#0066FF]">
                      Phase 0{idx + 1}
                    </div>
                    <h3 className="mt-2 text-base font-bold text-[#090F2E]">{step.phase}</h3>
                    <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {step.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Related Divisions */}
          <div className="mt-16 pt-12 border-t border-slate-200">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#090F2E] tracking-tight">
                Pair seamlessly with other Aiplicity divisions
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('/services')}
                className="text-sm font-semibold text-[#0066FF] hover:underline cursor-pointer"
              >
                View all 10 divisions
              </button>
            </div>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
              {related.map((rel) => (
                <div
                  key={rel.id}
                  className="rounded-2xl border border-slate-200 bg-[#FAFAFC] p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="text-xs font-mono-nums text-slate-500">
                      {rel.number} · {rel.groupLabel}
                    </div>
                    <h3 className="mt-1.5 text-lg font-bold text-[#090F2E]">{rel.title}</h3>
                    <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">{rel.tagline}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate(buildServicePath(rel.slug))}
                    className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#090F2E] hover:text-[#0066FF] cursor-pointer"
                  >
                    <span>Explore {rel.title}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>
      </article>
    );
  }

  // Full /services Directory View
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

  return (
    <div className="bg-white pb-20">
      <section className="pt-12 pb-14 bg-[#FAFAFC] border-b border-slate-200/80">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold text-[#6D28D9]">
              Aiplicity Services Directory · 10 Divisions · 70+ Capabilities
            </p>
            <h1
              className="mt-2 text-[clamp(2.1rem,4vw,3.4rem)] font-extrabold text-[#090F2E] tracking-tight leading-[1.08]"
              style={{ textWrap: 'balance' }}
            >
              Complete web, mobile, AI automation &amp; digital growth services
            </h1>
            <p className="mt-3 text-base sm:text-lg text-slate-600">
              Explore every division individually, search for specific deliverables like WhatsApp
              Business Automation or Custom SaaS, or bundle multiple services into one unified launch
              plan.
            </p>
          </div>

          {/* Interactive Controls Row */}
          <div className="mt-8 flex flex-col xl:flex-row xl:items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label="Filter service divisions"
              className="flex flex-wrap lg:flex-nowrap items-center gap-1 p-1.5 bg-white border border-slate-200 rounded-2xl w-fit max-w-full"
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
                        ? 'bg-[#090F2E] text-white shadow-sm'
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
                className="w-full bg-white border border-slate-200 rounded-xl pl-9 pr-3.5 py-2.5 text-sm text-[#090F2E] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0066FF]"
              />
            </div>
          </div>

          {/* Interactive Scope Bundler Bar */}
          {bundledSlugs.length > 0 && (
            <div className="mt-6 rounded-2xl bg-[#090F2E] text-white p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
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

      {/* Complete 10 Service Divisions Listing */}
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
            {filteredDivisions.map((division) => {
              const isSelected = bundledSlugs.includes(division.slug);
              return (
                <article
                  key={division.id}
                  className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm"
                >
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
                    <div className="max-w-2xl">
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <span className="font-mono-nums font-bold text-[#090F2E]">
                          {division.number}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{division.groupLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span>{division.deliveryWindow}</span>
                      </div>
                      <h2 className="mt-1.5 text-2xl sm:text-3xl font-extrabold text-[#090F2E] tracking-tight">
                        {division.title}
                      </h2>
                      <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
                        {division.summary}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => toggleBundleItem(division.slug)}
                        className={`inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-xl border transition-colors cursor-pointer whitespace-nowrap ${
                          isSelected
                            ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                            : 'bg-white border-slate-200 text-[#090F2E] hover:bg-slate-50'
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

                      <button
                        type="button"
                        onClick={() => onNavigate(buildServicePath(division.slug))}
                        className="inline-flex items-center gap-1.5 bg-[#090F2E] hover:bg-[#1E1E28] text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <span>View full page</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Every Single Sub-Service Explicitly Rendered */}
                  <ul className="mt-6 pt-5 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-2.5">
                    {division.deliverables.map((sub) => (
                      <li key={sub} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                        <span>{sub}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        )}

        {/* Digital Products Link Callout */}
        <div className="mt-12 rounded-3xl bg-[#070B24] text-white p-7 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#38BDF8]">
              <Sparkles className="w-4 h-4" />
              <span>Looking for Aiplicity SaaS Products?</span>
            </div>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight">
              CRM, Assessment Platform, SEO Automation &amp; EduVerb Learning
            </h2>
            <p className="mt-1.5 text-sm text-slate-300 max-w-2xl">
              Explore our four proprietary software platforms ready for immediate team deployment.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/products')}
            className="inline-flex items-center gap-2 aiplicity-btn-primary text-white text-sm font-semibold px-6 py-3.5 rounded-xl transition-all shrink-0 cursor-pointer whitespace-nowrap"
          >
            <span>Explore Digital Products</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
};

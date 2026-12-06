import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  BarChart3,
  Building2,
  Camera,
  ChevronLeft,
  ChevronRight,
  Clock,
  Compass,
  ExternalLink,
  Eye,
  Globe,
  GraduationCap,
  Layers,
  Lock,
  QrCode,
  Rocket,
  Shield,
  Shirt,
  Sparkles,
  Truck,
  Utensils,
  X,
} from 'lucide-react';
import {
  CLIENT_PORTFOLIO,
  CLIENT_REVIEWS,
  ClientCategoryFilter,
  ClientPortfolioItem,
} from '../data/aiplicityData';
import { GlossyStarMedalIcon } from '../components/Brand3DIcons';
import { IndianFounderAvatar } from '../components/IndianAvatars';

interface ClientsPageProps {
  highlightSlug?: string;
  onNavigate: (path: string) => void;
  onOpenLeadModal: (prefillService?: string) => void;
}

const CLIENT_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  eduverb: GraduationCap,
  yeda: Building2,
  advanto: Sparkles,
  saitechflow: BarChart3,
  smartoqr: QrCode,
  beautify: Sparkles,
  yatrasathi: Compass,
  'enrc-packers': Truck,
  techsid: Shield,
  iqscope: BarChart3,
  veriqengineering: Shield,
  correctdisplaysystems: Building2,
  jsrlandbase: Building2,
  'little-bite': Utensils,
  photobooth: Camera,
  dibacouture: Shirt,
  glitterglow: Sparkles,
  vigtismemeant: Globe,
  chefguest: Sparkles,
};

const CATEGORY_FILTERS: { id: ClientCategoryFilter; label: string }[] = [
  { id: 'all', label: `Featured Builds (${CLIENT_PORTFOLIO.length})` },
  { id: 'edtech', label: 'EdTech & Training' },
  { id: 'business', label: 'Business, SaaS & Industrial' },
  { id: 'lifestyle', label: 'Travel, Beauty & Food' },
];

export const ClientsPage: React.FC<ClientsPageProps> = ({
  highlightSlug,
  onNavigate,
  onOpenLeadModal,
}) => {
  const [category, setCategory] = useState<ClientCategoryFilter>('all');
  const [previewClient, setPreviewClient] = useState<ClientPortfolioItem | null>(null);

  useEffect(() => {
    if (highlightSlug) {
      setCategory('all');
      const matched = CLIENT_PORTFOLIO.find((c) => c.slug === highlightSlug);
      if (matched && !matched.comingSoon) {
        setPreviewClient(matched);
      }
    }
  }, [highlightSlug]);

  const filteredClients =
    category === 'all'
      ? CLIENT_PORTFOLIO
      : CLIENT_PORTFOLIO.filter((c) => c.category === category);

  const previewableClients = filteredClients.filter((c) => !c.comingSoon);
  const gridRemainder = filteredClients.length % 3;
  const trailingSlotCount = gridRemainder === 0 ? 0 : 3 - gridRemainder;

  useEffect(() => {
    if (!previewClient) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPreviewClient(null);
      } else if (e.key === 'ArrowRight') {
        const idx = previewableClients.findIndex((c) => c.id === previewClient.id);
        if (idx >= 0 && previewableClients.length > 1) {
          setPreviewClient(previewableClients[(idx + 1) % previewableClients.length]);
        }
      } else if (e.key === 'ArrowLeft') {
        const idx = previewableClients.findIndex((c) => c.id === previewClient.id);
        if (idx >= 0 && previewableClients.length > 1) {
          setPreviewClient(
            previewableClients[(idx - 1 + previewableClients.length) % previewableClients.length]
          );
        }
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [previewClient, previewableClients]);

  const highlightedClient = highlightSlug
    ? CLIENT_PORTFOLIO.find((c) => c.slug === highlightSlug)
    : undefined;

  const renderClientPreviewVisual = (
    client: ClientPortfolioItem,
    size: 'card' | 'modal'
  ) => {
    const Icon = CLIENT_ICONS[client.id] || Globe;
    const isModal = size === 'modal';

    if (client.previewImage) {
      return (
        <img
          src={client.previewImage}
          alt={`${client.name} website preview`}
          loading={isModal ? 'eager' : 'lazy'}
          className={`w-full h-full object-cover object-top ${
            isModal ? '' : 'transition-transform duration-300 group-hover:scale-[1.03]'
          }`}
        />
      );
    }

    return (
      <div
        className={`w-full h-full ${client.panelBg} flex flex-col justify-between ${
          isModal ? 'p-8 sm:p-12' : 'p-4'
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <div
              className={`${
                isModal ? 'w-11 h-11 rounded-2xl' : 'w-7 h-7 rounded-lg'
              } text-white flex items-center justify-center shadow-sm`}
              style={{ backgroundColor: client.accentColor }}
            >
              <Icon className={isModal ? 'w-5 h-5' : 'w-3.5 h-3.5'} />
            </div>
            <span
              className={`font-extrabold text-[#090F2E] ${
                isModal ? 'text-lg' : 'text-xs'
              }`}
            >
              {client.name}
            </span>
          </div>
          <span className="text-[10px] font-mono-nums font-bold px-2 py-0.5 rounded-full bg-white/80 text-slate-600 border border-black/5">
            {client.outcomeMetric}
          </span>
        </div>

        <div className="my-auto py-2">
          <div
            className={`font-display font-extrabold text-[#090F2E] tracking-tight leading-snug ${
              isModal ? 'text-2xl sm:text-3xl max-w-xl' : 'text-sm line-clamp-2'
            }`}
          >
            {client.tagline}
          </div>
          {isModal && (
            <p className="mt-2 text-sm text-slate-600 max-w-xl leading-relaxed">
              {client.description}
            </p>
          )}
        </div>

        <div className="flex flex-wrap gap-1.5">
          {client.deliverables.slice(0, isModal ? 4 : 3).map((tag) => (
            <span
              key={tag}
              className={`font-semibold text-[#090F2E] bg-white/90 border border-black/5 rounded-md ${
                isModal ? 'text-xs px-3 py-1' : 'text-[10px] px-2 py-0.5'
              }`}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="bg-white pb-20">
      {/* Header */}
      <section className="pt-12 pb-14 bg-[#FAFAFC] border-b border-slate-200/80">
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="hover:text-[#090F2E] cursor-pointer"
            >
              Home
            </button>
            <span aria-hidden="true">/</span>
            <span className="text-[#090F2E] font-semibold">Our Clients</span>
          </nav>

          <div className="mt-5 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold text-[#0066FF]">
                500+ Websites Delivered &amp; More · {CLIENT_PORTFOLIO.length} Featured Previews
              </p>
              <h1
                className="mt-2 text-[clamp(2.1rem,4vw,3.4rem)] font-extrabold text-[#090F2E] tracking-tight leading-[1.08]"
                style={{ textWrap: 'balance' }}
              >
                Our Clients &amp; Live Website Gallery
              </h1>
              <p className="mt-3 text-base sm:text-lg text-slate-600">
                Highlighted builds from 500+ websites &amp; digital platforms delivered across India
                and globally — click any preview card to inspect it in full detail.
              </p>
            </div>

            <div className="inline-flex items-center gap-2.5 bg-white border border-slate-200 rounded-2xl px-4 py-3 shadow-sm shrink-0">
              <GlossyStarMedalIcon className="w-8 h-8 shrink-0" />
              <div>
                <div className="text-sm font-extrabold font-mono-nums text-[#090F2E]">
                  500+ Delivered
                </div>
                <div className="text-xs text-slate-500">4.98 / 5 Client Rating</div>
              </div>
            </div>
          </div>

          {/* Filter Pills */}
          <div className="mt-8 flex flex-wrap gap-2">
            {CATEGORY_FILTERS.map((tab) => {
              const isSelected = category === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCategory(tab.id)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#090F2E] text-white border-[#090F2E]'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Client Projects Visual Gallery Grid */}
      <section className="pt-12 max-w-[1220px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredClients.map((client) => {
            const Icon = CLIENT_ICONS[client.id] || Globe;
            const isHighlighted = highlightedClient?.id === client.id;

            return (
              <article
                key={client.id}
                className={`rounded-3xl border bg-white overflow-hidden flex flex-col justify-between transition-all ${
                  isHighlighted
                    ? 'border-[#0066FF] ring-2 ring-[#0066FF]/20 shadow-lg'
                    : 'border-slate-200 hover:border-[#C7DCFF] hover:shadow-lg'
                }`}
              >
                <div>
                  {/* Browser Frame Preview (Disabled/Non-Clickable when comingSoon) */}
                  {client.comingSoon ? (
                    <div
                      aria-label={`${client.name} coming soon`}
                      className="relative block w-full text-left border-b border-slate-200/80 bg-[#F4F7FF] select-none cursor-default"
                    >
                      <div className="px-3.5 py-2 bg-[#F8FAFF] border-b border-slate-200/80 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5 shrink-0">
                          <span className="w-2 h-2 rounded-full bg-slate-300" />
                          <span className="w-2 h-2 rounded-full bg-slate-300" />
                          <span className="w-2 h-2 rounded-full bg-slate-300" />
                        </div>
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-mono-nums font-semibold text-slate-500 bg-white border border-slate-200/80 rounded-md px-2.5 py-0.5 truncate max-w-[190px]">
                          <Clock className="w-2.5 h-2.5 text-amber-500 shrink-0" />
                          <span className="truncate">{client.domainLabel}</span>
                        </span>
                        <span className="text-[10px] font-bold text-amber-600 shrink-0">
                          {client.outcomeMetric}
                        </span>
                      </div>

                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                        {renderClientPreviewVisual(client, 'card')}
                        <div className="absolute inset-0 bg-white/35 backdrop-blur-[1px] flex items-center justify-center">
                          <span className="inline-flex items-center gap-1.5 bg-[#090F2E]/90 text-white text-xs font-bold px-3.5 py-2 rounded-xl shadow-md">
                            <Clock className="w-3.5 h-3.5 text-amber-400" />
                            <span>Coming Soon · Not Ready Yet</span>
                          </span>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setPreviewClient(client)}
                      aria-label={`Preview ${client.name} website`}
                      className="group relative block w-full text-left border-b border-slate-200/80 bg-[#F4F7FF] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0066FF]"
                    >
                      {/* Browser Chrome Bar */}
                      <div className="px-3.5 py-2 bg-[#F8FAFF] border-b border-slate-200/80 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5 shrink-0">
                          <span className="w-2 h-2 rounded-full bg-rose-400/80" />
                          <span className="w-2 h-2 rounded-full bg-amber-400/80" />
                          <span className="w-2 h-2 rounded-full bg-emerald-400/80" />
                        </div>
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-mono-nums font-semibold text-slate-600 bg-white border border-slate-200/80 rounded-md px-2.5 py-0.5 truncate max-w-[190px]">
                          {client.liveUrl ? (
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                          ) : (
                            <Lock className="w-2.5 h-2.5 text-slate-400 shrink-0" />
                          )}
                          <span className="truncate">{client.domainLabel}</span>
                        </span>
                        <span className="text-[10px] font-bold text-[#0066FF] shrink-0">
                          {client.outcomeMetric}
                        </span>
                      </div>

                      {/* 16:10 Website Screenshot or Branded Preview */}
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                        {renderClientPreviewVisual(client, 'card')}

                        {/* Hover Click-to-Preview Overlay */}
                        <div className="absolute inset-0 bg-[#090F2E]/0 group-hover:bg-[#090F2E]/40 transition-colors duration-200 flex items-center justify-center">
                          <span className="opacity-0 group-hover:opacity-100 translate-y-1.5 group-hover:translate-y-0 transition-all duration-200 inline-flex items-center gap-1.5 bg-white text-[#090F2E] text-xs font-bold px-3.5 py-2 rounded-xl shadow-lg">
                            <Eye className="w-3.5 h-3.5 text-[#0066FF]" />
                            <span>Click to preview</span>
                          </span>
                        </div>
                      </div>
                    </button>
                  )}

                  {/* Card Info Body */}
                  <div className="p-5">
                    <div className="flex items-start gap-3">
                      <div
                        className="w-10 h-10 rounded-xl text-white flex items-center justify-center shrink-0 shadow-sm"
                        style={{ backgroundColor: client.accentColor }}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <h2 className="text-base font-extrabold text-[#090F2E] leading-tight">
                          {client.name}
                        </h2>
                        <div className="text-xs font-medium text-slate-500 mt-0.5">
                          {client.industry}
                        </div>
                      </div>
                    </div>

                    <p className="mt-3 text-sm font-semibold text-[#090F2E] leading-snug line-clamp-2">
                      {client.tagline}
                    </p>
                    <p className="mt-1.5 text-xs text-slate-600 leading-relaxed line-clamp-2">
                      {client.description}
                    </p>

                    <div className="mt-3.5 flex flex-wrap gap-1.5">
                      {client.deliverables.slice(0, 3).map((item) => (
                        <span
                          key={item}
                          className="text-[11px] font-semibold text-slate-700 bg-[#F8FAFF] border border-[#E2EAFA] px-2 py-0.5 rounded-md"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Actions Footer */}
                <div className="px-5 py-3.5 bg-[#FAFAFC] border-t border-slate-100 flex items-center justify-between gap-2">
                  {client.comingSoon ? (
                    <>
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                        <Clock className="w-3.5 h-3.5 text-amber-500" />
                        <span>In Development — Launching Soon</span>
                      </span>
                      <span className="text-[11px] font-bold text-slate-400">Preview Locked</span>
                    </>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={() => setPreviewClient(client)}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#090F2E] hover:text-[#0066FF] cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5 text-[#0066FF]" />
                        <span>View Preview</span>
                      </button>

                      <div className="flex items-center gap-3">
                        {client.liveUrl && (
                          <a
                            href={client.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-bold text-[#0066FF] hover:text-[#5B3DF5] transition-colors"
                          >
                            <span>Live Site</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                        <button
                          type="button"
                          onClick={() => onOpenLeadModal(`Build similar to ${client.name}`)}
                          className="inline-flex items-center gap-1 text-xs font-bold text-[#090F2E] hover:text-[#0066FF] cursor-pointer"
                        >
                          <span>Build similar</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </>
                  )}
                </div>
              </article>
            );
          })}

          {trailingSlotCount >= 1 && (
            <article className="rounded-3xl border border-[#BFD6FF] bg-white overflow-hidden flex flex-col justify-between shadow-[0_14px_38px_-16px_rgba(0,102,255,0.2)] hover:border-[#0066FF] hover:shadow-lg transition-all">
              <div>
                <div className="border-b border-slate-200/80 bg-[#F4F7FF]">
                  <div className="px-3.5 py-2 bg-[#F8FAFF] border-b border-slate-200/80 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="w-2 h-2 rounded-full bg-rose-400/80" />
                      <span className="w-2 h-2 rounded-full bg-amber-400/80" />
                      <span className="w-2 h-2 rounded-full bg-emerald-400/80" />
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-mono-nums font-semibold text-slate-600 bg-white border border-slate-200/80 rounded-md px-2.5 py-0.5 truncate max-w-[190px]">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                      <span className="truncate">aiplicity.io/500+</span>
                    </span>
                    <span className="text-[10px] font-bold text-[#0066FF] shrink-0">
                      500+ Live
                    </span>
                  </div>

                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-br from-[#090F2E] via-[#131F58] to-[#231955] text-white p-4 flex flex-col justify-between">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none -top-8 -right-8 absolute w-36 h-36 rounded-full bg-[#0066FF]/35 blur-2xl"
                    />
                    <div className="relative flex items-center justify-between text-[10px] font-bold text-blue-200">
                      <span className="inline-flex items-center gap-1.5 bg-white/10 border border-white/15 px-2.5 py-0.5 rounded-full">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                        India &amp; Global Launches
                      </span>
                      <span className="font-mono-nums text-white/80">&amp; More</span>
                    </div>

                    <div className="relative my-auto py-1">
                      <div className="font-mono-nums text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-none">
                        500+
                      </div>
                      <div className="mt-1 text-xs font-semibold text-blue-100">
                        Websites, SaaS Portals &amp; Growth Builds Delivered
                      </div>
                    </div>

                    <div className="relative flex flex-wrap gap-1.5">
                      {['D2C', 'Healthcare', 'Real Estate', 'EdTech', 'B2B'].map(
                        (sector) => (
                          <span
                            key={sector}
                            className="text-[10px] font-semibold bg-white/10 border border-white/15 text-blue-50 px-2 py-0.5 rounded-md"
                          >
                            {sector}
                          </span>
                        )
                      )}
                    </div>
                  </div>
                </div>

                <div className="p-5">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#090F2E] to-[#0066FF] text-white flex items-center justify-center shrink-0 shadow-sm">
                      <Layers className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <h2 className="text-base font-extrabold text-[#090F2E] leading-tight">
                        500+ Websites Delivered &amp; More
                      </h2>
                      <div className="text-xs font-medium text-slate-500 mt-0.5">
                        18+ Industries · Complete Archive
                      </div>
                    </div>
                  </div>

                  <p className="mt-3 text-sm font-semibold text-[#090F2E] leading-snug line-clamp-2">
                    Spanning D2C stores, clinics, SaaS portals, logistics &amp; enterprise web apps.
                  </p>
                  <p className="mt-1.5 text-xs text-slate-600 leading-relaxed line-clamp-2">
                    Only our highlighted builds appear above — request verified live references tailored to your business sector.
                  </p>

                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {['500+ Launches', 'Industry Samples', 'Verified Results'].map((item) => (
                      <span
                        key={item}
                        className="text-[11px] font-semibold text-slate-700 bg-[#F8FAFF] border border-[#E2EAFA] px-2 py-0.5 rounded-md"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-5 py-3.5 bg-[#FAFAFC] border-t border-slate-100 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => onOpenLeadModal('Request 500+ Website Portfolio Samples')}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0066FF] hover:text-[#5B3DF5] cursor-pointer"
                >
                  <span>Request Niche Samples</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <span className="text-[11px] font-semibold text-slate-500">18+ Sectors</span>
              </div>
            </article>
          )}

          {trailingSlotCount === 2 && (
            <article className="rounded-3xl border border-slate-200 bg-white overflow-hidden flex flex-col justify-between hover:border-[#C7DCFF] hover:shadow-lg transition-all">
              <div>
                <div className="border-b border-slate-200/80 bg-[#F4F7FF]">
                  <div className="px-3.5 py-2 bg-[#F8FAFF] border-b border-slate-200/80 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="w-2 h-2 rounded-full bg-rose-400/80" />
                      <span className="w-2 h-2 rounded-full bg-amber-400/80" />
                      <span className="w-2 h-2 rounded-full bg-emerald-400/80" />
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-mono-nums font-semibold text-slate-600 bg-white border border-slate-200/80 rounded-md px-2.5 py-0.5 truncate max-w-[190px]">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                      <span className="truncate">yourbrand.com</span>
                    </span>
                    <span className="text-[10px] font-bold text-[#7C3AED] shrink-0">
                      Flexible Kickoff
                    </span>
                  </div>

                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-br from-[#EEF5FF] via-[#F4F0FF] to-[#FFF4EC] p-4 flex flex-col justify-between">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center -space-x-2">
                        {(['vikram', 'priya', 'ananya'] as const).map((avatarId) => (
                          <div
                            key={avatarId}
                            className="w-7 h-7 rounded-lg overflow-hidden border-2 border-white bg-white shadow-sm"
                          >
                            <IndianFounderAvatar
                              avatarId={avatarId}
                              name="Client founder"
                              className="w-full h-full"
                            />
                          </div>
                        ))}
                      </div>
                      <span className="text-[10px] font-mono-nums font-bold px-2 py-0.5 rounded-full bg-white text-[#090F2E] border border-[#DCE5FA] shadow-xs">
                        ★ 4.98 / 5 Rating
                      </span>
                    </div>

                    <div className="rounded-xl bg-white/95 border border-[#DCE5FA] p-3 shadow-sm">
                      <div className="text-[11px] font-extrabold text-[#0066FF] uppercase tracking-wider">
                        Next Launch Slot Open
                      </div>
                      <div className="mt-0.5 text-sm font-display font-extrabold text-[#090F2E]">
                        Your Website, CRM &amp; AI Stack
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {['100% Ownership', 'SEO Ready', 'Edge Fast'].map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] font-semibold text-[#090F2E] bg-white/90 border border-black/5 rounded-md px-2 py-0.5"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-5">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#5B3DF5] to-[#0066FF] text-white flex items-center justify-center shrink-0 shadow-sm">
                      <Rocket className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <h2 className="text-base font-extrabold text-[#090F2E] leading-tight">
                        Launch Your Website Next
                      </h2>
                      <div className="text-xs font-medium text-slate-500 mt-0.5">
                        Custom Design · Web App · AI
                      </div>
                    </div>
                  </div>

                  <p className="mt-3 text-sm font-semibold text-[#090F2E] leading-snug line-clamp-2">
                    Want a high-converting website or SaaS platform built like the live launches above?
                  </p>
                  <p className="mt-1.5 text-xs text-slate-600 leading-relaxed line-clamp-2">
                    Get a custom UI/UX concept, architecture roadmap, and rapid delivery plan tailored to your brand.
                  </p>

                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {['Custom UI/UX', 'WhatsApp AI Sync', 'Rapid Launch'].map((item) => (
                      <span
                        key={item}
                        className="text-[11px] font-semibold text-slate-700 bg-[#F8FAFF] border border-[#E2EAFA] px-2 py-0.5 rounded-md"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-5 py-3.5 bg-[#FAFAFC] border-t border-slate-100 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => onOpenLeadModal('Launch New Website Project')}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#090F2E] hover:text-[#0066FF] cursor-pointer"
                >
                  <span>Start Your Project</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/pricing')}
                  className="text-xs font-bold text-[#0066FF] hover:text-[#5B3DF5] cursor-pointer"
                >
                  View Plans
                </button>
              </div>
            </article>
          )}
        </div>

        {/* Bottom 500+ Websites Delivered & More Strip */}
        <div className="mt-10 rounded-3xl bg-gradient-to-r from-[#090F2E] via-[#131F58] to-[#231955] text-white border border-[#243478] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-[0_22px_54px_-22px_rgba(9,15,46,0.5)]">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#7DD3FC]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>500+ Websites Delivered &amp; Counting</span>
            </div>
            <h2 className="mt-1.5 font-display text-xl sm:text-2xl font-extrabold tracking-tight">
              Need live website examples in your specific industry?
            </h2>
            <p className="mt-1.5 text-sm text-blue-100/90 leading-relaxed">
              Showing every single project out of 500+ delivered websites on one page isn&apos;t practical. Share your business niche and we&apos;ll send matched live links.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenLeadModal('500+ Website Portfolio Samples Request')}
            className="inline-flex items-center justify-center gap-2 aiplicity-btn-primary text-white text-sm font-bold px-6 py-3.5 rounded-xl shrink-0 cursor-pointer"
          >
            <span>Get More Portfolio Links</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Client Reviews Section */}
        <div className="mt-16 pt-12 border-t border-slate-200/80">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-[#0066FF]">Client Feedback</p>
              <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-[#090F2E] tracking-tight">
                What founders say about working with Aiplicity
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onOpenLeadModal('New Client Project')}
              className="inline-flex items-center gap-2 aiplicity-btn-primary text-white text-sm font-semibold px-5 py-3 rounded-xl cursor-pointer self-start sm:self-auto"
            >
              <span>Become our next launch</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {CLIENT_REVIEWS.map((review) => (
              <div
                key={review.id}
                className="rounded-3xl bg-[#FAFAFC] border border-slate-200 p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs pb-3 border-b border-slate-200/70">
                    <span className="font-bold text-[#047857]">{review.outcome}</span>
                    <span className="font-mono-nums font-bold text-[#090F2E]">★ {review.rating}</span>
                  </div>
                  <p className="mt-4 text-sm text-slate-700 leading-relaxed">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-200/70 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl overflow-hidden border border-slate-200 shrink-0 bg-white">
                    <IndianFounderAvatar
                      avatarId={review.avatarId}
                      name={review.name}
                      className="w-full h-full"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-[#090F2E] truncate">{review.name}</div>
                    <div className="text-xs text-slate-500 truncate">
                      {review.role} · {review.company}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Website Preview Lightbox Modal */}
      <AnimatePresence>
        {previewClient && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="client-preview-title"
            onClick={() => setPreviewClient(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#060A1E]/80 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.18 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl rounded-3xl bg-white border border-slate-200 shadow-2xl overflow-hidden"
            >
              {/* Modal Browser Bar */}
              <div className="px-4 sm:px-6 py-3.5 bg-[#F8FAFF] border-b border-slate-200 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="hidden sm:flex items-center gap-1.5 shrink-0">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                  </div>
                  <div className="min-w-0">
                    <h3
                      id="client-preview-title"
                      className="text-sm sm:text-base font-extrabold text-[#090F2E] truncate"
                    >
                      {previewClient.name} — {previewClient.domainLabel}
                    </h3>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {previewableClients.length > 1 && (
                    <>
                      <button
                        type="button"
                        aria-label="Previous client preview"
                        onClick={() => {
                          const idx = previewableClients.findIndex((c) => c.id === previewClient.id);
                          setPreviewClient(
                            previewableClients[
                              (idx - 1 + previewableClients.length) % previewableClients.length
                            ]
                          );
                        }}
                        className="w-8 h-8 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 flex items-center justify-center cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        aria-label="Next client preview"
                        onClick={() => {
                          const idx = previewableClients.findIndex((c) => c.id === previewClient.id);
                          setPreviewClient(
                            previewableClients[(idx + 1) % previewableClients.length]
                          );
                        }}
                        className="w-8 h-8 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 flex items-center justify-center cursor-pointer"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </>
                  )}
                  <button
                    type="button"
                    aria-label="Close preview"
                    onClick={() => setPreviewClient(null)}
                    className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Large Website Screenshot Stage */}
              <div className="relative aspect-[16/9] max-h-[58vh] w-full bg-slate-100 overflow-hidden">
                {renderClientPreviewVisual(previewClient, 'modal')}
              </div>

              {/* Bottom Details & Direct Actions */}
              <div className="p-5 sm:p-6 bg-white border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="min-w-0">
                  <div className="text-xs font-bold text-[#0066FF]">
                    {previewClient.industry} · {previewClient.outcomeLabel}
                  </div>
                  <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed max-w-xl">
                    {previewClient.description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  {previewClient.liveUrl && (
                    <a
                      href={previewClient.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 aiplicity-btn-primary text-white text-xs sm:text-sm font-bold px-4 py-2.5 rounded-xl whitespace-nowrap"
                    >
                      <span>Open Live Website</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      const name = previewClient.name;
                      setPreviewClient(null);
                      onOpenLeadModal(`Project similar to ${name}`);
                    }}
                    className="inline-flex items-center gap-1.5 bg-[#090F2E] hover:bg-[#141F56] text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-xl cursor-pointer whitespace-nowrap"
                  >
                    <span>Build Similar</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

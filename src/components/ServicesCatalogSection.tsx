import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, ArrowUpRight, Check, Search } from 'lucide-react';
import { SERVICE_DIVISIONS, ServiceDivision } from '../data/aiplicityData';
import { filterServiceDivisions, ServiceGroupFilter } from '../utils/growthEngine';
import { buildServicePath } from '../utils/router';
import {
  GlossyBotVisorIcon,
  GlossyCodeTerminalIcon,
  GlossyGlobeAdsIcon,
  GlossyGoldenBellIcon,
  GlossyGrowthOrbIcon,
  GlossyLayersStackIcon,
  GlossySaaSModuleIcon,
  GlossySmartphoneIcon,
  GlossySparkleGemIcon,
  GlossyVaultLockIcon,
} from './Brand3DIcons';

interface ServicesCatalogSectionProps {
  onNavigate: (path: string) => void;
  onOpenLeadModal: (prefillService?: string) => void;
}

const GROUP_TABS: { id: ServiceGroupFilter; label: string }[] = [
  { id: 'all', label: 'All 10 Divisions' },
  { id: 'development', label: 'Web, Mobile & SaaS' },
  { id: 'automation', label: 'AI & Automation' },
  { id: 'marketing', label: 'Marketing, SEO & Social' },
  { id: 'consulting', label: 'Consulting & Collabs' },
];

const DIVISION_3D_ICONS: Record<string, React.FC<{ className?: string }>> = {
  'website-development': GlossyCodeTerminalIcon,
  'mobile-app-development': GlossySmartphoneIcon,
  'ai-business-automation': GlossyBotVisorIcon,
  'digital-marketing': GlossyGlobeAdsIcon,
  'seo-optimization': GlossyGrowthOrbIcon,
  'social-media-marketing': GlossySparkleGemIcon,
  'business-growth-consulting': GlossyVaultLockIcon,
  'influencer-collaboration': GlossyGoldenBellIcon,
  'branding-creative-design': GlossyLayersStackIcon,
  'custom-software-saas': GlossySaaSModuleIcon,
};

const DIVISION_STAGE_STYLES: Record<string, { shell: string; border: string }> = {
  development: {
    shell: 'bg-[radial-gradient(circle_at_16%_14%,#EFF6FF_0%,#F4EEFF_58%,#FFFFFF_100%)]',
    border: 'border-[#DCE5FF]',
  },
  automation: {
    shell: 'bg-[radial-gradient(circle_at_16%_14%,#ECFDF5_0%,#EBF5FF_58%,#FFFFFF_100%)]',
    border: 'border-[#CFEFE4]',
  },
  marketing: {
    shell: 'bg-[radial-gradient(circle_at_16%_14%,#FFF1F5_0%,#F6EEFF_58%,#FFFFFF_100%)]',
    border: 'border-[#F3DCF0]',
  },
  consulting: {
    shell: 'bg-[radial-gradient(circle_at_16%_14%,#FFF7ED_0%,#EEF4FF_58%,#FFFFFF_100%)]',
    border: 'border-[#E6E4F8]',
  },
};

interface ServiceScrollCardProps {
  division: ServiceDivision;
  index: number;
  onNavigate: (path: string) => void;
  onOpenLeadModal: (prefillService?: string) => void;
}

const ServiceScrollCard: React.FC<ServiceScrollCardProps> = ({
  division,
  index,
  onNavigate,
  onOpenLeadModal,
}) => {
  const cardRef = useRef<HTMLElement>(null);
  const isRightCol = index % 2 === 1;

  // Scroll-linked entrance choreography matching upper Bento cards (explicit [0, ..., 1] endpoints)
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start 96%', 'start 62%'],
  });

  const startMark = isRightCol ? 0.14 : 0.02;
  const endMark = isRightCol ? 0.94 : 0.82;

  const opacity = useTransform(scrollYProgress, [0, startMark, endMark, 1], [0.22, 0.22, 1, 1]);
  const y = useTransform(
    scrollYProgress,
    [0, startMark, endMark, 1],
    [isRightCol ? 54 : 38, isRightCol ? 54 : 38, 0, 0]
  );
  const x = useTransform(
    scrollYProgress,
    [0, startMark, endMark, 1],
    [isRightCol ? 28 : -28, isRightCol ? 28 : -28, 0, 0]
  );
  const scale = useTransform(scrollYProgress, [0, startMark, endMark, 1], [0.95, 0.95, 1, 1]);

  const Icon3D = DIVISION_3D_ICONS[division.slug] || GlossyLayersStackIcon;
  const stageStyle = DIVISION_STAGE_STYLES[division.group] || DIVISION_STAGE_STYLES.development;

  return (
    <motion.article
      ref={cardRef}
      style={{ opacity, y, x, scale }}
      className={`group relative overflow-hidden rounded-[28px] border ${stageStyle.border} ${stageStyle.shell} p-5 sm:p-6 shadow-[0_18px_46px_-22px_rgba(9,15,46,0.14)] hover:shadow-[0_24px_56px_-20px_rgba(9,15,46,0.2)] transition-shadow flex flex-col justify-between will-change-transform`}
    >
      <div>
        {/* Top Studio Header Row: Sculpted 3D Icon + Title + Service Focus */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3.5 min-w-0">
            <Icon3D className="w-12 h-12 shrink-0 drop-shadow-[0_10px_18px_rgba(9,15,46,0.18)]" />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500">
                <span className="font-mono-nums font-extrabold text-[#090F2E]">
                  {division.number}
                </span>
                <span aria-hidden="true">·</span>
                <span>{division.groupLabel}</span>
                <span aria-hidden="true">·</span>
                <span className="font-medium text-slate-600">{division.deliveryWindow}</span>
              </div>
              <h3 className="mt-1 font-display text-xl font-extrabold text-[#090F2E] tracking-tight leading-snug">
                {division.title}
              </h3>
            </div>
          </div>

          <div className="text-right shrink-0">
            <div
              className="text-sm sm:text-base font-extrabold font-mono-nums leading-none"
              style={{ color: division.accentColor }}
            >
              {division.deliveryWindow}
            </div>
            <div className="mt-1 text-[11px] font-medium text-slate-500 max-w-[118px] leading-tight">
              Typical Launch
            </div>
          </div>
        </div>

        <p className="mt-3.5 text-sm text-slate-600 leading-relaxed">{division.summary}</p>

        {/* Floating Crisp White Capabilities Tray */}
        <div className="mt-4 rounded-2xl bg-white/95 backdrop-blur-sm border border-white p-4 shadow-[0_12px_28px_-14px_rgba(9,15,46,0.12)]">
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5">
            {division.deliverables.slice(0, 6).map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 text-xs sm:text-[13px] font-medium text-[#090F2E]"
              >
                <span className="w-4 h-4 rounded-md bg-[#EEF4FF] text-[#0066FF] flex items-center justify-center mt-0.5 shrink-0">
                  <Check className="w-2.5 h-2.5 stroke-[3]" />
                </span>
                <span className="leading-snug">{item}</span>
              </li>
            ))}
          </ul>
          {division.deliverables.length > 6 && (
            <div className="mt-3 pt-2.5 border-t border-slate-100 text-xs font-semibold text-[#5B3DF5]">
              + {division.deliverables.length - 6} more capabilities on service page
            </div>
          )}
        </div>
      </div>

      {/* Clean Action Footer */}
      <div className="mt-5 pt-1 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onNavigate(buildServicePath(division.slug))}
          className="inline-flex items-center gap-1.5 text-sm font-bold text-[#090F2E] hover:text-[#0066FF] transition-colors cursor-pointer whitespace-nowrap"
        >
          <span>Explore {division.title}</span>
          <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>

        <button
          type="button"
          onClick={() => onOpenLeadModal(division.title)}
          className="inline-flex items-center gap-1.5 bg-white hover:bg-[#090F2E] text-[#090F2E] hover:text-white border border-[#DCE5F8] hover:border-[#090F2E] text-xs font-bold px-3.5 py-2 rounded-xl shadow-sm transition-colors cursor-pointer whitespace-nowrap"
        >
          <span>Request quote</span>
        </button>
      </div>
    </motion.article>
  );
};

export const ServicesCatalogSection: React.FC<ServicesCatalogSectionProps> = ({
  onNavigate,
  onOpenLeadModal,
}) => {
  const [activeGroup, setActiveGroup] = useState<ServiceGroupFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const visibleDivisions = filterServiceDivisions<ServiceDivision>(
    SERVICE_DIVISIONS,
    activeGroup,
    searchQuery
  );

  return (
    <section
      id="services-catalog"
      className="py-20 md:py-28 bg-[#F8FAFF] border-y border-[#E4ECFA] overflow-x-clip"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#5B3DF5]">
              Complete Services Architecture · 10 Core Divisions
            </p>
            <h2
              className="mt-2 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-extrabold tracking-tight text-[#090F2E] leading-[1.08]"
              style={{ textWrap: 'balance' }}
            >
              Every digital capability your business needs{' '}
              <span className="bg-gradient-to-r from-[#007BFF] via-[#6D28D9] to-[#FF6B2C] bg-clip-text text-transparent">
                under one roof
              </span>
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Websites, mobile apps, AI automation, ads, SEO, and consulting—engineered in-house.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('/services')}
            className="inline-flex items-center gap-2 bg-[#090F2E] hover:bg-[#16225C] text-white text-sm font-semibold px-5 py-3 rounded-xl shadow-[0_12px_26px_-10px_rgba(9,15,46,0.4)] transition-all self-start lg:self-auto shrink-0 whitespace-nowrap cursor-pointer"
          >
            <span>Explore all 10 service pages</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Filter Tabs + Instant Deliverable Search */}
        <div className="mt-9 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter Aiplicity service divisions"
            className="flex flex-wrap items-center gap-1.5 p-1.5 bg-white/95 backdrop-blur-sm border border-[#DCE5F8] rounded-2xl shadow-[0_10px_28px_-14px_rgba(9,15,46,0.12)]"
          >
            {GROUP_TABS.map((tab) => {
              const isActive = activeGroup === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveGroup(tab.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#090F2E] text-white shadow-sm'
                      : 'text-slate-600 hover:text-[#090F2E] hover:bg-[#F3F6FD]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72 shrink-0">
            <label htmlFor="landing-service-search" className="sr-only">
              Search services and deliverables
            </label>
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="landing-service-search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search WhatsApp, iOS, SEO, Reels..."
              className="w-full bg-white border border-[#DCE5F8] rounded-xl pl-9 pr-3.5 py-2.5 text-sm text-[#090F2E] placeholder:text-slate-400 shadow-[0_8px_22px_-12px_rgba(9,15,46,0.1)] focus:outline-none focus:ring-2 focus:ring-[#0066FF]"
            />
          </div>
        </div>

        {/* Service Division Scroll-Choreographed Studio Cards */}
        {visibleDivisions.length === 0 ? (
          <div className="mt-10 bg-white border border-[#DCE5F8] rounded-[28px] p-10 text-center shadow-sm">
            <p className="text-base font-bold text-[#090F2E]">No matching services found</p>
            <p className="mt-1 text-sm text-slate-500">
              Clear your search filter or ask our team about custom engineering &amp; automation.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveGroup('all');
                setSearchQuery('');
              }}
              className="mt-4 inline-flex items-center gap-1.5 bg-[#090F2E] text-white text-xs font-semibold px-4 py-2.5 rounded-xl cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {visibleDivisions.map((division, idx) => (
              <ServiceScrollCard
                key={division.id}
                division={division}
                index={idx}
                onNavigate={onNavigate}
                onOpenLeadModal={onOpenLeadModal}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

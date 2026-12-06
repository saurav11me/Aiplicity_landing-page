import React, { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  MotionValue,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from 'motion/react';
import { ArrowRight, Check, ChevronRight } from 'lucide-react';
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
import { YATRA_HOW_IT_WORKS } from '../data/yatraProductData';

type YatraBentoMode = 'business' | 'traveller' | 'entry';

const YATRA_BENTO_DATA: Record<
  YatraBentoMode,
  {
    label: string;
    eyebrow: string;
    headline: string;
    metric: string;
    metricLabel: string;
    note: string;
    Icon: React.FC<{ className?: string }>;
    bullets: { title: string; tag: string }[];
  }
> = {
  business: {
    label: 'Business SaaS',
    eyebrow: 'Listings · Slots · Online + Counter',
    headline: 'Ongoing Management Software for Tourism Operators',
    metric: 'Product preview',
    metricLabel: 'One Unified Workspace',
    note: 'Set date-wise availability, unify web/app & counter sales, and track cancellations cleanly.',
    Icon: GlossyRocketEngineIcon,
    bullets: [
      { title: 'Experience Listings, Rules & Photos', tag: 'Core' },
      { title: 'Date-Wise Capacity Across Channels', tag: 'Synced' },
      { title: 'Online + Walk-In Counter Bookings', tag: '1 Ledger' },
    ],
  },
  traveller: {
    label: 'Traveller App',
    eyebrow: 'YatraSathi Travel · Web Live · Mobile Planned',
    headline: 'Discover Destinations, Check Details & Keep Tickets Handy',
    metric: 'Web Live',
    metricLabel: 'Apps Coming Soon',
    note: 'Help travellers compare timings, facilities, restrictions and keep digital entry passes ready.',
    Icon: GlossyGlobeAdsIcon,
    bullets: [
      { title: 'Heritage, Temples & Nature by City', tag: 'Discovery' },
      { title: 'Timings, Facilities & Rules Upfront', tag: 'Pre-Visit' },
      { title: 'Digital Entry Passes & Nearby Picks', tag: 'Preview' },
    ],
  },
  entry: {
    label: 'QR & Reports',
    eyebrow: 'Authorised Staff + Settlement Clarity',
    headline: 'Gate Staff Entry Validation & Financial Breakdowns',
    metric: 'Role Scoped',
    metricLabel: 'Owner to Gate Staff',
    note: 'Validate QR tickets at venue entry and review gross sales, deductions & settlement history.',
    Icon: GlossyAnalyticsPulseIcon,
    bullets: [
      { title: 'Gate Staff QR Ticket Scan Flow', tag: 'Preview' },
      { title: 'Owner, Manager, Accountant & Gate Roles', tag: 'RBAC' },
      { title: 'Bookings, Deductions & Settlement Log', tag: 'Reports' },
    ],
  },
};

const PRE_WORDS = ['Discover', 'experiences.', 'Manage'];
const ACCENT_WORDS = ['bookings,', 'capacity', '&', 'digital', 'entry.'];
const POST_WORDS = [
  'YatraSathi',
  'connects',
  'traveller',
  'discovery',
  'with',
  'ongoing',
  'business',
  'operations',
  'SaaS—helping',
  'attractions,',
  'safari',
  'parks,',
  'adventure',
  'hosts',
  'and',
  'guided',
  'tours',
  'welcome',
  'visitors.',
];
const TOTAL_WORDS = PRE_WORDS.length + ACCENT_WORDS.length + POST_WORDS.length;

const ScrollWord: React.FC<{
  text: string;
  progress: MotionValue<number>;
  index: number;
  isAccent?: boolean;
}> = ({ text, progress, index, isAccent }) => {
  const start = 0.04 + (index / TOTAL_WORDS) * 0.7;
  const end = Math.min(0.86, start + 0.12);
  const opacity = useTransform(progress, [0, start, end, 1], [0.22, 0.22, 1, 1]);
  const y = useTransform(progress, [0, start, end, 1], [4, 4, 0, 0]);

  return (
    <motion.span
      style={{ opacity, y }}
      className={`inline-block mr-[0.26em] max-lg:!opacity-100 max-lg:!transform-none will-change-[opacity,transform] ${
        isAccent ? 'text-[#0066FF]' : 'text-[#090F2E]'
      }`}
    >
      {text}
    </motion.span>
  );
};

export const YatraNarrativeAndBentoSection: React.FC<{
  onRequestDemo: () => void;
}> = ({ onRequestDemo }) => {
  const [mode, setMode] = useState<YatraBentoMode>('business');
  const current = YATRA_BENTO_DATA[mode];
  const CurrentIcon = current.Icon;

  const narrativeRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: narrativeProgress } = useScroll({
    target: narrativeRef,
    offset: ['start start', 'end end'],
  });
  const headerOpacity = useTransform(narrativeProgress, [0, 0.12, 1], [0.75, 1, 1]);
  const accentBgOpacity = useTransform(narrativeProgress, [0, 0.08, 0.24, 1], [0.3, 0.3, 1, 1]);

  const bentoRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: bentoProgress } = useScroll({
    target: bentoRef,
    offset: ['start start', 'end end'],
  });

  const c1Opacity = useTransform(bentoProgress, [0, 0.01, 0.18, 1], [0.58, 0.58, 1, 1]);
  const c1X = useTransform(bentoProgress, [0, 0.01, 0.24, 1], [-32, -32, 0, 0]);
  const c1Y = useTransform(bentoProgress, [0, 0.01, 0.24, 1], [40, 40, 0, 0]);
  const c1Rotate = useTransform(bentoProgress, [0, 0.01, 0.24, 1], [-1.1, -1.1, 0, 0]);

  const c2Opacity = useTransform(bentoProgress, [0, 0.14, 0.36, 1], [0.38, 0.38, 1, 1]);
  const c2X = useTransform(bentoProgress, [0, 0.14, 0.42, 1], [40, 40, 0, 0]);
  const c2Y = useTransform(bentoProgress, [0, 0.14, 0.42, 1], [54, 54, 0, 0]);
  const c2Rotate = useTransform(bentoProgress, [0, 0.14, 0.42, 1], [1.2, 1.2, 0, 0]);

  const c3Opacity = useTransform(bentoProgress, [0, 0.28, 0.54, 1], [0.34, 0.34, 1, 1]);
  const c3X = useTransform(bentoProgress, [0, 0.28, 0.58, 1], [32, 32, 0, 0]);
  const c3Y = useTransform(bentoProgress, [0, 0.28, 0.58, 1], [66, 66, 0, 0]);
  const c3Rotate = useTransform(bentoProgress, [0, 0.28, 0.58, 1], [-0.9, -0.9, 0, 0]);

  return (
    <section className="bg-white overflow-x-clip">
      <div ref={narrativeRef} className="relative py-12 lg:py-0 lg:min-h-[160vh]">
        <div className="lg:sticky lg:top-16 lg:min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center px-4 sm:px-6 lg:py-12">
          <div className="max-w-[1120px] w-full mx-auto">
            <motion.div style={{ opacity: headerOpacity }} className="text-center max-w-3xl mx-auto">
              <p className="text-xs sm:text-sm font-semibold text-slate-500 uppercase tracking-wide">
                B2B Tourism SaaS + B2C Travel Marketplace
              </p>
              <div className="mt-2.5 inline-block bg-gradient-to-r from-[#E0F2FE] via-[#EEF5FF] to-[#F3E8FF] px-6 py-2.5 rounded-2xl border border-[#BAE6FD]">
                <h2 className="text-[clamp(1.6rem,3.4vw,2.6rem)] font-extrabold bg-gradient-to-r from-[#0284C7] via-[#0066FF] to-[#6D28D9] bg-clip-text text-transparent">
                  Two Products. One Connected Platform.
                </h2>
              </div>
            </motion.div>

            <div className="mt-10 max-w-3xl mx-auto text-center sm:text-left">
              <p className="font-display text-2xl sm:text-[1.95rem] font-bold leading-[1.48] tracking-tight">
                {PRE_WORDS.map((w, i) => (
                  <ScrollWord key={w + i} text={w} progress={narrativeProgress} index={i} />
                ))}
                <span className="relative inline-block mr-[0.26em] px-2.5 py-0.5 rounded-xl">
                  <motion.span
                    aria-hidden="true"
                    style={{ opacity: accentBgOpacity }}
                    className="pointer-events-none absolute inset-0 rounded-xl bg-[#E0F2FE]"
                  />
                  <span className="relative z-10">
                    {ACCENT_WORDS.map((w, i) => (
                      <ScrollWord
                        key={w + i}
                        text={w}
                        progress={narrativeProgress}
                        index={PRE_WORDS.length + i}
                        isAccent
                      />
                    ))}
                  </span>
                </span>
                {POST_WORDS.map((w, i) => (
                  <ScrollWord
                    key={w + i}
                    text={w}
                    progress={narrativeProgress}
                    index={PRE_WORDS.length + ACCENT_WORDS.length + i}
                  />
                ))}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Pinned Asymmetric 3-Card Bento Grid */}
      <div id="yatra-bento" ref={bentoRef} className="relative lg:min-h-[195vh] pb-16 lg:pb-0">
        <div className="lg:sticky lg:top-16 lg:min-h-[calc(100vh-4rem)] flex flex-col justify-center py-8 lg:py-10">
          <div className="max-w-[1200px] w-full mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              <motion.article
                style={{ opacity: c1Opacity, x: c1X, y: c1Y, rotate: c1Rotate }}
                className="max-lg:!opacity-100 max-lg:!transform-none lg:col-span-7 relative overflow-hidden rounded-[28px] border border-[#BAE6FD] bg-[radial-gradient(circle_at_16%_14%,#E0F2FE_0%,#EFF6FF_55%,#F3E8FF_100%)] p-6 sm:p-7 shadow-[0_20px_54px_-22px_rgba(9,15,46,0.14)] flex flex-col justify-between will-change-transform"
              >
                <div className="space-y-5">
                  <div className="flex items-start gap-3.5">
                    <GlossyGlobeAdsIcon className="w-12 h-12 shrink-0 drop-shadow-md" />
                    <div>
                      <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#090F2E]">
                        Connected Travel &amp; SaaS Core
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                        Inspect YatraSathi Business SaaS, Traveller App &amp; Gate QR Validation.
                      </p>
                    </div>
                  </div>

                  <div className="rounded-[22px] bg-white/95 border border-white p-4 sm:p-5 shadow-md space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
                      <span className="text-xs font-bold text-slate-500">Inspect Workspace</span>
                      <div className="inline-flex flex-wrap gap-1 p-1 rounded-xl bg-[#F2F5FC] border border-[#E4EAF8]">
                        {(['business', 'traveller', 'entry'] as YatraBentoMode[]).map((m) => (
                          <button
                            key={m}
                            type="button"
                            onClick={() => setMode(m)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                              mode === m
                                ? 'bg-[#090F2E] text-white shadow-xs'
                                : 'text-slate-600 hover:text-[#090F2E]'
                            }`}
                          >
                            {YATRA_BENTO_DATA[m].label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <AnimatePresence mode="wait">
                      <motion.div
                        key={mode}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.16 }}
                        className="space-y-3.5"
                      >
                        <div className="rounded-2xl bg-gradient-to-br from-[#090F2E] via-[#0E2954] to-[#231955] p-4 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <CurrentIcon className="w-11 h-11 shrink-0" />
                            <div>
                              <div className="text-[11px] font-semibold text-sky-200">{current.eyebrow}</div>
                              <div className="text-base sm:text-lg font-extrabold">{current.headline}</div>
                              <p className="text-xs text-slate-300 mt-0.5">{current.note}</p>
                            </div>
                          </div>
                          <div className="sm:text-right sm:pl-3 sm:border-l sm:border-white/15 shrink-0">
                            <div className="text-sm sm:text-base font-extrabold text-[#38BDF8]">
                              {current.metric}
                            </div>
                            <div className="text-[10px] text-sky-200">{current.metricLabel}</div>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                          {current.bullets.map((b) => (
                            <div
                              key={b.title}
                              className="rounded-xl bg-[#F8FAFF] border border-[#E7EEFA] p-3 flex flex-col justify-between gap-1.5"
                            >
                              <div className="flex items-center justify-between">
                                <span className="w-4 h-4 rounded-md bg-[#E0F2FE] text-[#0284C7] flex items-center justify-center">
                                  <Check className="w-2.5 h-2.5 stroke-[3]" />
                                </span>
                                <span className="text-[10px] font-bold text-[#0284C7]">{b.tag}</span>
                              </div>
                              <div className="text-xs font-bold text-[#090F2E]">{b.title}</div>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </motion.article>

              <div className="lg:col-span-5 flex flex-col gap-6">
                <motion.article
                  style={{ opacity: c2Opacity, x: c2X, y: c2Y, rotate: c2Rotate }}
                  className="max-lg:!opacity-100 max-lg:!transform-none rounded-[28px] bg-[#090F2E] text-white border border-[#223069] p-6 shadow-[0_24px_60px_-20px_rgba(9,15,46,0.45)] will-change-transform"
                >
                  <div className="flex items-start gap-3.5">
                    <GlossyRocketEngineIcon className="w-11 h-11 shrink-0" />
                    <div>
                      <div className="text-[11px] font-bold text-[#38BDF8] uppercase tracking-wide">
                        Launch Venue Scope
                      </div>
                      <h3 className="text-lg sm:text-xl font-extrabold mt-0.5">
                        Attractions, Safaris, Adventures &amp; Guided Tours
                      </h3>
                    </div>
                  </div>
                  <p className="mt-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Designed first around ticketed attractions, safari parks, adventure operators,
                    and guided experiences—with Hotels &amp; Cab Fleets marked clearly for future expansion.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5 text-[11px]">
                    {['Heritage Venues', 'Safari Parks', 'Adventure', 'Guided Tours'].map((pill) => (
                      <span
                        key={pill}
                        className="px-2.5 py-1 rounded-full bg-white/10 text-sky-200 font-semibold"
                      >
                        {pill}
                      </span>
                    ))}
                  </div>
                </motion.article>

                <motion.article
                  style={{ opacity: c3Opacity, x: c3X, y: c3Y, rotate: c3Rotate }}
                  className="max-lg:!opacity-100 max-lg:!transform-none flex-1 rounded-[28px] border border-[#CFEFE4] bg-[radial-gradient(circle_at_85%_15%,#ECFDF5_0%,#EFF6FF_62%,#FFFFFF_100%)] p-6 shadow-[0_20px_50px_-22px_rgba(9,15,46,0.12)] flex flex-col justify-between will-change-transform"
                >
                  <div>
                    <div className="flex items-start gap-3.5">
                      <GlossyShieldBadgeIcon className="w-11 h-11 shrink-0" />
                      <div>
                        <div className="text-[11px] font-bold text-emerald-700 uppercase tracking-wide">
                          Ongoing Tourism SaaS
                        </div>
                        <h3 className="text-lg sm:text-xl font-extrabold text-[#090F2E] mt-0.5">
                          Transparent Pricing Fit for Your Venues
                        </h3>
                      </div>
                    </div>
                    <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      Share your venues, booking volumes and gate entry workflow so we evaluate the
                      right commercial fit—no invented subscription tiers or surprise terms.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={onRequestDemo}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-extrabold text-[#0066FF] hover:underline cursor-pointer self-start"
                  >
                    <span>Request a Business Demo</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </motion.article>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const HOW_3D_ICONS: React.FC<{ className?: string }>[] = [
  GlossySaaSModuleIcon,
  GlossyGlobeAdsIcon,
  GlossySparkleGemIcon,
  GlossyCodeTerminalIcon,
  GlossyGrowthOrbIcon,
];

const HOW_BG_SURFACES = [
  'bg-[radial-gradient(circle_at_15%_15%,#E0F2FE_0%,#EFF6FF_55%,#FFFFFF_100%)] border-[#BAE6FD]',
  'bg-[radial-gradient(circle_at_15%_15%,#F4F0FF_0%,#EEF5FF_55%,#FFFFFF_100%)] border-[#E6DCFF]',
  'bg-[radial-gradient(circle_at_15%_15%,#FFF7ED_0%,#EEF5FF_60%,#FFFFFF_100%)] border-[#FDEAD7]',
  'bg-[radial-gradient(circle_at_15%_15%,#ECFDF5_0%,#E6F0FF_60%,#FFFFFF_100%)] border-[#CFEFE4]',
  'bg-[radial-gradient(circle_at_15%_15%,#EEF5FF_0%,#FFF1F5_60%,#FFFFFF_100%)] border-[#DCE5FA]',
];

/** 5-Stage Sticky Workflow: From listing to visitor entry. */
export const YatraStickyHowItWorksSection: React.FC<{
  onRequestDemo: () => void;
}> = ({ onRequestDemo }) => {
  const trackRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const manualLockUntil = useRef(0);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (Date.now() < manualLockUntil.current) return;
    if (typeof window !== 'undefined' && window.innerWidth < 1024) return;
    const nextIdx = Math.min(
      YATRA_HOW_IT_WORKS.length - 1,
      Math.max(0, Math.floor(latest * YATRA_HOW_IT_WORKS.length))
    );
    if (nextIdx !== activeIndex) {
      setActiveIndex(nextIdx);
    }
  });

  const handleSelect = (idx: number) => {
    manualLockUntil.current = Date.now() + 900;
    setActiveIndex(idx);
  };

  const stage = YATRA_HOW_IT_WORKS[activeIndex];
  const HeroIcon = HOW_3D_ICONS[activeIndex] || GlossyGlobeAdsIcon;
  const stageBg = HOW_BG_SURFACES[activeIndex] || HOW_BG_SURFACES[0];

  return (
    <section
      ref={trackRef}
      id="yatra-how-it-works"
      className="relative bg-white py-16 lg:py-0 lg:min-h-[245vh] overflow-x-clip border-b border-slate-200"
    >
      <div className="lg:sticky lg:top-16 lg:min-h-[calc(100vh-4rem)] flex flex-col justify-center py-8 lg:py-12">
        <div className="max-w-[1200px] w-full mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <p className="text-xs sm:text-sm font-bold text-[#0066FF] uppercase tracking-wide">
              How It Works · 5 Operational Steps
            </p>
            <h2
              className="mt-2 font-display text-[clamp(1.9rem,3.5vw,2.9rem)] font-extrabold text-[#090F2E] tracking-tight leading-[1.08]"
              style={{ textWrap: 'balance' }}
            >
              From listing to{' '}
              <span className="bg-gradient-to-r from-[#0284C7] via-[#0066FF] to-[#6D28D9] bg-clip-text text-transparent">
                visitor entry.
              </span>
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              Scroll or pick any stage to see how tourism operators publish experiences, sync
              online + counter bookings, validate entry, and reconcile reports.
            </p>
          </div>

          <div className="flex flex-col md:flex-row gap-5 items-stretch">
            <div className="flex md:flex-col items-center justify-between md:justify-start gap-1.5 sm:gap-2 overflow-x-auto bg-[#F8FAFF] border border-[#DCE5F8] rounded-[20px] sm:rounded-[24px] p-2 sm:p-2.5 shadow-sm shrink-0">
              {YATRA_HOW_IT_WORKS.map((st, idx) => {
                const DockIcon = HOW_3D_ICONS[idx] || GlossyGlobeAdsIcon;
                const active = idx === activeIndex;
                return (
                  <button
                    key={st.step}
                    type="button"
                    onClick={() => handleSelect(idx)}
                    title={`${st.step} · ${st.shortTitle}`}
                    className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl flex items-center justify-center transition-all cursor-pointer border shrink-0 ${
                      active
                        ? 'bg-[#090F2E] border-[#1E2E70] shadow-lg scale-105'
                        : 'bg-white border-[#E4ECFA] hover:border-[#B6C8F4]'
                    }`}
                  >
                    <DockIcon className="w-6 h-6 sm:w-8 sm:h-8" />
                  </button>
                );
              })}

              <button
                type="button"
                aria-label="Next step"
                onClick={() => handleSelect((activeIndex + 1) % YATRA_HOW_IT_WORKS.length)}
                className="md:mt-auto w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl border border-[#DCE5F8] bg-white text-[#090F2E] hover:bg-[#090F2E] hover:text-white flex items-center justify-center shrink-0 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 bg-white rounded-[32px] border border-[#DCE5FA] shadow-[0_24px_60px_-24px_rgba(9,15,46,0.14)] p-6 sm:p-8 lg:p-10">
              <motion.div
                key={stage.step}
                initial={{ opacity: 0.45, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
              >
                <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
                  <div>
                    <div className="flex items-baseline gap-2 font-display">
                      <span className="text-5xl sm:text-6xl font-extrabold bg-gradient-to-r from-[#0284C7] via-[#0066FF] to-[#6D28D9] bg-clip-text text-transparent font-mono-nums leading-none">
                        {stage.step}
                      </span>
                      <span className="text-sm sm:text-base font-bold text-slate-400">
                        / 05 · {stage.subtitle}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-2xl sm:text-3xl font-extrabold text-[#090F2E] tracking-tight">
                      {stage.title}
                    </h3>
                    <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                      {stage.detail}
                    </p>

                    <div className="mt-5 space-y-2.5">
                      {stage.highlights.map((h) => (
                        <div
                          key={h}
                          className="flex items-center gap-2.5 rounded-xl bg-[#F8FAFF] border border-[#E7EEFA] px-3.5 py-2.5 text-sm font-semibold text-[#090F2E]"
                        >
                          <span className="w-5 h-5 rounded-md bg-[#E0F2FE] text-[#0284C7] flex items-center justify-center shrink-0">
                            <Check className="w-3 h-3 stroke-[3]" />
                          </span>
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={onRequestDemo}
                    className="inline-flex items-center gap-2 aiplicity-btn-primary text-white text-sm font-bold px-5 py-3 rounded-xl self-start cursor-pointer"
                  >
                    <span>Request a Business Demo</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="lg:col-span-6 flex">
                  <div
                    className={`relative w-full rounded-[26px] border p-8 flex flex-col items-center justify-center min-h-[290px] overflow-hidden ${stageBg}`}
                  >
                    <div
                      aria-hidden="true"
                      className="w-48 h-48 rounded-full border border-[#0284C7]/15 absolute animate-pulse"
                    />
                    <HeroIcon className="relative z-10 w-28 h-28 drop-shadow-[0_22px_34px_rgba(9,15,46,0.28)] animate-float-slow" />
                    <div className="relative z-10 mt-6 rounded-2xl bg-white/95 border border-white px-4 py-2.5 text-center shadow-sm">
                      <div className="text-xs font-extrabold text-[#090F2E]">{stage.title}</div>
                      <div className="text-[11px] font-medium text-slate-500">
                        Step {stage.step} · YatraSathi Business SaaS
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};


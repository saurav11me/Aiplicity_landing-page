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
  GlossySeoLensIcon,
  GlossySparkleGemIcon,
} from './Brand3DIcons';
import { SEO_WALKTHROUGH_STAGES } from '../data/seoProductData';

type SeoBentoTab = 'research' | 'drafts' | 'audit';

const SEO_BENTO_DATA: Record<
  SeoBentoTab,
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
  research: {
    label: 'Keyword & Gap',
    eyebrow: 'DataForSEO Planner · Gap · Explorer',
    headline: 'Spot High-Intent Keywords Competitors Rank For',
    metric: 'Planner + Gap',
    metricLabel: 'CSV Export Included',
    note: 'Analyze volume, difficulty, CPC, search intent, ranked pages, and backlink gaps before writing.',
    Icon: GlossySeoLensIcon,
    bullets: [
      { title: 'Seed Suggestions, CPC & Intent', tag: 'Country Filter' },
      { title: 'Domain vs Competitor Keyword Gap', tag: 'Missing Terms' },
      { title: 'SEO Strategy Builder Roadmap', tag: 'AI Action Plan' },
    ],
  },
  drafts: {
    label: 'Article & Bulk',
    eyebrow: '2 Credits per Standard Article',
    headline: 'Structured Drafts, Brand Voice & Autopilot',
    metric: '2 Credits',
    metricLabel: 'Saved as Draft First',
    note: 'Generate HTML articles with meta description, schema, FAQ/summary blocks & author context.',
    Icon: GlossySparkleGemIcon,
    bullets: [
      { title: 'Brand Voice + Internal Link Hints', tag: 'Draft Safe' },
      { title: 'Content Autopilot Scheduled Queue', tag: 'Background Jobs' },
      { title: 'CSV-Driven Programmatic SEO Pages', tag: 'Structured Run' },
    ],
  },
  audit: {
    label: 'Page Audit & QA',
    eyebrow: 'Writing Assistant + Single URL Audit',
    headline: 'Verify Readability, H1-H3 & Metadata Cleanly',
    metric: 'Pre-Publish',
    metricLabel: 'On-Page Checklist',
    note: 'Inspect readability scores, keyword placement, canonical tags, robots rules & image alt coverage.',
    Icon: GlossyAnalyticsPulseIcon,
    bullets: [
      { title: 'Title, Meta Desc & Canonical Checks', tag: 'Single URL' },
      { title: 'H1-H3 Structure & Keyword Density', tag: 'Live QA' },
      { title: 'Robots Directive, Lang & Image Alt', tag: 'HTML Ready' },
    ],
  },
};

const PRE_WORDS = ['Turn', 'keyword', 'research', 'into'];
const ACCENT_WORDS = ['published', 'articles', '&', 'GSC', 'growth'];
const POST_WORDS = [
  'inside',
  'one',
  'SEO',
  'workspace—combining',
  'Keyword',
  'Gap,',
  'Writing',
  'Assistant,',
  'CMS',
  '&',
  'Headless',
  'publishing,',
  'Rank',
  'History,',
  'and',
  'CTR/Refresh',
  'workflows.',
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

export const SeoNarrativeAndBentoSection: React.FC<{
  onCreateDraft: () => void;
}> = ({ onCreateDraft }) => {
  const [tab, setTab] = useState<SeoBentoTab>('research');
  const current = SEO_BENTO_DATA[tab];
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
      {/* Desktop Sticky Word Reveal */}
      <div ref={narrativeRef} className="relative py-12 lg:py-0 lg:min-h-[160vh]">
        <div className="lg:sticky lg:top-16 lg:min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center px-4 sm:px-6 lg:py-12">
          <div className="max-w-[1120px] w-full mx-auto">
            <motion.div style={{ opacity: headerOpacity }} className="text-center max-w-3xl mx-auto">
              <p className="text-xs sm:text-sm font-semibold text-slate-500 uppercase tracking-wide">
                AI SEO Research, Content &amp; Publishing Platform
              </p>
              <div className="mt-2.5 inline-block bg-gradient-to-r from-[#EEF5FF] via-[#F2EEFF] to-[#FFF1F5] px-6 py-2.5 rounded-2xl border border-[#DCE5FA]">
                <h2 className="text-[clamp(1.6rem,3.4vw,2.6rem)] font-extrabold bg-gradient-to-r from-[#0066FF] via-[#6D28D9] to-[#E11D48] bg-clip-text text-transparent">
                  Research · Draft · Publish · Improve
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
                    className="pointer-events-none absolute inset-0 rounded-xl bg-[#EAF2FF]"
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
      <div id="seo-bento" ref={bentoRef} className="relative lg:min-h-[195vh] pb-16 lg:pb-0">
        <div className="lg:sticky lg:top-16 lg:min-h-[calc(100vh-4rem)] flex flex-col justify-center py-8 lg:py-10">
          <div className="max-w-[1200px] w-full mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* CARD 01 (Primary Left) */}
              <motion.article
                style={{ opacity: c1Opacity, x: c1X, y: c1Y, rotate: c1Rotate }}
                className="max-lg:!opacity-100 max-lg:!transform-none lg:col-span-7 relative overflow-hidden rounded-[28px] border border-[#DCE5FA] bg-[radial-gradient(circle_at_16%_14%,#EEF5FF_0%,#F6F1FF_55%,#FFF4F8_100%)] p-6 sm:p-7 shadow-[0_20px_54px_-22px_rgba(9,15,46,0.14)] flex flex-col justify-between will-change-transform"
              >
                <div className="space-y-5">
                  <div className="flex items-start gap-3.5">
                    <GlossyRocketEngineIcon className="w-12 h-12 shrink-0 drop-shadow-md" />
                    <div>
                      <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#090F2E]">
                        Research, Drafting &amp; Pre-Publish QA
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                        Switch between Keyword Research, AI Articles &amp; Single-Page Audit below.
                      </p>
                    </div>
                  </div>

                  <div className="rounded-[22px] bg-white/95 border border-white p-4 sm:p-5 shadow-md space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
                      <span className="text-xs font-bold text-slate-500">Workspace Stage</span>
                      <div className="inline-flex flex-wrap gap-1 p-1 rounded-xl bg-[#F2F5FC] border border-[#E4EAF8]">
                        {(['research', 'drafts', 'audit'] as SeoBentoTab[]).map((m) => (
                          <button
                            key={m}
                            type="button"
                            onClick={() => setTab(m)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                              tab === m
                                ? 'bg-[#090F2E] text-white shadow-xs'
                                : 'text-slate-600 hover:text-[#090F2E]'
                            }`}
                          >
                            {SEO_BENTO_DATA[m].label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <AnimatePresence mode="wait">
                      <motion.div
                        key={tab}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.16 }}
                        className="space-y-3.5"
                      >
                        <div className="rounded-2xl bg-gradient-to-br from-[#090F2E] via-[#131F5A] to-[#281C61] p-4 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3">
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
                                <span className="w-4 h-4 rounded-md bg-[#EBF3FF] text-[#0066FF] flex items-center justify-center">
                                  <Check className="w-2.5 h-2.5 stroke-[3]" />
                                </span>
                                <span className="text-[10px] font-bold text-[#0066FF]">{b.tag}</span>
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

              {/* RIGHT STACKED COLUMN */}
              <div className="lg:col-span-5 flex flex-col gap-6">
                {/* CARD 02: Publishing Paths */}
                <motion.article
                  style={{ opacity: c2Opacity, x: c2X, y: c2Y, rotate: c2Rotate }}
                  className="max-lg:!opacity-100 max-lg:!transform-none rounded-[28px] bg-[#090F2E] text-white border border-[#223069] p-6 shadow-[0_24px_60px_-20px_rgba(9,15,46,0.45)] will-change-transform"
                >
                  <div className="flex items-start gap-3.5">
                    <GlossyGlobeAdsIcon className="w-11 h-11 shrink-0" />
                    <div>
                      <div className="text-[11px] font-bold text-[#38BDF8] uppercase tracking-wide">
                        Flexible Content Delivery
                      </div>
                      <h3 className="text-lg sm:text-xl font-extrabold mt-0.5">
                        Publish to CMS, Headless API or HTML
                      </h3>
                    </div>
                  </div>
                  <p className="mt-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Connect WordPress (Yoast/Rank Math), Shopify, Webflow, or Blogger—pull pending
                    posts on custom websites via API key, or copy/download clean HTML with zero CMS keys.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5 text-[11px]">
                    {['WordPress + Yoast', 'Shopify & Webflow', 'Headless API', 'HTML Export'].map((pill) => (
                      <span
                        key={pill}
                        className="px-2.5 py-1 rounded-full bg-white/10 text-sky-200 font-semibold"
                      >
                        {pill}
                      </span>
                    ))}
                  </div>
                </motion.article>

                {/* CARD 03: Search Performance & Refresh */}
                <motion.article
                  style={{ opacity: c3Opacity, x: c3X, y: c3Y, rotate: c3Rotate }}
                  className="max-lg:!opacity-100 max-lg:!transform-none flex-1 rounded-[28px] border border-[#CFEFE4] bg-[radial-gradient(circle_at_85%_15%,#ECFDF5_0%,#EFF6FF_62%,#FFFFFF_100%)] p-6 shadow-[0_20px_50px_-22px_rgba(9,15,46,0.12)] flex flex-col justify-between will-change-transform"
                >
                  <div>
                    <div className="flex items-start gap-3.5">
                      <GlossyGrowthOrbIcon className="w-11 h-11 shrink-0" />
                      <div>
                        <div className="text-[11px] font-bold text-emerald-700 uppercase tracking-wide">
                          Feedback &amp; Optimization Loop
                        </div>
                        <h3 className="text-lg sm:text-xl font-extrabold text-[#090F2E] mt-0.5">
                          GSC + GA4 + Opportunities + Refresh
                        </h3>
                      </div>
                    </div>
                    <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      Monitor Search Console impressions, GA4 traffic, and historical rank snapshots
                      to act on Low CTR, Ranking Decline, Missing Metadata &amp; Content Refresh alerts.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={onCreateDraft}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-extrabold text-[#0066FF] hover:underline cursor-pointer self-start"
                  >
                    <span>Create your first draft now</span>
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

const STAGE_3D_ICONS: React.FC<{ className?: string }>[] = [
  GlossySaaSModuleIcon,
  GlossySeoLensIcon,
  GlossySparkleGemIcon,
  GlossyCodeTerminalIcon,
  GlossyAnalyticsPulseIcon,
];

const STAGE_BG_SURFACES = [
  'bg-[radial-gradient(circle_at_15%_15%,#EEF5FF_0%,#F6F1FF_55%,#FFF4EE_100%)] border-[#DCE5FA]',
  'bg-[radial-gradient(circle_at_15%_15%,#E0F2FE_0%,#EFF6FF_55%,#F3E8FF_100%)] border-[#BAE6FD]',
  'bg-[radial-gradient(circle_at_15%_15%,#F4F0FF_0%,#ECFDF5_60%,#FFFFFF_100%)] border-[#E6DCFF]',
  'bg-[radial-gradient(circle_at_15%_15%,#FFF7ED_0%,#EEF5FF_60%,#FFFFFF_100%)] border-[#FDEAD7]',
  'bg-[radial-gradient(circle_at_15%_15%,#ECFDF5_0%,#E6F0FF_60%,#FFFFFF_100%)] border-[#CFEFE4]',
];

/** 5-Stage Sticky 3D Dock Walkthrough: Website -> Keyword -> Draft -> Publish -> Measure */
export const SeoStickyWalkthroughSection: React.FC<{
  onCreateDraft: () => void;
}> = ({ onCreateDraft }) => {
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
      SEO_WALKTHROUGH_STAGES.length - 1,
      Math.max(0, Math.floor(latest * SEO_WALKTHROUGH_STAGES.length))
    );
    if (nextIdx !== activeIndex) {
      setActiveIndex(nextIdx);
    }
  });

  const handleSelect = (idx: number) => {
    manualLockUntil.current = Date.now() + 900;
    setActiveIndex(idx);
  };

  const stage = SEO_WALKTHROUGH_STAGES[activeIndex];
  const HeroIcon = STAGE_3D_ICONS[activeIndex] || GlossySeoLensIcon;
  const stageBg = STAGE_BG_SURFACES[activeIndex] || STAGE_BG_SURFACES[0];

  return (
    <section
      ref={trackRef}
      id="seo-workflow"
      className="relative bg-white py-16 lg:py-0 lg:min-h-[245vh] overflow-x-clip border-b border-slate-200"
    >
      <div className="lg:sticky lg:top-16 lg:min-h-[calc(100vh-4rem)] flex flex-col justify-center py-8 lg:py-12">
        <div className="max-w-[1200px] w-full mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <p className="text-xs sm:text-sm font-bold text-[#0066FF] uppercase tracking-wide">
              5-Step End-to-End Walkthrough
            </p>
            <h2
              className="mt-2 font-display text-[clamp(1.9rem,3.5vw,2.9rem)] font-extrabold text-[#090F2E] tracking-tight leading-[1.08]"
              style={{ textWrap: 'balance' }}
            >
              Website → Keyword → Draft →{' '}
              <span className="bg-gradient-to-r from-[#0066FF] via-[#6D28D9] to-[#E11D48] bg-clip-text text-transparent">
                Publish &amp; Measure
              </span>
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              See how one keyword moves into a saved draft, goes out via CMS/HTML/API, and feeds
              back into Google Search Console performance.
            </p>
          </div>

          <div className="flex flex-col md:flex-row gap-5 items-stretch">
            {/* Compact Responsive 3D Dock */}
            <div className="flex md:flex-col items-center justify-between md:justify-start gap-1.5 sm:gap-2 overflow-x-auto bg-[#F8FAFF] border border-[#DCE5F8] rounded-[20px] sm:rounded-[24px] p-2 sm:p-2.5 shadow-sm shrink-0">
              {SEO_WALKTHROUGH_STAGES.map((st, idx) => {
                const DockIcon = STAGE_3D_ICONS[idx] || GlossySeoLensIcon;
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
                aria-label="Next workflow step"
                onClick={() => handleSelect((activeIndex + 1) % SEO_WALKTHROUGH_STAGES.length)}
                className="md:mt-auto w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl border border-[#DCE5F8] bg-white text-[#090F2E] hover:bg-[#090F2E] hover:text-white flex items-center justify-center shrink-0 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Active Walkthrough Card */}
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
                      <span className="text-5xl sm:text-6xl font-extrabold bg-gradient-to-r from-[#0066FF] via-[#6D28D9] to-[#E11D48] bg-clip-text text-transparent font-mono-nums leading-none">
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
                          <span className="w-5 h-5 rounded-md bg-[#EBF3FF] text-[#0066FF] flex items-center justify-center shrink-0">
                            <Check className="w-3 h-3 stroke-[3]" />
                          </span>
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={onCreateDraft}
                    className="inline-flex items-center gap-2 aiplicity-btn-primary text-white text-sm font-bold px-5 py-3 rounded-xl self-start cursor-pointer"
                  >
                    <span>Create your first draft</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="lg:col-span-6 flex">
                  <div
                    className={`relative w-full rounded-[26px] border p-8 flex flex-col items-center justify-center min-h-[290px] overflow-hidden ${stageBg}`}
                  >
                    <div
                      aria-hidden="true"
                      className="w-48 h-48 rounded-full border border-[#0066FF]/15 absolute animate-pulse"
                    />
                    <HeroIcon className="relative z-10 w-28 h-28 drop-shadow-[0_22px_34px_rgba(9,15,46,0.28)] animate-float-slow" />
                    <div className="relative z-10 mt-6 rounded-2xl bg-white/95 border border-white px-4 py-2.5 text-center shadow-sm">
                      <div className="text-xs font-extrabold text-[#090F2E]">{stage.shortTitle}</div>
                      <div className="text-[11px] font-medium text-slate-500">
                        Step {stage.step} in One SEO Workspace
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


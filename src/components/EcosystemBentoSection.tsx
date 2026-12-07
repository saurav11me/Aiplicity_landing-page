import React, { useRef, useState } from 'react';
import { AnimatePresence, motion, MotionValue, useScroll, useTransform } from 'motion/react';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import {
  GlossyAnalyticsPulseIcon,
  GlossyBoltOrbIcon,
  GlossyCodeTerminalIcon,
  GlossyGrowthOrbIcon,
  GlossyRocketEngineIcon,
  GlossyShieldBadgeIcon,
  GlossyVaultLockIcon,
  GlossyWorkflowIcon,
} from './Brand3DIcons';

interface EcosystemBentoSectionProps {
  onOpenLeadModal: (prefillService?: string) => void;
}

type BentoMode = 'webapps' | 'seo' | 'reachit';

interface BentoModeConfig {
  label: string;
  eyebrow: string;
  headline: string;
  metric: string;
  metricLabel: string;
  note: string;
  IconComponent: React.FC<{ className?: string }>;
  deliverables: { title: string; meta: string }[];
}

const BENTO_MODES: Record<BentoMode, BentoModeConfig> = {
  webapps: {
    label: 'Web Apps',
    eyebrow: 'Full-Stack Studio',
    headline: 'Next-gen React & Cloud MVPs',
    metric: '14 Days',
    metricLabel: 'Average Launch',
    note: 'Clean TypeScript architecture built for speed, SEO, and conversion.',
    IconComponent: GlossyCodeTerminalIcon,
    deliverables: [
      { title: 'UI/UX & Brand System', meta: 'Day 3' },
      { title: 'Web, Android & iOS Build', meta: 'Day 14' },
      { title: 'Cloud Launch & 100% Source IP', meta: 'Owned' },
    ],
  },
  seo: {
    label: 'SEO',
    eyebrow: 'Programmatic Search',
    headline: 'Automated Organic Dominance',
    metric: 'Schema + CWV',
    metricLabel: 'Organic Traffic',
    note: 'Automated technical schema, cluster pages, and live rank tracking.',
    IconComponent: GlossyGrowthOrbIcon,
    deliverables: [
      { title: 'Technical Audit & Core Vitals', meta: '99/100' },
      { title: 'Programmatic Cluster Pages', meta: '120+ Live' },
      { title: 'Weekly Rank & Lead Attribution', meta: 'Auto' },
    ],
  },
  reachit: {
    label: 'ReachIt',
    eyebrow: 'Outbound & CRM Sync',
    headline: 'Managed Pipelines & AI Follow-Up',
    metric: '42%',
    metricLabel: 'Reply Velocity',
    note: 'WhatsApp, email, and CRM sequences monitored for your sales team.',
    IconComponent: GlossyWorkflowIcon,
    deliverables: [
      { title: 'Instant Lead Capture & Scoring', meta: '< 12 sec' },
      { title: 'WhatsApp + Email Sequences', meta: '24/7 Active' },
      { title: 'Booked Calls in Aiplicity CRM', meta: '34 hrs/wk' },
    ],
  },
};

const DASHBOARD_BARS = [
  { label: 'W1', pct: 34 },
  { label: 'W2', pct: 46 },
  { label: 'W3', pct: 42 },
  { label: 'W4', pct: 64 },
  { label: 'W5', pct: 58 },
  { label: 'W6', pct: 78 },
  { label: 'W7', pct: 72 },
  { label: 'Now', pct: 96 },
];

const ONBOARDING_STEPS = [
  { day: 'Phase 01', title: 'Audit & Blueprint' },
  { day: 'Phase 02', title: 'Build & CRM Sync' },
  { day: 'Phase 03', title: 'Managed Launch' },
];

interface NarrativeToken {
  text: string;
}

const PRE_ACCENT_WORDS: NarrativeToken[] = [
  { text: 'Aiplicity' },
  { text: 'unites' },
];

const ACCENT_WORDS: NarrativeToken[] = [
  { text: 'custom' },
  { text: 'software' },
  { text: 'engineering' },
];

const POST_ACCENT_WORDS: NarrativeToken[] = [
  { text: 'with' },
  { text: 'automated' },
  { text: 'SEO,' },
  { text: 'unified' },
  { text: 'CRM' },
  { text: 'pipelines,' },
  { text: 'AI' },
  { text: 'workflows,' },
  { text: 'and' },
  { text: 'digital' },
  { text: 'marketing—' },
  { text: 'helping' },
  { text: 'teams' },
  { text: 'launch' },
  { text: 'and' },
  { text: 'scale' },
  { text: 'without' },
  { text: 'hiring' },
  { text: 'five' },
  { text: 'separate' },
  { text: 'agencies.' },
];

const TOTAL_NARRATIVE_WORDS =
  PRE_ACCENT_WORDS.length + ACCENT_WORDS.length + POST_ACCENT_WORDS.length;

function getWordWindow(index: number): [number, number] {
  const start = 0.04 + (index / TOTAL_NARRATIVE_WORDS) * 0.72;
  const end = Math.min(0.86, start + 0.12);
  return [start, end];
}

interface ScrollWordProps {
  text: string;
  progress: MotionValue<number>;
  index: number;
  isAccent?: boolean;
  isLastInGroup?: boolean;
}

const ScrollRevealWord: React.FC<ScrollWordProps> = ({
  text,
  progress,
  index,
  isAccent = false,
  isLastInGroup = false,
}) => {
  const [start, end] = getWordWindow(index);
  // Explicit 0 and 1 boundary keyframes prevent Chrome WAAPI ScrollTimeline from resetting at progress=1
  const opacity = useTransform(progress, [0, start, end, 1], [0.16, 0.16, 1, 1]);
  const y = useTransform(progress, [0, start, end, 1], [4, 4, 0, 0]);

  return (
    <motion.span
      style={{ opacity, y }}
      className={`inline-block will-change-[opacity,transform] ${
        isLastInGroup ? '' : 'mr-[0.26em]'
      } ${isAccent ? 'text-[#0066FF]' : 'text-[#090F2E]'}`}
    >
      {text}
    </motion.span>
  );
};

export const EcosystemBentoSection: React.FC<EcosystemBentoSectionProps> = ({
  onOpenLeadModal,
}) => {
  const [activeMode, setActiveMode] = useState<BentoMode>('webapps');
  const currentMode = BENTO_MODES[activeMode];
  const ActiveModeIcon = currentMode.IconComponent;

  // Dedicated sticky scroll track so word-by-word illumination scrubs smoothly both down & up
  const narrativeTrackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: narrativeProgress } = useScroll({
    target: narrativeTrackRef,
    offset: ['start start', 'end end'],
  });

  // Always include 0 and 1 endpoints so ScrollTimeline clamps cleanly at full contrast
  const headerOpacity = useTransform(narrativeProgress, [0, 0.12, 1], [0.7, 1, 1]);
  const headerY = useTransform(narrativeProgress, [0, 0.14, 1], [12, 0, 0]);
  const logoOpacity = useTransform(narrativeProgress, [0, 0.1, 1], [0.6, 1, 1]);
  const accentPillBgOpacity = useTransform(narrativeProgress, [0, 0.08, 0.24, 1], [0.22, 0.22, 1, 1]);

  // Pinned sequential one-by-one Bento choreography track (cards arrive 1 -> 2 -> 3 and organize into grid)
  const bentoStageRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: bentoStageProgress } = useScroll({
    target: bentoStageRef,
    offset: ['start start', 'end end'],
  });

  // Card 1 (Left Primary): arrives first (0.02 -> 0.34), locks at organized position through 1.0
  const card1Opacity = useTransform(bentoStageProgress, [0, 0.02, 0.28, 1], [0.2, 0.2, 1, 1]);
  const card1X = useTransform(bentoStageProgress, [0, 0.02, 0.34, 1], [-48, -48, 0, 0]);
  const card1Y = useTransform(bentoStageProgress, [0, 0.02, 0.34, 1], [68, 68, 0, 0]);
  const card1Scale = useTransform(bentoStageProgress, [0, 0.02, 0.34, 1], [0.94, 0.94, 1, 1]);
  const card1Rotate = useTransform(bentoStageProgress, [0, 0.02, 0.34, 1], [-1.6, -1.6, 0, 0]);

  // Card 2 (Top Right): arrives second (0.24 -> 0.56), locks into top-right slot through 1.0
  const card2Opacity = useTransform(bentoStageProgress, [0, 0.22, 0.5, 1], [0.06, 0.06, 1, 1]);
  const card2X = useTransform(bentoStageProgress, [0, 0.22, 0.56, 1], [58, 58, 0, 0]);
  const card2Y = useTransform(bentoStageProgress, [0, 0.22, 0.56, 1], [82, 82, 0, 0]);
  const card2Scale = useTransform(bentoStageProgress, [0, 0.22, 0.56, 1], [0.93, 0.93, 1, 1]);
  const card2Rotate = useTransform(bentoStageProgress, [0, 0.22, 0.56, 1], [1.8, 1.8, 0, 0]);

  // Card 3 (Bottom Right): arrives third (0.46 -> 0.78), organizes cleanly underneath Card 2 through 1.0
  const card3Opacity = useTransform(bentoStageProgress, [0, 0.44, 0.72, 1], [0.06, 0.06, 1, 1]);
  const card3X = useTransform(bentoStageProgress, [0, 0.44, 0.78, 1], [44, 44, 0, 0]);
  const card3Y = useTransform(bentoStageProgress, [0, 0.44, 0.78, 1], [104, 104, 0, 0]);
  const card3Scale = useTransform(bentoStageProgress, [0, 0.44, 0.78, 1], [0.93, 0.93, 1, 1]);
  const card3Rotate = useTransform(bentoStageProgress, [0, 0.44, 0.78, 1], [-1.4, -1.4, 0, 0]);

  // Tagline settles in once the 3-card Bento grid is organized (0.68 -> 0.88)
  const taglineOpacity = useTransform(bentoStageProgress, [0, 0.68, 0.88, 1], [0.12, 0.12, 1, 1]);
  const taglineY = useTransform(bentoStageProgress, [0, 0.68, 0.88, 1], [20, 20, 0, 0]);

  return (
    <section id="ecosystem" className="bg-white overflow-x-clip">
      {/* Pinned Word-by-Word Scroll Illumination Stage (matches KineticGuaranteeBand scrub feel) */}
      <div ref={narrativeTrackRef} className="relative min-h-[180vh]">
        <div className="sticky top-16 min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center px-4 sm:px-6 py-12">
          <div className="max-w-[1160px] w-full mx-auto">
            {/* Top Highlight Header */}
            <motion.div
              style={{ opacity: headerOpacity, y: headerY }}
              className="text-center max-w-3xl mx-auto"
            >
              <p className="text-xs sm:text-sm font-semibold text-slate-500 tracking-wide uppercase">
                Your Full-Stack Software &amp; Growth Partner
              </p>
              <div className="mt-2.5 inline-block bg-gradient-to-r from-[#EEF4FF] via-[#F3EEFF] to-[#FFF1F5] px-6 py-2.5 rounded-2xl border border-[#DCE5FF]">
                <h2 className="text-[clamp(1.75rem,3.6vw,2.75rem)] font-extrabold tracking-tight bg-gradient-to-r from-[#007BFF] via-[#6D28D9] to-[#FF6B2C] bg-clip-text text-transparent">
                  Software Engineering &amp; Growth Agency
                </h2>
              </div>
            </motion.div>

            {/* Word-by-Word Scrubbed Narrative Manifesto */}
            <div className="mt-10 sm:mt-12 max-w-3xl mx-auto text-center sm:text-left">
              <motion.div style={{ opacity: logoOpacity }} className="inline-flex items-center mb-4">
                <img
                  src="/assets/aistudio/WhatsApp_Image_2026-11-21_at_11.44.12_AM_0b2cd4b2.jpeg"
                  alt="Aiplicity"
                  className="h-9 w-auto object-contain brightness-[1.06] contrast-[1.08] mix-blend-multiply"
                  referrerPolicy="no-referrer"
                />
              </motion.div>

              <p
                aria-label="Aiplicity unites custom software engineering with automated SEO, unified CRM pipelines, AI workflows, and digital marketing—helping teams launch and scale without hiring five separate agencies."
                className="font-display text-2xl sm:text-[2rem] font-bold leading-[1.46] tracking-tight"
              >
                {PRE_ACCENT_WORDS.map((word, i) => (
                  <ScrollRevealWord
                    key={`pre-${word.text}-${i}`}
                    text={word.text}
                    progress={narrativeProgress}
                    index={i}
                  />
                ))}

                {/* Unified highlight phrase with individual word-by-word illumination inside */}
                <span className="relative inline-block mr-[0.26em] px-2.5 py-0.5 rounded-xl align-baseline">
                  <motion.span
                    aria-hidden="true"
                    style={{ opacity: accentPillBgOpacity }}
                    className="pointer-events-none absolute inset-0 rounded-xl bg-[#EEF6FF]"
                  />
                  <span className="relative z-10">
                    {ACCENT_WORDS.map((word, i) => (
                      <ScrollRevealWord
                        key={`accent-${word.text}-${i}`}
                        text={word.text}
                        progress={narrativeProgress}
                        index={PRE_ACCENT_WORDS.length + i}
                        isAccent
                        isLastInGroup={i === ACCENT_WORDS.length - 1}
                      />
                    ))}
                  </span>
                </span>

                {POST_ACCENT_WORDS.map((word, i) => (
                  <ScrollRevealWord
                    key={`post-${word.text}-${i}`}
                    text={word.text}
                    progress={narrativeProgress}
                    index={PRE_ACCENT_WORDS.length + ACCENT_WORDS.length + i}
                    isLastInGroup={i === POST_ACCENT_WORDS.length - 1}
                  />
                ))}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Pinned One-by-One Scroll-Organized Asymmetric Bento Grid (matches SmartWay luminous studio craft) */}
      <div
        id="ecosystem-bento"
        ref={bentoStageRef}
        className="relative lg:min-h-[215vh] pb-16 lg:pb-0"
      >
        <div className="lg:sticky lg:top-16 lg:min-h-[calc(100vh-4rem)] flex flex-col justify-center py-8 lg:py-10">
          <div className="max-w-[1180px] w-full mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* CARD 01 (Primary Left): AI-Powered Growth Engine */}
              <motion.article
                style={{
                  opacity: card1Opacity,
                  x: card1X,
                  y: card1Y,
                  scale: card1Scale,
                  rotate: card1Rotate,
                }}
                className="max-lg:!opacity-100 max-lg:!transform-none lg:col-span-7 relative overflow-hidden rounded-[28px] border border-[#EADCF8] bg-[radial-gradient(circle_at_16%_14%,#FFF0F6_0%,#F4EEFF_52%,#EAF2FF_100%)] p-6 sm:p-7 shadow-[0_20px_54px_-22px_rgba(9,15,46,0.14)] flex flex-col justify-between will-change-transform"
              >
                {/* Soft ambient studio glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-16 -right-14 w-56 h-56 rounded-full bg-gradient-to-br from-[#0066FF]/14 via-[#6D28D9]/12 to-[#FF6B2C]/14 blur-3xl"
                />

                <div className="relative z-10">
                  {/* Card Header with Sculpted 3D Icon */}
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5 min-w-0">
                      <GlossyRocketEngineIcon className="w-12 h-12 shrink-0 drop-shadow-[0_10px_18px_rgba(91,61,245,0.28)]" />
                      <div className="min-w-0">
                        <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#090F2E] tracking-tight leading-tight">
                          AI-Powered Growth Engine
                        </h3>
                        <p className="mt-0.5 text-xs sm:text-sm text-slate-600">
                          Web builds, SEO, and outbound unified in one stack.
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onOpenLeadModal(currentMode.label)}
                      aria-label="Explore AI-Powered Growth Engine"
                      className="w-10 h-10 rounded-xl bg-white border border-[#E6DCF5] flex items-center justify-center text-[#090F2E] shadow-sm hover:bg-[#090F2E] hover:text-white hover:border-[#090F2E] transition-colors shrink-0 cursor-pointer"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Interactive Floating Studio Console */}
                  <div className="mt-5 rounded-[22px] bg-white/95 backdrop-blur-sm border border-white p-4 sm:p-5 shadow-[0_18px_40px_-16px_rgba(9,15,46,0.14)]">
                    {/* Module Switcher Header */}
                    <div className="flex items-center justify-between flex-wrap gap-3 pb-3.5 border-b border-slate-100">
                      <span className="text-xs font-semibold text-slate-500">
                        Select active module
                      </span>
                      <div
                        role="tablist"
                        aria-label="Select Aiplicity growth engine module"
                        className="inline-flex items-center gap-1 p-1 bg-[#F2F5FC] border border-[#E4EAF8] rounded-xl"
                      >
                        {(['webapps', 'seo', 'reachit'] as BentoMode[]).map((mode) => {
                          const isSelected = activeMode === mode;
                          return (
                            <button
                              key={mode}
                              type="button"
                              role="tab"
                              aria-selected={isSelected}
                              onClick={() => setActiveMode(mode)}
                              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                                isSelected
                                  ? 'bg-[#090F2E] text-white shadow-sm'
                                  : 'text-slate-600 hover:text-[#090F2E]'
                              }`}
                            >
                              {BENTO_MODES[mode].label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Dynamic Module Blueprint Stage */}
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeMode}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                        className="mt-4 space-y-3.5"
                      >
                        {/* Dark Navy Studio Core Strip (echoing HeroStudioShowcase & SmartWay) */}
                        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#090F2E] via-[#131F5A] to-[#2B1F6B] p-4 text-white">
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute -top-10 -right-10 w-32 h-32 rounded-full bg-gradient-to-br from-[#007BFF]/45 via-[#6D28D9]/35 to-[#FF6B2C]/35 blur-2xl"
                          />
                          <div className="relative flex items-center justify-between gap-4">
                            <div className="flex items-center gap-3.5 min-w-0">
                              <ActiveModeIcon className="w-11 h-11 shrink-0 drop-shadow-[0_8px_16px_rgba(0,0,0,0.35)]" />
                              <div className="min-w-0">
                                <div className="text-[11px] font-semibold text-blue-200">
                                  {currentMode.eyebrow}
                                </div>
                                <div className="text-base sm:text-lg font-extrabold tracking-tight leading-snug">
                                  {currentMode.headline}
                                </div>
                                <p className="text-xs text-slate-300 mt-0.5 line-clamp-1">
                                  {currentMode.note}
                                </p>
                              </div>
                            </div>

                            <div className="shrink-0 text-right pl-2 border-l border-white/15">
                              <div className="text-lg sm:text-xl font-extrabold font-mono-nums text-[#38BDF8] leading-none">
                                {currentMode.metric}
                              </div>
                              <div className="text-[10px] font-medium text-blue-200 mt-1 whitespace-nowrap">
                                {currentMode.metricLabel}
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* 3 Crisp Deliverable Rows */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                          {currentMode.deliverables.map((item) => (
                            <div
                              key={item.title}
                              className="rounded-xl bg-[#F8FAFF] border border-[#E7EEFA] px-3 py-2.5 flex flex-col justify-between gap-1.5"
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="w-4 h-4 rounded-md bg-[#E8F1FF] text-[#0066FF] flex items-center justify-center shrink-0">
                                  <Check className="w-2.5 h-2.5 stroke-[3]" />
                                </span>
                                <span className="text-[11px] font-extrabold font-mono-nums text-[#0066FF]">
                                  {item.meta}
                                </span>
                              </div>
                              <div className="text-xs font-bold text-[#090F2E] leading-snug">
                                {item.title}
                              </div>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>

                {/* Clean Card Footer */}
                <div className="relative z-10 mt-5 pt-1 flex items-center justify-between gap-3 flex-wrap">
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
                    <GlossyBoltOrbIcon className="w-5 h-5 shrink-0" />
                    <span>Custom Code · Automated SEO · Unified CRM</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenLeadModal(currentMode.label)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0066FF] hover:text-[#5B3DF5] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Scope this stack</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.article>

              {/* RIGHT COLUMN: Two Stacked Luminous Studio Cards Entering 2 -> 3 */}
              <div className="lg:col-span-5 flex flex-col gap-6">
                {/* CARD 02 (Top Right): Real-Time Growth Dashboard */}
                <motion.article
                  style={{
                    opacity: card2Opacity,
                    x: card2X,
                    y: card2Y,
                    scale: card2Scale,
                    rotate: card2Rotate,
                  }}
                  className="max-lg:!opacity-100 max-lg:!transform-none flex-1 relative overflow-hidden rounded-[28px] border border-[#CBEFE2] bg-[radial-gradient(circle_at_84%_14%,#DCFCE7_0%,#EAFDF8_54%,#EBF5FF_100%)] p-6 shadow-[0_20px_54px_-22px_rgba(9,15,46,0.12)] flex flex-col justify-between will-change-transform"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <GlossyAnalyticsPulseIcon className="w-11 h-11 shrink-0 drop-shadow-[0_10px_18px_rgba(5,150,105,0.28)]" />
                      <div className="min-w-0">
                        <div className="text-[11px] font-bold text-[#047857]">
                          Live Attribution
                        </div>
                        <h3 className="font-display text-lg sm:text-xl font-extrabold text-[#090F2E] tracking-tight leading-snug">
                          Real-Time Growth Dashboard
                        </h3>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="text-base sm:text-lg font-extrabold text-[#047857] leading-none">
                        Live
                      </div>
                      <div className="text-[10px] font-semibold text-slate-500 mt-0.5">
                        CRM Sync
                      </div>
                    </div>
                  </div>

                  {/* Crisp White Telemetry Chart Surface */}
                  <div className="mt-4 rounded-2xl bg-white/95 backdrop-blur-sm border border-white p-4 shadow-[0_14px_32px_-14px_rgba(9,15,46,0.12)]">
                    <div className="flex items-center justify-between text-[11px] font-medium text-slate-500 mb-3">
                      <span>Rankings, ad clicks &amp; CRM deals</span>
                      <span className="font-bold text-[#090F2E]">
                        Full-Funnel
                      </span>
                    </div>

                    <div className="relative h-20 flex items-end gap-2 pt-2">
                      {/* Subtle baseline gridlines */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-2 bottom-5 flex flex-col justify-between"
                      >
                        <div className="border-t border-dashed border-slate-100" />
                        <div className="border-t border-dashed border-slate-100" />
                      </div>

                      {DASHBOARD_BARS.map((bar, i) => {
                        const isLatest = i === DASHBOARD_BARS.length - 1;
                        return (
                          <div
                            key={bar.label}
                            className="relative z-10 flex-1 h-full flex flex-col items-center justify-end gap-1"
                          >
                            <div
                              className={`w-full rounded-t-lg transition-all duration-300 ${
                                isLatest
                                  ? 'bg-gradient-to-t from-[#059669] via-[#10B981] to-[#38BDF8] shadow-[0_6px_14px_rgba(16,185,129,0.35)]'
                                  : 'bg-gradient-to-t from-[#10B981]/75 to-[#34D399]/90'
                              }`}
                              style={{ height: `${bar.pct}%` }}
                            />
                            <span className="text-[9px] font-mono-nums font-semibold text-slate-400">
                              {bar.label}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </motion.article>

                {/* CARD 03 (Bottom Right): Guided Managed Onboarding */}
                <motion.article
                  style={{
                    opacity: card3Opacity,
                    x: card3X,
                    y: card3Y,
                    scale: card3Scale,
                    rotate: card3Rotate,
                  }}
                  className="max-lg:!opacity-100 max-lg:!transform-none flex-1 relative overflow-hidden rounded-[28px] border border-[#D4E3FF] bg-[radial-gradient(circle_at_82%_18%,#E0ECFF_0%,#EDF1FF_54%,#F4EDFF_100%)] p-6 shadow-[0_20px_54px_-22px_rgba(9,15,46,0.12)] flex flex-col justify-between will-change-transform"
                >
                  <div className="flex items-start gap-3">
                    <GlossyVaultLockIcon className="w-11 h-11 shrink-0 drop-shadow-[0_10px_18px_rgba(0,102,255,0.28)]" />
                    <div className="min-w-0">
                      <div className="text-[11px] font-bold text-[#1D4ED8]">
                        HTTPS &amp; Encrypted Launch
                      </div>
                      <h3 className="font-display text-lg sm:text-xl font-extrabold text-[#090F2E] tracking-tight leading-snug">
                        Guided Managed Onboarding
                      </h3>
                    </div>
                  </div>

                  {/* Floating Launch Timeline Strip */}
                  <div className="mt-4 rounded-2xl bg-white/95 backdrop-blur-sm border border-white p-3.5 shadow-[0_14px_32px_-14px_rgba(9,15,46,0.12)]">
                    <div className="grid grid-cols-3 gap-2">
                      {ONBOARDING_STEPS.map((step) => (
                        <div
                          key={step.day}
                          className="rounded-xl bg-[#F5F8FF] border border-[#E3ECFF] px-2.5 py-2"
                        >
                          <div className="text-[10px] font-extrabold font-mono-nums text-[#0066FF]">
                            {step.day}
                          </div>
                          <div className="mt-0.5 text-[11px] font-bold text-[#090F2E] leading-tight">
                            {step.title}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between gap-2 text-[11px] font-semibold text-slate-600">
                      <span className="inline-flex items-center gap-1.5 text-[#1E40AF]">
                        <GlossyShieldBadgeIcon className="w-4 h-4 shrink-0" />
                        <span>End-to-end encrypted · 24/7 support</span>
                      </span>
                      <span className="font-mono-nums font-bold text-[#090F2E] shrink-0">
                        Zero downtime
                      </span>
                    </div>
                  </div>
                </motion.article>
              </div>
            </div>

            {/* Settling Value Tagline Below Organized Bento Grid */}
            <motion.div
              style={{ opacity: taglineOpacity, y: taglineY }}
              className="max-lg:!opacity-100 max-lg:!transform-none mt-10 lg:mt-12 text-center"
            >
              <p className="font-display text-[clamp(1.6rem,3.2vw,2.5rem)] font-extrabold tracking-tight text-[#090F2E]">
                Your entire web &amp; marketing team for{' '}
                <span className="aiplicity-gradient-text">90% less.</span>
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};


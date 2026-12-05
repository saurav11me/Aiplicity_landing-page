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
  GlossyBotVisorIcon,
  GlossyCodeTerminalIcon,
  GlossyCreatorCollabIcon,
  GlossyReelsPlayIcon,
  GlossyRocketEngineIcon,
  GlossySaaSModuleIcon,
  GlossyShieldBadgeIcon,
  GlossyWorkflowIcon,
} from './Brand3DIcons';
import { SCRNR_LIFECYCLE_STAGES } from '../data/scrnrProductData';

type BentoMode = 'coding' | 'sql' | 'ai';

const BENTO_DATA: Record<
  BentoMode,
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
  coding: {
    label: 'Coding (5 Langs)',
    eyebrow: 'Java · Python · JS · C++ · C',
    headline: 'Browser IDE & Partial Test Scoring',
    metric: '5 Runners',
    metricLabel: 'Hidden Cases Masked',
    note: 'Run sample cases, custom input & inspect code submissions directly in scorecards.',
    Icon: GlossyCodeTerminalIcon,
    bullets: [
      { title: 'Sample & Hidden Test Suites', tag: 'Partial Marks' },
      { title: 'Runtime & Compiler Diagnostics', tag: 'Multi-Submit' },
      { title: 'Full Submitted Code Diff Inspection', tag: 'Reviewer View' },
    ],
  },
  sql: {
    label: 'SQL Sandbox',
    eyebrow: 'Dataset & Table Schemas',
    headline: 'Live Browser SQL Query Evaluation',
    metric: 'Schema Match',
    metricLabel: 'Expected vs Actual',
    note: 'Inspect table structures, write SQL queries & verify row outputs automatically.',
    Icon: GlossySaaSModuleIcon,
    bullets: [
      { title: 'Pre-Configured Tables & Schemas', tag: 'Live Preview' },
      { title: 'Output Compared vs Expected Result', tag: 'Auto Verdict' },
      { title: 'Submitted Query Review in Scorecard', tag: 'Full Audit' },
    ],
  },
  ai: {
    label: 'Bank & AI Studio',
    eyebrow: '15 Question Types & Prompt Chat',
    headline: 'Nested Folders + AI Drafting Studio',
    metric: '15 Formats',
    metricLabel: 'Org Folder Sharing',
    note: 'Draft & refine questions in AI Studio chat, then save straight to folders or tests.',
    Icon: GlossyBotVisorIcon,
    bullets: [
      { title: 'Passage & Scenario Question Sets', tag: 'Stem Images' },
      { title: 'Listening, Reading, Writing & Speaking', tag: 'Comm Suite' },
      { title: 'Bulk Import + Draft Pre-Publish Checks', tag: 'Version Control' },
    ],
  },
};

const PRE_WORDS = ['Scrnr', 'brings', '15', 'assessment', 'formats,'];
const ACCENT_WORDS = ['coding,', 'SQL', '&', 'campus', 'drives'];
const POST_WORDS = [
  'into',
  'one',
  'workspace—combining',
  'section',
  'timers,',
  'AI',
  'Studio',
  'drafting,',
  'TPO/HOD',
  'mixed',
  'rosters,',
  'integrity',
  'timelines,',
  'and',
  'ATS/SSO',
  'webhooks.',
];
const TOTAL_WORDS = PRE_WORDS.length + ACCENT_WORDS.length + POST_WORDS.length;

const ScrollWord: React.FC<{
  text: string;
  progress: MotionValue<number>;
  index: number;
  isAccent?: boolean;
}> = ({ text, progress, index, isAccent }) => {
  const start = 0.04 + (index / TOTAL_WORDS) * 0.72;
  const end = Math.min(0.88, start + 0.12);
  const opacity = useTransform(progress, [0, start, end, 1], [0.16, 0.16, 1, 1]);
  const y = useTransform(progress, [0, start, end, 1], [4, 4, 0, 0]);

  return (
    <motion.span
      style={{ opacity, y }}
      className={`inline-block mr-[0.26em] max-lg:!opacity-100 max-lg:!transform-none will-change-[opacity,transform] ${
        isAccent ? 'text-[#0284C7]' : 'text-[#090F2E]'
      }`}
    >
      {text}
    </motion.span>
  );
};

export const ScrnrNarrativeAndBentoSection: React.FC<{
  onScrollToDemo: () => void;
}> = ({ onScrollToDemo }) => {
  const [mode, setMode] = useState<BentoMode>('coding');
  const current = BENTO_DATA[mode];
  const CurrentIcon = current.Icon;

  const narrativeRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: narrativeProgress } = useScroll({
    target: narrativeRef,
    offset: ['start start', 'end end'],
  });
  const headerOpacity = useTransform(narrativeProgress, [0, 0.12, 1], [0.7, 1, 1]);
  const accentBgOpacity = useTransform(narrativeProgress, [0, 0.08, 0.25, 1], [0.25, 0.25, 1, 1]);

  const bentoRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: bentoProgress } = useScroll({
    target: bentoRef,
    offset: ['start start', 'end end'],
  });

  const c1Opacity = useTransform(bentoProgress, [0, 0.01, 0.18, 1], [0.55, 0.55, 1, 1]);
  const c1X = useTransform(bentoProgress, [0, 0.01, 0.24, 1], [-36, -36, 0, 0]);
  const c1Y = useTransform(bentoProgress, [0, 0.01, 0.24, 1], [44, 44, 0, 0]);
  const c1Rotate = useTransform(bentoProgress, [0, 0.01, 0.24, 1], [-1.2, -1.2, 0, 0]);

  const c2Opacity = useTransform(bentoProgress, [0, 0.14, 0.36, 1], [0.35, 0.35, 1, 1]);
  const c2X = useTransform(bentoProgress, [0, 0.14, 0.42, 1], [44, 44, 0, 0]);
  const c2Y = useTransform(bentoProgress, [0, 0.14, 0.42, 1], [60, 60, 0, 0]);
  const c2Rotate = useTransform(bentoProgress, [0, 0.14, 0.42, 1], [1.4, 1.4, 0, 0]);

  const c3Opacity = useTransform(bentoProgress, [0, 0.28, 0.54, 1], [0.3, 0.3, 1, 1]);
  const c3X = useTransform(bentoProgress, [0, 0.28, 0.58, 1], [36, 36, 0, 0]);
  const c3Y = useTransform(bentoProgress, [0, 0.28, 0.58, 1], [72, 72, 0, 0]);
  const c3Rotate = useTransform(bentoProgress, [0, 0.28, 0.58, 1], [-1, -1, 0, 0]);

  return (
    <section className="bg-white overflow-x-clip">
      {/* Desktop Sticky Word Reveal; Clean Natural Flow on Mobile/Tablet */}
      <div ref={narrativeRef} className="relative py-12 lg:py-0 lg:min-h-[165vh]">
        <div className="lg:sticky lg:top-16 lg:min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center px-4 sm:px-6 lg:py-12">
          <div className="max-w-[1120px] w-full mx-auto">
            <motion.div style={{ opacity: headerOpacity }} className="text-center max-w-3xl mx-auto">
              <p className="text-xs sm:text-sm font-semibold text-slate-500 uppercase tracking-wide">
                End-to-End Technical &amp; Campus Testing Engine
              </p>
              <div className="mt-2.5 inline-block bg-gradient-to-r from-[#E0F2FE] via-[#EEF5FF] to-[#F3E8FF] px-6 py-2.5 rounded-2xl border border-[#BAE6FD]">
                <h2 className="text-[clamp(1.6rem,3.4vw,2.6rem)] font-extrabold bg-gradient-to-r from-[#0284C7] via-[#0066FF] to-[#6D28D9] bg-clip-text text-transparent">
                  Author · Proctor · Grade · Hire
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
      <div id="scrnr-bento" ref={bentoRef} className="relative lg:min-h-[205vh] pb-16 lg:pb-0">
        <div className="lg:sticky lg:top-16 lg:min-h-[calc(100vh-4rem)] flex flex-col justify-center py-8 lg:py-10">
          <div className="max-w-[1200px] w-full mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* CARD 01 (Primary Left) */}
              <motion.article
                style={{ opacity: c1Opacity, x: c1X, y: c1Y, rotate: c1Rotate }}
                className="max-lg:!opacity-100 max-lg:!transform-none lg:col-span-7 relative overflow-hidden rounded-[28px] border border-[#CFEFE4] bg-[radial-gradient(circle_at_16%_14%,#E0F2FE_0%,#EFF6FF_55%,#F3E8FF_100%)] p-6 sm:p-7 shadow-[0_20px_54px_-22px_rgba(9,15,46,0.14)] flex flex-col justify-between will-change-transform"
              >
                <div className="space-y-5">
                  <div className="flex items-start gap-3.5">
                    <GlossyRocketEngineIcon className="w-12 h-12 shrink-0 drop-shadow-md" />
                    <div>
                      <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#090F2E]">
                        Execution &amp; Authoring Core
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                        Switch across Coding IDE, SQL Sandbox &amp; AI Question Bank below.
                      </p>
                    </div>
                  </div>

                  <div className="rounded-[22px] bg-white/95 border border-white p-4 sm:p-5 shadow-md space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
                      <span className="text-xs font-bold text-slate-500">Select Capability</span>
                      <div className="inline-flex flex-wrap gap-1 p-1 rounded-xl bg-[#F2F5FC] border border-[#E4EAF8]">
                        {(['coding', 'sql', 'ai'] as BentoMode[]).map((m) => (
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
                            {BENTO_DATA[m].label}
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
                        <div className="rounded-2xl bg-gradient-to-br from-[#090F2E] via-[#0E2954] to-[#1D356A] p-4 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3">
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

              {/* RIGHT STACKED COLUMN */}
              <div className="lg:col-span-5 flex flex-col gap-6">
                {/* CARD 02: College TPO & HOD */}
                <motion.article
                  style={{ opacity: c2Opacity, x: c2X, y: c2Y, rotate: c2Rotate }}
                  className="max-lg:!opacity-100 max-lg:!transform-none rounded-[28px] bg-[#090F2E] text-white border border-[#223069] p-6 shadow-[0_24px_60px_-20px_rgba(9,15,46,0.45)] will-change-transform"
                >
                  <div className="flex items-center gap-3">
                    <GlossyCreatorCollabIcon className="w-11 h-11 shrink-0" />
                    <div>
                      <div className="text-[11px] font-bold text-[#38BDF8]">Campus Recruitment Ops</div>
                      <h3 className="text-lg font-extrabold">College TPO &amp; HOD Workspace</h3>
                    </div>
                  </div>
                  <p className="mt-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Single-group or mixed CSV/Excel uploads across branches &amp; years (Civil Y1–Y4,
                    Mech Y1–Y4, CSE AI/ML &amp; Data Science), duplicate preview, HOD test approval
                    queues &amp; drive delegation.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5 text-[11px] font-bold">
                    {['Name · Email · Roll #', 'TPO Approval Flow', 'Drive Delegation'].map((t) => (
                      <span key={t} className="px-2.5 py-1 rounded-lg bg-white/10 border border-white/15 text-sky-200">
                        {t}
                      </span>
                    ))}
                  </div>
                </motion.article>

                {/* CARD 03: Proctoring + SSO/ATS */}
                <motion.article
                  style={{ opacity: c3Opacity, x: c3X, y: c3Y, rotate: c3Rotate }}
                  className="max-lg:!opacity-100 max-lg:!transform-none flex-1 rounded-[28px] border border-[#CFEFE4] bg-[radial-gradient(circle_at_80%_20%,#DCFCE7_0%,#E6F7FF_56%,#F2EEFF_100%)] p-6 shadow-[0_20px_54px_-22px_rgba(9,15,46,0.12)] flex flex-col justify-between will-change-transform"
                >
                  <div className="flex items-center gap-3">
                    <GlossyShieldBadgeIcon className="w-11 h-11 shrink-0" />
                    <div>
                      <div className="text-[11px] font-bold text-emerald-700">
                        Proctoring · Scorecards · Integrations
                      </div>
                      <h3 className="text-lg font-extrabold text-[#090F2E]">
                        Integrity Review + Google/SAML/ATS
                      </h3>
                    </div>
                  </div>
                  <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Camera, face/phone/audio signals &amp; fullscreen policies logged independently of
                    test scores—paired with PDF scorecards, CSV export, Google Workspace SSO, SAML &amp;
                    ATS webhook test endpoints.
                  </p>
                  <button
                    type="button"
                    onClick={onScrollToDemo}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-extrabold text-[#0284C7] hover:text-[#0066FF] cursor-pointer self-start"
                  >
                    <span>Schedule a live Scrnr demo</span>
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

const LIFECYCLE_3D_ICONS = [
  GlossyWorkflowIcon,
  GlossyBotVisorIcon,
  GlossyCodeTerminalIcon,
  GlossyCreatorCollabIcon,
  GlossyReelsPlayIcon,
  GlossyAnalyticsPulseIcon,
];

const LIFECYCLE_BG_STAGE = [
  'border-[#BAE6FD] bg-[radial-gradient(circle_at_50%_42%,#FFFFFF_0%,#E0F2FE_50%,#F3E8FF_100%)]',
  'border-[#E5DCFA] bg-[radial-gradient(circle_at_50%_42%,#FFFFFF_0%,#F4EEFF_50%,#E0F2FE_100%)]',
  'border-[#DCE5FF] bg-[radial-gradient(circle_at_50%_42%,#FFFFFF_0%,#EEF4FF_50%,#ECFDF5_100%)]',
  'border-[#F6DDD6] bg-[radial-gradient(circle_at_50%_42%,#FFFFFF_0%,#FFF3E8_50%,#FCE7F3_100%)]',
  'border-[#CFEFE4] bg-[radial-gradient(circle_at_50%_42%,#FFFFFF_0%,#ECFDF5_50%,#E0F2FE_100%)]',
  'border-[#E5DCFA] bg-[radial-gradient(circle_at_50%_42%,#FFFFFF_0%,#EFEAFF_50%,#E0F2FE_100%)]',
];

export const ScrnrStickyLifecycleSection: React.FC<{
  onScrollToDemo: () => void;
}> = ({ onScrollToDemo }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const lockRef = useRef<number>(0);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (Date.now() < lockRef.current) return;
    if (typeof window !== 'undefined' && window.innerWidth >= 1024) {
      const clamped = Math.max(0, Math.min(0.999, latest));
      const idx = Math.floor(clamped * SCRNR_LIFECYCLE_STAGES.length);
      setActiveIndex((prev) => (prev === idx ? prev : idx));
    }
  });

  const handleSelect = (idx: number) => {
    lockRef.current = Date.now() + 700;
    setActiveIndex(idx);
    if (typeof window !== 'undefined' && window.innerWidth >= 1024 && trackRef.current) {
      const rect = trackRef.current.getBoundingClientRect();
      const docTop = window.scrollY + rect.top;
      const dist = Math.max(1, trackRef.current.offsetHeight - window.innerHeight);
      window.scrollTo({
        top: docTop + dist * ((idx + 0.35) / SCRNR_LIFECYCLE_STAGES.length),
        behavior: 'smooth',
      });
    }
  };

  const stage = SCRNR_LIFECYCLE_STAGES[activeIndex];
  const HeroIcon = LIFECYCLE_3D_ICONS[activeIndex] || GlossySaaSModuleIcon;
  const stageBg = LIFECYCLE_BG_STAGE[activeIndex] || LIFECYCLE_BG_STAGE[0];

  return (
    <section
      ref={trackRef}
      id="scrnr-workflow"
      className="relative bg-white py-16 lg:py-0 lg:min-h-[260vh] overflow-x-clip border-b border-slate-200"
    >
      <div className="lg:sticky lg:top-16 lg:min-h-[calc(100vh-4rem)] flex flex-col justify-center py-8 lg:py-12">
        <div className="max-w-[1200px] w-full mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <p className="text-xs sm:text-sm font-bold text-[#0284C7] uppercase tracking-wide">
              6-Stage Assessment &amp; Campus Workflow
            </p>
            <h2
              className="mt-2 font-display text-[clamp(1.9rem,3.5vw,2.9rem)] font-extrabold text-[#090F2E] tracking-tight leading-[1.08]"
              style={{ textWrap: 'balance' }}
            >
              From Test Authoring to{' '}
              <span className="bg-gradient-to-r from-[#0284C7] via-[#0066FF] to-[#6D28D9] bg-clip-text text-transparent">
                Verified Scorecards
              </span>
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              Scroll or select any stage on the 3D dock to trace how Scrnr serves authors, colleges,
              candidates, and hiring panels.
            </p>
          </div>

          <div className="flex flex-col md:flex-row gap-5 items-stretch">
            <div className="flex md:flex-col items-center justify-between md:justify-start gap-1 sm:gap-2 overflow-x-auto bg-[#F8FAFF] border border-[#DCE5F8] rounded-[20px] sm:rounded-[24px] p-2 sm:p-2.5 shadow-sm shrink-0">
              {SCRNR_LIFECYCLE_STAGES.map((st, idx) => {
                const DockIcon = LIFECYCLE_3D_ICONS[idx] || GlossySaaSModuleIcon;
                const active = idx === activeIndex;
                return (
                  <button
                    key={st.step}
                    type="button"
                    onClick={() => handleSelect(idx)}
                    title={`${st.step} · ${st.title}`}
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
                aria-label="Next assessment stage"
                onClick={() => handleSelect((activeIndex + 1) % SCRNR_LIFECYCLE_STAGES.length)}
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
                        / 06 · {stage.subtitle}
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
                    onClick={onScrollToDemo}
                    className="inline-flex items-center gap-2 aiplicity-btn-primary text-white text-sm font-bold px-5 py-3 rounded-xl self-start cursor-pointer"
                  >
                    <span>See This Flow in Demo</span>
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
                        Verified Assessment Capability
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


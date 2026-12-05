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
import { CRM_WORKFLOW_STAGES } from '../data/crmProductData';

type BentoTabMode = 'admissions' | 'fees' | 'placements';

const BENTO_TAB_DATA: Record<
  BentoTabMode,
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
  admissions: {
    label: 'Admissions',
    eyebrow: 'Pipeline & Lead Drawer',
    headline: 'Every Enquiry Owned & Tracked',
    metric: 'Table · Kanban',
    metricLabel: 'Dual Pipeline Mode',
    note: 'Multi-course enquiries, counsellor follow-ups, call notes, timeline & recycle bin.',
    Icon: GlossyWorkflowIcon,
    bullets: [
      { title: 'Course, Source & Status Filters', tag: 'Instant Search' },
      { title: 'Drawer Notes, Timeline & Docs', tag: 'Full Context' },
      { title: 'Click-to-Chat & Admission Links', tag: 'One-Click' },
    ],
  },
  fees: {
    label: 'Students & Fees',
    eyebrow: 'Directory & Collection Ledger',
    headline: 'Balances, Dues & Batch Sync',
    metric: 'Paid · Pending',
    metricLabel: 'Zero-Paid Filters',
    note: 'Manual UPI/Bank/Cash collection logs, discount rules, receipts & dropout views.',
    Icon: GlossyAnalyticsPulseIcon,
    bullets: [
      { title: 'Student Profile + Batch & Trainer', tag: 'Unified Tab' },
      { title: 'Receipts, Discounts & Refunds', tag: 'CSV Export' },
      { title: 'Outstanding & Dropout Views', tag: 'Finance Ready' },
    ],
  },
  placements: {
    label: 'Placements',
    eyebrow: 'Employer & Opening Coordination',
    headline: 'Outreach to Interviews Organized',
    metric: 'HR · Openings',
    metricLabel: 'Candidate Tracking',
    note: 'Company/HR directories, cutoffs, salary ranges, interview rounds & job share links.',
    Icon: GlossyCreatorCollabIcon,
    bullets: [
      { title: 'Company Directory & HR Contacts', tag: 'MOU Fields' },
      { title: 'Openings: Cutoff, CTC & Skills', tag: 'Structured' },
      { title: 'Copy Job Link & Alumni Grid', tag: 'Trackable' },
    ],
  },
};

const PRE_WORDS = ['One', 'connected', 'institute', 'workspace', 'linking'];
const ACCENT_WORDS = ['admissions', 'to', 'placements'];
const POST_WORDS = [
  'with',
  'structured',
  'counsellor',
  'follow-ups,',
  'student',
  'fee',
  'ledgers,',
  'batch',
  'rosters,',
  'chapter',
  'videos,',
  'HR',
  'attendance,',
  'and',
  'role-based',
  'permissions.',
];
const ALL_WORD_COUNT = PRE_WORDS.length + ACCENT_WORDS.length + POST_WORDS.length;

const ScrollWord: React.FC<{
  text: string;
  progress: MotionValue<number>;
  index: number;
  isAccent?: boolean;
}> = ({ text, progress, index, isAccent }) => {
  const start = 0.04 + (index / ALL_WORD_COUNT) * 0.72;
  const end = Math.min(0.88, start + 0.12);
  const opacity = useTransform(progress, [0, start, end, 1], [0.16, 0.16, 1, 1]);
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

/** 1. Word-by-Word Scroll Narrative + Asymmetric 3-Card Bento Stage (Exact Homepage Match) */
export const CrmNarrativeAndBentoSection: React.FC<{
  onScrollToDemo: () => void;
}> = ({ onScrollToDemo }) => {
  const [bentoMode, setBentoMode] = useState<BentoTabMode>('admissions');
  const current = BENTO_TAB_DATA[bentoMode];
  const CurrentIcon = current.Icon;

  const narrativeRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: narrativeProgress } = useScroll({
    target: narrativeRef,
    offset: ['start start', 'end end'],
  });
  const headerOpacity = useTransform(narrativeProgress, [0, 0.12, 1], [0.7, 1, 1]);
  const accentBgOpacity = useTransform(narrativeProgress, [0, 0.08, 0.25, 1], [0.25, 0.25, 1, 1]);

  const bentoTrackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: bentoProgress } = useScroll({
    target: bentoTrackRef,
    offset: ['start start', 'end end'],
  });

  const c1Opacity = useTransform(bentoProgress, [0, 0.02, 0.28, 1], [0.22, 0.22, 1, 1]);
  const c1X = useTransform(bentoProgress, [0, 0.02, 0.34, 1], [-48, -48, 0, 0]);
  const c1Y = useTransform(bentoProgress, [0, 0.02, 0.34, 1], [66, 66, 0, 0]);
  const c1Rotate = useTransform(bentoProgress, [0, 0.02, 0.34, 1], [-1.5, -1.5, 0, 0]);

  const c2Opacity = useTransform(bentoProgress, [0, 0.22, 0.5, 1], [0.08, 0.08, 1, 1]);
  const c2X = useTransform(bentoProgress, [0, 0.22, 0.56, 1], [56, 56, 0, 0]);
  const c2Y = useTransform(bentoProgress, [0, 0.22, 0.56, 1], [80, 80, 0, 0]);
  const c2Rotate = useTransform(bentoProgress, [0, 0.22, 0.56, 1], [1.6, 1.6, 0, 0]);

  const c3Opacity = useTransform(bentoProgress, [0, 0.44, 0.72, 1], [0.08, 0.08, 1, 1]);
  const c3X = useTransform(bentoProgress, [0, 0.44, 0.78, 1], [44, 44, 0, 0]);
  const c3Y = useTransform(bentoProgress, [0, 0.44, 0.78, 1], [96, 96, 0, 0]);
  const c3Rotate = useTransform(bentoProgress, [0, 0.44, 0.78, 1], [-1.2, -1.2, 0, 0]);

  return (
    <section className="bg-white overflow-x-clip">
      {/* Pinned Word-by-Word Scroll Reveal (Desktop only sticky; crisp flow on mobile/tablet) */}
      <div ref={narrativeRef} className="relative py-12 lg:py-0 lg:min-h-[165vh]">
        <div className="lg:sticky lg:top-16 lg:min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center px-4 sm:px-6 lg:py-12">
          <div className="max-w-[1120px] w-full mx-auto">
            <motion.div style={{ opacity: headerOpacity }} className="text-center max-w-3xl mx-auto">
              <p className="text-xs sm:text-sm font-semibold text-slate-500 uppercase tracking-wide">
                Institute Management Platform Architecture
              </p>
              <div className="mt-2.5 inline-block bg-gradient-to-r from-[#EEF4FF] via-[#F3EEFF] to-[#FFF1F5] px-6 py-2.5 rounded-2xl border border-[#DCE5FF]">
                <h2 className="text-[clamp(1.65rem,3.4vw,2.6rem)] font-extrabold bg-gradient-to-r from-[#007BFF] via-[#6D28D9] to-[#FF6B2C] bg-clip-text text-transparent">
                  Admissions · Learning · Placements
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
                    className="pointer-events-none absolute inset-0 rounded-xl bg-[#EEF6FF]"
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

      {/* Pinned 3-Card Asymmetric Bento Choreography */}
      <div ref={bentoTrackRef} className="relative lg:min-h-[205vh] pb-16 lg:pb-0">
        <div className="lg:sticky lg:top-16 lg:min-h-[calc(100vh-4rem)] flex flex-col justify-center py-8 lg:py-10">
          <div className="max-w-[1200px] w-full mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* BENTO CARD 01 (Primary Left): Interactive Console Card */}
              <motion.article
                style={{ opacity: c1Opacity, x: c1X, y: c1Y, rotate: c1Rotate }}
                className="max-lg:!opacity-100 max-lg:!transform-none lg:col-span-7 relative overflow-hidden rounded-[28px] border border-[#EADCF8] bg-[radial-gradient(circle_at_16%_14%,#FFF0F6_0%,#F4EEFF_52%,#EAF2FF_100%)] p-6 sm:p-7 shadow-[0_20px_54px_-22px_rgba(9,15,46,0.14)] flex flex-col justify-between will-change-transform"
              >
                <div className="relative z-10 space-y-5">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <GlossyRocketEngineIcon className="w-12 h-12 shrink-0 drop-shadow-md" />
                      <div>
                        <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#090F2E]">
                          Connected Core Operations
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                          Inspect Admissions, Fee Ledger &amp; Placements together.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Interactive Module Box */}
                  <div className="rounded-[22px] bg-white/95 border border-white p-4 sm:p-5 shadow-md space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
                      <span className="text-xs font-bold text-slate-500">Inspect Workspace Pillar</span>
                      <div className="inline-flex gap-1 p-1 rounded-xl bg-[#F2F5FC] border border-[#E4EAF8]">
                        {(['admissions', 'fees', 'placements'] as BentoTabMode[]).map((m) => (
                          <button
                            key={m}
                            type="button"
                            onClick={() => setBentoMode(m)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                              bentoMode === m
                                ? 'bg-[#090F2E] text-white shadow-xs'
                                : 'text-slate-600 hover:text-[#090F2E]'
                            }`}
                          >
                            {BENTO_TAB_DATA[m].label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <AnimatePresence mode="wait">
                      <motion.div
                        key={bentoMode}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.16 }}
                        className="space-y-3.5"
                      >
                        <div className="rounded-2xl bg-gradient-to-br from-[#090F2E] via-[#131F5A] to-[#2B1F6B] p-4 text-white flex items-center justify-between gap-4">
                          <div className="flex items-center gap-3">
                            <CurrentIcon className="w-11 h-11 shrink-0" />
                            <div>
                              <div className="text-[11px] font-semibold text-blue-200">
                                {current.eyebrow}
                              </div>
                              <div className="text-base sm:text-lg font-extrabold">
                                {current.headline}
                              </div>
                              <p className="text-xs text-slate-300 mt-0.5 line-clamp-1">{current.note}</p>
                            </div>
                          </div>
                          <div className="text-right pl-3 border-l border-white/15 shrink-0">
                            <div className="text-sm sm:text-base font-extrabold text-[#38BDF8]">
                              {current.metric}
                            </div>
                            <div className="text-[10px] text-blue-200">{current.metricLabel}</div>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                          {current.bullets.map((b) => (
                            <div
                              key={b.title}
                              className="rounded-xl bg-[#F8FAFF] border border-[#E7EEFA] p-3 flex flex-col justify-between gap-1.5"
                            >
                              <div className="flex items-center justify-between">
                                <span className="w-4 h-4 rounded-md bg-[#E8F1FF] text-[#0066FF] flex items-center justify-center">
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

              {/* RIGHT STACKED COLUMN (Cards 2 & 3) */}
              <div className="lg:col-span-5 flex flex-col gap-6">
                {/* BENTO CARD 02 (Midnight Navy): Batches & LMS Engine */}
                <motion.article
                  style={{ opacity: c2Opacity, x: c2X, y: c2Y, rotate: c2Rotate }}
                  className="max-lg:!opacity-100 max-lg:!transform-none relative overflow-hidden rounded-[28px] bg-[#090F2E] text-white border border-[#223069] p-6 shadow-[0_24px_60px_-20px_rgba(9,15,46,0.45)] will-change-transform"
                >
                  {/* Card 02 Background Layer Glow stays contained; Header responsive */}
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <GlossySaaSModuleIcon className="w-11 h-11 shrink-0" />
                      <div>
                        <div className="text-[11px] font-bold text-[#38BDF8]">Batches, LMS &amp; Codes</div>
                        <h3 className="text-lg font-extrabold">Organized Learning Delivery</h3>
                      </div>
                    </div>
                  </div>
                  <p className="mt-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Schedules, venues, multi-trainer cohorts, chapter video URLs, 25 MB study docs
                    (PDF, DOCX, PPTX, XLSX, CSV), batch doubts &amp; shareable student codes.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5 text-[11px] font-bold">
                    {['Attendance Register', 'Chapter Videos', 'Batch Codes'].map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-lg bg-white/10 border border-white/15 text-sky-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.article>

                {/* BENTO CARD 03 (Mint/Sky Pastel): Supporting Team Governance */}
                <motion.article
                  style={{ opacity: c3Opacity, x: c3X, y: c3Y, rotate: c3Rotate }}
                  className="max-lg:!opacity-100 max-lg:!transform-none flex-1 relative overflow-hidden rounded-[28px] border border-[#CFEFE4] bg-[radial-gradient(circle_at_80%_20%,#ECFDF5_0%,#E6F7FF_56%,#F2EEFF_100%)] p-6 shadow-[0_20px_54px_-22px_rgba(9,15,46,0.12)] flex flex-col justify-between will-change-transform"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <GlossyShieldBadgeIcon className="w-11 h-11 shrink-0" />
                      <div>
                        <div className="text-[11px] font-bold text-emerald-700">
                          Supporting Governance Layer
                        </div>
                        <h3 className="text-lg font-extrabold text-[#090F2E]">
                          Team Chat, HR &amp; Permissions
                        </h3>
                      </div>
                    </div>
                  </div>
                  <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Keep your admissions, academic, and placement staff aligned with department
                    chat, leave/regularization approvals, goals, and custom institute logo branding.
                  </p>
                  <button
                    type="button"
                    onClick={onScrollToDemo}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-extrabold text-[#0066FF] hover:text-[#5B3DF5] cursor-pointer self-start"
                  >
                    <span>Book a guided institute walkthrough</span>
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

const STAGE_3D_ICONS = [
  GlossyCodeTerminalIcon,
  GlossyWorkflowIcon,
  GlossyAnalyticsPulseIcon,
  GlossyReelsPlayIcon,
  GlossyRocketEngineIcon,
];

const STAGE_RADIAL_BGS = [
  'border-[#DCE5FF] bg-[radial-gradient(circle_at_50%_42%,#FFFFFF_0%,#EEF4FF_48%,#F2ECFF_100%)]',
  'border-[#E5DCFA] bg-[radial-gradient(circle_at_50%_42%,#FFFFFF_0%,#F4EEFF_48%,#EAF1FF_100%)]',
  'border-[#CFEFE4] bg-[radial-gradient(circle_at_50%_42%,#FFFFFF_0%,#ECFDF5_48%,#E6F7FF_100%)]',
  'border-[#F6DCF0] bg-[radial-gradient(circle_at_50%_42%,#FFFFFF_0%,#FFF0F6_48%,#F2EAFF_100%)]',
  'border-[#F6DDD6] bg-[radial-gradient(circle_at_50%_42%,#FFFFFF_0%,#FFF3E8_48%,#FCE7F3_100%)]',
];

/** 2. Sticky Scroll-Driven 5-Stage Lifecycle Stepper (Exact Homepage ProcessScroller Match) */
export const CrmStickyLifecycleSection: React.FC<{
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
      const idx = Math.floor(clamped * CRM_WORKFLOW_STAGES.length);
      setActiveIndex((prev) => (prev === idx ? prev : idx));
    }
  });

  const handleSelectStage = (idx: number) => {
    lockRef.current = Date.now() + 700;
    setActiveIndex(idx);
    if (typeof window !== 'undefined' && window.innerWidth >= 1024 && trackRef.current) {
      const rect = trackRef.current.getBoundingClientRect();
      const docTop = window.scrollY + rect.top;
      const dist = Math.max(1, trackRef.current.offsetHeight - window.innerHeight);
      window.scrollTo({
        top: docTop + dist * ((idx + 0.35) / CRM_WORKFLOW_STAGES.length),
        behavior: 'smooth',
      });
    }
  };

  const stage = CRM_WORKFLOW_STAGES[activeIndex];
  const HeroIcon = STAGE_3D_ICONS[activeIndex] || GlossyWorkflowIcon;
  const stageBg = STAGE_RADIAL_BGS[activeIndex] || STAGE_RADIAL_BGS[0];

  return (
    <section
      ref={trackRef}
      id="workflow"
      className="relative bg-white py-16 lg:py-0 lg:min-h-[245vh] overflow-x-clip border-b border-slate-200"
    >
      <div className="lg:sticky lg:top-16 lg:min-h-[calc(100vh-4rem)] flex flex-col justify-center py-8 lg:py-12">
        <div className="max-w-[1200px] w-full mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <p className="text-xs sm:text-sm font-bold text-[#0066FF] uppercase tracking-wide">
              Enquiry → Learning → Placement Flow
            </p>
            <h2
              className="mt-2 font-display text-[clamp(1.9rem,3.5vw,2.9rem)] font-extrabold text-[#090F2E] tracking-tight leading-[1.08]"
              style={{ textWrap: 'balance' }}
            >
              Bring Every Stage of Institute Operations{' '}
              <span className="bg-gradient-to-r from-[#007BFF] via-[#6D28D9] to-[#FF6B2C] bg-clip-text text-transparent">
                Together
              </span>
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              Scroll or select any lifecycle step on the left dock to inspect how your team operates
              inside one shared platform.
            </p>
          </div>

          <div className="flex flex-col md:flex-row gap-5 items-stretch">
            {/* Glossy 3D Dock Rail */}
            <div className="flex md:flex-col items-center justify-between md:justify-start gap-2 overflow-x-auto bg-[#F8FAFF] border border-[#DCE5F8] rounded-[24px] p-2.5 shadow-sm shrink-0">
              {CRM_WORKFLOW_STAGES.map((st, idx) => {
                const DockIcon = STAGE_3D_ICONS[idx] || GlossyWorkflowIcon;
                const active = idx === activeIndex;
                return (
                  <button
                    key={st.step}
                    type="button"
                    onClick={() => handleSelectStage(idx)}
                    title={`${st.step} · ${st.title}`}
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all cursor-pointer border shrink-0 ${
                      active
                        ? 'bg-[#090F2E] border-[#1E2E70] shadow-lg scale-105'
                        : 'bg-white border-[#E4ECFA] hover:border-[#B6C8F4]'
                    }`}
                  >
                    <DockIcon className="w-8 h-8" />
                  </button>
                );
              })}

              <button
                type="button"
                aria-label="Next lifecycle stage"
                onClick={() => handleSelectStage((activeIndex + 1) % CRM_WORKFLOW_STAGES.length)}
                className="md:mt-auto w-12 h-12 rounded-2xl border border-[#DCE5F8] bg-white text-[#090F2E] hover:bg-[#090F2E] hover:text-white flex items-center justify-center shrink-0 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Active Stage Showcase Card */}
            <div className="flex-1 bg-white rounded-[32px] border border-[#DCE5F8] shadow-[0_24px_60px_-24px_rgba(9,15,46,0.14)] p-6 sm:p-8 lg:p-10">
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
                      <span className="text-5xl sm:text-6xl font-extrabold bg-gradient-to-r from-[#007BFF] via-[#6D28D9] to-[#FF6B2C] bg-clip-text text-transparent font-mono-nums leading-none">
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
                      {stage.modules.map((modName) => (
                        <div
                          key={modName}
                          className="flex items-center gap-2.5 rounded-xl bg-[#F8FAFF] border border-[#E7EEFA] px-3.5 py-2.5 text-sm font-semibold text-[#090F2E]"
                        >
                          <span className="w-5 h-5 rounded-md bg-[#E8F1FF] text-[#0066FF] flex items-center justify-center shrink-0">
                            <Check className="w-3 h-3 stroke-[3]" />
                          </span>
                          <span>{modName}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={onScrollToDemo}
                    className="inline-flex items-center gap-2 aiplicity-btn-primary text-white text-sm font-bold px-5 py-3 rounded-xl self-start cursor-pointer"
                  >
                    <span>See This Stage Live in Demo</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Right Sculpted 3D Radial Plinth */}
                <div className="lg:col-span-6 flex">
                  <div
                    className={`relative w-full rounded-[26px] border p-8 flex flex-col items-center justify-center min-h-[290px] overflow-hidden ${stageBg}`}
                  >
                    <div
                      aria-hidden="true"
                      className="w-48 h-48 rounded-full border border-[#0066FF]/15 absolute animate-pulse"
                    />
                    <div
                      aria-hidden="true"
                      className="w-68 h-68 rounded-full border border-[#6D28D9]/10 absolute"
                    />
                    <HeroIcon className="relative z-10 w-28 h-28 drop-shadow-[0_22px_34px_rgba(9,15,46,0.28)] animate-float-slow" />
                    <div className="relative z-10 mt-6 rounded-2xl bg-white/95 border border-white px-4 py-2.5 text-center shadow-sm">
                      <div className="text-xs font-extrabold text-[#090F2E]">{stage.title}</div>
                      <div className="text-[11px] font-medium text-slate-500">
                        Structured Operational Module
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

/** 3. Dark #070B24 Parallax Pillars Band covering Core Learning, Placements & Support Ops */
export const CrmDarkParallaxSection: React.FC<{
  onScrollToDemo: () => void;
}> = ({ onScrollToDemo }) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start end', 'end start'],
  });

  const yCol1 = useTransform(scrollYProgress, [0, 0.5, 1], [32, 0, -24]);
  const yCol2 = useTransform(scrollYProgress, [0, 0.5, 1], [60, 0, -40]);
  const yCol3 = useTransform(scrollYProgress, [0, 0.5, 1], [44, 0, -30]);

  const pillars = [
    {
      y: yCol1,
      Icon: GlossyWorkflowIcon,
      eyebrow: 'Admissions CRM',
      title: 'Give Every Enquiry a Clear Next Step',
      desc: 'Kanban, Card & Table pipeline with intent score signals, follow-up drawers (notes, timeline, documents, admission link), click-to-chat WhatsApp link & Recycle Bin protection.',
      tags: ['Course & Source Filters', 'Recycle Bin', 'Lead Drawer'],
    },
    {
      y: yCol2,
      Icon: GlossySaaSModuleIcon,
      eyebrow: 'Students, Fees & LMS',
      title: 'Ledgers, Batches & Chapter Resources',
      desc: 'Paid/Pending/Zero-Paid ledger, receipts & refunds alongside shift/venue scheduling, multi-trainer cohorts, chapter video URLs, 25 MB study resources, doubts & batch registration codes.',
      tags: ['Fee Ledger + Receipts', 'Chapter Videos', 'Batch Registration Codes'],
    },
    {
      y: yCol3,
      Icon: GlossyBotVisorIcon,
      eyebrow: 'Placements & Team Ops',
      title: 'Employers, HR & Internal Team Alignment',
      desc: 'Employer outreach-to-closure pipeline, openings (salary, cutoff, skills, rounds), HR contacts & alumni directory paired with department chat, staff attendance approvals & RBAC.',
      tags: ['Opening Cutoffs & CTC', 'Department Chat', 'Role Permissions'],
    },
  ];

  return (
    <section
      id="batches-and-placements"
      ref={trackRef}
      className="relative py-20 bg-[#070B24] text-white overflow-x-clip border-b border-white/10"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 left-1/2 -translate-x-1/2 w-[920px] h-[420px] rounded-full bg-gradient-to-tr from-[#0066FF]/20 via-[#6D28D9]/20 to-[#FF6B2C]/14 blur-3xl"
      />

      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3.5 py-1 text-xs font-bold text-[#38BDF8]">
              Deep Operational Pillars
            </span>
            <h2
              className="mt-3 font-display text-[clamp(1.9rem,3.4vw,2.9rem)] font-extrabold tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Built Around Real Institute Workflows—Without Exaggeration
            </h2>
          </div>
          <button
            type="button"
            onClick={onScrollToDemo}
            className="inline-flex items-center gap-2 bg-white text-[#090F2E] text-xs sm:text-sm font-bold px-5 py-3 rounded-xl cursor-pointer self-start lg:self-auto"
          >
            <span>Request Institute Walkthrough</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {pillars.map((pillar) => {
            const PIcon = pillar.Icon;
            return (
              <motion.div
                key={pillar.title}
                style={{ y: pillar.y }}
                className="max-lg:!transform-none rounded-[28px] bg-white/[0.06] backdrop-blur-xl border border-white/15 p-6 sm:p-7 flex flex-col justify-between shadow-2xl"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <PIcon className="w-12 h-12 drop-shadow-[0_12px_20px_rgba(0,102,255,0.35)]" />
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#38BDF8]">
                      {pillar.eyebrow}
                    </span>
                  </div>
                  <h3 className="mt-4 text-xl font-extrabold text-white tracking-tight">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">{pillar.desc}</p>
                </div>

                <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap gap-1.5">
                  {pillar.tags.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-lg bg-white/10 text-[11px] font-bold text-white"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};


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
  GlossyBotVisorIcon,
  GlossyCodeTerminalIcon,
  GlossyCreatorCollabIcon,
  GlossyRocketEngineIcon,
  GlossySaaSModuleIcon,
  GlossyShieldBadgeIcon,
  GlossySparkleGemIcon,
  GlossyWorkflowIcon,
} from './Brand3DIcons';
import { EDUVERB_METHOD_STAGES } from '../data/eduverbProductData';

type EduBentoMode = 'mentorship' | 'pathways' | 'outcomes';

const EDU_BENTO_DATA: Record<
  EduBentoMode,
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
  mentorship: {
    label: '1:1 Live Classes',
    eyebrow: 'Personalised Pacing · Flexible Slots',
    headline: 'Private 1:1 Mentorship Adapted to Every Learner',
    metric: '1:1 Live',
    metricLabel: 'Mentor-Guided Coding',
    note: 'Students actively think, design, code, debug & build hands-on instead of watching recordings.',
    Icon: GlossyCreatorCollabIcon,
    bullets: [
      { title: 'PDF Study Materials & Homework', tag: 'Included' },
      { title: 'Parent–Teacher Meet Every 10 Sessions', tag: 'Progress Check' },
      { title: 'Flexible Scheduling per Availability', tag: 'Adaptive' },
    ],
  },
  pathways: {
    label: '5 Pathways',
    eyebrow: 'Scratch to Python, MERN & AI Agents',
    headline: '13 Programmes Structured Into 5 Clear Tracks',
    metric: '13 Courses',
    metricLabel: '4 Tracks Provisional',
    note: 'Progress smoothly from Scratch & MIT App Inventor (Proposed) to Java, C++, MERN & AI Agents.',
    Icon: GlossyCodeTerminalIcon,
    bullets: [
      { title: 'Young Innovators & Core CS Paths', tag: 'Step-by-Step' },
      { title: 'Web Engineering & MERN Stack (120)', tag: 'Full Stack' },
      { title: 'AI, Data Science & AI Agent Dev', tag: 'Modern Tech' },
    ],
  },
  outcomes: {
    label: 'GitHub & Growth',
    eyebrow: 'Applicable Tracks · Future Guidance',
    headline: 'GitHub Portfolios & EduVerb Completion Certificates',
    metric: 'Cert + GitHub',
    metricLabel: 'Applicable Tracks',
    note: 'Learners receive GitHub repositories on applicable programmes plus certificate after requirements.',
    Icon: GlossySparkleGemIcon,
    bullets: [
      { title: 'GitHub Code Hosting (Applicable Tracks)', tag: 'Portfolio' },
      { title: 'EduVerb Completion Certificate', tag: 'Upon Completion' },
      { title: 'Future Learning Roadmap Guidance', tag: 'Parent Clarity' },
    ],
  },
};

const PRE_WORDS = ['Think,', 'Design,', 'Code,'];
const ACCENT_WORDS = ['Debug', '&', 'Build', 'in', '1:1'];
const POST_WORDS = [
  'mentorship—helping',
  'kids',
  'and',
  'young',
  'learners',
  'master',
  'logical',
  'thinking,',
  'assignments,',
  'GitHub',
  'repositories,',
  'and',
  'real',
  'coding',
  'projects',
  'with',
  'every-10-session',
  'parent',
  'reviews.',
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
        isAccent ? 'text-[#059669]' : 'text-[#090F2E]'
      }`}
    >
      {text}
    </motion.span>
  );
};

export const EduNarrativeAndBentoSection: React.FC<{
  onBookAssessment: () => void;
}> = ({ onBookAssessment }) => {
  const [mode, setMode] = useState<EduBentoMode>('mentorship');
  const current = EDU_BENTO_DATA[mode];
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
                Raising Thinkers · Building Creators
              </p>
              <div className="mt-2.5 inline-block bg-gradient-to-r from-[#ECFDF5] via-[#EEF5FF] to-[#F3E8FF] px-6 py-2.5 rounded-2xl border border-[#CFEFE4]">
                <h2 className="text-[clamp(1.6rem,3.4vw,2.6rem)] font-extrabold bg-gradient-to-r from-[#059669] via-[#0066FF] to-[#6D28D9] bg-clip-text text-transparent">
                  Live 1:1 Kids Coding &amp; Tech Mentorship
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
                    className="pointer-events-none absolute inset-0 rounded-xl bg-[#ECFDF5]"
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
      <div id="eduverb-bento" ref={bentoRef} className="relative lg:min-h-[195vh] pb-16 lg:pb-0">
        <div className="lg:sticky lg:top-16 lg:min-h-[calc(100vh-4rem)] flex flex-col justify-center py-8 lg:py-10">
          <div className="max-w-[1200px] w-full mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              <motion.article
                style={{ opacity: c1Opacity, x: c1X, y: c1Y, rotate: c1Rotate }}
                className="max-lg:!opacity-100 max-lg:!transform-none lg:col-span-7 relative overflow-hidden rounded-[28px] border border-[#CFEFE4] bg-[radial-gradient(circle_at_16%_14%,#ECFDF5_0%,#EEF5FF_55%,#F3E8FF_100%)] p-6 sm:p-7 shadow-[0_20px_54px_-22px_rgba(9,15,46,0.14)] flex flex-col justify-between will-change-transform"
              >
                <div className="space-y-5">
                  <div className="flex items-start gap-3.5">
                    <GlossySparkleGemIcon className="w-12 h-12 shrink-0 drop-shadow-md" />
                    <div>
                      <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#090F2E]">
                        Curriculum, Mentorship &amp; Milestones
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                        Inspect 1:1 sessions, the 5 learning pathways, and certificate/GitHub tracks.
                      </p>
                    </div>
                  </div>

                  <div className="rounded-[22px] bg-white/95 border border-white p-4 sm:p-5 shadow-md space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
                      <span className="text-xs font-bold text-slate-500">Explore EduVerb Pillar</span>
                      <div className="inline-flex flex-wrap gap-1 p-1 rounded-xl bg-[#F2F5FC] border border-[#E4EAF8]">
                        {(['mentorship', 'pathways', 'outcomes'] as EduBentoMode[]).map((m) => (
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
                            {EDU_BENTO_DATA[m].label}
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
                        <div className="rounded-2xl bg-gradient-to-br from-[#090F2E] via-[#0E2954] to-[#134E4A] p-4 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <CurrentIcon className="w-11 h-11 shrink-0" />
                            <div>
                              <div className="text-[11px] font-semibold text-emerald-200">{current.eyebrow}</div>
                              <div className="text-base sm:text-lg font-extrabold">{current.headline}</div>
                              <p className="text-xs text-slate-300 mt-0.5">{current.note}</p>
                            </div>
                          </div>
                          <div className="sm:text-right sm:pl-3 sm:border-l sm:border-white/15 shrink-0">
                            <div className="text-sm sm:text-base font-extrabold text-emerald-300">
                              {current.metric}
                            </div>
                            <div className="text-[10px] text-emerald-100">{current.metricLabel}</div>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                          {current.bullets.map((b) => (
                            <div
                              key={b.title}
                              className="rounded-xl bg-[#F8FAFF] border border-[#E7EEFA] p-3 flex flex-col justify-between gap-1.5"
                            >
                              <div className="flex items-center justify-between">
                                <span className="w-4 h-4 rounded-md bg-[#ECFDF5] text-[#059669] flex items-center justify-center">
                                  <Check className="w-2.5 h-2.5 stroke-[3]" />
                                </span>
                                <span className="text-[10px] font-bold text-[#059669]">{b.tag}</span>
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
                    <GlossyBotVisorIcon className="w-11 h-11 shrink-0" />
                    <div>
                      <div className="text-[11px] font-bold text-[#38BDF8] uppercase tracking-wide">
                        Pathway Finder + Assessment
                      </div>
                      <h3 className="text-lg sm:text-xl font-extrabold mt-0.5">
                        5 Quick Questions to Pick the Right Track
                      </h3>
                    </div>
                  </div>
                  <p className="mt-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Unsure whether to begin with Scratch, Python, Web Engineering, AI &amp; Data
                    Science, or AI Agent Development? Try our 5-question Pathway Finder + book a free
                    assessment demo on WhatsApp.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5 text-[11px]">
                    {['5 Learning Pathways', '13 Programmes', 'Free WhatsApp Demo'].map((pill) => (
                      <span
                        key={pill}
                        className="px-2.5 py-1 rounded-full bg-white/10 text-emerald-200 font-semibold"
                      >
                        {pill}
                      </span>
                    ))}
                  </div>
                </motion.article>

                <motion.article
                  style={{ opacity: c3Opacity, x: c3X, y: c3Y, rotate: c3Rotate }}
                  className="max-lg:!opacity-100 max-lg:!transform-none flex-1 rounded-[28px] border border-[#DCE5FA] bg-[radial-gradient(circle_at_85%_15%,#EEF5FF_0%,#F6F1FF_62%,#FFFFFF_100%)] p-6 shadow-[0_20px_50px_-22px_rgba(9,15,46,0.12)] flex flex-col justify-between will-change-transform"
                >
                  <div>
                    <div className="flex items-start gap-3.5">
                      <GlossyShieldBadgeIcon className="w-11 h-11 shrink-0" />
                      <div>
                        <div className="text-[11px] font-bold text-[#0066FF] uppercase tracking-wide">
                          Scholarship &amp; Fee Counselling
                        </div>
                        <h3 className="text-lg sm:text-xl font-extrabold text-[#090F2E] mt-0.5">
                          10% First-Month Scholarship Enquiry
                        </h3>
                      </div>
                    </div>
                    <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      Programme fees are discussed openly alongside your child’s personalized learning
                      plan—with a 10% scholarship enquiry on the first monthly learning payment, subject
                      to confirmation before enrolment.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={onBookAssessment}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-extrabold text-[#0066FF] hover:underline cursor-pointer self-start"
                  >
                    <span>Book Free Assessment / Enquire on WhatsApp</span>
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

const METHOD_3D_ICONS: React.FC<{ className?: string }>[] = [
  GlossyWorkflowIcon,
  GlossySaaSModuleIcon,
  GlossyCodeTerminalIcon,
  GlossyBotVisorIcon,
  GlossyRocketEngineIcon,
];

const METHOD_SURFACES = [
  'bg-[radial-gradient(circle_at_15%_15%,#ECFDF5_0%,#EFF6FF_55%,#FFFFFF_100%)] border-[#CFEFE4]',
  'bg-[radial-gradient(circle_at_15%_15%,#EEF5FF_0%,#F6F1FF_55%,#FFFFFF_100%)] border-[#DCE5FA]',
  'bg-[radial-gradient(circle_at_15%_15%,#F4F0FF_0%,#ECFDF5_60%,#FFFFFF_100%)] border-[#E6DCFF]',
  'bg-[radial-gradient(circle_at_15%_15%,#FFF7ED_0%,#EEF5FF_60%,#FFFFFF_100%)] border-[#FDEAD7]',
  'bg-[radial-gradient(circle_at_15%_15%,#E0F2FE_0%,#ECFDF5_60%,#FFFFFF_100%)] border-[#BAE6FD]',
];

/** Sticky 5-Step Pedagogy Section: Think -> Design -> Code -> Debug -> Build */
export const EduStickyMethodSection: React.FC<{
  onBookAssessment: () => void;
}> = ({ onBookAssessment }) => {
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
      EDUVERB_METHOD_STAGES.length - 1,
      Math.max(0, Math.floor(latest * EDUVERB_METHOD_STAGES.length))
    );
    if (nextIdx !== activeIndex) {
      setActiveIndex(nextIdx);
    }
  });

  const handleSelect = (idx: number) => {
    manualLockUntil.current = Date.now() + 900;
    setActiveIndex(idx);
  };

  const stage = EDUVERB_METHOD_STAGES[activeIndex];
  const HeroIcon = METHOD_3D_ICONS[activeIndex] || GlossyCodeTerminalIcon;
  const stageBg = METHOD_SURFACES[activeIndex] || METHOD_SURFACES[0];

  return (
    <section
      ref={trackRef}
      id="eduverb-method"
      className="relative bg-white py-16 lg:py-0 lg:min-h-[245vh] overflow-x-clip border-b border-slate-200"
    >
      <div className="lg:sticky lg:top-16 lg:min-h-[calc(100vh-4rem)] flex flex-col justify-center py-8 lg:py-12">
        <div className="max-w-[1200px] w-full mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <p className="text-xs sm:text-sm font-bold text-[#059669] uppercase tracking-wide">
              How Mentors Teach Every Live 1:1 Session
            </p>
            <h2
              className="mt-2 font-display text-[clamp(1.9rem,3.5vw,2.9rem)] font-extrabold text-[#090F2E] tracking-tight leading-[1.08]"
              style={{ textWrap: 'balance' }}
            >
              Think → Design → Code →{' '}
              <span className="bg-gradient-to-r from-[#059669] via-[#0066FF] to-[#6D28D9] bg-clip-text text-transparent">
                Debug → Build
              </span>
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              Pehle problem samajhna, phir solution plan karna, code likhna, errors check karna aur
              apna complete project banana.
            </p>
          </div>

          <div className="flex flex-col md:flex-row gap-5 items-stretch">
            <div className="flex md:flex-col items-center justify-between md:justify-start gap-1.5 sm:gap-2 overflow-x-auto bg-[#F8FAFF] border border-[#DCE5F8] rounded-[20px] sm:rounded-[24px] p-2 sm:p-2.5 shadow-sm shrink-0">
              {EDUVERB_METHOD_STAGES.map((st, idx) => {
                const DockIcon = METHOD_3D_ICONS[idx] || GlossyCodeTerminalIcon;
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
                aria-label="Next teaching step"
                onClick={() => handleSelect((activeIndex + 1) % EDUVERB_METHOD_STAGES.length)}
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
                      <span className="text-5xl sm:text-6xl font-extrabold bg-gradient-to-r from-[#059669] via-[#0066FF] to-[#6D28D9] bg-clip-text text-transparent font-mono-nums leading-none">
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
                          <span className="w-5 h-5 rounded-md bg-[#ECFDF5] text-[#059669] flex items-center justify-center shrink-0">
                            <Check className="w-3 h-3 stroke-[3]" />
                          </span>
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={onBookAssessment}
                    className="inline-flex items-center gap-2 aiplicity-btn-primary text-white text-sm font-bold px-5 py-3 rounded-xl self-start cursor-pointer"
                  >
                    <span>Book Free 1:1 Assessment Demo</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="lg:col-span-6 flex">
                  <div
                    className={`relative w-full rounded-[26px] border p-8 flex flex-col items-center justify-center min-h-[290px] overflow-hidden ${stageBg}`}
                  >
                    <div
                      aria-hidden="true"
                      className="w-48 h-48 rounded-full border border-[#059669]/15 absolute animate-pulse"
                    />
                    <HeroIcon className="relative z-10 w-28 h-28 drop-shadow-[0_22px_34px_rgba(9,15,46,0.28)] animate-float-slow" />
                    <div className="relative z-10 mt-6 rounded-2xl bg-white/95 border border-white px-4 py-2.5 text-center shadow-sm">
                      <div className="text-xs font-extrabold text-[#090F2E]">
                        Step {stage.step} · {stage.shortTitle}
                      </div>
                      <div className="text-[11px] font-medium text-slate-500">
                        Live 1:1 Project Method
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


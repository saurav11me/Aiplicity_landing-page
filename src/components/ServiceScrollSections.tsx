import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from 'motion/react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Cpu,
  Sparkles,
} from 'lucide-react';
import { ServiceDivision } from '../data/aiplicityData';
import { ServiceProblemSolution } from '../data/serviceSeoData';
import {
  AiplicityScaleEmblemIcon,
  GlossyAnalyticsPulseIcon,
  GlossyBotVisorIcon,
  GlossyCodeTerminalIcon,
  GlossyGrowthOrbIcon,
  GlossyRocketEngineIcon,
  GlossySaaSModuleIcon,
  GlossyShieldBadgeIcon,
} from './Brand3DIcons';

interface ServiceParallaxProblemsSectionProps {
  title: string;
  overview: string;
  pairs: ServiceProblemSolution[];
  serviceTitle: string;
}

/**
 * Dark #070B24 brand-templated Problem-vs-Solution section with scroll-lifted staggered parallax.
 */
export const ServiceParallaxProblemsSection: React.FC<ServiceParallaxProblemsSectionProps> = ({
  title,
  overview,
  pairs,
  serviceTitle,
}) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const y1 = useTransform(scrollYProgress, [0, 0.55, 1], [54, 0, -18]);
  const y2 = useTransform(scrollYProgress, [0, 0.55, 1], [104, 0, -28]);
  const y3 = useTransform(scrollYProgress, [0, 0.55, 1], [150, 0, -16]);
  const cardTransforms = [y1, y2, y3];

  const cardIcons = [GlossyCodeTerminalIcon, GlossyBotVisorIcon, GlossyRocketEngineIcon];

  return (
    <section
      id="overview"
      ref={sectionRef}
      className="relative bg-[#070B24] text-white py-20 md:py-24 overflow-x-clip"
    >
      {/* Ambient Brand Logo Palette Halos */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[820px] h-[360px] rounded-full bg-gradient-to-r from-[#0066FF]/22 via-[#7C3AED]/24 to-[#FF6B2C]/18 blur-3xl"
      />

      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3.5 py-1 text-xs font-bold text-[#7DD3FC]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Why Brands Switch to Aiplicity {serviceTitle}</span>
          </span>
          <h2
            className="mt-4 font-display text-[clamp(1.85rem,3.4vw,2.85rem)] font-extrabold tracking-tight leading-[1.1] text-white"
            style={{ textWrap: 'balance' }}
          >
            {title}
          </h2>
          <p className="mt-3.5 text-sm sm:text-base text-blue-100/85 leading-relaxed">
            {overview}
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {pairs.map((pair, idx) => {
            const Icon = cardIcons[idx % cardIcons.length];
            const yMotion = cardTransforms[idx % cardTransforms.length];
            return (
              <motion.article
                key={pair.problem}
                style={{ y: yMotion }}
                className="max-lg:!transform-none rounded-[28px] bg-gradient-to-br from-white/[0.08] to-white/[0.03] border border-white/14 backdrop-blur-xl p-6 flex flex-col justify-between gap-5 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.75)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#FF8A65]">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>Challenge 0{idx + 1}</span>
                    </span>
                    <Icon className="w-9 h-9 drop-shadow-md shrink-0" />
                  </div>
                  <p className="mt-3 text-sm sm:text-base font-bold text-white leading-snug">
                    {pair.problem}
                  </p>
                </div>

                <div className="rounded-2xl bg-gradient-to-br from-[#0F1C4D] via-[#17286B] to-[#281E68] border border-[#38BDF8]/30 p-4 shadow-inner">
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#38BDF8]">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    <span>Aiplicity Solution</span>
                  </div>
                  <p className="mt-1.5 text-xs sm:text-sm text-blue-50 leading-relaxed">
                    {pair.solution}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

interface ServiceStickyRoadmapSectionProps {
  division: ServiceDivision;
  Icon3D: React.FC<{ className?: string }>;
  onScrollToForm: () => void;
}

const PHASE_BACKGROUNDS = [
  'border-[#DCE5FF] bg-[radial-gradient(circle_at_50%_42%,#FFFFFF_0%,#EEF4FF_46%,#F2ECFF_80%,#FFF1F5_100%)]',
  'border-[#CFEFE4] bg-[radial-gradient(circle_at_50%_42%,#FFFFFF_0%,#ECFDF5_46%,#E6F7FF_80%,#EEF2FF_100%)]',
  'border-[#E5DCFA] bg-[radial-gradient(circle_at_50%_42%,#FFFFFF_0%,#F4EEFF_46%,#EAF1FF_80%,#ECFDF5_100%)]',
  'border-[#F6DDD6] bg-[radial-gradient(circle_at_50%_42%,#FFFFFF_0%,#FFF3E8_46%,#FCE7F3_80%,#EEF2FF_100%)]',
];

const PHASE_3D_ICONS = [
  GlossyAnalyticsPulseIcon,
  GlossyCodeTerminalIcon,
  GlossySaaSModuleIcon,
  GlossyRocketEngineIcon,
];

/**
 * Sticky scroll-choreographed 4-Phase delivery architecture matched to the Homepage ProcessScroller.
 */
export const ServiceStickyRoadmapSection: React.FC<ServiceStickyRoadmapSectionProps> = ({
  division,
  Icon3D,
  onScrollToForm,
}) => {
  const [activePhase, setActivePhase] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const programmaticLockRef = useRef<number>(0);

  useEffect(() => {
    setActivePhase(0);
  }, [division.slug]);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (Date.now() < programmaticLockRef.current) return;
    if (typeof window !== 'undefined' && window.innerWidth >= 1024) {
      const clamped = Math.max(0, Math.min(0.999, latest));
      const nextStep = Math.floor(clamped * division.workflowPhases.length);
      setActivePhase((prev) => (prev === nextStep ? prev : nextStep));
    }
  });

  const handleSelectPhase = (idx: number) => {
    programmaticLockRef.current = Date.now() + 700;
    setActivePhase(idx);
    if (typeof window !== 'undefined' && window.innerWidth >= 1024 && trackRef.current) {
      const rect = trackRef.current.getBoundingClientRect();
      const docTop = window.scrollY + rect.top;
      const scrollable = Math.max(1, trackRef.current.offsetHeight - window.innerHeight);
      const targetProgress = (idx + 0.35) / division.workflowPhases.length;
      window.scrollTo({ top: docTop + scrollable * targetProgress, behavior: 'smooth' });
    }
  };

  const currentPhase = division.workflowPhases[activePhase] || division.workflowPhases[0];
  const PhaseIcon = activePhase === 0 ? Icon3D : PHASE_3D_ICONS[activePhase % PHASE_3D_ICONS.length];
  const stageBg = PHASE_BACKGROUNDS[activePhase % PHASE_BACKGROUNDS.length];

  return (
    <section
      id="process"
      ref={trackRef}
      className="relative bg-white py-16 lg:py-0 lg:min-h-[210vh] overflow-x-clip border-b border-slate-100"
    >
      <div className="lg:sticky lg:top-16 lg:min-h-[calc(100vh-4rem)] flex flex-col justify-center py-8 lg:py-10">
        <div className="max-w-[1200px] w-full mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <p className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#0066FF]">
              Interactive 4-Phase Delivery Scroll
            </p>
            <h2
              className="mt-1.5 font-display text-[clamp(1.85rem,3.4vw,2.85rem)] font-extrabold tracking-tight text-[#090F2E] leading-[1.08]"
              style={{ textWrap: 'balance' }}
            >
              How Aiplicity Executes{' '}
              <span className="bg-gradient-to-r from-[#007BFF] via-[#6D28D9] to-[#FF6B2C] bg-clip-text text-transparent">
                {division.title}
              </span>
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Scroll down or pick a phase to inspect our structured launch workflow.
            </p>
          </div>

          <div className="flex flex-col md:flex-row gap-5 lg:gap-6 items-stretch">
            {/* Left Phase Dock Rail */}
            <div
              role="tablist"
              aria-label={`${division.title} execution phases`}
              className="flex md:flex-col items-center justify-between md:justify-start gap-2 overflow-x-auto md:overflow-visible bg-[#F8FAFF] border border-[#DCE5F8] rounded-[24px] p-2.5 shadow-[0_14px_34px_-16px_rgba(9,15,46,0.12)] shrink-0"
            >
              {division.workflowPhases.map((step, idx) => {
                const DockIcon = idx === 0 ? Icon3D : PHASE_3D_ICONS[idx % PHASE_3D_ICONS.length];
                const isActive = idx === activePhase;
                return (
                  <button
                    key={step.phase}
                    role="tab"
                    aria-selected={isActive}
                    type="button"
                    onClick={() => handleSelectPhase(idx)}
                    className={`px-3 py-2.5 md:w-24 rounded-2xl flex flex-col items-center justify-center gap-1 transition-all duration-150 shrink-0 cursor-pointer border ${
                      isActive
                        ? 'bg-[#090F2E] text-white border-[#1E2E70] shadow-[0_12px_24px_-6px_rgba(9,15,46,0.52)] scale-105'
                        : 'bg-white text-[#090F2E] border-[#E4ECFA] hover:border-[#B6C8F4] opacity-85 hover:opacity-100'
                    }`}
                  >
                    <DockIcon className="w-7 h-7 drop-shadow-sm" />
                    <span className="font-mono-nums text-[11px] font-extrabold">
                      Phase 0{idx + 1}
                    </span>
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() =>
                  handleSelectPhase((activePhase + 1) % division.workflowPhases.length)
                }
                aria-label="Next delivery phase"
                className="md:mt-auto w-12 md:w-24 h-11 rounded-2xl border border-[#DCE5F8] bg-white text-[#090F2E] hover:bg-[#090F2E] hover:text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Right Split Showcase Card */}
            <div className="flex-1 bg-white rounded-[32px] border border-[#DCE5F8] shadow-[0_24px_60px_-24px_rgba(9,15,46,0.14)] p-6 sm:p-8 lg:p-10 overflow-hidden">
              <motion.div
                key={`${division.slug}-${activePhase}`}
                initial={{ opacity: 0.45, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch"
              >
                <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
                  <div>
                    <div className="flex items-baseline gap-2 font-display">
                      <span className="text-5xl sm:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-[#007BFF] via-[#6D28D9] to-[#FF6B2C] bg-clip-text text-transparent font-mono-nums leading-none">
                        0{activePhase + 1}
                      </span>
                      <span className="text-sm sm:text-base font-bold text-slate-400">
                        / 0{division.workflowPhases.length} · {division.deliveryWindow}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-2xl sm:text-3xl font-extrabold text-[#090F2E] tracking-tight leading-tight">
                      {currentPhase.phase}
                    </h3>

                    <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                      {currentPhase.detail}
                    </p>

                    <div className="mt-6 space-y-2">
                      <div className="text-xs font-bold uppercase tracking-wider text-[#0066FF]">
                        Included In Every Sprint:
                      </div>
                      {['100% Client Repository Access', 'Direct Pune Engineering Channel', 'Weekly Live Milestone Review'].map(
                        (item) => (
                          <div
                            key={item}
                            className="flex items-center gap-2.5 rounded-xl bg-[#F8FAFF] border border-[#E7EEFA] px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#090F2E]"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#0066FF] shrink-0" />
                            <span>{item}</span>
                          </div>
                        )
                      )}
                    </div>
                  </div>

                  <div>
                    <button
                      type="button"
                      onClick={onScrollToForm}
                      className="inline-flex items-center gap-2 aiplicity-btn-primary text-white font-bold text-sm px-5 py-3 rounded-xl cursor-pointer"
                    >
                      <span>Start {division.title} Project</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Sculpted Radial Pastel + Blueprint Stage */}
                <div className="lg:col-span-6 flex">
                  <div
                    className={`w-full rounded-[26px] border ${stageBg} p-6 sm:p-7 flex flex-col justify-between relative overflow-hidden`}
                  >
                    <svg
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.42]"
                      viewBox="0 0 420 420"
                      fill="none"
                      preserveAspectRatio="xMidYMid slice"
                    >
                      <defs>
                        <pattern
                          id={`svcPhaseGrid_${division.slug}_${activePhase}`}
                          width="28"
                          height="28"
                          patternUnits="userSpaceOnUse"
                        >
                          <path
                            d="M 28 0 L 0 0 0 28"
                            fill="none"
                            stroke="#6366F1"
                            strokeOpacity="0.16"
                            strokeWidth="0.8"
                          />
                        </pattern>
                      </defs>
                      <rect
                        width="420"
                        height="420"
                        fill={`url(#svcPhaseGrid_${division.slug}_${activePhase})`}
                      />
                      <circle
                        cx="210"
                        cy="205"
                        r="88"
                        stroke="#4F46E5"
                        strokeOpacity="0.22"
                        strokeWidth="1"
                        strokeDasharray="4 5"
                      />
                      <circle
                        cx="210"
                        cy="205"
                        r="138"
                        stroke="#0066FF"
                        strokeOpacity="0.15"
                        strokeWidth="1"
                      />
                    </svg>

                    <div className="relative z-10 rounded-2xl bg-gradient-to-r from-[#090F2E] via-[#131F5A] to-[#241B62] text-white px-4 py-3 flex items-center justify-between text-xs font-semibold shadow-sm">
                      <span>{division.title}</span>
                      <span className="font-mono-nums text-[#38BDF8]">
                        Phase 0{activePhase + 1}
                      </span>
                    </div>

                    <div className="relative z-10 my-7 flex flex-col items-center justify-center">
                      <motion.div
                        initial={{ scale: 0.88, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                        className="w-36 h-36 sm:w-44 sm:h-44 rounded-[36px] bg-white/75 backdrop-blur-md border border-white shadow-[0_26px_54px_-18px_rgba(9,15,46,0.22)] flex items-center justify-center"
                      >
                        <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-[30px] bg-gradient-to-br from-[#F8FAFF] to-[#EDF2FF] border border-[#DCE5F8] flex items-center justify-center shadow-inner">
                          <PhaseIcon className="w-20 h-20 sm:w-28 sm:h-28 drop-shadow-[0_18px_28px_rgba(9,15,46,0.26)]" />
                        </div>
                      </motion.div>
                    </div>

                    <div className="relative z-10 bg-white/95 backdrop-blur-sm rounded-2xl border border-white px-5 py-4 shadow-[0_18px_38px_-16px_rgba(9,15,46,0.16)] flex items-end justify-between gap-4">
                      <div>
                        <div className="text-xs font-semibold text-slate-500">
                          {division.outcomeLabel}
                        </div>
                        <div className="mt-1 font-display text-2xl sm:text-3xl font-extrabold text-[#090F2E] font-mono-nums leading-none">
                          {division.outcomeMetric}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-[11px] font-bold text-[#0066FF] font-mono-nums">
                          {Math.round(((activePhase + 1) / division.workflowPhases.length) * 100)}%
                          Complete
                        </div>
                        <div className="mt-1.5 flex items-center gap-1 justify-end">
                          {division.workflowPhases.map((s, i) => (
                            <span
                              key={s.phase}
                              className={`h-1.5 rounded-full transition-all ${
                                i === activePhase
                                  ? 'w-5 bg-[#0066FF]'
                                  : i < activePhase
                                  ? 'w-2 bg-[#090F2E]'
                                  : 'w-1.5 bg-slate-200'
                              }`}
                            />
                          ))}
                        </div>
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

/**
 * Dark #070B24 Kinetic Parallax Band for the /services Directory Hub uniting Code + AI + Growth.
 */
export const ServicesDirectoryEcosystemBand: React.FC = () => {
  const bandRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: bandRef,
    offset: ['start end', 'end start'],
  });

  const y1 = useTransform(scrollYProgress, [0, 0.5, 1], [46, 0, -18]);
  const y2 = useTransform(scrollYProgress, [0, 0.5, 1], [90, 0, -28]);
  const y3 = useTransform(scrollYProgress, [0, 0.5, 1], [134, 0, -18]);

  const cards = [
    {
      y: y1,
      Icon: GlossyCodeTerminalIcon,
      tag: 'Web, Mobile & SaaS',
      title: 'Web, Mobile & Custom SaaS',
      desc: 'Fast React/Next.js storefronts, Android/iOS apps, and multi-tenant dashboards with 100% IP ownership.',
    },
    {
      y: y2,
      Icon: GlossyBotVisorIcon,
      tag: 'AI & CRM Automation',
      title: 'WhatsApp & AI Workflow Sync',
      desc: 'Automated WhatsApp Cloud API qualification, OpenAI assistants, and zero-drop-off CRM routing rolled out smoothly.',
    },
    {
      y: y3,
      Icon: GlossyGrowthOrbIcon,
      tag: 'Growth, SEO & Collabs',
      title: 'SEO, Performance Ads & Collabs',
      desc: 'Technical SEO automation, Meta/Google funnels, Reels velocity, and vetted creator campaigns driving measurable pipeline.',
    },
  ];

  return (
    <section
      ref={bandRef}
      className="relative bg-[#070B24] text-white py-20 overflow-x-clip my-14"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[820px] h-[360px] rounded-full bg-gradient-to-r from-[#0066FF]/22 via-[#7C3AED]/24 to-[#FF6B2C]/16 blur-3xl"
      />
      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#7DD3FC]">
              <Cpu className="w-4 h-4" />
              <span>Integrated Agency + SaaS Advantage</span>
            </div>
            <h2 className="mt-2 font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
              One team engineering code, AI &amp; revenue together
            </h2>
          </div>
          <AiplicityScaleEmblemIcon className="w-16 h-16 drop-shadow-[0_12px_28px_rgba(0,102,255,0.45)] shrink-0" />
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((c) => {
            const CardIcon = c.Icon;
            return (
              <motion.div
                key={c.title}
                style={{ y: c.y }}
                className="max-lg:!transform-none rounded-[26px] bg-white/[0.06] border border-white/14 backdrop-blur-xl p-6 shadow-xl"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[11px] font-bold text-[#7DD3FC]">{c.tag}</span>
                  <CardIcon className="w-10 h-10 shrink-0" />
                </div>
                <h3 className="mt-4 font-display text-xl font-extrabold text-white">{c.title}</h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">{c.desc}</p>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-4 text-xs font-semibold text-blue-200/90">
          <span className="inline-flex items-center gap-1.5">
            <GlossyShieldBadgeIcon className="w-5 h-5" />
            <span>100% Code Ownership</span>
          </span>
          <span>·</span>
          <span>Custom Websites &amp; SaaS Since 2022</span>
          <span>·</span>
          <span>Karve Nagar, Pune Headquarters</span>
        </div>
      </div>
    </section>
  );
};


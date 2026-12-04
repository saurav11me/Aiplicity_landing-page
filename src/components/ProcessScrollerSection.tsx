import React, { useRef, useState } from 'react';
import { motion, useMotionValueEvent, useScroll } from 'motion/react';
import { ArrowRight, Check, ChevronRight } from 'lucide-react';
import { PROCESS_STEPS } from '../data/aiplicityData';
import {
  GlossyCodeTerminalIcon,
  GlossyCreatorCollabIcon,
  GlossyGlobeAdsIcon,
  GlossyReelsPlayIcon,
  GlossyRocketEngineIcon,
  GlossySeoLensIcon,
  GlossyShieldBadgeIcon,
  GlossyWhatsAppIcon,
  GlossyWorkflowIcon,
} from './Brand3DIcons';

interface ProcessScrollerSectionProps {
  onOpenLeadModal: (prefillService?: string) => void;
}

const HERO_3D_STEP_ICONS = [
  GlossyCodeTerminalIcon,
  GlossySeoLensIcon,
  GlossyWorkflowIcon,
  GlossyGlobeAdsIcon,
  GlossyReelsPlayIcon,
  GlossyWhatsAppIcon,
  GlossyCreatorCollabIcon,
  GlossyRocketEngineIcon,
];

const STEP_STAGE_BACKGROUNDS = [
  'border-[#DCE5FF] bg-[radial-gradient(circle_at_50%_42%,#FFFFFF_0%,#EEF4FF_46%,#F2ECFF_80%,#FFF1F5_100%)]',
  'border-[#CFEFE4] bg-[radial-gradient(circle_at_50%_42%,#FFFFFF_0%,#ECFDF5_46%,#E6F7FF_80%,#EEF2FF_100%)]',
  'border-[#E5DCFA] bg-[radial-gradient(circle_at_50%_42%,#FFFFFF_0%,#F4EEFF_46%,#EAF1FF_80%,#ECFDF5_100%)]',
  'border-[#F6DCF0] bg-[radial-gradient(circle_at_50%_42%,#FFFFFF_0%,#FFF0F6_46%,#F2EAFF_80%,#E8F2FF_100%)]',
  'border-[#F6DDD6] bg-[radial-gradient(circle_at_50%_42%,#FFFFFF_0%,#FFF3E8_46%,#FCE7F3_80%,#EEF2FF_100%)]',
  'border-[#CFEFE4] bg-[radial-gradient(circle_at_50%_42%,#FFFFFF_0%,#E6FBF2_46%,#E0F2FE_80%,#EFE9FF_100%)]',
  'border-[#DCE5FF] bg-[radial-gradient(circle_at_50%_42%,#FFFFFF_0%,#E8EEFF_46%,#F3E8FF_80%,#FFF0F6_100%)]',
  'border-[#E5DCFA] bg-[radial-gradient(circle_at_50%_42%,#FFFFFF_0%,#EFEAFF_46%,#E0F2FE_80%,#ECFDF5_100%)]',
];

export const ProcessScrollerSection: React.FC<ProcessScrollerSectionProps> = ({
  onOpenLeadModal,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const programmaticLockUntilRef = useRef<number>(0);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  // Automatically advance step 01 -> 08 as user scrolls through section on desktop
  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (Date.now() < programmaticLockUntilRef.current) return;
    if (typeof window !== 'undefined' && window.innerWidth >= 1024) {
      const clamped = Math.max(0, Math.min(0.999, latest));
      const nextStep = Math.floor(clamped * PROCESS_STEPS.length);
      setActiveIndex((prev) => (prev === nextStep ? prev : nextStep));
    }
  });

  const handleSelectStep = (idx: number) => {
    programmaticLockUntilRef.current = Date.now() + 700;
    setActiveIndex(idx);
    if (typeof window !== 'undefined' && window.innerWidth >= 1024 && trackRef.current) {
      const rect = trackRef.current.getBoundingClientRect();
      const docTop = window.scrollY + rect.top;
      const scrollableDistance = Math.max(1, trackRef.current.offsetHeight - window.innerHeight);
      const targetProgress = (idx + 0.35) / PROCESS_STEPS.length;
      window.scrollTo({
        top: docTop + scrollableDistance * targetProgress,
        behavior: 'smooth',
      });
    }
  };

  const handleNext = () => {
    const nextIdx = (activeIndex + 1) % PROCESS_STEPS.length;
    handleSelectStep(nextIdx);
  };

  const currentStep = PROCESS_STEPS[activeIndex];
  const Hero3DIcon = HERO_3D_STEP_ICONS[activeIndex] || GlossyShieldBadgeIcon;
  const stageClass = STEP_STAGE_BACKGROUNDS[activeIndex] || STEP_STAGE_BACKGROUNDS[0];

  return (
    <section
      ref={trackRef}
      id="process"
      className="relative bg-white py-16 lg:py-0 lg:min-h-[300vh] overflow-x-clip"
    >
      <div className="lg:sticky lg:top-16 lg:min-h-[calc(100vh-4rem)] flex flex-col justify-center py-8 lg:py-12">
        <div className="max-w-[1200px] w-full mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-8 lg:mb-10">
            <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#0066FF]">
              8-Module Delivery Architecture
            </p>
            <h2
              className="mt-2 font-display text-[clamp(1.9rem,3.5vw,2.95rem)] font-extrabold tracking-tight text-[#090F2E] leading-[1.08]"
              style={{ textWrap: 'balance' }}
            >
              Everything your digital brand needs,{' '}
              <span className="aiplicity-gradient-text">step by step</span>
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600">
              Scroll or pick a step to explore our 8 core delivery modules.
            </p>
          </div>

          {/* Left Sculpted 3D Dock Rail + Split Studio Card */}
          <div className="flex flex-col md:flex-row gap-5 lg:gap-6 items-stretch">
            <div
              role="tablist"
              aria-label="Aiplicity platform capabilities"
              className="flex md:flex-col items-center justify-between md:justify-start gap-2 overflow-x-auto md:overflow-visible bg-[#F8FAFF] border border-[#DCE5F8] rounded-[24px] p-2.5 shadow-[0_14px_34px_-16px_rgba(9,15,46,0.12)] shrink-0"
            >
              {PROCESS_STEPS.map((step, idx) => {
                const Dock3DIcon = HERO_3D_STEP_ICONS[idx] || GlossyShieldBadgeIcon;
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={step.stepNumber}
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Step ${step.stepNumber}: ${step.shortTitle}`}
                    title={`${step.stepNumber} · ${step.shortTitle}`}
                    type="button"
                    onClick={() => handleSelectStep(idx)}
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-150 shrink-0 cursor-pointer border ${
                      isActive
                        ? 'bg-[#090F2E] border-[#1E2E70] shadow-[0_12px_24px_-6px_rgba(9,15,46,0.52)] scale-105'
                        : 'bg-white border-[#E4ECFA] hover:border-[#B6C8F4] opacity-85 hover:opacity-100 hover:scale-[1.03]'
                    }`}
                  >
                    <Dock3DIcon className="w-8 h-8 drop-shadow-sm" />
                  </button>
                );
              })}

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next capability step"
                className="md:mt-auto w-12 h-12 rounded-2xl border border-[#DCE5F8] bg-white text-[#090F2E] hover:bg-[#090F2E] hover:text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 bg-white rounded-[32px] border border-[#DCE5F8] shadow-[0_24px_60px_-24px_rgba(9,15,46,0.14)] p-6 sm:p-8 lg:p-10 overflow-hidden">
              <motion.div
                key={currentStep.stepNumber}
                initial={{ opacity: 0.45, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-stretch"
              >
                {/* Left Editorial Detail Column */}
                <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
                  <div>
                    <div className="flex items-baseline gap-1.5 font-display">
                      <span className="text-5xl sm:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-[#007BFF] via-[#6D28D9] to-[#FF6B2C] bg-clip-text text-transparent font-mono-nums leading-none">
                        {currentStep.stepNumber}
                      </span>
                      <span className="text-base font-bold text-slate-400 font-mono-nums">
                        / 08 · {currentStep.shortTitle}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-2xl sm:text-3xl font-extrabold text-[#090F2E] tracking-tight leading-tight">
                      {currentStep.title}
                    </h3>

                    <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                      {currentStep.description}
                    </p>

                    <ul className="mt-5 space-y-2.5">
                      {currentStep.capabilities.map((cap) => (
                        <li
                          key={cap}
                          className="flex items-center gap-2.5 rounded-xl bg-[#F8FAFF] border border-[#E7EEFA] px-3.5 py-2.5 text-sm font-semibold text-[#090F2E]"
                        >
                          <span className="w-5 h-5 rounded-md bg-[#E8F1FF] flex items-center justify-center text-[#0066FF] shrink-0">
                            <Check className="w-3 h-3 stroke-[3]" />
                          </span>
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={() => onOpenLeadModal(currentStep.title)}
                      className="inline-flex items-center gap-2 aiplicity-btn-primary text-white font-semibold text-sm px-5 py-3 rounded-xl transition-all cursor-pointer whitespace-nowrap"
                    >
                      <span>Discuss this module</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Right Architectural 3D Showcase Stage */}
                <div className="lg:col-span-6 flex">
                  <div
                    className={`w-full rounded-[26px] border ${stageClass} p-6 sm:p-7 flex flex-col justify-between relative overflow-hidden`}
                  >
                    {/* Subtle Architectural Blueprint Grid & Concentric Rings */}
                    <svg
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.42]"
                      viewBox="0 0 420 420"
                      fill="none"
                      preserveAspectRatio="xMidYMid slice"
                    >
                      <defs>
                        <pattern
                          id={`procGrid_${currentStep.stepNumber}`}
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
                        fill={`url(#procGrid_${currentStep.stepNumber})`}
                      />
                      <circle
                        cx="210"
                        cy="205"
                        r="86"
                        stroke="#4F46E5"
                        strokeOpacity="0.22"
                        strokeWidth="1"
                        strokeDasharray="4 5"
                      />
                      <circle
                        cx="210"
                        cy="205"
                        r="134"
                        stroke="#0066FF"
                        strokeOpacity="0.15"
                        strokeWidth="1"
                      />
                      <line
                        x1="40"
                        y1="205"
                        x2="380"
                        y2="205"
                        stroke="#6366F1"
                        strokeOpacity="0.14"
                        strokeDasharray="3 6"
                      />
                      <line
                        x1="210"
                        y1="52"
                        x2="210"
                        y2="358"
                        stroke="#6366F1"
                        strokeOpacity="0.14"
                        strokeDasharray="3 6"
                      />
                    </svg>

                    {/* Top Midnight Sapphire Module Header */}
                    <div className="relative z-10 rounded-2xl bg-gradient-to-r from-[#090F2E] via-[#131F5A] to-[#241B62] text-white px-4 py-3 flex items-center justify-between text-xs font-semibold shadow-sm">
                      <span>
                        Module {currentStep.stepNumber} · {currentStep.shortTitle}
                      </span>
                      <span className="font-mono-nums text-[#38BDF8]">In-House Delivery</span>
                    </div>

                    {/* Elevated Sculpted 3D Centerpiece Plinth */}
                    <div className="relative z-10 my-7 flex flex-col items-center justify-center text-center">
                      <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                        className="relative flex items-center justify-center"
                      >
                        {/* Outer Frosted Pedestal Halo */}
                        <div className="w-40 h-40 sm:w-44 sm:h-44 rounded-[36px] bg-white/75 backdrop-blur-md border border-white shadow-[0_26px_54px_-18px_rgba(9,15,46,0.22)] flex items-center justify-center">
                          <div className="w-32 h-32 sm:w-36 sm:h-36 rounded-[30px] bg-gradient-to-br from-[#F8FAFF] to-[#EDF2FF] border border-[#DCE5F8] flex items-center justify-center shadow-inner">
                            <Hero3DIcon className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-[0_18px_28px_rgba(9,15,46,0.26)]" />
                          </div>
                        </div>
                      </motion.div>
                    </div>

                    {/* Bottom Crisp Outcome Summary Card */}
                    <div className="relative z-10 bg-white/95 backdrop-blur-sm rounded-2xl border border-white px-5 py-4 shadow-[0_18px_38px_-16px_rgba(9,15,46,0.16)]">
                      <div className="flex items-end justify-between gap-4">
                        <div>
                          <div className="text-xs font-semibold text-slate-500">
                            {currentStep.highlightLabel}
                          </div>
                          <div className="mt-1 font-display text-2xl sm:text-3xl font-extrabold text-[#090F2E] font-mono-nums leading-none">
                            {currentStep.highlightMetric}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-[11px] font-bold text-[#0066FF] font-mono-nums">
                            Step {activeIndex + 1} of {PROCESS_STEPS.length}
                          </div>
                          <div className="mt-1.5 flex items-center gap-1 justify-end">
                            {PROCESS_STEPS.map((s, i) => (
                              <span
                                key={s.stepNumber}
                                className={`h-1.5 rounded-full transition-all ${
                                  i === activeIndex
                                    ? 'w-5 bg-[#0066FF]'
                                    : i < activeIndex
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
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

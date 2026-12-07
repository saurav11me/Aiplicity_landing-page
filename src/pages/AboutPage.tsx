import React, { useRef, useState } from 'react';
import { motion, useMotionValueEvent, useScroll, useTransform } from 'motion/react';
import { ArrowRight, Building2, Check, ChevronRight, Cpu, Globe, Mail, MapPin, Sparkles } from 'lucide-react';
import { CLIENT_PORTFOLIO, DIGITAL_PRODUCTS, SERVICE_DIVISIONS } from '../data/aiplicityData';
import {
  GlossyAnalyticsPulseIcon,
  GlossyBoltOrbIcon,
  GlossyBotVisorIcon,
  GlossyCodeTerminalIcon,
  GlossyGlobeAdsIcon,
  GlossyGrowthOrbIcon,
  GlossyRocketEngineIcon,
  GlossySaaSModuleIcon,
  GlossySparkleGemIcon,
  GlossyStarMedalIcon,
  GlossyVaultLockIcon,
} from '../components/Brand3DIcons';
import { AboutScrollShowcase } from '../components/AboutScrollShowcase';
import { IndianFounderAvatar } from '../components/IndianAvatars';

interface AboutPageProps {
  onNavigate: (path: string) => void;
  onOpenLeadModal: (prefillService?: string) => void;
}

interface JourneyChapter {
  year: string;
  chapterLabel: string;
  headline: string;
  summary: string;
  deliverables: string[];
  metricValue: string;
  metricLabel: string;
  IconComponent: React.FC<{ className?: string }>;
  stageClass: string;
}

const JOURNEY_CHAPTERS: JourneyChapter[] = [
  {
    year: '2022',
    chapterLabel: 'Foundation · Pune HQ',
    headline: 'Started building fast websites & workflow CRM systems',
    summary:
      'Aiplicity began in Karvenagar, Pune in 2022 with a clear engineering thesis: businesses shouldn’t wait months for fragmented agencies when clean architecture and workflow automation can launch in weeks.',
    deliverables: [
      'Pune Headquarters launched at Lane No. 2, Karve Nagar',
      'First wave of high-conversion web portals shipped',
      'Custom CRM pipelines & lead capture automations',
    ],
    metricValue: '2022',
    metricLabel: 'Founded in Pune',
    IconComponent: GlossyCodeTerminalIcon,
    stageClass:
      'border-[#DCE5FF] bg-[radial-gradient(circle_at_50%_42%,#FFFFFF_0%,#EEF4FF_46%,#F2ECFF_80%,#FFF1F5_100%)]',
  },
  {
    year: '2023',
    chapterLabel: 'Service Scale & Velocity',
    headline: 'Expanded engineering pods & crossed 150+ websites delivered',
    summary:
      'Scaled our full-stack development, UI/UX design, and performance marketing pods from Pune—delivering websites, mobile apps, technical SEO, and paid funnels across EdTech, B2B, and retail.',
    deliverables: [
      'Expanded specialized UI/UX & marketing pods in Pune',
      '150+ websites & digital portals live across India',
      'Added Android/iOS builds, Meta Ads & Google Ads',
    ],
    metricValue: '150+',
    metricLabel: 'Early Client Launches',
    IconComponent: GlossyGlobeAdsIcon,
    stageClass:
      'border-[#CFEFE4] bg-[radial-gradient(circle_at_50%_42%,#FFFFFF_0%,#ECFDF5_46%,#E6F7FF_80%,#EEF2FF_100%)]',
  },
  {
    year: '2024',
    chapterLabel: 'SaaS Productization',
    headline: 'Evolved into a hybrid SaaS + engineering ecosystem',
    summary:
      'Instead of rebuilding recurring client modules from scratch, we launched reusable white-label software products—powering schools, tech academies, travel brands, and creator collaborations.',
    deliverables: [
      'Rolled out Educational CRM & Scrnr Assessments',
      'Built EduVerb coding & technology platform for kids',
      'Launched Collabsy & ReachIt brand collaboration engines',
    ],
    metricValue: '5 Suites',
    metricLabel: 'Flagship SaaS Launched',
    IconComponent: GlossySaaSModuleIcon,
    stageClass:
      'border-[#E5DCFA] bg-[radial-gradient(circle_at_50%_42%,#FFFFFF_0%,#F4EEFF_46%,#EAF1FF_80%,#ECFDF5_100%)]',
  },
  {
    year: '2025',
    chapterLabel: 'Autonomous AI Agents',
    headline: 'Embedded OpenAI, LangChain & WhatsApp AI cross-border',
    summary:
      'Upgraded every digital stack with autonomous AI agents, WhatsApp Cloud API bots, and automated SEO intelligence—serving founders across India, Dubai, and London.',
    deliverables: [
      '24/7 WhatsApp & web AI assistants synced to CRM',
      'Programmatic keyword & technical SEO automation',
      'Crossed 400+ shipped platforms in 3 countries',
    ],
    metricValue: '3 Regions',
    metricLabel: 'India · Dubai · London',
    IconComponent: GlossyBotVisorIcon,
    stageClass:
      'border-[#F6DDD6] bg-[radial-gradient(circle_at_50%_42%,#FFFFFF_0%,#FFF3E8_46%,#FCE7F3_80%,#EEF2FF_100%)]',
  },
  {
    year: '2026',
    chapterLabel: 'Unified Studio Scale',
    headline: '500+ projects delivered · 10 core services · 100% IP ownership',
    summary:
      'Today, Aiplicity (aiplicity.io) unites custom websites, mobile apps, white-label SaaS platforms, AI automation, and growth under one senior in-house team with flexible guided onboarding.',
    deliverables: [
      '500+ websites & enterprise platforms delivered',
      '4.98 / 5 client rating with 100% code ownership',
      'Complete edge-hosted engineering + growth under one roof',
    ],
    metricValue: '500+',
    metricLabel: 'Websites Delivered',
    IconComponent: GlossyRocketEngineIcon,
    stageClass:
      'border-[#DCE5FF] bg-[radial-gradient(circle_at_50%_42%,#FFFFFF_0%,#E8EEFF_46%,#F3E8FF_80%,#FFF0F6_100%)]',
  },
];

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate, onOpenLeadModal }) => {
  // Sticky Desktop Journey Scroller (2022 -> 2026)
  const [activeYearIdx, setActiveYearIdx] = useState(0);
  const timelineTrackRef = useRef<HTMLDivElement>(null);
  const programmaticLockRef = useRef<number>(0);

  const { scrollYProgress: timelineProgress } = useScroll({
    target: timelineTrackRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(timelineProgress, 'change', (latest) => {
    if (Date.now() < programmaticLockRef.current) return;
    if (typeof window !== 'undefined' && window.innerWidth >= 1024) {
      const clamped = Math.max(0, Math.min(0.999, latest));
      const nextStep = Math.floor(clamped * JOURNEY_CHAPTERS.length);
      setActiveYearIdx((prev) => (prev === nextStep ? prev : nextStep));
    }
  });

  const handleSelectYear = (idx: number) => {
    programmaticLockRef.current = Date.now() + 700;
    setActiveYearIdx(idx);
    if (typeof window !== 'undefined' && window.innerWidth >= 1024 && timelineTrackRef.current) {
      const rect = timelineTrackRef.current.getBoundingClientRect();
      const docTop = window.scrollY + rect.top;
      const scrollable = Math.max(1, timelineTrackRef.current.offsetHeight - window.innerHeight);
      const targetProgress = (idx + 0.35) / JOURNEY_CHAPTERS.length;
      window.scrollTo({ top: docTop + scrollable * targetProgress, behavior: 'smooth' });
    }
  };

  const handleNextYear = () => {
    handleSelectYear((activeYearIdx + 1) % JOURNEY_CHAPTERS.length);
  };

  // Staggered Parallax Editorial Cards (Offices + Pods)
  const officesSectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: officesProgress } = useScroll({
    target: officesSectionRef,
    offset: ['start end', 'end start'],
  });
  const card1Y = useTransform(officesProgress, [0, 0.55, 1], [68, 0, -20]);
  const card2Y = useTransform(officesProgress, [0, 0.55, 1], [125, 0, -34]);
  const card3Y = useTransform(officesProgress, [0, 0.55, 1], [180, 0, -18]);
  const innerFloatY = useTransform(officesProgress, [0.08, 0.85], [16, -10]);

  const currentChapter = JOURNEY_CHAPTERS[activeYearIdx];
  const ActiveYearIcon = currentChapter.IconComponent;

  return (
    <div className="bg-white overflow-x-clip">
      {/* SECTION 1: Luminous Editorial Hero Banner */}
      <section className="relative pt-10 pb-16 md:pt-14 md:pb-20 bg-[#FAFAFC] border-b border-slate-200/80 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none -top-24 left-1/2 -translate-x-1/2 absolute w-[860px] h-[360px] rounded-full bg-gradient-to-r from-[#0066FF]/12 via-[#7C3AED]/12 to-[#FF6B2C]/10 blur-3xl"
        />

        <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="hover:text-[#090F2E] cursor-pointer"
            >
              Home
            </button>
            <span aria-hidden="true">/</span>
            <span className="text-[#090F2E] font-semibold">About Us</span>
          </nav>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="mt-7 text-center max-w-4xl mx-auto"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-white border border-[#DCE5FA] px-4 py-1.5 text-xs font-bold text-[#0066FF] shadow-xs">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Building Autonomous AI &amp; Web Systems Since 2022</span>
            </span>

            <h1
              className="mt-5 font-display text-[clamp(2.2rem,4.4vw,4rem)] font-extrabold tracking-tight leading-[1.07] text-[#090F2E]"
              style={{ textWrap: 'balance' }}
            >
              <span>Autonomous AI &amp; software.</span>
              <br />
              <span className="inline-flex items-center justify-center gap-2.5 sm:gap-3.5 flex-wrap my-1">
                <GlossyGrowthOrbIcon className="w-[0.98em] h-[0.98em] drop-shadow-[0_14px_24px_rgba(59,56,245,0.38)] -rotate-6 shrink-0" />
                <span className="bg-gradient-to-r from-[#007BFF] via-[#6D28D9] to-[#FF6B2C] bg-clip-text text-transparent">
                  Engineered since 2022.
                </span>
                <GlossySparkleGemIcon className="w-[0.98em] h-[0.98em] drop-shadow-[0_14px_24px_rgba(236,72,153,0.38)] rotate-6 shrink-0" />
              </span>
            </h1>

            <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
              Founded in 2022 in Pune,{' '}
              <strong className="text-[#090F2E]">Aiplicity</strong> (
              <span className="font-semibold text-[#0066FF]">aiplicity.io</span>) blends enterprise
              custom development with proprietary AI SaaS products across India, Dubai &amp; London.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => onOpenLeadModal('Build With Aiplicity')}
                className="inline-flex items-center gap-2 aiplicity-btn-primary text-white text-sm font-bold px-6 py-3.5 rounded-xl cursor-pointer shadow-lg shadow-[#0066FF]/20"
              >
                <span>Start Your Project</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/clients')}
                className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 text-[#090F2E] border border-slate-200 text-sm font-bold px-5 py-3.5 rounded-xl cursor-pointer"
              >
                <span>Explore 500+ Client Work</span>
              </button>
            </div>
          </motion.div>

          {/* Hero Stat Bento Strip */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4"
          >
            {[
              {
                value: '2022',
                label: 'Year Founded in Pune',
                sub: 'Lane No. 2, Karve Nagar',
                Icon: GlossyCodeTerminalIcon,
                cardBg: 'from-[#EEF5FF] to-white border-[#D6E4FF]',
              },
              {
                value: '500+',
                label: 'Websites Delivered',
                sub: `${CLIENT_PORTFOLIO.length} Featured Previews`,
                Icon: GlossyRocketEngineIcon,
                cardBg: 'from-[#F4EEFF] to-white border-[#E4D8FF]',
              },
              {
                value: `${SERVICE_DIVISIONS.length} + ${DIGITAL_PRODUCTS.length}`,
                label: 'Services & SaaS Suite',
                sub: 'CRM · Scrnr · SEO · EduVerb',
                Icon: GlossySaaSModuleIcon,
                cardBg: 'from-[#ECFDF5] to-white border-[#C8F3DF]',
              },
              {
                value: '4.98 / 5',
                label: 'Client Trust Score',
                sub: 'India · Dubai · London',
                Icon: GlossyStarMedalIcon,
                cardBg: 'from-[#FFF4EC] to-white border-[#FED7AA]',
              },
            ].map((stat) => {
              const Icon = stat.Icon;
              return (
                <div
                  key={stat.label}
                  className={`rounded-[24px] bg-gradient-to-br ${stat.cardBg} border p-5 shadow-[0_14px_34px_-18px_rgba(9,15,46,0.12)] flex flex-col justify-between`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <Icon className="w-10 h-10 shrink-0 drop-shadow-sm" />
                    <span className="font-mono-nums text-2xl sm:text-3xl font-extrabold text-[#090F2E]">
                      {stat.value}
                    </span>
                  </div>
                  <div className="mt-4">
                    <div className="text-sm font-extrabold text-[#090F2E]">{stat.label}</div>
                    <div className="text-xs text-slate-500 mt-0.5">{stat.sub}</div>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* SECTION 2 (RIGHT BELOW HERO): Full-Screen Dark Cinematic Scroll Storytelling */}
      <AboutScrollShowcase onOpenLeadModal={onOpenLeadModal} />

      {/* SECTION 3: Sticky Scroll-Driven 2022–2026 Journey Scroller */}
      <section
        ref={timelineTrackRef}
        className="relative bg-white py-16 lg:py-0 lg:min-h-[260vh] border-t border-slate-100"
      >
        <div className="lg:sticky lg:top-16 lg:min-h-[calc(100vh-4rem)] flex flex-col justify-center py-8 lg:py-10">
          <div className="max-w-[1200px] w-full mx-auto px-4 sm:px-6">
            <div className="text-center max-w-2xl mx-auto mb-8">
              <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#0066FF]">
                Interactive Timeline · 2022 – 2026
              </p>
              <h2
                className="mt-1.5 font-display text-[clamp(1.85rem,3.4vw,2.85rem)] font-extrabold tracking-tight text-[#090F2E] leading-[1.08]"
                style={{ textWrap: 'balance' }}
              >
                Built year by year,{' '}
                <span className="bg-gradient-to-r from-[#007BFF] via-[#6D28D9] to-[#FF6B2C] bg-clip-text text-transparent">
                  since 2022
                </span>
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Scroll down or click any year below to explore how Aiplicity evolved.
              </p>
            </div>

            <div className="flex flex-col md:flex-row gap-5 lg:gap-6 items-stretch">
              {/* Left 3D Dock Year Rail */}
              <div
                role="tablist"
                aria-label="Aiplicity yearly milestones 2022 to 2026"
                className="flex md:flex-col items-center justify-between md:justify-start gap-2 overflow-x-auto md:overflow-visible bg-[#F8FAFF] border border-[#DCE5F8] rounded-[24px] p-2.5 shadow-[0_14px_34px_-16px_rgba(9,15,46,0.12)] shrink-0"
              >
                {JOURNEY_CHAPTERS.map((ch, idx) => {
                  const Icon = ch.IconComponent;
                  const isActive = idx === activeYearIdx;
                  return (
                    <button
                      key={ch.year}
                      role="tab"
                      aria-selected={isActive}
                      type="button"
                      onClick={() => handleSelectYear(idx)}
                      className={`px-3 py-2.5 md:w-20 rounded-2xl flex flex-col items-center justify-center gap-1 transition-all duration-150 shrink-0 cursor-pointer border ${
                        isActive
                          ? 'bg-[#090F2E] text-white border-[#1E2E70] shadow-[0_12px_24px_-6px_rgba(9,15,46,0.52)] scale-105'
                          : 'bg-white text-[#090F2E] border-[#E4ECFA] hover:border-[#B6C8F4] opacity-85 hover:opacity-100'
                      }`}
                    >
                      <Icon className="w-7 h-7 drop-shadow-sm" />
                      <span className="font-mono-nums text-[11px] font-extrabold">{ch.year}</span>
                    </button>
                  );
                })}

                <button
                  type="button"
                  onClick={handleNextYear}
                  aria-label="Next year milestone"
                  className="md:mt-auto w-12 md:w-20 h-11 rounded-2xl border border-[#DCE5F8] bg-white text-[#090F2E] hover:bg-[#090F2E] hover:text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              {/* Right Split Studio Card */}
              <div className="flex-1 bg-white rounded-[32px] border border-[#DCE5F8] shadow-[0_24px_60px_-24px_rgba(9,15,46,0.14)] p-6 sm:p-8 lg:p-10 overflow-hidden">
                <motion.div
                  key={currentChapter.year}
                  initial={{ opacity: 0.45, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch"
                >
                  <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
                    <div>
                      <div className="flex items-baseline gap-2 font-display">
                        <span className="text-5xl sm:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-[#007BFF] via-[#6D28D9] to-[#FF6B2C] bg-clip-text text-transparent font-mono-nums leading-none">
                          {currentChapter.year}
                        </span>
                        <span className="text-sm sm:text-base font-bold text-slate-400">
                          · {currentChapter.chapterLabel}
                        </span>
                      </div>

                      <h3 className="mt-4 font-display text-2xl sm:text-3xl font-extrabold text-[#090F2E] tracking-tight leading-tight">
                        {currentChapter.headline}
                      </h3>

                      <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                        {currentChapter.summary}
                      </p>

                      <ul className="mt-5 space-y-2.5">
                        {currentChapter.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-center gap-2.5 rounded-xl bg-[#F8FAFF] border border-[#E7EEFA] px-3.5 py-2.5 text-sm font-semibold text-[#090F2E]"
                          >
                            <span className="w-5 h-5 rounded-md bg-[#E8F1FF] flex items-center justify-center text-[#0066FF] shrink-0">
                              <Check className="w-3 h-3 stroke-[3]" />
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <button
                        type="button"
                        onClick={() => onOpenLeadModal(`Inquiry from ${currentChapter.year} Story`)}
                        className="inline-flex items-center gap-2 aiplicity-btn-primary text-white font-semibold text-sm px-5 py-3 rounded-xl cursor-pointer"
                      >
                        <span>Build with Aiplicity</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="lg:col-span-6 flex">
                    <div
                      className={`w-full rounded-[26px] border ${currentChapter.stageClass} p-6 sm:p-7 flex flex-col justify-between relative overflow-hidden`}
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
                            id={`aboutGrid_${currentChapter.year}`}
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
                        <rect width="420" height="420" fill={`url(#aboutGrid_${currentChapter.year})`} />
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
                        <span>Era {currentChapter.year} · Aiplicity</span>
                        <span className="font-mono-nums text-[#38BDF8]">Verified Milestone</span>
                      </div>

                      <div className="relative z-10 my-7 flex flex-col items-center justify-center">
                        <motion.div
                          initial={{ scale: 0.88, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                          className="w-40 h-40 sm:w-44 sm:h-44 rounded-[36px] bg-white/75 backdrop-blur-md border border-white shadow-[0_26px_54px_-18px_rgba(9,15,46,0.22)] flex items-center justify-center"
                        >
                          <div className="w-32 h-32 sm:w-36 sm:h-36 rounded-[30px] bg-gradient-to-br from-[#F8FAFF] to-[#EDF2FF] border border-[#DCE5F8] flex items-center justify-center shadow-inner">
                            <ActiveYearIcon className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-[0_18px_28px_rgba(9,15,46,0.26)]" />
                          </div>
                        </motion.div>
                      </div>

                      <div className="relative z-10 bg-white/95 backdrop-blur-sm rounded-2xl border border-white px-5 py-4 shadow-[0_18px_38px_-16px_rgba(9,15,46,0.16)] flex items-end justify-between gap-4">
                        <div>
                          <div className="text-xs font-semibold text-slate-500">
                            {currentChapter.metricLabel}
                          </div>
                          <div className="mt-1 font-display text-2xl sm:text-3xl font-extrabold text-[#090F2E] font-mono-nums leading-none">
                            {currentChapter.metricValue}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-[11px] font-bold text-[#0066FF] font-mono-nums">
                            Chapter {activeYearIdx + 1} / {JOURNEY_CHAPTERS.length}
                          </div>
                          <div className="mt-1.5 flex items-center gap-1 justify-end">
                            {JOURNEY_CHAPTERS.map((c, idx) => (
                              <span
                                key={c.year}
                                className={`h-1.5 rounded-full transition-all ${
                                  idx === activeYearIdx
                                    ? 'w-5 bg-[#0066FF]'
                                    : idx < activeYearIdx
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

      {/* SECTION 4: Staggered Parallax Offices, Leadership & Global Presence */}
      <section ref={officesSectionRef} className="py-20 md:py-28 bg-[#FAFAFC] border-t border-slate-200/80">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto">
            <p className="text-xs font-bold uppercase tracking-wider text-[#0066FF]">
              Leadership, Engineering Pods &amp; Hubs
            </p>
            <h2
              className="mt-2 font-display text-[clamp(1.9rem,3.6vw,3.15rem)] font-extrabold tracking-tight text-[#090F2E] leading-[1.09]"
              style={{ textWrap: 'balance' }}
            >
              Rooted in{' '}
              <span className="bg-gradient-to-r from-[#007BFF] via-[#6D28D9] to-[#FF6B2C] bg-clip-text text-transparent">
                Pune, Maharashtra
              </span>
              , trusted worldwide.
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Headquartered at Lane No. 2, Karve Nagar, Pune—serving ambitious founders across India, Dubai, and London.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8 items-start">
            <motion.article style={{ y: card1Y }} className="max-lg:!transform-none flex flex-col">
              <div className="relative h-[300px] rounded-[28px] overflow-hidden border border-[#DCE5FA] bg-[radial-gradient(circle_at_20%_18%,#EEF5FF_0%,#EFE9FF_55%,#FFEBF4_100%)] p-5 shadow-[0_18px_48px_-18px_rgba(9,15,46,0.12)]">
                <motion.div
                  style={{ y: innerFloatY }}
                  className="max-lg:!transform-none relative h-full flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between bg-white/95 rounded-2xl px-3.5 py-2.5 shadow-sm border border-white">
                    <div className="flex items-center gap-2">
                      <Building2 className="w-4 h-4 text-[#0066FF]" />
                      <span className="text-xs font-extrabold text-[#090F2E]">Pune HQ</span>
                    </div>
                    <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                      Est. 2022
                    </span>
                  </div>

                  <div className="rounded-2xl bg-gradient-to-br from-[#090F2E] via-[#131F5A] to-[#261B68] text-white p-4 shadow-lg">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-[#38BDF8]">
                      Maharashtra Studio
                    </div>
                    <div className="mt-1 text-sm font-extrabold">Karve Nagar Headquarters</div>
                    <p className="mt-1.5 text-[11px] text-blue-100/90 leading-relaxed flex items-start gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#38BDF8] shrink-0 mt-0.5" />
                      <span>Lane No. 2, Karve Nagar, Pune, Maharashtra</span>
                    </p>
                  </div>

                  <div className="flex items-center gap-2 bg-white/95 rounded-2xl px-3 py-2 border border-white shadow-sm">
                    <GlossyAnalyticsPulseIcon className="w-7 h-7 shrink-0" />
                    <span className="text-[11px] font-bold text-[#090F2E]">
                      Architecture · SaaS · Strategy Hub
                    </span>
                  </div>
                </motion.div>
              </div>

              <div className="pt-5 px-1">
                <h3 className="font-display text-xl font-extrabold text-[#090F2E]">
                  Pune Headquarters
                </h3>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                  Home to our core product architecture, full-stack engineering, and enterprise automation leadership since 2022.
                </p>
              </div>
            </motion.article>

            <motion.article style={{ y: card2Y }} className="max-lg:!transform-none flex flex-col">
              <div className="relative h-[300px] rounded-[28px] overflow-hidden border border-[#243478] bg-gradient-to-br from-[#090F2E] via-[#121F58] to-[#231955] text-white p-5 shadow-[0_22px_52px_-18px_rgba(9,15,46,0.45)]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none -top-10 -right-10 absolute w-40 h-40 rounded-full bg-[#7C3AED]/30 blur-2xl"
                />
                <motion.div
                  style={{ y: innerFloatY }}
                  className="max-lg:!transform-none relative h-full flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between bg-white/10 border border-white/15 rounded-2xl px-3.5 py-2.5">
                    <span className="inline-flex items-center gap-1.5 text-xs font-extrabold">
                      <Cpu className="w-3.5 h-3.5 text-[#38BDF8]" />
                      <span>AI &amp; Growth Studio</span>
                    </span>
                    <span className="text-[10px] font-mono-nums font-bold text-[#38BDF8]">
                      10 + 5 Suite
                    </span>
                  </div>

                  <div className="rounded-2xl bg-white/[0.08] border border-white/15 p-4">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-purple-200">
                      Full-Stack Execution
                    </div>
                    <div className="mt-1 text-sm font-extrabold">OpenAI · Web · Mobile · SEO</div>
                    <p className="mt-1.5 text-[11px] text-slate-300 leading-relaxed">
                      Unified product pods delivering custom web apps, WhatsApp bots, and automated CRM growth stacks.
                    </p>
                  </div>

                  <div className="flex items-center gap-2 bg-white text-[#090F2E] rounded-2xl px-3 py-2 shadow-sm">
                    <GlossyBoltOrbIcon className="w-7 h-7 shrink-0" />
                    <span className="text-[11px] font-bold">
                      Flexible Onboarding · 100% IP Owned
                    </span>
                  </div>
                </motion.div>
              </div>

              <div className="pt-5 px-1">
                <h3 className="font-display text-xl font-extrabold text-[#090F2E]">
                  Integrated Engineering Studio
                </h3>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                  Driving rapid web delivery, SEO automation, EdTech builds, and continuous client growth support across India.
                </p>
              </div>
            </motion.article>

            <motion.article style={{ y: card3Y }} className="max-lg:!transform-none flex flex-col">
              <div className="relative h-[300px] rounded-[28px] overflow-hidden border border-[#F5D6CE] bg-[radial-gradient(circle_at_80%_20%,#FFF4EC_0%,#FFF0F6_55%,#EEF2FF_100%)] p-5 shadow-[0_18px_48px_-18px_rgba(9,15,46,0.12)]">
                <motion.div
                  style={{ y: innerFloatY }}
                  className="max-lg:!transform-none relative h-full flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between bg-white/95 rounded-2xl px-3.5 py-2.5 border border-white shadow-sm">
                    <div className="flex items-center -space-x-2">
                      {(['siddharth', 'ananya', 'rohan'] as const).map((id) => (
                        <div
                          key={id}
                          className="w-8 h-8 rounded-xl overflow-hidden border-2 border-white bg-white shadow-xs"
                        >
                          <IndianFounderAvatar
                            avatarId={id}
                            name="Aiplicity leader"
                            className="w-full h-full"
                          />
                        </div>
                      ))}
                    </div>
                    <span className="text-[10px] font-bold text-[#6D28D9]">In-House Team</span>
                  </div>

                  <div className="rounded-2xl bg-white/95 border border-white p-4 shadow-sm">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-[#0066FF]">
                      AI &amp; Product Architecture
                    </div>
                    <div className="mt-1 text-sm font-extrabold text-[#090F2E]">
                      Led by Product Builders
                    </div>
                    <p className="mt-1 text-[11px] text-slate-600 leading-relaxed">
                      Including Saurav Sagar (AI/ML &amp; EduVerb Founder) alongside senior full-stack, UI/UX, and SEO specialists.
                    </p>
                  </div>

                  <div className="flex items-center justify-between bg-[#090F2E] text-white rounded-2xl px-3.5 py-2.5 shadow-sm">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-blue-100">
                      <Globe className="w-3.5 h-3.5 text-[#38BDF8]" />
                      <span>India · Dubai · London</span>
                    </span>
                    <GlossyVaultLockIcon className="w-6 h-6 shrink-0" />
                  </div>
                </motion.div>
              </div>

              <div className="pt-5 px-1">
                <h3 className="font-display text-xl font-extrabold text-[#090F2E]">
                  Leadership &amp; Global Reach
                </h3>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                  Direct collaboration with senior engineers and product builders—backed by transparent launch blueprints.
                </p>
              </div>
            </motion.article>
          </div>

          <div className="mt-16 rounded-[30px] bg-gradient-to-r from-[#090F2E] via-[#131F58] to-[#231955] text-white border border-[#243478] p-7 sm:p-9 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-[0_24px_60px_-24px_rgba(9,15,46,0.55)]">
            <div className="flex items-start gap-4 max-w-2xl">
              <GlossyRocketEngineIcon className="w-12 h-12 shrink-0 drop-shadow-md" />
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-bold text-[#7DD3FC]">
                  <Mail className="w-3.5 h-3.5" />
                  <span>enquire@aiplicity.io · hello@aiplicity.io</span>
                </div>
                <h3 className="mt-1 font-display text-xl sm:text-2xl font-extrabold tracking-tight">
                  Ready to build with a team shipping since 2022?
                </h3>
                <p className="mt-1 text-sm text-blue-100/90">
                  Book a 20-minute architecture &amp; growth discovery call with our Pune engineering team.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onOpenLeadModal('Discovery Call via About Us')}
                className="inline-flex items-center gap-2 aiplicity-btn-primary text-white text-sm font-bold px-6 py-3.5 rounded-xl cursor-pointer"
              >
                <span>Talk To Our Team</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/products')}
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/15 text-white border border-white/20 text-sm font-bold px-5 py-3.5 rounded-xl cursor-pointer"
              >
                <span>View Products</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

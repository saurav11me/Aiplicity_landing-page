import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  Play,
  Star,
  X,
  Zap,
} from 'lucide-react';
import {
  GlossyBotVisorIcon,
  GlossyCodeTerminalIcon,
  GlossyLayersStackIcon,
  GlossySparkleGemIcon,
  GlossyStarMedalIcon,
} from './Brand3DIcons';
import { INDUSTRY_3D_ICONS } from './Industry3DIcons';
import { HeroStudioShowcase } from './HeroStudioShowcase';
import { IndustryId, isValidDomainOrBrand } from '../utils/growthEngine';

interface HeroSectionProps {
  onOpenLeadModal: (prefillService?: string) => void;
  onRunGrowthAudit: (domain: string, industry: IndustryId) => void;
}

const ROTATING_WORDS = [
  { word: 'Websites', gradient: 'from-[#007BFF] via-[#5B3DF5] to-[#EC4899]' },
  { word: 'Mobile Apps', gradient: 'from-[#0066FF] via-[#7C3AED] to-[#FF6B2C]' },
  { word: 'AI Systems', gradient: 'from-[#090F2E] via-[#0066FF] to-[#7C3AED]' },
  { word: 'SEO Growth', gradient: 'from-[#5B3DF5] via-[#EC4899] to-[#FF6B2C]' },
  { word: 'SaaS Apps', gradient: 'from-[#007BFF] via-[#6D28D9] to-[#FF6B2C]' },
];

const MARQUEE_PARTNERS = [
  'Google Ads',
  'Shopify',
  'WhatsApp API',
  'Meta Ads',
  'Salesforce',
  'Stripe',
  'HubSpot',
  'Zapier',
  'YouTube',
  'EduVerb',
];

const INDUSTRY_OPTIONS: { id: IndustryId; label: string }[] = [
  { id: 'saas', label: 'SaaS & Tech' },
  { id: 'ecommerce', label: 'E-Commerce' },
  { id: 'edtech', label: 'EdTech & Education' },
  { id: 'healthcare', label: 'Healthcare' },
  { id: 'realestate', label: 'Real Estate' },
  { id: 'fintech', label: 'FinTech' },
  { id: 'hospitality', label: 'Travel & Hotels' },
  { id: 'restaurants', label: 'Food & Dining' },
  { id: 'creators', label: 'Creators & Media' },
  { id: 'agencies', label: 'B2B Agencies' },
  { id: 'logistics', label: 'Logistics & Auto' },
  { id: 'local', label: 'Local Brands' },
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenLeadModal,
  onRunGrowthAudit,
}) => {
  const [domainInput, setDomainInput] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState<IndustryId>('saas');
  const [industryMenuOpen, setIndustryMenuOpen] = useState(false);
  const [inputError, setInputError] = useState<string | null>(null);
  const [wordIndex, setWordIndex] = useState(0);
  const industryDropdownRef = useRef<HTMLDivElement>(null);
  const industryPanelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setWordIndex((prev) => (prev + 1) % ROTATING_WORDS.length);
    }, 2200);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!industryMenuOpen) return;
    const handleOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      const inTrigger = industryDropdownRef.current?.contains(target);
      const inPanel = industryPanelRef.current?.contains(target);
      if (!inTrigger && !inPanel) {
        setIndustryMenuOpen(false);
      }
    };
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIndustryMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, [industryMenuOpen]);

  const heroStageRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroStageRef,
    offset: ['start start', 'end start'],
  });

  // Video-matched 00:02 - 00:05 scroll spread & parallax transitions
  const phoneY = useTransform(scrollYProgress, [0, 1], [0, -28]);
  const phoneScale = useTransform(scrollYProgress, [0, 0.7], [1, 1.03]);
  const leftCardsY = useTransform(scrollYProgress, [0, 1], [0, -105]);
  const leftCardsX = useTransform(scrollYProgress, [0, 1], [0, -56]);
  const leftRotate = useTransform(scrollYProgress, [0, 1], [0, -5]);
  const rightCardsY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const rightCardsX = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const rightRotate = useTransform(scrollYProgress, [0, 1], [0, 5]);
  const estimatorY = useTransform(scrollYProgress, [0, 0.75], [0, 14]);
  const estimatorOpacity = useTransform(scrollYProgress, [0.1, 0.75], [1, 0.25]);

  const handleEstimateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidDomainOrBrand(domainInput)) {
      setInputError('Enter your website domain or brand name (e.g. acme.io).');
      return;
    }
    setInputError(null);
    onRunGrowthAudit(domainInput, selectedIndustry);
  };

  const currentWord = ROTATING_WORDS[wordIndex];
  const SelectedIndustryIcon = INDUSTRY_3D_ICONS[selectedIndustry];
  const selectedIndustryLabel =
    INDUSTRY_OPTIONS.find((opt) => opt.id === selectedIndustry)?.label || 'SaaS & Tech';

  return (
    <section
      ref={heroStageRef}
      id="top"
      className="relative pt-8 pb-16 md:pt-12 md:pb-20 overflow-x-clip bg-white"
    >
      {/* Subtle Aiplicity Brand Orbital Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 left-1/2 -translate-x-1/2 w-[1120px] h-[560px] rounded-full bg-gradient-to-b from-[#0066FF]/7 via-[#6D28D9]/5 to-transparent blur-3xl"
      />

      <div className="relative max-w-[1240px] mx-auto px-4 sm:px-6 text-center">
        {/* Top Rating Line (matching video 00:00) */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="inline-flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-slate-600 mb-4"
        >
          <span className="inline-flex items-center gap-1 font-bold text-[#090F2E]">
            <Star className="w-3.5 h-3.5 fill-[#0066FF] text-[#0066FF]" />
            <span className="font-mono-nums">Since 2022</span>
          </span>
          <span aria-hidden="true" className="text-slate-300">
            ·
          </span>
          <span>Custom web, AI &amp; SaaS studio · Pune</span>
        </motion.div>

        {/* Giant 2-Line Video-Matched Kinetic Headline with Aiplicity Brand Tiles */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-6xl mx-auto"
        >
          <h1
            className="font-display text-[clamp(1.95rem,3.85vw,3.65rem)] font-extrabold tracking-tight text-[#090F2E] leading-[1.12]"
            style={{ textWrap: 'balance' }}
          >
            <span className="inline-flex flex-wrap sm:flex-nowrap items-center justify-center gap-x-2.5 sm:gap-x-3 gap-y-1">
              <span className="whitespace-nowrap">Build Custom</span>
              <GlossyLayersStackIcon className="w-[0.98em] h-[0.98em] drop-shadow-[0_10px_20px_rgba(91,61,245,0.32)] align-middle shrink-0" />
              <span>Digital</span>
              <span className="relative inline-flex items-center justify-center overflow-hidden h-[1.12em] leading-[1.12] px-1">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={currentWord.word}
                    initial={{ y: 28, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -28, opacity: 0 }}
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    className={`inline-block bg-gradient-to-r ${currentWord.gradient} bg-clip-text text-transparent whitespace-nowrap`}
                  >
                    {currentWord.word}
                  </motion.span>
                </AnimatePresence>
              </span>
            </span>

            <br className="hidden sm:block" />

            <span className="inline-flex flex-wrap sm:flex-nowrap items-center justify-center gap-x-2.5 sm:gap-x-3 gap-y-1 mt-1">
              <span className="whitespace-nowrap">with Expert</span>
              <GlossyCodeTerminalIcon className="w-[0.98em] h-[0.98em] drop-shadow-[0_10px_20px_rgba(9,15,46,0.32)] align-middle shrink-0" />
              <span>Developers.</span>
            </span>
          </h1>

          <p className="mt-5 text-sm sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Custom websites, mobile apps, AI automation, and performance marketing—engineered in-house for scale.
          </p>

          {/* Primary + Secondary CTAs in Aiplicity Brand Gradient + Midnight Navy */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={() => onOpenLeadModal('Full Growth Ecosystem')}
              className="inline-flex items-center gap-2 aiplicity-btn-primary text-white font-semibold text-sm sm:text-base px-6 py-3.5 rounded-xl transition-all duration-150 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0066FF]"
            >
              <span>Get started for free</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => onOpenLeadModal('Live Platform Demo')}
              className="inline-flex items-center gap-2 bg-white hover:bg-[#F7F9FF] text-[#090F2E] border border-[#DCE4FA] font-semibold text-sm sm:text-base px-6 py-3.5 rounded-xl transition-all duration-150 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#090F2E]"
            >
              <Play className="w-4 h-4 fill-[#0066FF] text-[#0066FF]" />
              <span>Live Demo</span>
            </button>

            <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-slate-500 pl-1">
              <Check className="w-4 h-4 text-[#0066FF]" />
              <span>No credit card required</span>
            </span>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs sm:text-sm text-slate-500">
            <span>30+ Projects Shipped</span>
            <span aria-hidden="true">·</span>
            <span>100% Code &amp; IP Ownership</span>
            <span aria-hidden="true">·</span>
            <span>Flexible Kickoff &amp; Onboarding</span>
          </div>
        </motion.div>

        {/* Brand-Harmonized Center Device & Kinetic Orbiting Composition */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="relative mt-11 max-w-5xl mx-auto"
        >
          {/* Ambient Halo behind Center Showcase */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[540px] h-[360px] rounded-full bg-gradient-to-tr from-[#007BFF]/14 via-[#6D28D9]/12 to-[#FF6B2C]/10 blur-3xl -z-0"
          />

          {/* Left Orbiting Brand Elements */}
          <motion.div
            style={{ y: leftCardsY, x: leftCardsX, rotate: leftRotate }}
            className="hidden lg:flex flex-col items-end gap-5 absolute left-2 xl:left-6 top-6 z-10 animate-float-slow"
          >
            {/* 1. Brand Rating Proof Chip */}
            <div className="flex items-center gap-3 bg-white/95 border border-[#E2E8F8] shadow-[0_14px_34px_-10px_rgba(9,15,46,0.14)] rounded-2xl px-4 py-3 text-left mr-4">
              <GlossyStarMedalIcon className="w-10 h-10 shrink-0 drop-shadow-sm" />
              <div>
                <div className="text-sm font-extrabold text-[#090F2E] font-mono-nums">Since 2022</div>
                <div className="text-[11px] font-medium text-slate-500">30+ Projects Built</div>
              </div>
            </div>

            {/* 2. Dark Midnight Navy Studio Card */}
            <div className="w-[242px] rounded-2xl bg-[#090F2E] border border-[#223069] shadow-[0_20px_44px_-12px_rgba(9,15,46,0.45)] p-4 text-left text-white mr-12">
              <div className="flex items-center justify-between">
                <GlossyCodeTerminalIcon className="w-9 h-9 shrink-0" />
                <span className="text-[11px] font-mono-nums font-semibold text-[#38BDF8]">
                  In-House Dev
                </span>
              </div>
              <div className="mt-3 text-sm font-bold tracking-tight">Web, Android &amp; iOS</div>
              <div className="mt-0.5 text-[11px] text-slate-300">
                Custom code · SaaS · UI/UX
              </div>
            </div>

            {/* 3. Glossy Emblem + SEO Growth Sparkline Bars */}
            <div className="flex items-center gap-3.5 mr-2">
              <GlossySparkleGemIcon className="w-12 h-12 shrink-0 drop-shadow-[0_12px_22px_rgba(109,40,217,0.35)]" />
              <div className="bg-white/95 border border-[#E2E8F8] shadow-[0_14px_34px_-10px_rgba(9,15,46,0.14)] rounded-2xl px-4 py-3 text-left">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs font-bold text-[#090F2E]">SEO &amp; Traffic</span>
                  <span className="text-xs font-extrabold font-mono-nums text-[#0066FF]">
                    Technical + Local
                  </span>
                </div>
                <div className="mt-2 flex items-end gap-1 h-4">
                  {[35, 50, 46, 68, 82, 100].map((bar, i) => (
                    <span
                      key={i}
                      className="w-2.5 rounded-t bg-gradient-to-t from-[#0066FF] to-[#7C3AED]"
                      style={{ height: `${bar}%` }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Orbiting Brand Elements */}
          <motion.div
            style={{ y: rightCardsY, x: rightCardsX, rotate: rightRotate }}
            className="hidden lg:flex flex-col items-start gap-5 absolute right-2 xl:right-6 top-6 z-10 animate-float-delayed"
          >
            {/* 1. Paid Campaign Telemetry Card */}
            <div className="w-[238px] bg-white/95 border border-[#E2E8F8] shadow-[0_14px_34px_-10px_rgba(9,15,46,0.14)] rounded-2xl p-4 text-left ml-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#090F2E]">Google &amp; Meta Ads</span>
                <span className="text-xs font-extrabold font-mono-nums text-[#6D28D9]">
                  Live Sync
                </span>
              </div>
              <svg
                viewBox="0 0 180 42"
                className="w-full h-9 mt-2 overflow-visible"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="aiplicityWave" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#007BFF" />
                    <stop offset="60%" stopColor="#6D28D9" />
                    <stop offset="100%" stopColor="#FF6B2C" />
                  </linearGradient>
                </defs>
                <path
                  d="M 2 34 C 32 32, 48 20, 74 23 C 102 26, 118 9, 142 12 C 158 14, 168 6, 178 4"
                  fill="none"
                  stroke="url(#aiplicityWave)"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <circle cx="178" cy="4" r="4" fill="#FF6B2C" />
              </svg>
            </div>

            {/* 2. Cool-Indigo Proprietary Products Card */}
            <div className="w-[244px] rounded-2xl bg-[#F4F7FF] border border-[#DCE5FF] shadow-[0_14px_34px_-10px_rgba(9,15,46,0.12)] p-4 text-left ml-12">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#090F2E]">Aiplicity Products</span>
                <span className="text-[11px] font-mono-nums font-bold text-[#0066FF]">5 SaaS</span>
              </div>
              <div className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-medium text-slate-600">
                <span className="text-[#090F2E] font-semibold">CRM</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#090F2E] font-semibold">Scrnr</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#090F2E] font-semibold">EduVerb</span>
              </div>
            </div>

            {/* 3. Glossy WhatsApp & AI Automation Card */}
            <div className="flex items-center gap-3 bg-white/95 border border-[#E2E8F8] shadow-[0_14px_34px_-10px_rgba(9,15,46,0.14)] rounded-2xl px-4 py-3 text-left ml-2">
              <GlossyBotVisorIcon className="w-10 h-10 shrink-0 drop-shadow-sm" />
              <div>
                <div className="text-xs font-bold text-[#090F2E]">WhatsApp &amp; AI Bots</div>
                <div className="text-[11px] font-semibold text-[#0066FF]">
                  24/7 Lead Automation
                </div>
              </div>
            </div>
          </motion.div>

          {/* Center Interactive Aiplicity Studio Half-iPhone Showcase */}
          <motion.div
            style={{ y: phoneY, scale: phoneScale }}
            className="relative z-10 mx-auto flex justify-center"
          >
            <HeroStudioShowcase onOpenLeadModal={onOpenLeadModal} />
          </motion.div>

          {/* Overlapping Midnight Navy Interactive Estimator Bar */}
          <motion.form
            style={{ y: estimatorY, opacity: estimatorOpacity }}
            onSubmit={handleEstimateSubmit}
            noValidate
            className="-mt-11 relative z-30 max-w-2xl mx-auto bg-gradient-to-r from-[#090F2E] via-[#0E1742] to-[#090F2E] text-white rounded-2xl p-3 sm:p-4 shadow-[0_24px_60px_rgba(9,15,46,0.34)] border border-[#263675]"
          >
            <div className="flex items-center justify-between px-1 pb-2.5 text-xs text-slate-300">
              <span className="flex items-center gap-1.5 font-medium">
                <Zap className="w-3.5 h-3.5 text-[#38BDF8]" />
                Estimate your website, app &amp; marketing growth instantly
              </span>
              <span className="hidden sm:inline text-slate-400">Free 90-day roadmap</span>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
              <div ref={industryDropdownRef} className="relative shrink-0">
                <button
                  type="button"
                  id="hero-industry-select"
                  aria-label="Select industry"
                  aria-haspopup="listbox"
                  aria-expanded={industryMenuOpen}
                  onClick={() => setIndustryMenuOpen((prev) => !prev)}
                  className={`w-full sm:w-[192px] h-[46px] rounded-xl px-2.5 pr-3 flex items-center justify-between gap-2 text-sm font-semibold transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] border ${
                    industryMenuOpen
                      ? 'bg-[#172566] border-[#38BDF8]/70 text-white shadow-[0_0_0_3px_rgba(56,189,248,0.16)]'
                      : 'bg-[#121D52] hover:bg-[#19276B] border-[#2C3F8C] text-white'
                  }`}
                >
                  <span className="flex items-center gap-2 min-w-0">
                    <SelectedIndustryIcon className="w-6 h-6 shrink-0 drop-shadow-sm" />
                    <span className="truncate">{selectedIndustryLabel}</span>
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#7DD3FC] shrink-0 transition-transform duration-200 ${
                      industryMenuOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              </div>

              <label htmlFor="hero-domain-input" className="sr-only">
                Website domain or brand name
              </label>
              <input
                id="hero-domain-input"
                type="text"
                value={domainInput}
                onFocus={() => setIndustryMenuOpen(false)}
                onChange={(e) => {
                  setDomainInput(e.target.value);
                  if (inputError) setInputError(null);
                }}
                placeholder="Enter your website or brand (e.g. acme.io)"
                className="w-full sm:flex-1 h-[46px] shrink-0 bg-white text-[#090F2E] placeholder:text-slate-400 text-sm rounded-xl px-4 focus:outline-none focus:ring-2 focus:ring-[#38BDF8]"
              />

              <button
                type="submit"
                className="h-[46px] inline-flex items-center justify-center gap-1.5 aiplicity-btn-primary text-white font-semibold text-sm px-5 rounded-xl transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Start Growth</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Integrated Midnight-Navy 3D-Icon Industry Selector Drawer */}
            <AnimatePresence initial={false}>
              {industryMenuOpen && (
                <motion.div
                  ref={industryPanelRef}
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <div className="mt-3 pt-3 border-t border-white/12 text-left">
                    <div className="flex items-center justify-between gap-2 mb-2.5 px-0.5">
                      <span className="text-[11px] font-semibold tracking-wide text-blue-200/90">
                        Select your business vertical
                      </span>
                      <button
                        type="button"
                        onClick={() => setIndustryMenuOpen(false)}
                        aria-label="Close industry picker"
                        className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-400 hover:text-white transition-colors cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">Close</span>
                      </button>
                    </div>

                    <div
                      role="listbox"
                      aria-label="Industry options"
                      className="grid grid-cols-2 sm:grid-cols-3 gap-2"
                    >
                      {INDUSTRY_OPTIONS.map((option) => {
                        const isSelected = option.id === selectedIndustry;
                        const OptionIcon = INDUSTRY_3D_ICONS[option.id];
                        return (
                          <button
                            key={option.id}
                            type="button"
                            role="option"
                            aria-selected={isSelected}
                            onClick={() => {
                              setSelectedIndustry(option.id);
                              setIndustryMenuOpen(false);
                            }}
                            className={`group flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl border text-left transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
                              isSelected
                                ? 'bg-gradient-to-r from-[#0066FF]/30 via-[#5B3DF5]/28 to-[#7C3AED]/25 border-[#38BDF8]/75 text-white shadow-[0_8px_20px_-8px_rgba(56,189,248,0.5)]'
                                : 'bg-[#0F1948]/85 hover:bg-[#172462] border-[#25357A] hover:border-[#3D56B2] text-slate-200 hover:text-white'
                            }`}
                          >
                            <span className="flex items-center gap-2 min-w-0">
                              <OptionIcon className="w-6 h-6 shrink-0 transition-transform duration-150 group-hover:scale-105" />
                              <span className="text-xs font-semibold truncate">
                                {option.label}
                              </span>
                            </span>
                            {isSelected && (
                              <span className="w-4 h-4 rounded-full bg-[#38BDF8]/20 text-[#38BDF8] flex items-center justify-center shrink-0">
                                <Check className="w-2.5 h-2.5 stroke-[3]" />
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {inputError && (
              <p role="alert" className="mt-2 text-left text-xs text-rose-300 px-1">
                {inputError}
              </p>
            )}
          </motion.form>
        </motion.div>

        {/* Continuous Horizontal Partner Stack Marquee (matching video 00:04 - 00:06) */}
        <div className="mt-16 pt-8 border-t border-[#E6ECFA]">
          <p className="text-xs font-semibold tracking-wider text-slate-400">
            Built with proven stacks across 30+ client launches &amp; 5 SaaS platforms
          </p>

          <div className="mt-6 relative overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-white to-transparent z-10"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-white to-transparent z-10"
            />

            <div className="flex w-max animate-marquee-left items-center gap-12 sm:gap-16 py-1">
              {[...MARQUEE_PARTNERS, ...MARQUEE_PARTNERS].map((brand, idx) => (
                <span
                  key={`${brand}-${idx}`}
                  className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-[#090F2E]/70 hover:text-[#0066FF] transition-colors whitespace-nowrap select-none"
                >
                  {brand}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

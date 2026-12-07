import React, { useRef, useState } from 'react';
import {
  motion,
  MotionValue,
  useMotionTemplate,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from 'motion/react';
import { ArrowRight, CheckCircle2, Globe, ShieldCheck, Wifi } from 'lucide-react';
import {
  GlossyBotVisorIcon,
  GlossyGrowthOrbIcon,
  GlossyRocketEngineIcon,
  GlossySparkleGemIcon,
} from './Brand3DIcons';

interface AboutScrollShowcaseProps {
  onOpenLeadModal: (prefillService?: string) => void;
}

interface PhoneSlide {
  id: string;
  titleLines: [string, string];
  leadHighlight: string;
  bodyMuted: string;
  ctaLabel: string;
  phoneHeaderTag: string;
  phoneBadgeText: string;
  screenTint: string;
  ambientGlow: string;
  CenterIcon: React.FC<{ className?: string }>;
  pillFooterLabel: string;
  pillFooterSub: string;
}

const PHONE_SLIDES: PhoneSlide[] = [
  {
    id: 'ai-ecosystem',
    titleLines: ['24/7 Smart', 'Growth Stack'],
    leadHighlight: 'Built since 2022 to unite custom engineering, AI bots, and SEO.',
    bodyMuted:
      ' Our autonomous systems keep your website, CRM, and acquisition active round the clock—unlike fragmented agencies.',
    ctaLabel: 'Start Your Project',
    phoneHeaderTag: 'Aiplicity · Studio',
    phoneBadgeText: '30+ Built',
    screenTint: 'from-[#FFFFFF] via-[#F2F6FF] to-[#FCEEFF]',
    ambientGlow: 'bg-gradient-to-tr from-[#0066FF]/24 via-[#7C3AED]/20 to-[#FF6B2C]/16',
    CenterIcon: GlossyGrowthOrbIcon,
    pillFooterLabel: 'WhatsApp AI + CRM Live',
    pillFooterSub: 'Auto lead qualification 24/7',
  },
  {
    id: 'ownership-since-2022',
    titleLines: ['Safe & 100%', 'Owned By You'],
    leadHighlight: 'Every line of code and asset belongs strictly to your brand.',
    bodyMuted:
      ' Since 2022, Aiplicity has built 30+ custom websites, automation systems, and SaaS platforms from our Karve Nagar, Pune studio with zero vendor lock-in.',
    ctaLabel: 'Book Discovery Call',
    phoneHeaderTag: 'Aiplicity · Vault',
    phoneBadgeText: '100% IP',
    screenTint: 'from-[#FFFFFF] via-[#FFF1F7] to-[#F3ECFF]',
    ambientGlow: 'bg-gradient-to-tr from-[#EC4899]/24 via-[#F43F5E]/18 to-[#7C3AED]/18',
    CenterIcon: GlossySparkleGemIcon,
    pillFooterLabel: 'Source Code & Cloud Vault',
    pillFooterSub: 'Direct Git & Vercel ownership',
  },
  {
    id: 'pune-global-scale',
    titleLines: ['Pune HQ.', 'Global Scale'],
    leadHighlight: 'One in-house engineering and growth team under one roof.',
    bodyMuted:
      ' Headquartered at Lane No. 2, Karve Nagar, Pune—shipping custom web, mobile & AI builds globally with flexible launch schedules.',
    ctaLabel: 'Explore Solutions',
    phoneHeaderTag: 'Aiplicity · Global',
    phoneBadgeText: 'India · UAE · UK',
    screenTint: 'from-[#FFFFFF] via-[#EDF6FF] to-[#ECFDF5]',
    ambientGlow: 'bg-gradient-to-tr from-[#7C3AED]/22 via-[#38BDF8]/20 to-[#0066FF]/18',
    CenterIcon: GlossyRocketEngineIcon,
    pillFooterLabel: 'Karve Nagar, Pune HQ',
    pillFooterSub: 'Founded 2022 · Pune, India',
  },
];

type NarrativeToken =
  | { kind: 'word'; text: string }
  | { kind: 'icon'; id: 'orb' | 'gem' | 'bot' };

const NARRATIVE_TOKENS: NarrativeToken[] = [
  { kind: 'word', text: 'Aiplicity' },
  { kind: 'word', text: 'unites' },
  { kind: 'word', text: 'autonomous' },
  { kind: 'word', text: 'AI' },
  { kind: 'word', text: 'systems,' },
  { kind: 'icon', id: 'orb' },
  { kind: 'word', text: '30+' },
  { kind: 'word', text: 'shipped' },
  { kind: 'word', text: 'websites,' },
  { kind: 'word', text: 'custom' },
  { kind: 'word', text: 'software,' },
  { kind: 'icon', id: 'gem' },
  { kind: 'word', text: 'CRM' },
  { kind: 'word', text: 'automation' },
  { kind: 'word', text: 'and' },
  { kind: 'word', text: 'in-house' },
  { kind: 'word', text: 'strategy' },
  { kind: 'icon', id: 'bot' },
  { kind: 'word', text: 'trusted' },
  { kind: 'word', text: 'worldwide' },
  { kind: 'word', text: 'since' },
  { kind: 'word', text: '2022.' },
];

const ScrubInlineToken: React.FC<{
  token: NarrativeToken;
  index: number;
  total: number;
  progress: MotionValue<number>;
}> = ({ token, index, total, progress }) => {
  const start = 0.09 + (index / total) * 0.18;
  const end = Math.min(0.32, start + 0.045);
  const opacity = useTransform(progress, [0, start, end, 1], [0.22, 0.22, 1, 1]);
  const scale = useTransform(progress, [0, start, end, 1], [0.92, 0.92, 1, 1]);

  if (token.kind === 'icon') {
    const IconEl =
      token.id === 'orb' ? (
        <GlossyGrowthOrbIcon className="w-[1.08em] h-[1.08em] drop-shadow-[0_10px_22px_rgba(0,102,255,0.45)]" />
      ) : token.id === 'gem' ? (
        <GlossySparkleGemIcon className="w-[1.08em] h-[1.08em] drop-shadow-[0_10px_22px_rgba(236,72,153,0.45)]" />
      ) : (
        <GlossyBotVisorIcon className="w-[1.08em] h-[1.08em] drop-shadow-[0_10px_22px_rgba(124,58,237,0.45)]" />
      );

    return (
      <motion.span
        style={{ opacity, scale }}
        className="inline-flex items-center justify-center align-middle mx-1.5 -mt-1"
      >
        {IconEl}
      </motion.span>
    );
  }

  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.26em] will-change-[opacity]">
      {token.text}
    </motion.span>
  );
};

export const AboutScrollShowcase: React.FC<AboutScrollShowcaseProps> = ({ onOpenLeadModal }) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  // Switch active slide cleanly at 90-degree edge-on flip midpoints
  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    let next = 0;
    if (latest >= 0.89) {
      next = 2;
    } else if (latest >= 0.76) {
      next = 1;
    }
    setActiveSlideIndex((prev) => (prev === next ? prev : next));
  });

  // Phase 1: Centered "Why Aiplicity?" -> fades ghosted above narrative
  const whyOpacity = useTransform(
    scrollYProgress,
    [0, 0.05, 0.14, 0.36, 0.45, 1],
    [1, 1, 0.08, 0.08, 0, 0]
  );
  const whyY = useTransform(scrollYProgress, [0, 0.05, 0.14, 1], [0, 0, -155, -155]);
  const whyScale = useTransform(scrollYProgress, [0, 0.05, 0.14, 1], [1, 1, 0.9, 0.9]);

  // Phase 2 + 4: Narrative illuminates, then wipes cleanly left-to-right behind sweeping beam
  const paraOpacity = useTransform(scrollYProgress, [0, 0.07, 0.12, 0.54, 0.6, 1], [0, 0, 1, 1, 0, 0]);
  const paraY = useTransform(scrollYProgress, [0, 0.07, 0.12, 1], [28, 28, 0, 0]);
  const wipeLeftPct = useTransform(scrollYProgress, [0, 0.43, 0.57, 1], [0, 0, 102, 102]);
  const paraClipPath = useMotionTemplate`inset(0% 0% 0% ${wipeLeftPct}%)`;

  // Phase 3 -> 5: Slender iPhone rises dead-center, glides smoothly right (+232px), flips in 3D
  const phoneOpacity = useTransform(scrollYProgress, [0, 0.24, 0.3, 1], [0, 0, 1, 1]);
  const phoneY = useTransform(scrollYProgress, [0, 0.25, 0.38, 1], [540, 540, 0, 0]);
  const phoneX = useTransform(scrollYProgress, [0, 0.57, 0.66, 1], [0, 0, 232, 232]);

  const phoneRotateY = useTransform(
    scrollYProgress,
    [0, 0.72, 0.76, 0.8, 0.85, 0.89, 0.93, 1],
    [0, 0, 86, 0, 0, -86, 0, 0]
  );
  const phoneFlipScale = useTransform(
    scrollYProgress,
    [0, 0.72, 0.76, 0.8, 0.85, 0.89, 0.93, 1],
    [1, 1, 0.92, 1, 1, 0.92, 1, 1]
  );

  // Floating Brand3DIcons captured cleanly inside the centered phone screen
  const phoneIconsOpacity = useTransform(
    scrollYProgress,
    [0, 0.34, 0.4, 0.59, 0.65, 1],
    [0, 0, 1, 1, 0, 0]
  );
  const orbInsideY = useTransform(scrollYProgress, [0, 0.34, 0.44, 0.58, 1], [-48, -48, 0, 8, 8]);
  const orbInsideScale = useTransform(scrollYProgress, [0, 0.34, 0.42, 1], [0.76, 0.76, 1, 1]);
  const botInsideOpacity = useTransform(
    scrollYProgress,
    [0, 0.35, 0.42, 0.5, 0.55, 1],
    [0, 0, 1, 1, 0, 0]
  );
  const gemInsideOpacity = useTransform(
    scrollYProgress,
    [0, 0.36, 0.43, 0.47, 0.52, 1],
    [0, 0, 1, 1, 0, 0]
  );

  // Phase 4: Volumetric Luminous Aurora Beam sweeping horizontally behind phone
  const beamOpacity = useTransform(scrollYProgress, [0, 0.41, 0.46, 0.54, 0.59, 1], [0, 0, 1, 1, 0, 0]);
  const beamX = useTransform(scrollYProgress, [0, 0.41, 0.59, 1], [-640, -640, 720, 720]);

  // Phase 5: Left Story Copy + Phone Inner UI Overlay
  const sideContentOpacity = useTransform(scrollYProgress, [0, 0.61, 0.67, 1], [0, 0, 1, 1]);
  const sideContentX = useTransform(scrollYProgress, [0, 0.61, 0.67, 1], [-40, -40, 0, 0]);
  const studioScreenOverlayOpacity = useTransform(scrollYProgress, [0, 0.6, 0.66, 1], [0, 0, 1, 1]);

  const currentSlide = PHONE_SLIDES[activeSlideIndex];
  const SlideCenterIcon = currentSlide.CenterIcon;

  const jumpToProgress = (targetRatio: number) => {
    if (typeof window === 'undefined' || !trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const docTop = window.scrollY + rect.top;
    const scrollable = Math.max(1, trackRef.current.offsetHeight - window.innerHeight);
    window.scrollTo({
      top: docTop + scrollable * targetRatio,
      behavior: 'smooth',
    });
  };

  return (
    <section className="relative bg-[#070B24] text-white overflow-x-clip">
      {/* DESKTOP FULL-SCREEN CINEMATIC SCROLL STORYBOOK */}
      <div ref={trackRef} className="hidden lg:block relative h-[560vh]">
        <div className="sticky top-0 h-screen pt-16 flex items-center justify-center overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[460px] rounded-full bg-gradient-to-tr from-[#0066FF]/16 via-[#7C3AED]/18 to-[#FF6B2C]/14 blur-3xl"
          />

          <div className="relative w-full max-w-[1120px] mx-auto px-6 h-full flex items-center justify-center">
            {/* PHASE 1: Centered "Why Aiplicity?" */}
            <motion.div
              style={{ opacity: whyOpacity, y: whyY, scale: whyScale }}
              className="pointer-events-none select-none absolute inset-x-0 flex flex-col items-center justify-center text-center z-0"
            >
              <h2 className="font-display font-extrabold tracking-tight text-[clamp(3.2rem,6vw,5.4rem)] leading-none text-white">
                Why Aiplicity?
              </h2>
            </motion.div>

            {/* PHASE 2 (+ WIPE): Word-by-Word Scrubbed Narrative with Glossy Brand3DIcons */}
            <motion.div
              style={{ opacity: paraOpacity, y: paraY, clipPath: paraClipPath }}
              className="pointer-events-none absolute inset-x-0 z-10 max-w-4xl mx-auto text-center px-6"
            >
              <p className="font-display text-[clamp(1.9rem,3.3vw,3.1rem)] font-extrabold leading-[1.24] tracking-tight text-white">
                {NARRATIVE_TOKENS.map((tok, i) => (
                  <ScrubInlineToken
                    key={`tok-${i}`}
                    token={tok}
                    index={i}
                    total={NARRATIVE_TOKENS.length}
                    progress={scrollYProgress}
                  />
                ))}
              </p>
            </motion.div>

            {/* PHASE 4: Volumetric Luminous Aurora Beam Sweeping Behind Centered Phone */}
            <motion.div
              aria-hidden="true"
              style={{ opacity: beamOpacity, x: beamX }}
              className="pointer-events-none absolute z-10 flex items-center justify-between w-[640px] h-[112px]"
            >
              <div className="absolute inset-x-4 -inset-y-4 rounded-full bg-gradient-to-r from-[#FF4D2D]/55 via-[#EC4899]/55 to-[#6D28D9]/55 blur-2xl" />
              <div className="relative w-full h-full rounded-full bg-gradient-to-r from-[#FF5232] via-[#FF3E78] to-[#8B5CF6] p-2.5 flex items-center justify-between shadow-[0_0_65px_rgba(255,77,45,0.5)] border border-white/25">
                <div className="w-[92px] h-[92px] rounded-full bg-[radial-gradient(circle_at_35%_30%,#FFF1F2_0%,#FB7185_35%,#E11D48_100%)] shadow-[inset_0_2px_6px_rgba(255,255,255,0.7),0_8px_24px_rgba(225,29,72,0.55)] ring-2 ring-white/55" />
                <div className="w-[92px] h-[92px] rounded-full bg-[radial-gradient(circle_at_35%_30%,#FDF4FF_0%,#E879F9_38%,#7C3AED_100%)] shadow-[inset_0_2px_6px_rgba(255,255,255,0.7),0_8px_24px_rgba(124,58,237,0.55)] ring-2 ring-white/55" />
              </div>
            </motion.div>

            {/* PHASE 5 LEFT PANEL: Pagination Pill + Feature Title + Copy + Pill CTA */}
            <motion.div
              style={{ opacity: sideContentOpacity, x: sideContentX }}
              className="absolute left-6 xl:left-10 max-w-[475px] z-20"
            >
              <div className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.09] border border-white/15 px-3 py-2 backdrop-blur-md">
                {PHONE_SLIDES.map((s, idx) => {
                  const isActive = idx === activeSlideIndex;
                  const targetRatio = idx === 0 ? 0.68 : idx === 1 ? 0.82 : 0.96;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      aria-label={`View slide ${idx + 1}: ${s.titleLines.join(' ')}`}
                      onClick={() => jumpToProgress(targetRatio)}
                      className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                        isActive ? 'w-6 bg-white' : 'w-1.5 bg-white/35 hover:bg-white/60'
                      }`}
                    />
                  );
                })}
              </div>

              <motion.div
                key={currentSlide.id}
                initial={{ opacity: 0.25, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="mt-7"
              >
                <h3 className="font-display text-[clamp(2.45rem,4vw,3.45rem)] font-extrabold text-white tracking-tight leading-[1.06]">
                  {currentSlide.titleLines[0]}
                  <br />
                  {currentSlide.titleLines[1]}
                </h3>

                <p className="mt-4 text-sm sm:text-[15.5px] leading-relaxed text-slate-400">
                  <span className="text-slate-100 font-semibold">{currentSlide.leadHighlight}</span>
                  <span>{currentSlide.bodyMuted}</span>
                </p>

                <button
                  type="button"
                  onClick={() => onOpenLeadModal(currentSlide.titleLines.join(' '))}
                  className="mt-7 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#0066FF] via-[#6D28D9] to-[#FF6B2C] p-1.5 pl-5 text-sm font-bold text-white shadow-[0_18px_40px_-10px_rgba(0,102,255,0.52)] hover:scale-[1.02] transition-transform cursor-pointer"
                >
                  <span>{currentSlide.ctaLabel}</span>
                  <span className="w-8 h-8 rounded-full bg-white text-[#090F2E] flex items-center justify-center shadow-sm">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </button>
              </motion.div>
            </motion.div>

            {/* PHASE 3–5 CENTER -> RIGHT SLEEK SLIM IPHONE PRO (268×578, thin 6px bezel, 3D FLIP) */}
            <motion.div
              style={{
                opacity: phoneOpacity,
                y: phoneY,
                x: phoneX,
                perspective: 1200,
              }}
              className="absolute z-20 will-change-transform"
            >
              <motion.div
                style={{
                  rotateY: phoneRotateY,
                  scale: phoneFlipScale,
                  transformStyle: 'preserve-3d',
                }}
                className="relative"
              >
                {/* Ultra-thin subtle hardware buttons */}
                <div
                  aria-hidden="true"
                  className="absolute -left-[2px] top-[104px] w-[2px] h-7 rounded-l-sm bg-slate-500/70"
                />
                <div
                  aria-hidden="true"
                  className="absolute -left-[2px] top-[144px] w-[2px] h-11 rounded-l-sm bg-slate-500/70"
                />
                <div
                  aria-hidden="true"
                  className="absolute -right-[2px] top-[156px] w-[2px] h-14 rounded-r-sm bg-slate-500/70"
                />

                {/* Slim Slender Titanium-Obsidian Shell (zero bulky thick double border!) */}
                <div className="relative w-[268px] h-[576px] rounded-[44px] p-[6px] bg-gradient-to-b from-[#3E4B6E] via-[#0B1022] to-[#040610] shadow-[0_42px_100px_-18px_rgba(0,0,0,0.88),0_0_55px_-16px_rgba(0,102,255,0.42)] ring-1 ring-white/25">
                  {/* Sleek Edge-to-Edge Luminous iOS Screen */}
                  <div
                    className={`relative w-full h-full rounded-[38px] bg-gradient-to-b ${currentSlide.screenTint} overflow-hidden flex flex-col justify-between px-4 pt-2.5 pb-3 text-[#090F2E] transition-colors duration-300`}
                  >
                    {/* Crisp Authentic iOS Status Bar + Compact Dynamic Island */}
                    <div className="relative flex items-center justify-between px-1.5 pt-0.5 pb-1 text-[10px] font-bold text-[#090F2E] shrink-0">
                      <span className="font-mono-nums tracking-tight">9:41</span>

                      <div
                        aria-hidden="true"
                        className="w-[74px] h-[20px] rounded-full bg-[#05070E] flex items-center justify-end pr-2 shadow-inner"
                      >
                        <span className="w-2 h-2 rounded-full bg-[#132252] border border-[#3B59B6]/60" />
                      </div>

                      <div className="flex items-center gap-1 text-[#090F2E]">
                        <div className="flex items-end gap-[1.5px] h-2">
                          <span className="w-[2px] h-1 rounded-[0.5px] bg-[#090F2E]" />
                          <span className="w-[2px] h-1.5 rounded-[0.5px] bg-[#090F2E]" />
                          <span className="w-[2px] h-2 rounded-[0.5px] bg-[#090F2E]" />
                        </div>
                        <Wifi className="w-2.5 h-2.5 stroke-[2.6]" />
                        <div className="w-[17px] h-[9px] rounded-[2.5px] border border-[#090F2E]/75 p-[1.5px] flex items-center">
                          <div className="w-full h-full rounded-[1px] bg-[#090F2E]" />
                        </div>
                      </div>
                    </div>

                    {/* Centered Capture Stage: Crisp Brand3DIcons Settling Inside Slim Screen */}
                    <motion.div
                      style={{ opacity: phoneIconsOpacity }}
                      className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center"
                    >
                      <motion.div
                        style={{ y: orbInsideY, scale: orbInsideScale }}
                        className="relative -mt-20 ml-12"
                      >
                        <GlossyGrowthOrbIcon className="w-20 h-20 drop-shadow-[0_18px_32px_rgba(0,102,255,0.38)]" />
                      </motion.div>

                      <div className="w-full px-6 flex items-center justify-between mt-16">
                        <motion.div style={{ opacity: botInsideOpacity }}>
                          <GlossyBotVisorIcon className="w-16 h-16 drop-shadow-[0_16px_28px_rgba(124,58,237,0.38)]" />
                        </motion.div>
                        <motion.div style={{ opacity: gemInsideOpacity }} className="mt-6">
                          <GlossySparkleGemIcon className="w-14 h-14 drop-shadow-[0_16px_28px_rgba(236,72,153,0.4)]" />
                        </motion.div>
                      </div>
                    </motion.div>

                    {/* Slide-Specific Studio UI (Restored Elevated Frosted Pedestal + Clean Feed) */}
                    <motion.div
                      style={{ opacity: studioScreenOverlayOpacity }}
                      className="flex-1 flex flex-col justify-between py-2.5 relative z-10"
                    >
                      {/* Top Header Card */}
                      <div className="rounded-2xl bg-white/95 border border-[#E2EAFA] p-3 shadow-sm">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-1.5">
                            <img
                              src="/assets/aistudio/WhatsApp_Image_2026-11-21_at_11.44.12_AM_0b2cd4b2.jpeg"
                              alt="Aiplicity App"
                              className="h-3.5 w-auto object-contain mix-blend-multiply"
                              referrerPolicy="no-referrer"
                            />
                            <span className="text-[9.5px] font-bold text-slate-400">
                              {currentSlide.phoneHeaderTag}
                            </span>
                          </div>
                          <span className="text-[9px] font-mono-nums font-bold bg-[#0066FF] text-white px-2 py-0.5 rounded-full shrink-0">
                            {currentSlide.phoneBadgeText}
                          </span>
                        </div>
                        <div className="mt-2 h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                          <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-[#0066FF] via-[#7C3AED] to-[#FF6B2C]" />
                        </div>
                      </div>

                      {/* Elevated Luminous Frosted Disc Plinth + Crisp Brand3DIcons Centerpiece */}
                      <div className="relative my-auto flex flex-col items-center justify-center py-4">
                        <div
                          aria-hidden="true"
                          className={`pointer-events-none absolute w-40 h-40 rounded-full blur-2xl ${currentSlide.ambientGlow}`}
                        />
                        <div className="relative w-36 h-36 rounded-full bg-white/85 backdrop-blur-md border border-white shadow-[0_24px_48px_-14px_rgba(9,15,46,0.2)] flex items-center justify-center">
                          <SlideCenterIcon className="w-24 h-24 drop-shadow-[0_18px_28px_rgba(9,15,46,0.28)]" />
                        </div>
                      </div>

                      {/* Clean Bottom Telemetry Pill Card */}
                      <div className="space-y-1.5">
                        <div className="rounded-2xl bg-white/95 border border-[#E2EAFA] p-2.5 shadow-xs flex items-center gap-2.5">
                          <div className="w-7 h-7 rounded-xl bg-[#090F2E] text-white flex items-center justify-center shrink-0">
                            {activeSlideIndex === 1 ? (
                              <ShieldCheck className="w-3.5 h-3.5 text-[#38BDF8]" />
                            ) : activeSlideIndex === 2 ? (
                              <Globe className="w-3.5 h-3.5 text-[#38BDF8]" />
                            ) : (
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#38BDF8]" />
                            )}
                          </div>
                          <div className="min-w-0">
                            <div className="text-[10.5px] font-extrabold text-[#090F2E] truncate">
                              {currentSlide.pillFooterLabel}
                            </div>
                            <div className="text-[9.5px] text-slate-500 truncate">
                              {currentSlide.pillFooterSub}
                            </div>
                          </div>
                        </div>

                        <div className="rounded-xl bg-white/60 border border-white/70 px-3 py-1.5 flex items-center justify-between text-[9px] text-slate-500 font-semibold">
                          <span>Aiplicity · Since 2022</span>
                          <span className="font-mono-nums text-[#0066FF]">Since 2022 · Pune</span>
                        </div>
                      </div>
                    </motion.div>

                    {/* Crisp Home Indicator Pill */}
                    <div className="relative z-10 mx-auto w-24 h-1 rounded-full bg-[#090F2E]/80 shrink-0" />
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* MOBILE / TABLET CLEAN STACKED VERSION */}
      <div className="lg:hidden py-16 px-4 sm:px-6 max-w-2xl mx-auto space-y-12">
        <div className="text-center space-y-5">
          <p className="text-xs font-bold uppercase tracking-widest text-[#38BDF8]">
            Why Aiplicity?
          </p>
          <p className="font-display text-2xl sm:text-3xl font-extrabold leading-snug text-white">
            Aiplicity unites autonomous AI systems{' '}
            <GlossyGrowthOrbIcon className="inline w-7 h-7 align-middle mx-1" />, 30+ shipped
            websites, custom software{' '}
            <GlossySparkleGemIcon className="inline w-7 h-7 align-middle mx-1" /> and in-house
            strategy <GlossyBotVisorIcon className="inline w-7 h-7 align-middle mx-1" /> trusted
            since 2022.
          </p>
        </div>

        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {PHONE_SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setActiveSlideIndex(idx)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold border transition-colors cursor-pointer ${
                  idx === activeSlideIndex
                    ? 'bg-white text-[#090F2E] border-white'
                    : 'bg-white/10 text-slate-300 border-white/15'
                }`}
              >
                0{idx + 1} · {s.titleLines[0]}
              </button>
            ))}
          </div>

          <div className="rounded-3xl bg-white/[0.06] border border-white/15 p-6 text-center space-y-4">
            <div className="mx-auto w-20 h-20 rounded-full bg-white/95 flex items-center justify-center shadow-lg">
              <SlideCenterIcon className="w-14 h-14" />
            </div>
            <h3 className="font-display text-2xl font-extrabold text-white">
              {currentSlide.titleLines.join(' ')}
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              <span className="text-white font-semibold">{currentSlide.leadHighlight}</span>
              {currentSlide.bodyMuted}
            </p>
            <button
              type="button"
              onClick={() => onOpenLeadModal(currentSlide.titleLines.join(' '))}
              className="inline-flex items-center gap-2 aiplicity-btn-primary text-white text-sm font-bold px-5 py-3 rounded-xl cursor-pointer"
            >
              <span>{currentSlide.ctaLabel}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

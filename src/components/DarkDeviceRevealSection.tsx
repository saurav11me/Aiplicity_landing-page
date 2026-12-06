import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, Bell, CheckCircle2, Home, Layers, Sparkles, Cpu } from 'lucide-react';
import { IPhoneFrame } from './IPhoneFrame';
import {
  GlossyBotVisorIcon,
  GlossyCodeTerminalIcon,
  GlossyGlobeAdsIcon,
  GlossyRocketEngineIcon,
  GlossyShieldBadgeIcon,
  GlossySmartphoneIcon,
  GlossySparkleGemIcon,
} from './Brand3DIcons';

interface DarkDeviceRevealSectionProps {
  onOpenLeadModal: (prefillService?: string) => void;
}

export const DarkDeviceRevealSection: React.FC<DarkDeviceRevealSectionProps> = ({
  onOpenLeadModal,
}) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  // Explicit [0, ..., 1] endpoints so Chrome WAAPI ScrollTimeline never resets at scroll end
  const headlineOpacity = useTransform(scrollYProgress, [0, 0.14, 0.42, 1], [0.95, 0.95, 0.14, 0.14]);
  const headlineScale = useTransform(scrollYProgress, [0, 0.42, 1], [1, 0.92, 0.92]);

  // Flagship iPhone Pro rises smoothly into center spotlight
  const phoneY = useTransform(scrollYProgress, [0, 0.36, 1], [190, 0, -6]);
  const phoneScale = useTransform(scrollYProgress, [0, 0.36, 1], [0.84, 1, 1]);
  const phoneOpacity = useTransform(scrollYProgress, [0, 0.14, 1], [0.35, 1, 1]);

  // Sequential inner app cards gliding crisply into place inside the iPhone screen
  const heroCardY = useTransform(scrollYProgress, [0, 0.18, 0.42, 1], [18, 18, 0, 0]);
  const heroCardOpacity = useTransform(scrollYProgress, [0, 0.16, 0.4, 1], [0.25, 0.25, 1, 1]);

  const row1X = useTransform(scrollYProgress, [0, 0.24, 0.48, 1], [-26, -26, 0, 0]);
  const row1Opacity = useTransform(scrollYProgress, [0, 0.24, 0.48, 1], [0.15, 0.15, 1, 1]);

  const row2X = useTransform(scrollYProgress, [0, 0.32, 0.56, 1], [26, 26, 0, 0]);
  const row2Opacity = useTransform(scrollYProgress, [0, 0.32, 0.56, 1], [0.15, 0.15, 1, 1]);

  const row3X = useTransform(scrollYProgress, [0, 0.4, 0.64, 1], [-26, -26, 0, 0]);
  const row3Opacity = useTransform(scrollYProgress, [0, 0.4, 0.64, 1], [0.15, 0.15, 1, 1]);

  const row4X = useTransform(scrollYProgress, [0, 0.48, 0.72, 1], [26, 26, 0, 0]);
  const row4Opacity = useTransform(scrollYProgress, [0, 0.48, 0.72, 1], [0.15, 0.15, 1, 1]);

  // Flanking desktop glass callout cards sliding in once the iPhone settles
  const leftCalloutX = useTransform(scrollYProgress, [0, 0.38, 0.68, 1], [-56, -56, 0, 0]);
  const leftCalloutOpacity = useTransform(scrollYProgress, [0, 0.38, 0.68, 1], [0, 0, 1, 1]);
  const rightCalloutX = useTransform(scrollYProgress, [0, 0.46, 0.76, 1], [56, 56, 0, 0]);
  const rightCalloutOpacity = useTransform(scrollYProgress, [0, 0.46, 0.76, 1], [0, 0, 1, 1]);

  return (
    <section className="relative bg-[#070B24] text-white overflow-x-clip">
      {/* Dedicated Sticky iPhone Pro Studio Stage */}
      <div ref={trackRef} className="relative min-h-[210vh]">
        <div className="sticky top-0 h-screen flex flex-col items-center justify-center px-4 sm:px-6 overflow-hidden">
          {/* Luminous Studio Radial Halo */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[680px] h-[520px] rounded-full bg-gradient-to-tr from-[#0066FF]/22 via-[#7C3AED]/24 to-[#FF6B2C]/16 blur-3xl"
          />

          {/* Monumental Background Headline */}
          <motion.h2
            style={{ opacity: headlineOpacity, scale: headlineScale, textWrap: 'balance' }}
            className="pointer-events-none select-none absolute inset-x-4 text-center font-display font-extrabold tracking-tight text-[clamp(2rem,4.8vw,4.35rem)] leading-[1.08] text-white max-w-5xl mx-auto z-0"
          >
            Custom websites, iOS apps, AI automation, and digital growth—engineered in one studio.
          </motion.h2>

          {/* Center Composition: Left Callout + Flagship iPhone Pro + Right Callout */}
          <div className="relative z-10 max-w-[1180px] w-full mx-auto flex items-center justify-center gap-8 xl:gap-12">
            {/* Left Floating Glass Callout (Desktop) */}
            <motion.div
              style={{ x: leftCalloutX, opacity: leftCalloutOpacity }}
              className="hidden xl:flex flex-col w-[280px] rounded-[26px] border border-white/14 bg-white/[0.06] backdrop-blur-xl p-5 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.65)]"
            >
              <GlossyShieldBadgeIcon className="w-11 h-11 drop-shadow-[0_12px_20px_rgba(0,102,255,0.4)]" />
              <div className="mt-4 font-display text-lg font-extrabold text-white leading-snug">
                100% Source Code &amp; IP Ownership
              </div>
              <p className="mt-2 text-xs text-slate-300 leading-relaxed">
                Every Git repository, Figma design system, mobile build, and cloud deployment belongs
                exclusively to your business.
              </p>
              <div className="mt-4 pt-3 border-t border-white/10 flex items-center gap-2 text-[11px] font-bold text-[#38BDF8]">
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                <span>Zero vendor lock-in</span>
              </div>
            </motion.div>

            {/* Flagship iPhone Pro Hardware Mockup */}
            <motion.div
              style={{ y: phoneY, scale: phoneScale, opacity: phoneOpacity }}
              className="relative shrink-0"
            >
              <IPhoneFrame variant="full">
                    {/* App Header Bar */}
                    <div className="px-5 pt-2 pb-3 flex items-center justify-between border-b border-[#E7EEFA]">
                      <div className="flex items-center gap-2">
                        <img
                          src="/assets/aistudio/WhatsApp_Image_2026-11-21_at_11.44.12_AM_0b2cd4b2.jpeg"
                          alt="Aiplicity iOS Studio"
                          className="h-5 w-auto object-contain brightness-[1.06] contrast-[1.08] mix-blend-multiply"
                          referrerPolicy="no-referrer"
                        />
                        <span className="text-[11px] font-bold text-slate-400">Studio</span>
                      </div>
                      <div className="w-7 h-7 rounded-full bg-[#EEF4FF] border border-[#DCE5FF] flex items-center justify-center text-[#0066FF]">
                        <Bell className="w-3.5 h-3.5" />
                      </div>
                    </div>

                    {/* Main Scroll-Choreographed iOS App Body */}
                    <div className="flex-1 px-4 py-3.5 flex flex-col justify-between gap-3">
                      {/* Midnight-Sapphire Active Project Card */}
                      <motion.div
                        style={{ y: heroCardY, opacity: heroCardOpacity }}
                        className="relative overflow-hidden rounded-[22px] bg-gradient-to-br from-[#090F2E] via-[#131F5A] to-[#261B68] p-4 text-white shadow-[0_14px_30px_-10px_rgba(9,15,46,0.5)]"
                      >
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute -top-8 -right-8 w-28 h-28 rounded-full bg-gradient-to-br from-[#007BFF]/45 via-[#7C3AED]/35 to-[#FF6B2C]/35 blur-2xl"
                        />
                        <div className="relative flex items-start justify-between gap-2">
                          <div>
                            <div className="text-[10px] font-bold uppercase tracking-wider text-[#38BDF8]">
                              In-House Engineering Pod
                            </div>
                            <div className="mt-1 font-display text-[17px] font-extrabold leading-tight">
                              Your Custom Tech Stack
                            </div>
                          </div>
                          <span className="text-[10px] font-extrabold font-mono-nums text-white bg-white/12 border border-white/15 px-2 py-1 rounded-lg">
                            100% IP
                          </span>
                        </div>

                        {/* Clean Build Stage Track */}
                        <div className="relative mt-3.5">
                          <div className="flex items-center justify-between text-[10px] font-semibold text-blue-200 mb-1.5">
                            <span>UI/UX · Code · QA · Launch</span>
                            <span className="font-mono-nums text-white">Guided Kickoff</span>
                          </div>
                          <div className="h-1.5 w-full rounded-full bg-white/15 overflow-hidden">
                            <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-[#38BDF8] via-[#818CF8] to-[#FF6B2C]" />
                          </div>
                        </div>
                      </motion.div>

                      {/* 4 Custom 3D Service Modules Gliding In Sequentially */}
                      <div className="space-y-2">
                        <div className="px-1 flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-slate-400">
                          <span>Active Capabilities</span>
                          <span className="font-mono-nums text-[#0066FF]">10 Divisions</span>
                        </div>

                        <motion.div
                          style={{ x: row1X, opacity: row1Opacity }}
                          className="flex items-center justify-between gap-2.5 p-2.5 rounded-2xl bg-[radial-gradient(circle_at_14%_14%,#EEF6FF_0%,#F6F2FF_100%)] border border-[#DCE5FF]"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <GlossyCodeTerminalIcon className="w-9 h-9 shrink-0 drop-shadow-sm" />
                            <div className="min-w-0">
                              <div className="text-xs font-extrabold text-[#090F2E] truncate">
                                Custom Web &amp; SaaS
                              </div>
                              <div className="text-[10px] text-slate-500 truncate">
                                React · Next.js · Cloud APIs
                              </div>
                            </div>
                          </div>
                          <span className="text-[10px] font-bold text-[#0066FF] bg-white px-2 py-1 rounded-lg border border-[#DCE5FF] shrink-0">
                            Custom
                          </span>
                        </motion.div>

                        <motion.div
                          style={{ x: row2X, opacity: row2Opacity }}
                          className="flex items-center justify-between gap-2.5 p-2.5 rounded-2xl bg-[radial-gradient(circle_at_14%_14%,#F3EEFF_0%,#EEF6FF_100%)] border border-[#E4DBFA]"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <GlossySmartphoneIcon className="w-9 h-9 shrink-0 drop-shadow-sm" />
                            <div className="min-w-0">
                              <div className="text-xs font-extrabold text-[#090F2E] truncate">
                                iOS &amp; Android Apps
                              </div>
                              <div className="text-[10px] text-slate-500 truncate">
                                Native &amp; Cross-Platform
                              </div>
                            </div>
                          </div>
                          <span className="text-[10px] font-bold text-[#6D28D9] bg-white px-2 py-1 rounded-lg border border-[#E4DBFA] shrink-0">
                            Store Ready
                          </span>
                        </motion.div>

                        <motion.div
                          style={{ x: row3X, opacity: row3Opacity }}
                          className="flex items-center justify-between gap-2.5 p-2.5 rounded-2xl bg-[radial-gradient(circle_at_14%_14%,#ECFDF5_0%,#EBF5FF_100%)] border border-[#CBEFE2]"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <GlossyBotVisorIcon className="w-9 h-9 shrink-0 drop-shadow-sm" />
                            <div className="min-w-0">
                              <div className="text-xs font-extrabold text-[#090F2E] truncate">
                                AI &amp; WhatsApp Bots
                              </div>
                              <div className="text-[10px] text-slate-500 truncate">
                                CRM Sync · Automated Flows
                              </div>
                            </div>
                          </div>
                          <span className="text-[10px] font-bold text-[#047857] bg-white px-2 py-1 rounded-lg border border-[#CBEFE2] shrink-0">
                            24/7 Ops
                          </span>
                        </motion.div>

                        <motion.div
                          style={{ x: row4X, opacity: row4Opacity }}
                          className="flex items-center justify-between gap-2.5 p-2.5 rounded-2xl bg-[radial-gradient(circle_at_14%_14%,#FFF1F5_0%,#FFF4EA_100%)] border border-[#F8DCE8]"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <GlossyGlobeAdsIcon className="w-9 h-9 shrink-0 drop-shadow-sm" />
                            <div className="min-w-0">
                              <div className="text-xs font-extrabold text-[#090F2E] truncate">
                                SEO &amp; Digital Marketing
                              </div>
                              <div className="text-[10px] text-slate-500 truncate">
                                Technical SEO · Paid Media
                              </div>
                            </div>
                          </div>
                          <span className="text-[10px] font-bold text-[#E11D48] bg-white px-2 py-1 rounded-lg border border-[#F8DCE8] shrink-0">
                            Managed
                          </span>
                        </motion.div>
                      </div>
                    </div>

                    {/* Authentic iOS Bottom Tab Bar + Home Indicator */}
                    <div className="bg-white/95 backdrop-blur-md border-t border-[#E7EEFA] px-5 pt-2.5 pb-2">
                      <div className="grid grid-cols-4 gap-1 text-center">
                        <div className="flex flex-col items-center gap-0.5 text-[#0066FF]">
                          <Home className="w-4 h-4" />
                          <span className="text-[9px] font-bold">Studio</span>
                        </div>
                        <div className="flex flex-col items-center gap-0.5 text-slate-400">
                          <Layers className="w-4 h-4" />
                          <span className="text-[9px] font-semibold">Builds</span>
                        </div>
                        <div className="flex flex-col items-center gap-0.5 text-slate-400">
                          <Cpu className="w-4 h-4" />
                          <span className="text-[9px] font-semibold">AI Bots</span>
                        </div>
                        <div className="flex flex-col items-center gap-0.5 text-slate-400">
                          <Sparkles className="w-4 h-4" />
                          <span className="text-[9px] font-semibold">Products</span>
                        </div>
                      </div>
                      <div
                        aria-hidden="true"
                        className="mt-2.5 mx-auto w-[118px] h-[4.5px] rounded-full bg-[#090F2E]/85"
                      />
                    </div>
              </IPhoneFrame>
            </motion.div>

            {/* Right Floating Glass Callout (Desktop) */}
            <motion.div
              style={{ x: rightCalloutX, opacity: rightCalloutOpacity }}
              className="hidden xl:flex flex-col w-[280px] rounded-[26px] border border-white/14 bg-white/[0.06] backdrop-blur-xl p-5 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.65)]"
            >
              <GlossyRocketEngineIcon className="w-11 h-11 drop-shadow-[0_12px_20px_rgba(124,58,237,0.45)]" />
              <div className="mt-4 font-display text-lg font-extrabold text-white leading-snug">
                One Dedicated Delivery Team
              </div>
              <p className="mt-2 text-xs text-slate-300 leading-relaxed">
                Product designers, web &amp; mobile engineers, and AI automation specialists working
                directly with you from kickoff to launch.
              </p>
              <div className="mt-4 pt-3 border-t border-white/10 flex items-center gap-2 text-[11px] font-bold text-[#C4B5FD]">
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                <span>Direct Slack &amp; WhatsApp channel</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Clean Exit Callout Below Sticky Stage */}
      <div className="relative z-10 py-20 md:py-24 px-4 sm:px-6 text-center border-t border-white/10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[220px] rounded-full bg-gradient-to-r from-[#0066FF]/15 via-[#6D28D9]/18 to-[#FF6B2C]/14 blur-3xl"
        />
        <div className="relative max-w-4xl mx-auto">
          <h3 className="font-display text-[clamp(1.85rem,3.6vw,3rem)] font-extrabold tracking-tight text-white inline-flex flex-wrap items-center justify-center gap-3">
            <span>Start building with</span>
            <GlossySparkleGemIcon className="w-11 h-11 drop-shadow-[0_12px_22px_rgba(236,72,153,0.45)] shrink-0" />
            <span>Aiplicity today.</span>
          </h3>

          <div className="mt-7">
            <button
              type="button"
              onClick={() => onOpenLeadModal('Custom Software & AI Project')}
              className="inline-flex items-center gap-2 aiplicity-btn-primary text-white font-semibold text-sm sm:text-base px-6 py-3.5 rounded-xl transition-all cursor-pointer"
            >
              <span>Book a free discovery call</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

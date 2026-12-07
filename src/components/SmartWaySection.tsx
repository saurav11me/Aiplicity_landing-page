import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import {
  ArrowRight,
  Check,
  MousePointer2,
  Sparkles,
} from 'lucide-react';
import {
  FrostedAIGlassBubble,
  GlossyBoltOrbIcon,
  GlossyBotVisorIcon,
  GlossyCodeTerminalIcon,
  GlossyGoldenBellIcon,
  GlossyGrowthOrbIcon,
  GlossySaaSModuleIcon,
  GlossyShieldBadgeIcon,
  GlossySmartphoneIcon,
  GlossySparkleGemIcon,
  GlossyWhatsAppIcon,
  GlossyWorkflowIcon,
} from './Brand3DIcons';

interface SmartWaySectionProps {
  onSelectPillar: (title: string) => void;
}

const WORKFLOW_ROWS = [
  {
    id: 'WhatsApp Business Bot',
    label: 'WhatsApp Automation',
    IconComponent: GlossyWhatsAppIcon,
  },
  {
    id: 'AI Virtual Assistants',
    label: 'AI Sales Assistants',
    IconComponent: GlossyBotVisorIcon,
  },
  {
    id: 'CRM & Lead Automation',
    label: 'CRM & Lead Sync',
    IconComponent: GlossyWorkflowIcon,
  },
];

export const SmartWaySection: React.FC<SmartWaySectionProps> = ({ onSelectPillar }) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeWorkflow, setActiveWorkflow] = useState<string>('CRM & Lead Automation');
  const [automationActive, setAutomationActive] = useState(true);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Video-matched staggered entrance & upward lift parallax (00:01 - 00:08)
  const card1Y = useTransform(scrollYProgress, [0, 0.55, 1], [68, 0, -22]);
  const card2Y = useTransform(scrollYProgress, [0, 0.55, 1], [128, 0, -40]);
  const card3Y = useTransform(scrollYProgress, [0, 0.55, 1], [185, 0, -18]);
  const headingY = useTransform(scrollYProgress, [0, 0.32], [20, 0]);
  const innerFloatY = useTransform(scrollYProgress, [0.08, 0.85], [18, -12]);

  return (
    <section ref={sectionRef} id="solutions" className="py-20 md:py-28 bg-white overflow-x-clip">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Video-Matched Centered 3-Line Kinetic Headline with Flanking Glossy 3D Badges */}
        <motion.div
          style={{ y: headingY }}
          className="text-center max-w-4xl mx-auto"
        >
          <h2
            className="font-display text-[clamp(1.9rem,3.85vw,3.3rem)] font-extrabold tracking-tight leading-[1.12] text-[#090F2E]"
            style={{ textWrap: 'balance' }}
          >
            <span className="sm:whitespace-nowrap">Scale your digital business.</span>
            <br />
            <span className="inline-flex items-center justify-center gap-2.5 sm:gap-3.5 flex-wrap my-1">
              <GlossyGrowthOrbIcon className="w-[1.04em] h-[1.04em] drop-shadow-[0_12px_20px_rgba(59,56,245,0.42)] -rotate-6 shrink-0" />
              <span className="bg-gradient-to-r from-[#007BFF] via-[#6D28D9] to-[#FF6B2C] bg-clip-text text-transparent">
                The smart way.
              </span>
              <GlossySparkleGemIcon className="w-[1.04em] h-[1.04em] drop-shadow-[0_12px_20px_rgba(236,72,153,0.42)] rotate-6 shrink-0" />
            </span>
            <br />
            <span className="sm:whitespace-nowrap">No bloat. No silos. No guesswork.</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-500 max-w-xl mx-auto leading-relaxed">
            Web, apps, AI automation, and growth—built by one team.
          </p>
        </motion.div>

        {/* 3 Video-Matched Editorial Pillars: Luminous Pastel Visual Stage + Clean White Copy Below */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8 items-start">
          {/* PILLAR 01: Web, Mobile & Custom SaaS */}
          <motion.article style={{ y: card1Y }} className="group flex flex-col">
            {/* Top Frosted Pastel Stage */}
            <div className="relative h-[315px] rounded-[28px] overflow-hidden border border-[#E7DEFF] bg-[radial-gradient(circle_at_22%_18%,#FFE5F1_0%,#EFE9FF_48%,#E4ECFF_100%)] p-5 shadow-[0_18px_48px_-18px_rgba(9,15,46,0.12)]">
              {/* Ambient Glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-10 -left-10 w-44 h-44 rounded-full bg-[#0066FF]/15 blur-2xl"
              />

              <motion.div style={{ y: innerFloatY }} className="relative h-full w-full">
                {/* Right Tall Floating Dark/Light Preview Card */}
                <div className="absolute right-0 top-1 w-[56%] h-[238px] rounded-[22px] bg-white p-2 shadow-[0_22px_44px_-12px_rgba(9,15,46,0.2)] border border-white/80 flex flex-col">
                  <div className="relative flex-1 rounded-[16px] bg-gradient-to-br from-[#090F2E] via-[#1B2B7B] to-[#6D28D9] p-3 pl-7 text-white overflow-hidden flex flex-col justify-between text-right">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-6 -right-6 w-20 h-20 rounded-full bg-gradient-to-br from-[#FF6B2C]/65 to-[#EC4899]/40 blur-lg"
                    />
                    <div className="relative flex items-center justify-end gap-2">
                      <span className="text-[10px] font-semibold text-blue-200">Live</span>
                      <span className="text-[10px] font-mono-nums font-bold text-[#38BDF8]">
                        99/100
                      </span>
                    </div>
                    <div className="relative">
                      <div className="text-xs font-extrabold tracking-tight leading-snug">
                        Full-Stack
                        <br />
                        Studio
                      </div>
                      <div className="mt-2 ml-auto h-1.5 w-[88%] rounded-full bg-white/15 overflow-hidden">
                        <div className="h-full w-[86%] rounded-full bg-gradient-to-r from-[#38BDF8] via-[#A78BFA] to-[#FF6B2C]" />
                      </div>
                      <div className="mt-1.5 text-[10px] text-slate-300 font-mono-nums">
                        100% IP Owned
                      </div>
                    </div>
                  </div>
                </div>

                {/* Left Staggered White Notification Stack (matching 00:04 left column) */}
                <div className="relative z-10 w-[52%] pt-2 space-y-2.5">
                  <div className="flex items-center gap-2 bg-white/95 backdrop-blur-sm rounded-2xl px-2.5 py-2 shadow-[0_12px_26px_-8px_rgba(9,15,46,0.14)] border border-white">
                    <GlossyCodeTerminalIcon className="w-8 h-8 shrink-0 drop-shadow-sm" />
                    <div className="min-w-0">
                      <div className="text-[11px] font-bold text-[#090F2E] truncate">
                        Corporate Web
                      </div>
                      <div className="text-[10px] text-slate-500 font-mono-nums">
                        React · UI/UX
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 bg-white/95 backdrop-blur-sm rounded-2xl px-2.5 py-2 shadow-[0_12px_26px_-8px_rgba(9,15,46,0.14)] border border-white ml-2">
                    <GlossySmartphoneIcon className="w-8 h-8 shrink-0 drop-shadow-sm" />
                    <div className="min-w-0">
                      <div className="text-[11px] font-bold text-[#090F2E] truncate">
                        Android &amp; iOS
                      </div>
                      <div className="text-[10px] text-slate-500 font-mono-nums">
                        Cross-Platform
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 bg-white/95 backdrop-blur-sm rounded-2xl px-2.5 py-2 shadow-[0_12px_26px_-8px_rgba(9,15,46,0.14)] border border-white -ml-1">
                    <GlossySaaSModuleIcon className="w-8 h-8 shrink-0 drop-shadow-sm" />
                    <div className="min-w-0">
                      <div className="text-[11px] font-bold text-[#090F2E] truncate">
                        Custom SaaS
                      </div>
                      <div className="text-[10px] text-slate-500 font-mono-nums">
                        Admin · APIs
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom Floating Handle + Glossy 3D Action Orb with Cursor */}
                <div className="absolute left-2 bottom-2 z-20 flex items-center gap-2 bg-white rounded-full pl-2 pr-2.5 py-1.5 shadow-[0_16px_34px_-8px_rgba(9,15,46,0.22)] border border-slate-100">
                  <div className="w-6 h-6 rounded-full bg-[#090F2E] text-white text-[10px] font-bold flex items-center justify-center">
                    Ai
                  </div>
                  <span className="text-[11px] font-bold text-[#090F2E]">@aiplicity.dev</span>
                  <div className="relative flex items-center justify-center">
                    <GlossyBoltOrbIcon className="w-7 h-7 drop-shadow-[0_6px_12px_rgba(91,61,245,0.45)]" />
                    <MousePointer2 className="w-4 h-4 fill-[#090F2E] text-white absolute -bottom-1.5 -right-2 drop-shadow" />
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Clean Editorial White Area Below Stage */}
            <div className="pt-5 px-1">
              <span className="inline-block rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] font-semibold tracking-wider text-slate-600 font-mono-nums">
                STEP 01
              </span>
              <h3 className="mt-3 font-display text-xl sm:text-[22px] font-extrabold text-[#090F2E] tracking-tight">
                Web, Mobile &amp; Custom SaaS
              </h3>
              <p className="mt-2 text-sm sm:text-[15px] text-slate-500 leading-relaxed">
                Fast custom websites, Android/iOS apps, and SaaS with full IP ownership.
              </p>
              <button
                type="button"
                onClick={() => onSelectPillar('Website Development')}
                className="mt-3.5 inline-flex items-center gap-1.5 text-xs font-bold text-[#0066FF] hover:text-[#5B3DF5] transition-colors cursor-pointer"
              >
                <span>Explore engineering stack</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
          </motion.article>

          {/* PILLAR 02: AI & Business Automation */}
          <motion.article style={{ y: card2Y }} className="group flex flex-col">
            {/* Top Frosted Sky-Mint Pastel Stage */}
            <div className="relative h-[315px] rounded-[28px] overflow-hidden border border-[#D7ECFF] bg-[radial-gradient(circle_at_78%_18%,#DCFCE7_0%,#E0F2FE_52%,#EDE9FE_100%)] p-5 shadow-[0_18px_48px_-18px_rgba(9,15,46,0.12)]">
              {/* Frosted 3D Glassmorphic AI Bubble Top-Right (matching 00:04 middle bubble) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-2 right-3 rotate-12 drop-shadow-[0_16px_26px_rgba(91,61,245,0.34)]"
              >
                <FrostedAIGlassBubble className="w-[72px] h-[72px]" />
              </div>

              <motion.div
                style={{ y: innerFloatY }}
                className="relative z-10 h-full flex flex-col justify-center"
              >
                {/* Floating Prompt Pill */}
                <div className="inline-flex items-center gap-1.5 self-start bg-white/95 rounded-full px-3 py-1.5 shadow-sm border border-white mb-3">
                  <Sparkles className="w-3.5 h-3.5 text-[#0066FF]" />
                  <span className="text-[11px] font-semibold text-slate-600">
                    Select a workflow
                  </span>
                </div>

                {/* 3 Interactive Floating Selector Rows */}
                <div className="space-y-2.5">
                  {WORKFLOW_ROWS.map((row) => {
                    const isSelected = activeWorkflow === row.id;
                    const Icon3D = row.IconComponent;
                    return (
                      <button
                        key={row.id}
                        type="button"
                        onClick={() => setActiveWorkflow(row.id)}
                        className={`relative w-full flex items-center justify-between rounded-2xl px-3 py-2 bg-white text-left transition-all duration-150 cursor-pointer border ${
                          isSelected
                            ? 'border-[#0066FF] shadow-[0_14px_30px_-8px_rgba(0,102,255,0.28)] scale-[1.02]'
                            : 'border-white/90 shadow-[0_8px_20px_-8px_rgba(9,15,46,0.12)] hover:border-blue-200'
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <Icon3D className="w-8 h-8 shrink-0 drop-shadow-sm" />
                          <span className="text-xs sm:text-[13px] font-bold text-[#090F2E]">
                            {row.label}
                          </span>
                        </span>

                        <span
                          className={`relative w-5 h-5 rounded-full flex items-center justify-center transition-colors ${
                            isSelected
                              ? 'bg-[#0066FF] text-white'
                              : 'border border-slate-200 bg-slate-50 text-transparent'
                          }`}
                        >
                          <Check className="w-3 h-3 stroke-[3]" />
                          {isSelected && (
                            <MousePointer2 className="w-4 h-4 fill-[#090F2E] text-white absolute -bottom-2.5 -right-2.5 drop-shadow" />
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            </div>

            {/* Clean Editorial White Area Below Stage */}
            <div className="pt-5 px-1">
              <span className="inline-block rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] font-semibold tracking-wider text-slate-600 font-mono-nums">
                STEP 02
              </span>
              <h3 className="mt-3 font-display text-xl sm:text-[22px] font-extrabold text-[#090F2E] tracking-tight">
                AI &amp; Business Automation
              </h3>
              <p className="mt-2 text-sm sm:text-[15px] text-slate-500 leading-relaxed">
                Automate WhatsApp, AI chat, and CRM follow-ups with 24/7 instant routing.
              </p>
              <button
                type="button"
                onClick={() => onSelectPillar('AI & Business Automation')}
                className="mt-3.5 inline-flex items-center gap-1.5 text-xs font-bold text-[#0066FF] hover:text-[#5B3DF5] transition-colors cursor-pointer"
              >
                <span>Explore automation workflows</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
          </motion.article>

          {/* PILLAR 03: Marketing, SEO & Digital Products */}
          <motion.article style={{ y: card3Y }} className="group flex flex-col">
            {/* Top Frosted Lavender-Sunset Pastel Stage */}
            <div className="relative h-[315px] rounded-[28px] overflow-hidden border border-[#F3DDF5] bg-[radial-gradient(circle_at_75%_22%,#FFE8F3_0%,#F2EAFF_52%,#E5EEFF_100%)] p-5 shadow-[0_18px_48px_-18px_rgba(9,15,46,0.12)]">
              <motion.div style={{ y: innerFloatY }} className="relative h-full flex items-center justify-center">
                {/* Main Crisp Floating White Console Card (matching 00:05 right card) */}
                <div className="w-full rounded-[22px] bg-white/96 backdrop-blur-sm p-4 shadow-[0_22px_44px_-14px_rgba(9,15,46,0.18)] border border-white">
                  {/* Profile / Brand Row */}
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#0066FF] via-[#6D28D9] to-[#FF6B2C] text-white text-xs font-extrabold flex items-center justify-center">
                        Ai
                      </div>
                      <div>
                        <div className="text-xs font-bold text-[#090F2E]">@aiplicity.growth</div>
                        <div className="text-[10px] font-semibold text-slate-400">
                          SEO · Paid Ads · Social Ops
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Interactive Switch Row */}
                  <div className="mt-3 flex items-center justify-between rounded-xl bg-[#F7F9FF] border border-[#E2E8F8] px-3 py-2">
                    <span className="flex items-center gap-2 text-[11px] font-bold text-[#090F2E]">
                      <GlossyShieldBadgeIcon className="w-5 h-5 shrink-0" />
                      <span>100% Managed Growth</span>
                    </span>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={automationActive}
                      aria-label="Toggle Managed Agency Suite"
                      onClick={() => setAutomationActive((prev) => !prev)}
                      className={`relative w-10 h-5.5 rounded-full p-0.5 transition-colors cursor-pointer flex items-center ${
                        automationActive
                          ? 'bg-gradient-to-r from-[#0066FF] to-[#6D28D9] justify-end'
                          : 'bg-slate-300 justify-start'
                      }`}
                    >
                      <span className="w-4.5 h-4.5 rounded-full bg-white shadow-sm block" />
                    </button>
                  </div>

                  {/* Connected Channels / Products List */}
                  <div className="mt-3">
                    <div className="text-[10px] font-bold tracking-wider uppercase text-slate-400 mb-1.5">
                      Active Channels &amp; Products
                    </div>
                    <div className="space-y-1.5">
                      {[
                        { name: 'Google & Meta Ads', status: '3.8x' },
                        { name: 'SEO Automation & Reels', status: 'Live Ops' },
                        { name: 'CRM · EduVerb · Tests', status: 'Live' },
                      ].map((item) => (
                        <div
                          key={item.name}
                          className="flex items-center justify-between text-[11px] py-1 px-2 rounded-lg bg-slate-50/90"
                        >
                          <span className="font-semibold text-[#090F2E]">{item.name}</span>
                          <span className="inline-flex items-center gap-1 font-mono-nums font-bold text-[#0066FF]">
                            {item.status}
                            <Check className="w-3 h-3" />
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Floating Sculpted 3D Golden Notification Bell Bottom Right (matching 00:05 gold bell) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-1 right-2 z-20 -rotate-12 drop-shadow-[0_14px_24px_rgba(255,107,44,0.42)]"
              >
                <GlossyGoldenBellIcon className="w-16 h-16" />
              </div>
            </div>

            {/* Clean Editorial White Area Below Stage */}
            <div className="pt-5 px-1">
              <span className="inline-block rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] font-semibold tracking-wider text-slate-600 font-mono-nums">
                STEP 03
              </span>
              <h3 className="mt-3 font-display text-xl sm:text-[22px] font-extrabold text-[#090F2E] tracking-tight">
                Marketing, SEO &amp; Products
              </h3>
              <p className="mt-2 text-sm sm:text-[15px] text-slate-500 leading-relaxed">
                Scale demand with Google/Meta Ads, SEO, plus Aiplicity CRM and EduVerb.
              </p>
              <button
                type="button"
                onClick={() => onSelectPillar('Digital Marketing')}
                className="mt-3.5 inline-flex items-center gap-1.5 text-xs font-bold text-[#0066FF] hover:text-[#5B3DF5] transition-colors cursor-pointer"
              >
                <span>Explore growth &amp; products</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
};

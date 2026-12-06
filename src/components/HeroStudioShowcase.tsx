import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUpRight,
  Bot,
  Check,
  Code2,
  MessageSquare,
  Smartphone,
  TrendingUp,
} from 'lucide-react';
import { IPhoneFrame } from './IPhoneFrame';

type StudioTabId = 'dev' | 'ai' | 'growth';

interface HeroStudioShowcaseProps {
  onOpenLeadModal: (prefillService?: string) => void;
}

const STUDIO_TABS: { id: StudioTabId; label: string }[] = [
  { id: 'dev', label: 'Build' },
  { id: 'ai', label: 'AI Bots' },
  { id: 'growth', label: 'Growth' },
];

const GROWTH_BARS = [
  { month: 'M1', pct: 32 },
  { month: 'M2', pct: 46 },
  { month: 'M3', pct: 42 },
  { month: 'M4', pct: 64 },
  { month: 'M5', pct: 76 },
  { month: 'M6', pct: 88 },
  { month: 'Now', pct: 100 },
];

export const HeroStudioShowcase: React.FC<HeroStudioShowcaseProps> = ({
  onOpenLeadModal,
}) => {
  const [activeTab, setActiveTab] = useState<StudioTabId>('dev');
  const [userInteracted, setUserInteracted] = useState(false);

  // Subtle auto-preview cycle until the visitor clicks a tab
  useEffect(() => {
    if (userInteracted) return;
    const order: StudioTabId[] = ['dev', 'ai', 'growth'];
    const timer = window.setInterval(() => {
      setActiveTab((prev) => order[(order.indexOf(prev) + 1) % order.length]);
    }, 4800);
    return () => window.clearInterval(timer);
  }, [userInteracted]);

  const handleSelectTab = (id: StudioTabId) => {
    setUserInteracted(true);
    setActiveTab(id);
  };

  return (
    <IPhoneFrame variant="half" className="text-left">
      {/* Top Studio App Header Bar with Segmented Mode Switcher */}
      <div className="px-3.5 sm:px-4 pt-2 pb-2.5 bg-white border-b border-[#E6ECF8] flex items-center justify-between gap-2">
        <img
          src="/assets/aistudio/WhatsApp_Image_2026-11-21_at_11.44.12_AM_0b2cd4b2.jpeg"
          alt="Aiplicity workspace"
          className="h-4 sm:h-[18px] w-auto object-contain brightness-[1.06] contrast-[1.08] mix-blend-multiply shrink-0"
          referrerPolicy="no-referrer"
        />

        <div
          role="tablist"
          aria-label="Preview Aiplicity capabilities"
          className="inline-flex items-center gap-0.5 p-0.5 rounded-xl bg-[#F1F5FD] border border-[#E2E9FA]"
        >
          {STUDIO_TABS.map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleSelectTab(tab.id)}
                className={`px-2 sm:px-2.5 py-1 rounded-lg text-[10px] sm:text-[11px] font-bold transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#0066FF] ${
                  isSelected
                    ? 'bg-[#090F2E] text-white shadow-sm'
                    : 'text-slate-600 hover:text-[#090F2E]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Dynamic Studio Viewport (pb-16 clears the overlapping Estimator bar cleanly) */}
      <div className="p-3.5 sm:p-4 pb-16 min-h-[296px] flex flex-col justify-between">
          <AnimatePresence mode="wait">
            {activeTab === 'dev' && (
              <motion.div
                key="dev"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-3.5"
              >
                {/* Architectural Split Canvas: Live Build Blueprint + Performance Ring */}
                <div className="relative overflow-hidden rounded-2xl bg-[#090F2E] text-white p-4 border border-[#1E2C66]">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-10 -right-10 w-36 h-36 rounded-full bg-gradient-to-br from-[#0066FF]/45 via-[#6D28D9]/35 to-[#FF6B2C]/30 blur-2xl"
                  />

                  <div className="relative flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 text-[11px] font-medium text-blue-200">
                        <Code2 className="w-3.5 h-3.5 text-[#38BDF8] shrink-0" />
                        <span>In-House Engineering</span>
                      </div>
                      <div className="mt-1.5 text-lg sm:text-xl font-extrabold tracking-tight leading-snug">
                        Web, iOS &amp; Android
                      </div>
                      <div className="mt-1 text-[11px] text-slate-300">
                        Custom code · Full IP ownership
                      </div>
                    </div>

                    {/* Radial Performance Gauge */}
                    <div className="relative w-16 h-16 shrink-0 flex items-center justify-center">
                      <svg viewBox="0 0 64 64" className="w-full h-full -rotate-90" aria-hidden="true">
                        <defs>
                          <linearGradient id="studioGauge" x1="0" y1="0" x2="1" y2="1">
                            <stop offset="0%" stopColor="#38BDF8" />
                            <stop offset="55%" stopColor="#8B5CF6" />
                            <stop offset="100%" stopColor="#FF6B2C" />
                          </linearGradient>
                        </defs>
                        <circle
                          cx="32"
                          cy="32"
                          r="26"
                          fill="none"
                          stroke="rgba(255,255,255,0.12)"
                          strokeWidth="5"
                        />
                        <circle
                          cx="32"
                          cy="32"
                          r="26"
                          fill="none"
                          stroke="url(#studioGauge)"
                          strokeWidth="5"
                          strokeLinecap="round"
                          strokeDasharray="163.4"
                          strokeDashoffset="6"
                        />
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-sm font-extrabold font-mono-nums text-white leading-none">
                          99
                        </span>
                        <span className="text-[9px] font-medium text-blue-200 mt-0.5">Speed</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Delivery Sprint Track */}
                <div className="rounded-2xl bg-white border border-[#E4EAF8] divide-y divide-[#EEF2FC]">
                  {[
                    { title: 'UI/UX & Brand System', meta: 'Day 3', done: true },
                    { title: 'Web, Android & iOS Build', meta: 'Day 14', done: true },
                    { title: 'Cloud Launch & Source Handover', meta: '100% IP', done: true },
                  ].map((step) => (
                    <div
                      key={step.title}
                      className="px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs"
                    >
                      <span className="flex items-center gap-2 font-semibold text-[#090F2E] min-w-0">
                        <span className="w-4 h-4 rounded-md bg-[#EEF4FF] text-[#0066FF] flex items-center justify-center shrink-0">
                          <Check className="w-3 h-3 stroke-[2.75]" />
                        </span>
                        <span className="truncate">{step.title}</span>
                      </span>
                      <span className="font-mono-nums text-[11px] font-bold text-slate-500 shrink-0">
                        {step.meta}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Action Strip */}
                <div className="flex items-center justify-between pt-0.5 px-1">
                  <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-500">
                    <Smartphone className="w-3.5 h-3.5 text-[#5B3DF5]" />
                    <span>React · Flutter · Custom SaaS</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenLeadModal('Website & Mobile App Development')}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#0066FF] hover:text-[#5B3DF5] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Scope a build</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            )}

            {activeTab === 'ai' && (
              <motion.div
                key="ai"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-3"
              >
                {/* Live WhatsApp & AI Qualification Conversation */}
                <div className="rounded-2xl bg-white border border-[#E4EAF8] p-3.5 space-y-2.5">
                  <div className="flex items-center justify-between text-[11px] text-slate-500 pb-2 border-b border-[#EEF2FC]">
                    <span className="inline-flex items-center gap-1.5 font-bold text-[#090F2E]">
                      <MessageSquare className="w-3.5 h-3.5 text-[#0066FF]" />
                      WhatsApp &amp; AI Desk
                    </span>
                    <span className="font-mono-nums font-semibold text-[#6D28D9]">24/7 Active</span>
                  </div>

                  {/* Customer Message */}
                  <div className="bg-[#F3F6FD] rounded-2xl rounded-tl-md px-3 py-2 text-xs text-[#090F2E] max-w-[88%]">
                    Need an e-commerce app + WhatsApp order bot for our brand.
                  </div>

                  {/* AI Reply */}
                  <div className="ml-auto bg-gradient-to-r from-[#090F2E] to-[#1D2D7A] text-white rounded-2xl rounded-tr-md px-3 py-2 text-xs max-w-[90%]">
                    <div className="flex items-center gap-1 text-[10px] text-blue-200 font-semibold mb-0.5">
                      <Bot className="w-3 h-3 text-[#38BDF8]" />
                      <span>Aiplicity AI · 9s reply</span>
                    </div>
                    Estimate ready &amp; discovery call booked for today at 4:00 PM.
                  </div>
                </div>

                {/* Instant CRM Sync Metrics */}
                <div className="grid grid-cols-2 gap-2.5">
                  <div className="rounded-xl bg-white border border-[#E4EAF8] px-3.5 py-2.5">
                    <div className="text-[11px] text-slate-500">Reply Speed</div>
                    <div className="mt-0.5 text-base font-extrabold font-mono-nums text-[#0066FF]">
                      &lt; 12 sec
                    </div>
                  </div>
                  <div className="rounded-xl bg-white border border-[#E4EAF8] px-3.5 py-2.5">
                    <div className="text-[11px] text-slate-500">Time Saved</div>
                    <div className="mt-0.5 text-base font-extrabold font-mono-nums text-[#6D28D9]">
                      34 hrs/wk
                    </div>
                  </div>
                </div>

                {/* Action Strip */}
                <div className="flex items-center justify-between pt-0.5 px-1">
                  <span className="text-[11px] font-medium text-slate-500">
                    Synced with CRM &amp; ReachIt
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenLeadModal('AI & Business Automation')}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#0066FF] hover:text-[#5B3DF5] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Automate workflow</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            )}

            {activeTab === 'growth' && (
              <motion.div
                key="growth"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-3"
              >
                {/* Performance Chart Stage */}
                <div className="rounded-2xl bg-white border border-[#E4EAF8] p-3.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <div>
                      <div className="text-[11px] font-medium text-slate-500">
                        SEO &amp; Acquisition Suite
                      </div>
                      <div className="text-lg font-extrabold text-[#090F2E] tracking-tight">
                        Full-Funnel <span className="text-xs font-semibold text-slate-500">Managed</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-extrabold text-[#6D28D9]">
                        SEO + Ads
                      </div>
                      <div className="text-[10px] text-slate-500">Google &amp; Meta Sync</div>
                    </div>
                  </div>

                  {/* Clean Vertical Velocity Bars */}
                  <div className="mt-4 flex items-end justify-between gap-2 h-20 pt-2">
                    {GROWTH_BARS.map((bar, idx) => (
                      <div key={bar.month} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
                        <div
                          className={`w-full rounded-t-md transition-all duration-300 ${
                            idx === GROWTH_BARS.length - 1
                              ? 'bg-gradient-to-t from-[#0066FF] via-[#6D28D9] to-[#FF6B2C]'
                              : 'bg-[#DCE7FF]'
                          }`}
                          style={{ height: `${bar.pct}%` }}
                        />
                        <span className="text-[10px] font-mono-nums text-slate-400">
                          {bar.month}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Channel Summary Strip */}
                <div className="rounded-xl bg-[#F2F6FF] border border-[#DCE6FF] px-3.5 py-2.5 flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#090F2E]">
                    <TrendingUp className="w-3.5 h-3.5 text-[#0066FF]" />
                    <span>SEO · Paid Ads · EduVerb</span>
                  </span>
                  <span className="font-mono-nums font-bold text-[#0066FF]">Flexible Setup</span>
                </div>

                {/* Action Strip */}
                <div className="flex items-center justify-between pt-0.5 px-1">
                  <span className="text-[11px] font-medium text-slate-500">
                    100% Code &amp; IP Ownership
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenLeadModal('Digital Marketing & SEO')}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#0066FF] hover:text-[#5B3DF5] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Scale demand</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
    </IPhoneFrame>
  );
};

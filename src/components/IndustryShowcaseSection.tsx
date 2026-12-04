import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2, Clock, Code2 } from 'lucide-react';
import { INDUSTRY_CASES } from '../data/aiplicityData';
import { IndustryId } from '../utils/growthEngine';
import { GlossyBoltOrbIcon, GlossyShieldBadgeIcon } from './Brand3DIcons';
import { INDUSTRY_3D_ICONS } from './Industry3DIcons';

interface IndustryShowcaseSectionProps {
  onOpenLeadModal: (prefillService?: string) => void;
}

export const IndustryShowcaseSection: React.FC<IndustryShowcaseSectionProps> = ({
  onOpenLeadModal,
}) => {
  const [selectedIndustry, setSelectedIndustry] = useState<IndustryId>('saas');

  const activeCase =
    INDUSTRY_CASES.find((item) => item.id === selectedIndustry) || INDUSTRY_CASES[0];
  const ActiveIndustryIcon = INDUSTRY_3D_ICONS[activeCase.id];

  return (
    <section
      id="industries"
      className="py-20 md:py-28 bg-[#F8FAFF] border-y border-[#E4ECFA] overflow-x-clip"
    >
      <div className="max-w-[1180px] mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto">
          <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#5B3DF5]">
            Industry Solution Blueprints · {INDUSTRY_CASES.length} Specialized Verticals
          </p>
          <h2
            className="mt-2 font-display text-[clamp(2rem,3.8vw,3.15rem)] font-extrabold tracking-tight text-[#090F2E] leading-[1.08]"
            style={{ textWrap: 'balance' }}
          >
            Custom digital systems for{' '}
            <span className="bg-gradient-to-r from-[#0077FF] via-[#7C3AED] to-[#FF5A1F] bg-clip-text text-transparent">
              every industry
            </span>
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Select your vertical to explore the exact web apps, AI automations, and marketing
            workflows our in-house engineers build for your business.
          </p>
        </div>

        {/* Custom 3D Logo-Above-Text Industry Grid (All 12 Verticals) */}
        <div
          role="tablist"
          aria-label="Industry solution blueprints"
          className="mt-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3"
        >
          {INDUSTRY_CASES.map((item) => {
            const isActive = item.id === selectedIndustry;
            const IndustryIcon = INDUSTRY_3D_ICONS[item.id];
            return (
              <button
                key={item.id}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => setSelectedIndustry(item.id)}
                className={`group relative overflow-hidden flex flex-col items-center justify-center text-center rounded-[22px] border px-3 py-4 transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-br from-[#090F2E] via-[#131F5A] to-[#231955] text-white border-[#1E2E70] shadow-[0_18px_36px_-14px_rgba(9,15,46,0.5)] -translate-y-0.5'
                    : 'bg-white text-[#090F2E] border-[#E2EAF8] hover:border-[#B6C8F4] hover:shadow-[0_14px_28px_-16px_rgba(9,15,46,0.18)] hover:-translate-y-0.5'
                }`}
              >
                {isActive && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-8 -right-8 w-20 h-20 rounded-full bg-gradient-to-br from-[#007BFF]/45 via-[#7C3AED]/35 to-[#FF6B2C]/35 blur-2xl"
                  />
                )}
                <div className="relative z-10 flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
                  <IndustryIcon className="w-11 h-11 drop-shadow-[0_10px_16px_rgba(9,15,46,0.22)]" />
                </div>
                <span
                  className={`relative z-10 mt-2.5 text-xs sm:text-[13px] font-bold tracking-tight leading-snug ${
                    isActive ? 'text-white' : 'text-[#090F2E]'
                  }`}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Redesigned Industry Solution Blueprint Studio (Zero Fake Revenue / Zero Guarantee Claims) */}
        <div className="mt-8 rounded-[32px] border border-[#DCE5F8] bg-white p-4 sm:p-6 shadow-[0_24px_60px_-24px_rgba(9,15,46,0.14)]">
          <motion.div
            key={activeCase.id}
            initial={{ opacity: 0.45, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
          >
            {/* Left Column: Midnight-Sapphire Blueprint Brief */}
            <div className="lg:col-span-5 relative overflow-hidden rounded-[26px] bg-gradient-to-br from-[#090F2E] via-[#131F5A] to-[#261B68] text-white p-6 sm:p-7 flex flex-col justify-between">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-16 -right-16 w-52 h-52 rounded-full bg-gradient-to-br from-[#007BFF]/45 via-[#6D28D9]/35 to-[#FF6B2C]/35 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-20 -left-16 w-48 h-48 rounded-full bg-[#38BDF8]/15 blur-3xl"
              />

              <div className="relative z-10">
                <div className="flex items-center gap-3.5">
                  <ActiveIndustryIcon className="w-12 h-12 shrink-0 drop-shadow-[0_12px_20px_rgba(0,0,0,0.35)]" />
                  <div className="min-w-0">
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-[#38BDF8]">
                      {activeCase.label} Solution Blueprint
                    </span>
                    <span className="block text-xs text-blue-200/90 mt-0.5 truncate">
                      {activeCase.sectorTagline}
                    </span>
                  </div>
                </div>

                <h3
                  className="mt-6 font-display text-2xl sm:text-[1.7rem] font-extrabold tracking-tight leading-[1.16] text-white"
                  style={{ textWrap: 'balance' }}
                >
                  {activeCase.headline}
                </h3>

                <p className="mt-3.5 text-sm text-slate-300 leading-relaxed">
                  {activeCase.summary}
                </p>

                {/* Authentic Service Commitments */}
                <div className="mt-6 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-white/[0.07] border border-white/10 px-3.5 py-3">
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold text-blue-200">
                      <Clock className="w-3.5 h-3.5 text-[#38BDF8] shrink-0" />
                      <span>Typical Delivery</span>
                    </div>
                    <div className="mt-1 text-sm font-extrabold font-mono-nums text-white">
                      {activeCase.typicalTimeline}
                    </div>
                  </div>
                  <div className="rounded-2xl bg-white/[0.07] border border-white/10 px-3.5 py-3">
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold text-blue-200">
                      <Code2 className="w-3.5 h-3.5 text-[#A78BFA] shrink-0" />
                      <span>Code Ownership</span>
                    </div>
                    <div className="mt-1 text-sm font-extrabold text-white">
                      100% Yours
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative z-10 mt-7 pt-5 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => onOpenLeadModal(`${activeCase.label} Custom Solution`)}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 aiplicity-btn-primary text-white text-sm font-semibold px-5 py-3 rounded-xl transition-all cursor-pointer whitespace-nowrap"
                >
                  <span>Plan your {activeCase.label} build</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right Column: Luminous Pastel Architecture Matrix */}
            <div className="lg:col-span-7 rounded-[26px] border border-[#E6DCF8] bg-[radial-gradient(circle_at_84%_16%,#EFF6FF_0%,#F3EEFF_54%,#FFF1F5_100%)] p-5 sm:p-6 flex flex-col justify-between">
              <div className="rounded-2xl bg-white/95 backdrop-blur-sm border border-white p-5 sm:p-6 shadow-[0_18px_40px_-16px_rgba(9,15,46,0.14)] flex-1 flex flex-col justify-between">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-display text-base sm:text-lg font-extrabold text-[#090F2E]">
                        What We Engineer for {activeCase.label}
                      </h4>
                      <GlossyShieldBadgeIcon className="w-4 h-4 shrink-0" />
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">{activeCase.deliveryFocus}</p>
                  </div>

                  <span className="text-xs font-bold text-[#5B3DF5] sm:text-right shrink-0">
                    4 Core Modules
                  </span>
                </div>

                {/* 2x2 Numbered Solution Blueprint Cards */}
                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {activeCase.solutions.map((sol, idx) => (
                    <div
                      key={sol.title}
                      className="rounded-2xl bg-[#F8FAFF] border border-[#E6EEFB] p-4 hover:border-[#C5D5FA] transition-colors flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-mono-nums font-extrabold text-[#0066FF]">
                            0{idx + 1}
                          </span>
                          <span className="text-[11px] font-bold text-[#5B3DF5]">{sol.tag}</span>
                        </div>
                        <h5 className="mt-2 font-display text-sm font-extrabold text-[#090F2E] leading-snug">
                          {sol.title}
                        </h5>
                        <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                          {sol.detail}
                        </p>
                      </div>
                      <div className="mt-3 flex items-center gap-1.5 text-[11px] font-semibold text-slate-500">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#0066FF] shrink-0" />
                        <span>Built in-house to spec</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Recommended Stack Footer */}
                <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-slate-600">
                  <GlossyBoltOrbIcon className="w-4 h-4 shrink-0" />
                  <span className="font-bold text-[#090F2E]">Recommended Stack:</span>
                  {activeCase.stackUsed.map((tool, index) => (
                    <React.Fragment key={tool}>
                      <span>{tool}</span>
                      {index < activeCase.stackUsed.length - 1 && (
                        <span aria-hidden="true" className="text-slate-300">
                          ·
                        </span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

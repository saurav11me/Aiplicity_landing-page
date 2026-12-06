import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Calendar,
  CheckCircle2,
  ClipboardList,
  Compass,
  CreditCard,
  MapPin,
  QrCode,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Ticket,
  Users,
} from 'lucide-react';
import {
  GlossyGlobeAdsIcon,
  GlossyRocketEngineIcon,
} from './Brand3DIcons';
import { YATRA_RAJGIR_STEPS } from '../data/yatraProductData';

type YatraTabId = 'listings' | 'bookings' | 'qr-entry' | 'settlements';

const YATRA_TABS: {
  id: YatraTabId;
  label: string;
  badge?: string;
  icon: React.FC<{ className?: string }>;
}[] = [
  { id: 'listings', label: 'Listings & Slots', badge: 'Shared Cap', icon: Calendar },
  { id: 'bookings', label: 'Online + Counter', badge: 'Unified', icon: ClipboardList },
  { id: 'qr-entry', label: 'QR Entry Gate', badge: 'Staff Scan', icon: QrCode },
  { id: 'settlements', label: 'Staff & Reports', badge: 'Roles', icon: Users },
];

/** Dual Visual: Mobile Travel App Preview + Business SaaS Dashboard Preview (Badged Product Preview) */
export const YatraHeroDualPreview: React.FC<{ onExploreClick: () => void }> = ({
  onExploreClick,
}) => (
  <div className="relative pt-11 pb-8 px-1 sm:px-4">
    <div
      aria-hidden="true"
      className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[460px] h-[340px] rounded-full bg-gradient-to-tr from-[#0EA5E9]/22 via-[#6D28D9]/20 to-[#0066FF]/20 blur-3xl"
    />

    <div className="relative z-10 grid grid-cols-1 sm:grid-cols-12 gap-3.5 items-stretch">
      {/* Left/Top: Mobile Travel App Preview */}
      <div className="sm:col-span-5 rounded-[26px] bg-white text-[#090F2E] border-2 border-[#090F2E] shadow-[0_28px_60px_-20px_rgba(9,15,46,0.3)] p-3.5 flex flex-col justify-between space-y-3">
        <div className="flex items-center justify-between gap-2 text-[9px] font-bold">
          <span className="inline-flex items-center gap-1 text-[#0066FF]">
            <Smartphone className="w-3 h-3" />
            <span>YatraSathi Travel</span>
          </span>
          <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 font-extrabold">
            Product preview
          </span>
        </div>

        <div className="rounded-2xl bg-[radial-gradient(circle_at_20%_15%,#E0F2FE_0%,#F3E8FF_85%)] border border-[#DCE5FA] p-3 space-y-2">
          <div className="flex items-center justify-between text-[9px] text-slate-600 font-semibold">
            <span className="inline-flex items-center gap-1 text-[#090F2E] font-bold">
              <MapPin className="w-3 h-3 text-[#0066FF]" /> Rajgir Circuit
            </span>
            <span>Heritage · Nature</span>
          </div>
          <div className="text-xs font-extrabold text-[#090F2E] leading-snug">
            Rajgir Heritage &amp; Ropeway Pass
          </div>
          <div className="flex flex-wrap gap-1 text-[8.5px] font-semibold">
            <span className="px-2 py-0.5 rounded bg-white text-[#090F2E]">10:00 AM Slot</span>
            <span className="px-2 py-0.5 rounded bg-white text-emerald-700">21 Seats Left</span>
          </div>
        </div>

        <div className="rounded-xl bg-[#F8FAFF] border border-[#E4ECFA] p-2.5 flex items-center justify-between gap-2">
          <div>
            <div className="text-[8.5px] text-slate-500">Digital Pass #YS-RJG-408</div>
            <div className="text-[10px] font-extrabold text-[#090F2E]">3 Visitors · Confirmed</div>
          </div>
          <div className="w-8 h-8 rounded-lg bg-[#090F2E] text-white flex items-center justify-center shrink-0">
            <QrCode className="w-4 h-4" />
          </div>
        </div>

        <div className="text-[9px] font-semibold text-center text-slate-500">
          Mobile App Waitlist · Planned
        </div>
      </div>

      {/* Right: Business Operations SaaS Workspace Preview */}
      <div className="sm:col-span-7 rounded-[26px] bg-[#090F2E] text-white border border-[#243476] shadow-[0_32px_70px_-20px_rgba(9,15,46,0.52)] overflow-hidden flex flex-col justify-between">
        <div className="px-3.5 py-2.5 bg-[#0E1740] border-b border-white/10 flex items-center justify-between gap-2 text-[9px]">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-rose-400" />
            <span className="w-2 h-2 rounded-full bg-amber-400" />
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span className="font-mono text-sky-200 ml-1">YatraSathi Business SaaS</span>
          </div>
          <span className="px-2 py-0.5 rounded bg-white/10 text-amber-200 font-bold">
            Product preview
          </span>
        </div>

        <div className="p-3.5 space-y-2.5 flex-1 flex flex-col justify-between">
          <div className="grid grid-cols-2 gap-2 text-[10px]">
            <div className="rounded-xl bg-white/[0.06] border border-white/10 p-2.5">
              <div className="text-[8.5px] text-slate-400">Online + Counter</div>
              <div className="font-extrabold text-[#38BDF8] mt-0.5">Unified Ledger</div>
            </div>
            <div className="rounded-xl bg-white/[0.06] border border-white/10 p-2.5">
              <div className="text-[8.5px] text-slate-400">Gate Entry Status</div>
              <div className="font-extrabold text-emerald-300 mt-0.5">QR Validation</div>
            </div>
          </div>

          <div className="rounded-xl bg-[#050819] border border-white/10 p-2.5 space-y-1.5 text-[10px]">
            <div className="flex items-center justify-between text-sky-300 font-bold">
              <span>Live Sync · #YS-RJG-408</span>
              <span className="text-emerald-300">21 / 40 Left</span>
            </div>
            <div className="text-slate-300 text-[9.5px]">
              App booking updates venue slots automatically alongside ticket-counter sales.
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5 text-[8.5px] text-slate-300">
            {['Listings & Slots', 'Counter POS', 'Staff Permissions', 'Settlements'].map((tag) => (
              <span key={tag} className="px-2 py-0.5 rounded bg-white/10">
                {tag}
              </span>
            ))}
          </div>

          <button
            type="button"
            onClick={onExploreClick}
            className="w-full rounded-xl bg-gradient-to-r from-[#0066FF] to-[#6D28D9] hover:opacity-95 text-white text-[10.5px] font-bold py-2 cursor-pointer"
          >
            Inspect App → Dashboard → QR Flow ↓
          </button>
        </div>
      </div>
    </div>

    {/* Orbital Floating 3D Badges */}
    <div className="hidden sm:flex items-center gap-2.5 bg-white/95 backdrop-blur-md border border-[#DCE5FA] shadow-[0_18px_40px_-12px_rgba(9,15,46,0.22)] rounded-2xl px-3.5 py-2.5 absolute -left-1 -top-1 z-20 animate-float-slow">
      <GlossyGlobeAdsIcon className="w-8 h-8 shrink-0" />
      <div>
        <div className="text-[11px] font-extrabold text-[#090F2E]">YatraSathi Travel</div>
        <div className="text-[9px] font-semibold text-[#0066FF]">Discovery &amp; Experiences</div>
      </div>
    </div>

    <div className="hidden sm:flex items-center gap-2.5 bg-white/95 backdrop-blur-md border border-[#DCE5FA] shadow-[0_18px_40px_-12px_rgba(9,15,46,0.22)] rounded-2xl px-3.5 py-2.5 absolute -right-1 bottom-0 z-20 animate-float-delayed">
      <GlossyRocketEngineIcon className="w-8 h-8 shrink-0" />
      <div>
        <div className="text-[11px] font-extrabold text-[#090F2E]">YatraSathi Business SaaS</div>
        <div className="text-[9px] font-semibold text-emerald-600">Slots · Counter · QR Gate</div>
      </div>
    </div>
  </div>
);

/** Interactive Connected Example (Rajgir Flow) + Business SaaS Workspace Preview */
export const YatraConnectedWorkspaceSection: React.FC<{
  onRequestDemo: () => void;
}> = ({ onRequestDemo }) => {
  const [activeFlowStep, setActiveFlowStep] = useState(0);
  const [activeTab, setActiveTab] = useState<YatraTabId>('listings');
  const [remainingSlots, setRemainingSlots] = useState(21);
  const [counterBookingsAdded, setCounterBookingsAdded] = useState(0);
  const [qrValidated, setQrValidated] = useState(false);

  const flowStep = YATRA_RAJGIR_STEPS[activeFlowStep];

  const handleSimulateCounterSale = () => {
    if (remainingSlots <= 1) return;
    setRemainingSlots((prev) => prev - 1);
    setCounterBookingsAdded((prev) => prev + 1);
  };

  return (
    <section
      id="yatra-connected-example"
      className="py-16 sm:py-20 bg-[#05091F] text-white relative overflow-hidden border-y border-white/10"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/3 w-[620px] h-[300px] rounded-full bg-[#0EA5E9]/20 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-1/4 w-[540px] h-[280px] rounded-full bg-[#6D28D9]/22 blur-[120px]"
      />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 relative z-10 space-y-12">
        {/* Section 8: Connected Experience Rajgir Walkthrough */}
        <div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#38BDF8] bg-white/10 border border-white/15 px-3.5 py-1.5 rounded-full">
                <Compass className="w-3.5 h-3.5" />
                <span>Connected Experience Example · App → Dashboard → QR Entry (Product preview)</span>
              </div>
              <h2
                className="mt-4 font-display text-[clamp(1.8rem,3.4vw,2.75rem)] font-extrabold tracking-tight leading-[1.1]"
                style={{ textWrap: 'balance' }}
              >
                One Rajgir Booking Across Travel App, Business Dashboard &amp; Entry Gate
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
                Click through the four connected steps below to see how a single visitor booking
                stays synchronized from discovery checkout to authorised gate verification.
              </p>
            </div>

            <button
              type="button"
              onClick={onRequestDemo}
              className="self-start lg:self-auto inline-flex items-center gap-2 aiplicity-btn-primary text-white text-xs sm:text-sm font-bold px-5 py-3 rounded-xl cursor-pointer shrink-0"
            >
              <span>Request a Business Demo</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {YATRA_RAJGIR_STEPS.map((st, idx) => {
              const isSelected = activeFlowStep === idx;
              return (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => setActiveFlowStep(idx)}
                  className={`text-left rounded-[22px] border p-4 sm:p-5 transition-all cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? 'bg-gradient-to-br from-[#0066FF] to-[#6D28D9] text-white border-[#60A5FA] shadow-[0_20px_40px_-15px_rgba(0,102,255,0.5)]'
                      : 'bg-[#0B1233] text-slate-200 border-white/10 hover:border-white/30'
                  }`}
                >
                  <div>
                    <div
                      className={`text-[10px] font-bold uppercase tracking-wider ${
                        isSelected ? 'text-sky-100' : 'text-[#38BDF8]'
                      }`}
                    >
                      {st.step}
                    </div>
                    <h3 className="mt-2 text-sm sm:text-base font-extrabold leading-snug">
                      {st.headline}
                    </h3>
                    <p
                      className={`mt-2 text-xs leading-relaxed ${
                        isSelected ? 'text-blue-50' : 'text-slate-400'
                      }`}
                    >
                      {st.detail}
                    </p>
                  </div>
                  <div className="mt-4 pt-2.5 border-t border-white/15 text-[11px] font-mono font-bold text-emerald-300">
                    {st.metric}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-4 rounded-2xl bg-white/[0.06] border border-white/15 px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-slate-200">
              Active flow view: <strong className="text-white">{flowStep.actor}</strong> — {flowStep.headline}
            </span>
            <span className="px-2.5 py-0.5 rounded bg-amber-500/20 text-amber-200 font-bold">
              Product preview · Interactive Flow
            </span>
          </div>
        </div>

        {/* Interactive Business Workspace Window */}
        <div className="rounded-[28px] bg-[#0B1233] border border-[#283978] shadow-[0_32px_90px_-20px_rgba(0,0,0,0.6)] overflow-hidden">
          <div className="px-4 sm:px-6 py-3 bg-[#090E27] border-b border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="flex items-center gap-1.5 shrink-0">
                <span className="w-3 h-3 rounded-full bg-rose-400" />
                <span className="w-3 h-3 rounded-full bg-amber-400" />
                <span className="w-3 h-3 rounded-full bg-emerald-400" />
              </div>
              <span className="px-2.5 py-1 rounded-md bg-white/[0.06] font-mono text-[11px] text-sky-200 truncate">
                business.yatrasathi.app · Operator Workspace
              </span>
            </div>

            <div className="flex items-center gap-2 text-[11px]">
              <span className="px-2.5 py-1 rounded-md bg-amber-500/20 text-amber-200 font-bold">
                Product preview
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[420px]">
            <aside className="lg:col-span-3 bg-[#070B21] border-b lg:border-b-0 lg:border-r border-white/10 p-3 sm:p-4 flex flex-col justify-between">
              <div className="grid grid-cols-2 lg:grid-cols-1 gap-1.5">
                {YATRA_TABS.map((tab) => {
                  const Icon = tab.icon;
                  const active = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer text-left ${
                        active
                          ? 'bg-gradient-to-r from-[#0066FF] to-[#6D28D9] text-white shadow-md'
                          : 'text-slate-300 hover:bg-white/[0.06]'
                      }`}
                    >
                      <span className="flex items-center gap-2 min-w-0">
                        <Icon className="w-4 h-4 shrink-0" />
                        <span className="truncate">{tab.label}</span>
                      </span>
                      {tab.badge && (
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-black/25 text-sky-200 font-bold shrink-0 hidden xl:inline">
                          {tab.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="hidden lg:block mt-6 pt-4 border-t border-white/10 text-[11px] text-slate-400 space-y-2">
                <div className="flex items-center gap-1.5 text-emerald-300 font-semibold">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Attractions · Safaris · Tours</span>
                </div>
                <p>
                  Built first for entry-managed venues, parks, activities &amp; guided experiences.
                </p>
              </div>
            </aside>

            <div className="lg:col-span-9 bg-[#F7F9FF] text-[#090F2E] p-4 sm:p-6">
              <AnimatePresence mode="wait">
                {activeTab === 'listings' && (
                  <motion.div
                    key="listings"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.16 }}
                    className="space-y-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <div className="text-xs font-bold text-[#0066FF] uppercase">
                          Listing Management &amp; Shared Slot Capacity
                        </div>
                        <h3 className="text-lg font-extrabold text-[#090F2E]">
                          Rajgir Heritage &amp; Ropeway Experience
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={handleSimulateCounterSale}
                        className="inline-flex items-center gap-1.5 bg-[#090F2E] text-white text-xs font-bold px-3.5 py-2 rounded-xl cursor-pointer hover:opacity-90"
                      >
                        <Ticket className="w-3.5 h-3.5" />
                        <span>Record Counter Walk-In (-1 Slot)</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className="rounded-2xl bg-white border border-[#DCE5FA] p-4">
                        <div className="text-[11px] font-bold text-slate-500">10:00 AM Slot Remaining</div>
                        <div className="text-2xl font-extrabold text-[#0066FF] mt-1 font-mono-nums">
                          {remainingSlots} / 40
                        </div>
                        <div className="text-[11px] text-slate-600 mt-1">
                          Shared across Web, App &amp; Counter
                        </div>
                      </div>
                      <div className="rounded-2xl bg-white border border-[#DCE5FA] p-4">
                        <div className="text-[11px] font-bold text-slate-500">Online App Bookings</div>
                        <div className="text-2xl font-extrabold text-[#090F2E] mt-1 font-mono-nums">
                          19 Passes
                        </div>
                        <div className="text-[11px] text-emerald-700 font-semibold mt-1">
                          Includes #YS-RJG-408 (3)
                        </div>
                      </div>
                      <div className="rounded-2xl bg-white border border-[#DCE5FA] p-4">
                        <div className="text-[11px] font-bold text-slate-500">Counter Walk-Ins Logged</div>
                        <div className="text-2xl font-extrabold text-violet-700 mt-1 font-mono-nums">
                          {counterBookingsAdded} Added
                        </div>
                        <div className="text-[11px] text-slate-600 mt-1">
                          Syncs instantly to shared pool
                        </div>
                      </div>
                    </div>

                    <div className="rounded-2xl bg-white border border-[#DCE5FA] p-4 text-xs text-slate-600">
                      <strong className="text-[#090F2E]">Listing Controls:</strong> Manage experience descriptions, photo gallery, timings, facility availability, restriction rules &amp; cancellation policies in one record.
                    </div>
                  </motion.div>
                )}

                {activeTab === 'bookings' && (
                  <motion.div
                    key="bookings"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.16 }}
                    className="space-y-4"
                  >
                    <div>
                      <div className="text-xs font-bold text-[#0066FF] uppercase">
                        Unified Booking Ledger · Online + Counter + Cancellations
                      </div>
                      <h3 className="text-lg font-extrabold text-[#090F2E]">
                        Every Channel Tracked Without Double-Booking
                      </h3>
                    </div>

                    <div className="space-y-2">
                      {[
                        {
                          ref: '#YS-RJG-408',
                          visitor: 'Ananya Verma (3 Visitors)',
                          channel: 'YatraSathi Travel App',
                          slot: 'Morning 10:00 AM',
                          status: 'Digital Ticket Issued',
                        },
                        {
                          ref: '#POS-112',
                          visitor: 'Gate Counter Sale (2 Visitors)',
                          channel: 'Venue Ticket Counter',
                          slot: 'Morning 10:00 AM',
                          status: 'Walk-in Recorded',
                        },
                        {
                          ref: '#YS-RJG-399',
                          visitor: 'Karan Mehta (2 Visitors)',
                          channel: 'Website Checkout',
                          slot: 'Afternoon 02:30 PM',
                          status: 'Refund Requested · Policy Check',
                        },
                      ].map((row) => (
                        <div
                          key={row.ref}
                          className="rounded-2xl bg-white border border-[#DCE5FA] p-3.5 flex flex-wrap items-center justify-between gap-2 text-xs"
                        >
                          <div>
                            <div className="font-extrabold text-[#090F2E]">
                              {row.ref} · {row.visitor}
                            </div>
                            <div className="text-slate-500 mt-0.5">
                              {row.channel} · {row.slot}
                            </div>
                          </div>
                          <span className="px-2.5 py-1 rounded-lg bg-[#EEF5FF] text-[#0066FF] font-bold">
                            {row.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {activeTab === 'qr-entry' && (
                  <motion.div
                    key="qr-entry"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.16 }}
                    className="grid grid-cols-1 md:grid-cols-12 gap-4"
                  >
                    <div className="md:col-span-7 rounded-2xl bg-white border border-[#DCE5FA] p-5 space-y-3">
                      <div className="text-xs font-bold text-[#0066FF] uppercase">
                        Authorised Gate Staff Check-In (Product preview)
                      </div>
                      <div className="text-base font-extrabold text-[#090F2E]">
                        Pass #YS-RJG-408 · Rajgir Heritage Circuit (3 Visitors)
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        Gate staff scan the visitor’s digital ticket pass to confirm slot match,
                        validate entry, and update live attendance without accessing settlement or
                        admin settings.
                      </p>

                      <button
                        type="button"
                        onClick={() => setQrValidated((v) => !v)}
                        className={`inline-flex items-center gap-2 text-xs font-bold px-4 py-2.5 rounded-xl cursor-pointer ${
                          qrValidated
                            ? 'bg-emerald-600 text-white'
                            : 'bg-[#090F2E] text-white hover:opacity-90'
                        }`}
                      >
                        <QrCode className="w-4 h-4" />
                        <span>
                          {qrValidated
                            ? 'Entry Validated · 3 Checked In (Tap to Reset)'
                            : 'Simulate Gate Staff QR Validation'}
                        </span>
                      </button>
                    </div>

                    <div className="md:col-span-5 rounded-2xl bg-[#090F2E] text-white p-5 flex flex-col items-center justify-center text-center space-y-3">
                      <div className="w-20 h-20 rounded-2xl bg-white text-[#090F2E] flex items-center justify-center shadow-lg">
                        <QrCode className="w-12 h-12" />
                      </div>
                      <div
                        className={`px-3 py-1 rounded-full text-[11px] font-bold ${
                          qrValidated ? 'bg-emerald-500/20 text-emerald-300' : 'bg-amber-500/20 text-amber-200'
                        }`}
                      >
                        {qrValidated ? 'VALIDATED AT GATE' : 'READY FOR GATE SCAN'}
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'settlements' && (
                  <motion.div
                    key="settlements"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.16 }}
                    className="space-y-4"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="rounded-2xl bg-white border border-[#DCE5FA] p-4 space-y-2.5">
                        <div className="text-xs font-bold text-[#0066FF] flex items-center gap-1.5">
                          <Users className="w-4 h-4" />
                          <span>Staff Role-Scoped Permissions</span>
                        </div>
                        {[
                          { r: 'Owner', s: 'Full venue controls, staff roles & payout rules' },
                          { r: 'Manager', s: 'Listings, slot capacity, bookings & refund checks' },
                          { r: 'Accountant', s: 'Booking ledger, deductions & settlement statements' },
                          { r: 'Gate Staff', s: 'Authorised QR ticket validation & attendance only' },
                        ].map((role) => (
                          <div key={role.r} className="rounded-xl bg-[#F8FAFF] border border-[#E7EEFA] p-2.5 text-xs">
                            <span className="font-extrabold text-[#090F2E]">{role.r}: </span>
                            <span className="text-slate-600">{role.s}</span>
                          </div>
                        ))}
                      </div>

                      <div className="rounded-2xl bg-[#090F2E] text-white p-4 flex flex-col justify-between space-y-3">
                        <div>
                          <div className="text-xs font-bold text-[#38BDF8] flex items-center gap-1.5">
                            <CreditCard className="w-4 h-4" />
                            <span>Sales &amp; Settlement Report View</span>
                          </div>
                          <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
                            Clear visibility across gross bookings, applicable deductions, payable
                            balances and settlement history once commercial terms go live.
                          </p>
                        </div>

                        <div className="rounded-xl bg-white/[0.06] border border-white/10 p-3 space-y-1.5 text-xs">
                          <div className="flex justify-between">
                            <span className="text-slate-300">Bookings Summary</span>
                            <span className="font-bold text-white">Online + Counter</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-300">Deductions &amp; Refunds</span>
                            <span className="font-bold text-amber-300">Itemized Clearly</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-300">Settlement History</span>
                            <span className="font-bold text-emerald-300">Statement Log</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};


import React, { useState } from 'react';
import {
  ArrowUpRight,
  Bell,
  Bot,
  Check,
  Code2,
  CreditCard,
  Heart,
  Lock,
  MessageSquare,
  Play,
  Search,
  Server,
  ShieldCheck,
  Sparkles,
  Star,
  TrendingUp,
  Zap,
} from 'lucide-react';
import type { ServiceDivision } from '../data/aiplicityData';
import { IPhoneFrame } from './IPhoneFrame';
import {
  GlossyAnalyticsPulseIcon,
  GlossyBotVisorIcon,
  GlossyCodeTerminalIcon,
  GlossyCreatorCollabIcon,
  GlossyGlobeAdsIcon,
  GlossyGrowthOrbIcon,
  GlossyReelsPlayIcon,
  GlossySaaSModuleIcon,
  GlossySeoLensIcon,
  GlossyShieldBadgeIcon,
  GlossySmartphoneIcon,
  GlossySparkleGemIcon,
  GlossyStarMedalIcon,
} from './Brand3DIcons';

interface ServiceHeroVisualProps {
  division: ServiceDivision;
}

/** Open studio stage matching Homepage radial glow + unboxed orbital depth */
const StudioStage: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="relative py-4 sm:px-4 flex items-center justify-center">
    <div
      aria-hidden="true"
      className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] sm:w-[460px] h-[340px] rounded-full bg-gradient-to-tr from-[#007BFF]/20 via-[#6D28D9]/18 to-[#FF6B2C]/14 blur-3xl"
    />
    <div className="relative z-10 w-full max-w-[600px] mx-auto flex items-center justify-center">
      {children}
    </div>
  </div>
);

/** 01. Website Development — Studio Browser + Speed Ring + Mini Responsive iPhone + Orbiting Cards */
const WebDevHeroScene: React.FC = () => (
  <StudioStage>
    <div className="relative w-full pt-10 pb-8 px-2 sm:px-7">
      {/* Main Studio Browser Window */}
      <div className="rounded-[24px] bg-white border border-[#DCE5FA] shadow-[0_32px_70px_-18px_rgba(9,15,46,0.28)] overflow-hidden">
        {/* macOS Browser Chrome */}
        <div className="px-4 py-2.5 bg-[#F8FAFF] border-b border-[#E5ECFA] flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white border border-[#E2E9FA] text-[10px] font-mono text-slate-600">
            <Lock className="w-2.5 h-2.5 text-emerald-600" />
            <span>https://yourbrand.in</span>
          </div>
          <span className="text-[10px] font-extrabold font-mono-nums text-[#0066FF] bg-[#EEF5FF] px-2 py-0.5 rounded-md">
            0.8s LCP
          </span>
        </div>

        {/* Midnight Sapphire Hero Blueprint Canvas */}
        <div className="p-4 sm:p-5 space-y-3.5">
          <div className="relative overflow-hidden rounded-2xl bg-[#090F2E] text-white p-4 border border-[#1E2C66]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-10 -right-10 w-36 h-36 rounded-full bg-gradient-to-br from-[#0066FF]/45 via-[#6D28D9]/35 to-[#FF6B2C]/30 blur-2xl"
            />
            <div className="relative flex items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-1.5 text-[11px] font-medium text-blue-200">
                  <Code2 className="w-3.5 h-3.5 text-[#38BDF8]" />
                  <span>Next.js · Edge SSR Architecture</span>
                </div>
                <div className="mt-1.5 text-base sm:text-lg font-extrabold tracking-tight">
                  Conversion-First Storefront
                </div>
                <div className="mt-1 text-[11px] text-slate-300">
                  Schema SEO · CRM Webhooks · Full IP
                </div>
              </div>

              {/* Homepage Radial Speed Gauge */}
              <div className="relative w-16 h-16 shrink-0 flex items-center justify-center">
                <svg viewBox="0 0 64 64" className="w-full h-full -rotate-90" aria-hidden="true">
                  <defs>
                    <linearGradient id="webSpeedRing" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#38BDF8" />
                      <stop offset="55%" stopColor="#8B5CF6" />
                      <stop offset="100%" stopColor="#FF6B2C" />
                    </linearGradient>
                  </defs>
                  <circle cx="32" cy="32" r="26" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="5" />
                  <circle
                    cx="32"
                    cy="32"
                    r="26"
                    fill="none"
                    stroke="url(#webSpeedRing)"
                    strokeWidth="5"
                    strokeLinecap="round"
                    strokeDasharray="163.4"
                    strokeDashoffset="5"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-sm font-extrabold font-mono-nums text-white leading-none">99</span>
                  <span className="text-[9px] text-blue-200 mt-0.5">CWV</span>
                </div>
              </div>
            </div>
          </div>

          {/* Live Delivery Checklist */}
          <div className="rounded-xl bg-[#F8FAFF] border border-[#E4EAF8] divide-y divide-[#EEF2FC]">
            {[
              { title: 'Figma Brand & Conversion Wireframes', meta: 'Day 3' },
              { title: 'Clean React / Next.js Production Build', meta: 'Day 12' },
              { title: 'Technical SEO, Analytics & Source IP', meta: '100% Owned' },
            ].map((row) => (
              <div key={row.title} className="px-3.5 py-2.5 flex items-center justify-between text-xs">
                <span className="flex items-center gap-2 font-semibold text-[#090F2E]">
                  <span className="w-4 h-4 rounded-md bg-[#EEF4FF] text-[#0066FF] flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 stroke-[2.75]" />
                  </span>
                  <span>{row.title}</span>
                </span>
                <span className="font-mono-nums text-[11px] font-bold text-slate-500">{row.meta}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Left Orbiting Floating Glass Card */}
      <div className="hidden sm:flex items-center gap-3 bg-white/95 backdrop-blur-md border border-[#E2E8F8] shadow-[0_18px_40px_-12px_rgba(9,15,46,0.18)] rounded-2xl px-3.5 py-2.5 absolute -left-2 top-0 animate-float-slow z-20">
        <GlossyCodeTerminalIcon className="w-9 h-9 shrink-0 drop-shadow-sm" />
        <div>
          <div className="text-xs font-extrabold text-[#090F2E]">30+ Live Sites</div>
          <div className="text-[10px] font-semibold text-[#0066FF]">Custom Code Only</div>
        </div>
      </div>

      {/* Bottom-Right Orbiting Midnight Navy Card */}
      <div className="hidden sm:flex items-center gap-2.5 bg-[#090F2E] text-white border border-[#223069] shadow-[0_20px_44px_-12px_rgba(9,15,46,0.45)] rounded-2xl px-4 py-2.5 absolute -right-1 bottom-0 animate-float-delayed z-20">
        <GlossyStarMedalIcon className="w-8 h-8 shrink-0" />
        <div>
          <div className="text-xs font-extrabold font-mono-nums">99 / 100</div>
          <div className="text-[10px] text-blue-200">Core Web Vitals</div>
        </div>
      </div>
    </div>
  </StudioStage>
);

/** 02. Mobile App Development — Real Machined-Titanium IPhoneFrame + Orbiting 3D Cards */
const MobileAppHeroScene: React.FC = () => (
  <StudioStage>
    <div className="relative w-full flex items-center justify-center py-2">
      {/* Left Floating White Card (Homepage Style - Zero Inner Screen Overlap) */}
      <div className="hidden sm:flex flex-col gap-3.5 absolute -left-2 xl:-left-6 top-6 z-20 animate-float-slow">
        <div className="flex items-center gap-2.5 bg-white/95 backdrop-blur-md border border-[#E2E8F8] shadow-[0_18px_40px_-12px_rgba(9,15,46,0.16)] rounded-2xl px-3 py-2">
          <GlossySmartphoneIcon className="w-8 h-8 shrink-0 drop-shadow-sm" />
          <div>
            <div className="text-[11px] font-extrabold text-[#090F2E]">iOS &amp; Android</div>
            <div className="text-[9px] font-semibold text-[#0066FF]">60 FPS Native UI</div>
          </div>
        </div>

        <div className="w-[152px] rounded-2xl bg-[#090F2E] border border-[#223069] shadow-[0_20px_44px_-12px_rgba(9,15,46,0.45)] p-3 text-white">
          <div className="flex items-center justify-between">
            <GlossyShieldBadgeIcon className="w-7 h-7 shrink-0" />
            <span className="text-[9px] font-mono-nums font-bold text-[#38BDF8]">100% IP</span>
          </div>
          <div className="mt-1.5 text-[11px] font-bold">Store Launch</div>
          <div className="text-[9px] text-slate-300 mt-0.5">Razorpay · Push · Auth</div>
        </div>
      </div>

      {/* Right Floating White Rating + Sparkline Card (Zero Inner Screen Overlap) */}
      <div className="hidden sm:flex flex-col gap-3.5 absolute -right-2 xl:-right-6 bottom-8 z-20 animate-float-delayed">
        <div className="flex items-center gap-2.5 bg-white/95 backdrop-blur-md border border-[#E2E8F8] shadow-[0_18px_40px_-12px_rgba(9,15,46,0.16)] rounded-2xl px-3 py-2">
          <GlossyStarMedalIcon className="w-8 h-8 shrink-0 drop-shadow-sm" />
          <div>
            <div className="text-[11px] font-extrabold text-[#090F2E] font-mono-nums">4.9 ★ UX</div>
            <div className="text-[9px] font-semibold text-emerald-600">Play &amp; App Store</div>
          </div>
        </div>

        <div className="w-[152px] bg-white/95 border border-[#E2E8F8] shadow-[0_16px_36px_-12px_rgba(9,15,46,0.14)] rounded-2xl p-2.5">
          <div className="flex items-center justify-between text-[10px] font-bold text-[#090F2E]">
            <span>Retention</span>
            <span className="text-[#6D28D9] font-mono-nums">+38%</span>
          </div>
          <div className="mt-1.5 flex items-end gap-1 h-4">
            {[35, 48, 52, 70, 84, 100].map((bar, i) => (
              <span
                key={i}
                className="flex-1 rounded-t bg-gradient-to-t from-[#0066FF] to-[#7C3AED]"
                style={{ height: `${bar}%` }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Center Flagship Titanium IPhoneFrame */}
      <IPhoneFrame variant="full" compact className="z-10">
        {/* Authentic Studio Top Bar */}
        <div className="px-4 pt-2 pb-2.5 flex items-center justify-between border-b border-[#E7EEFA] bg-white">
          <div className="flex items-center gap-2">
            <img
              src="/assets/aistudio/WhatsApp_Image_2026-11-21_at_11.44.12_AM_0b2cd4b2.jpeg"
              alt="Aiplicity Mobile App Studio"
              className="h-4 w-auto object-contain brightness-[1.06] contrast-[1.08] mix-blend-multiply"
              referrerPolicy="no-referrer"
            />
            <span className="text-[10px] font-bold text-slate-400">App Suite</span>
          </div>
          <div className="w-6 h-6 rounded-full bg-[#EEF4FF] border border-[#DCE5FF] flex items-center justify-center text-[#0066FF]">
            <Bell className="w-3 h-3" />
          </div>
        </div>

        {/* Clean High-Craft Mobile Screen Body */}
        <div className="flex-1 px-3.5 py-3 flex flex-col justify-between gap-2.5">
          {/* Midnight-Sapphire Live Orders Card */}
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#090F2E] via-[#131F5A] to-[#261B68] p-3.5 text-white shadow-md">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-8 -right-8 w-24 h-24 rounded-full bg-gradient-to-br from-[#007BFF]/45 via-[#7C3AED]/35 to-[#FF6B2C]/35 blur-xl"
            />
            <div className="relative flex items-center justify-between gap-2">
              <div>
                <div className="text-[9px] font-bold uppercase tracking-wider text-[#38BDF8]">
                  In-App Revenue Today
                </div>
                <div className="mt-1 font-mono-nums text-lg font-extrabold leading-none">
                  ₹1,84,200
                </div>
                <div className="mt-1 text-[10px] font-bold text-emerald-300">
                  +28.4% vs last week
                </div>
              </div>
              <GlossySmartphoneIcon className="w-10 h-10 shrink-0" />
            </div>
          </div>

          {/* Crisp Native Feature Rows (Homepage DarkDeviceReveal Style) */}
          <div className="space-y-1.5">
            {[
              {
                icon: CreditCard,
                title: 'Razorpay UPI Auto-Checkout',
                sub: '0.4s Instant Settlement',
                badge: 'LIVE',
                badgeCls: 'bg-emerald-50 text-emerald-700',
              },
              {
                icon: Zap,
                title: 'Real-Time Order & GPS Sync',
                sub: 'Offline-first local cache',
                badge: '60 FPS',
                badgeCls: 'bg-blue-50 text-[#0066FF]',
              },
              {
                icon: ShieldCheck,
                title: 'FaceID & Push Campaigns',
                sub: 'Automated retention triggers',
                badge: 'READY',
                badgeCls: 'bg-violet-50 text-[#6D28D9]',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-xl bg-white border border-[#E4EAF8] px-3 py-2 flex items-center justify-between gap-2 shadow-2xs"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-7 h-7 rounded-lg bg-[#F1F5FF] text-[#0066FF] flex items-center justify-center shrink-0">
                      <Icon className="w-3.5 h-3.5" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[11px] font-bold text-[#090F2E] truncate">{item.title}</div>
                      <div className="text-[9px] text-slate-500">{item.sub}</div>
                    </div>
                  </div>
                  <span className={`px-1.5 py-0.5 rounded-md text-[8px] font-extrabold shrink-0 ${item.badgeCls}`}>
                    {item.badge}
                  </span>
                </div>
              );
            })}
          </div>

          {/* iOS Home Indicator */}
          <div className="pt-1 flex justify-center">
            <div className="w-24 h-1 rounded-full bg-[#090F2E]/20" />
          </div>
        </div>
      </IPhoneFrame>
    </div>
  </StudioStage>
);

/** 03. AI & Business Automation — Real IPhoneFrame WhatsApp Concierge + Orbiting Flow Cards */
const AiAutomationHeroScene: React.FC = () => (
  <StudioStage>
    <div className="relative w-full flex items-center justify-center py-2">
      {/* Left Floating Bot Metric */}
      <div className="hidden sm:flex items-center gap-2.5 bg-white/95 backdrop-blur-md border border-[#E2E8F8] shadow-[0_18px_40px_-12px_rgba(9,15,46,0.16)] rounded-2xl px-3 py-2 absolute -left-2 xl:-left-6 top-10 z-20 animate-float-slow">
        <GlossyBotVisorIcon className="w-8 h-8 shrink-0" />
        <div>
          <div className="text-[11px] font-extrabold text-[#090F2E] font-mono-nums">&lt; 12 sec</div>
          <div className="text-[9px] font-semibold text-[#0066FF]">Instant Lead Reply</div>
        </div>
      </div>

      {/* Right Floating Midnight Navy Savings Card */}
      <div className="hidden sm:block w-[156px] rounded-2xl bg-[#090F2E] text-white border border-[#223069] shadow-[0_20px_44px_-12px_rgba(9,15,46,0.45)] p-3 absolute -right-2 xl:-right-6 bottom-10 z-20 animate-float-delayed">
        <div className="text-[9px] font-bold text-[#38BDF8]">CRM &amp; WhatsApp</div>
        <div className="mt-0.5 text-sm font-extrabold font-mono-nums">24/7 Sync</div>
        <div className="text-[9px] text-slate-300 mt-0.5">Automated Ops</div>
      </div>

      {/* Center Titanium IPhoneFrame */}
      <IPhoneFrame variant="full" compact className="z-10">
        <div className="px-4 pt-2 pb-2.5 flex items-center justify-between border-b border-[#E7EEFA] bg-white">
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center">
              <MessageSquare className="w-3 h-3" />
            </span>
            <div>
              <div className="text-[11px] font-extrabold text-[#090F2E] leading-none">
                WhatsApp AI Desk
              </div>
              <div className="text-[9px] text-emerald-600 font-bold mt-0.5">● Online 24/7</div>
            </div>
          </div>
          <span className="text-[9px] font-mono-nums font-bold text-[#6D28D9] bg-violet-50 px-2 py-0.5 rounded-full">
            Official API
          </span>
        </div>

        <div className="flex-1 px-3.5 py-3 flex flex-col justify-between gap-2.5">
          <div className="space-y-2">
            <div className="rounded-2xl rounded-tl-sm bg-[#F1F5FD] border border-[#E2E9FA] px-3 py-2 text-[11px] text-[#090F2E] max-w-[88%]">
              Hi, need WhatsApp automation + website for our Pune clinic chain.
            </div>

            <div className="ml-auto rounded-2xl rounded-tr-sm bg-gradient-to-br from-[#090F2E] to-[#1D2D7A] text-white px-3 py-2.5 text-[11px] max-w-[92%] shadow-sm">
              <div className="flex items-center gap-1 text-[9px] font-bold text-[#38BDF8] mb-1">
                <Bot className="w-3 h-3" />
                <span>Aiplicity Agent · Replied in 0.9s</span>
              </div>
              WhatsApp &amp; CRM workflow mapped cleanly! We&apos;ll coordinate onboarding on your preferred schedule.
              <div className="mt-2 flex gap-1.5">
                <span className="px-2 py-0.5 rounded-md bg-white text-[#090F2E] text-[9px] font-bold">
                  ✓ Slot Booked
                </span>
                <span className="px-2 py-0.5 rounded-md bg-white/15 text-[9px] font-semibold">
                  CRM Synced
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-xl bg-white border border-[#E4EAF8] p-2.5">
              <div className="text-[9px] text-slate-500">Calendar Invites</div>
              <div className="text-xs font-extrabold font-mono-nums text-[#0066FF] mt-0.5">Auto-Sent</div>
            </div>
            <div className="rounded-xl bg-white border border-[#E4EAF8] p-2.5">
              <div className="text-[9px] text-slate-500">Lead Capture</div>
              <div className="text-xs font-extrabold font-mono-nums text-[#6D28D9] mt-0.5">100% Zero Drop</div>
            </div>
          </div>

          <div className="pt-1 flex justify-center">
            <div className="w-24 h-1 rounded-full bg-[#090F2E]/20" />
          </div>
        </div>
      </IPhoneFrame>
    </div>
  </StudioStage>
);

/** 04. Digital Marketing — Open Dark ROAS Command Deck + Homepage Gradient Curve + Orbiting Glass Cards */
const DigitalMarketingHeroScene: React.FC = () => (
  <StudioStage>
    <div className="relative w-full pt-10 pb-8 px-2 sm:px-7">
      <div className="rounded-[26px] bg-[#090F2E] text-white border border-[#223069] shadow-[0_32px_70px_-18px_rgba(9,15,46,0.45)] p-5 space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="text-[10px] font-bold uppercase tracking-wider text-[#38BDF8]">
              Live Performance Telemetry
            </div>
            <div className="mt-1 text-3xl font-extrabold font-mono-nums flex items-baseline gap-2">
              <span>4.2x</span>
              <span className="text-xs font-bold text-emerald-400">Blended ROAS</span>
            </div>
          </div>
          <GlossyGlobeAdsIcon className="w-11 h-11 shrink-0" />
        </div>

        {/* Homepage-Style Gradient SVG Velocity Curve */}
        <div className="rounded-2xl bg-white/[0.06] border border-white/10 p-3">
          <svg viewBox="0 0 280 56" className="w-full h-14 overflow-visible" aria-hidden="true">
            <defs>
              <linearGradient id="mktgWave" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#007BFF" />
                <stop offset="55%" stopColor="#6D28D9" />
                <stop offset="100%" stopColor="#FF6B2C" />
              </linearGradient>
            </defs>
            <path
              d="M 4 46 C 48 44, 78 28, 120 32 C 165 36, 194 12, 234 15 C 254 17, 266 7, 276 5"
              fill="none"
              stroke="url(#mktgWave)"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <circle cx="276" cy="5" r="5" fill="#FF6B2C" />
          </svg>
        </div>

        <div className="space-y-2">
          {[
            { ch: 'Google High-Intent Search', val: '4.8x ROAS', w: 'w-[86%]', cls: 'bg-[#0066FF]' },
            { ch: 'Meta Reels Conversion Funnel', val: '3.9x ROAS', w: 'w-[74%]', cls: 'bg-[#7C3AED]' },
            { ch: 'WhatsApp Retargeting Loop', val: '6.1x ROAS', w: 'w-[94%]', cls: 'bg-[#FF6B2C]' },
          ].map((row) => (
            <div key={row.ch} className="rounded-xl bg-white/[0.05] border border-white/10 px-3 py-2">
              <div className="flex justify-between text-[11px] font-semibold">
                <span>{row.ch}</span>
                <span className="font-mono-nums text-emerald-300 font-bold">{row.val}</span>
              </div>
              <div className="mt-1.5 h-1.5 rounded-full bg-white/10 overflow-hidden">
                <div className={`h-full rounded-full ${row.cls} ${row.w}`} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Orbiting White Cards */}
      <div className="hidden sm:flex items-center gap-2.5 bg-white/95 border border-[#E2E8F8] shadow-[0_18px_40px_-12px_rgba(9,15,46,0.18)] rounded-2xl px-3.5 py-2.5 absolute -left-2 top-0 animate-float-slow z-20">
        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
        <span className="text-xs font-extrabold text-[#090F2E]">280+ Qualified Leads/mo</span>
      </div>

      <div className="hidden sm:flex items-center gap-2.5 bg-white/95 border border-[#E2E8F8] shadow-[0_18px_40px_-12px_rgba(9,15,46,0.18)] rounded-2xl px-3.5 py-2.5 absolute -right-1 bottom-0 animate-float-delayed z-20">
        <span className="text-xs font-extrabold text-[#6D28D9] font-mono-nums">-34% CPA</span>
        <span className="text-[10px] font-medium text-slate-500">Server CAPI Synced</span>
      </div>
    </div>
  </StudioStage>
);

/** 05. SEO Services — Open Google #1 SERP Card + Traffic Velocity Bars + Orbiting SEO Lens */
const SeoHeroScene: React.FC = () => (
  <StudioStage>
    <div className="relative w-full pt-10 pb-8 px-2 sm:px-7">
      <div className="rounded-[24px] bg-white border border-[#DCE5FA] shadow-[0_32px_70px_-18px_rgba(9,15,46,0.22)] p-5 space-y-4">
        <div className="flex items-center gap-2 rounded-full bg-[#F5F8FF] border border-[#DCE5FA] px-4 py-2.5 text-xs text-[#090F2E]">
          <Search className="w-3.5 h-3.5 text-[#0066FF] shrink-0" />
          <span className="font-semibold">top digital transformation studio india</span>
          <span className="ml-auto px-2.5 py-0.5 rounded-full bg-[#0066FF] text-white text-[10px] font-extrabold shrink-0">
            #1 Rank
          </span>
        </div>

        <div className="rounded-2xl bg-gradient-to-br from-[#F8FAFF] to-[#F5F0FF] border border-[#E2E9FA] p-4">
          <div className="flex items-center justify-between text-[10px]">
            <span className="font-bold text-emerald-700">https://yourbrand.in › solutions</span>
            <span className="flex items-center gap-1 font-bold text-amber-500">
              <Star className="w-3 h-3 fill-amber-400" /> 4.9 (142 Reviews)
            </span>
          </div>
          <div className="mt-1.5 text-base font-extrabold text-[#0066FF] tracking-tight">
            Your Brand — Market Leader in Cloud &amp; AI Solutions
          </div>
          <p className="mt-1 text-[11px] text-slate-600 leading-snug">
            JSON-LD Rich Schema verified · 99 Core Web Vitals · Programmatic intent hubs capturing high-converting buyers.
          </p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {['Rich Snippets', 'ChatGPT Cited', 'Perplexity Source'].map((pill) => (
              <span
                key={pill}
                className="px-2.5 py-1 rounded-lg bg-white border border-[#DCE5FA] text-[10px] font-bold text-[#090F2E]"
              >
                {pill}
              </span>
            ))}
          </div>
        </div>

        {/* Rising Traffic Bars */}
        <div className="rounded-xl bg-[#090F2E] text-white p-3.5 flex items-center justify-between gap-4">
          <div>
            <div className="text-[10px] text-blue-200 font-semibold">Organic Search Trajectory</div>
            <div className="text-lg font-extrabold font-mono-nums">High-Intent SEO Growth</div>
          </div>
          <div className="flex items-end gap-1.5 h-10">
            {[24, 38, 44, 62, 78, 92, 100].map((bar, i) => (
              <span
                key={i}
                className="w-2 rounded-t bg-gradient-to-t from-[#0066FF] via-[#7C3AED] to-[#FF6B2C]"
                style={{ height: `${bar}%` }}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="hidden sm:flex items-center gap-2.5 bg-white/95 border border-[#E2E8F8] shadow-[0_18px_40px_-12px_rgba(9,15,46,0.18)] rounded-2xl px-3.5 py-2.5 absolute -right-1 top-0 animate-float-slow z-20">
        <GlossySeoLensIcon className="w-9 h-9 shrink-0" />
        <div>
          <div className="text-xs font-extrabold text-[#090F2E]">48 Top-3 Rank</div>
          <div className="text-[10px] font-semibold text-[#0066FF]">High-Intent Keywords</div>
        </div>
      </div>

      <div className="hidden sm:flex items-center gap-2.5 bg-white/95 border border-[#E2E8F8] shadow-[0_18px_40px_-12px_rgba(9,15,46,0.18)] rounded-2xl px-3.5 py-2.5 absolute -left-2 bottom-0 animate-float-delayed z-20">
        <GlossySparkleGemIcon className="w-8 h-8 shrink-0" />
        <span className="text-xs font-extrabold text-[#090F2E]">AI Overview Ready</span>
      </div>
    </div>
  </StudioStage>
);

/** 06. Social Media Management — Real IPhoneFrame Reels Studio + Floating Calendar */
const SocialManagementHeroScene: React.FC = () => (
  <StudioStage>
    <div className="relative w-full flex items-center justify-center py-2">
      {/* Left Floating Reels Studio Badge */}
      <div className="hidden sm:flex items-center gap-2.5 bg-white/95 border border-[#E2E8F8] shadow-[0_18px_40px_-12px_rgba(9,15,46,0.16)] rounded-2xl px-3 py-2 absolute -left-2 xl:-left-6 top-10 z-20 animate-float-slow">
        <GlossyReelsPlayIcon className="w-8 h-8 shrink-0" />
        <div>
          <div className="text-[11px] font-extrabold text-[#090F2E]">30+ Assets/mo</div>
          <div className="text-[9px] font-semibold text-[#FF6B2C]">Reels · Carousels</div>
        </div>
      </div>

      {/* Right Floating Publishing Schedule Card */}
      <div className="hidden sm:block w-[158px] rounded-2xl bg-white/95 border border-[#E2E8F8] shadow-[0_20px_44px_-12px_rgba(9,15,46,0.18)] p-3 absolute -right-2 xl:-right-6 bottom-8 z-20 animate-float-delayed">
        <div className="text-[10px] font-extrabold text-[#090F2E] mb-1.5">Content Calendar</div>
        <div className="space-y-1 text-[9px]">
          <div className="flex justify-between rounded-md bg-emerald-50 text-emerald-700 px-2 py-1 font-bold">
            <span>Mon Reel</span>
            <span>Live ✓</span>
          </div>
          <div className="flex justify-between rounded-md bg-blue-50 text-[#0066FF] px-2 py-1 font-bold">
            <span>Wed Carousel</span>
            <span>Queued</span>
          </div>
        </div>
      </div>

      <IPhoneFrame variant="full" compact className="z-10">
        <div className="flex-1 bg-gradient-to-br from-[#090F2E] via-[#2B175E] to-[#FF6B2C]/85 text-white p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[10px] font-bold">
            <span className="px-2.5 py-0.5 rounded-full bg-white/20">REEL STUDIO · HD</span>
            <span className="font-mono-nums">42.8K Views</span>
          </div>

          <div className="my-auto flex flex-col items-center text-center space-y-3">
            <div className="w-14 h-14 rounded-full bg-white/25 backdrop-blur-sm border border-white/40 flex items-center justify-center shadow-lg">
              <Play className="w-6 h-6 fill-white text-white ml-0.5" />
            </div>
            <div className="px-3 py-1.5 rounded-xl bg-black/55 border border-white/15 text-xs font-bold">
              &ldquo;How top founders scale content in 5 days&rdquo;
            </div>
          </div>

          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-xs font-bold">
              <span>@yourbrand.official</span>
              <span className="flex items-center gap-1 text-rose-300">
                <Heart className="w-3.5 h-3.5 fill-rose-400 text-rose-400" /> 3.1K Saves
              </span>
            </div>
            <div className="h-1 w-full rounded-full bg-white/20 overflow-hidden">
              <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-[#38BDF8] to-[#FF6B2C]" />
            </div>
          </div>
        </div>
      </IPhoneFrame>
    </div>
  </StudioStage>
);

/** 07. Social Media Growth — Viral Velocity Deck + Orbiting Growth Orb */
const SocialGrowthHeroScene: React.FC = () => (
  <StudioStage>
    <div className="relative w-full pt-10 pb-8 px-2 sm:px-7">
      <div className="rounded-[26px] bg-[#090F2E] text-white border border-[#223069] shadow-[0_32px_70px_-18px_rgba(9,15,46,0.45)] p-5 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[10px] font-bold uppercase tracking-wider text-violet-300">
              Audience Acceleration Engine
            </div>
            <div className="mt-1 text-3xl font-extrabold font-mono-nums flex items-center gap-2.5">
              <span>148.4K</span>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300">
                +185% Reach
              </span>
            </div>
          </div>
          <TrendingUp className="w-8 h-8 text-[#FF6B2C]" />
        </div>

        <div className="h-24 flex items-end gap-2 px-1">
          {[22, 30, 28, 44, 58, 66, 82, 91, 100].map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-t-lg bg-gradient-to-t from-[#0066FF] via-[#6D28D9] to-[#FF6B2C]"
              style={{ height: `${h}%` }}
            />
          ))}
        </div>

        <div className="rounded-xl bg-white/[0.08] border border-white/10 p-3 flex items-center justify-between text-xs">
          <span className="font-semibold text-slate-200">Comment &ldquo;GROWTH&rdquo; → Auto DM Funnel</span>
          <span className="font-extrabold font-mono-nums text-emerald-300">14.2% Leads</span>
        </div>
      </div>

      <div className="hidden sm:flex items-center gap-2.5 bg-white/95 border border-[#E2E8F8] shadow-[0_18px_40px_-12px_rgba(9,15,46,0.18)] rounded-2xl px-3.5 py-2.5 absolute -left-2 top-0 animate-float-slow z-20">
        <GlossyGrowthOrbIcon className="w-9 h-9 shrink-0" />
        <div>
          <div className="text-xs font-extrabold text-[#090F2E]">100% Organic Niche</div>
          <div className="text-[10px] font-semibold text-emerald-600">Zero Bot Followers</div>
        </div>
      </div>
    </div>
  </StudioStage>
);

/** 08. Business Consultation — Open Blueprint Deck + Orbiting Advisory Cards */
const ConsultationHeroScene: React.FC = () => (
  <StudioStage>
    <div className="relative w-full pt-10 pb-8 px-2 sm:px-7">
      <div className="rounded-[24px] bg-white border border-[#DCE5FA] shadow-[0_32px_70px_-18px_rgba(9,15,46,0.22)] p-5 space-y-3.5">
        <div className="rounded-2xl bg-[#090F2E] text-white p-4 flex items-center justify-between gap-3">
          <div>
            <div className="text-[10px] font-bold uppercase tracking-wider text-[#38BDF8]">
              Fractional CTO &amp; Scale Audit
            </div>
            <div className="mt-1 text-lg font-extrabold">90-Day Execution Blueprint</div>
          </div>
          <GlossyAnalyticsPulseIcon className="w-10 h-10 shrink-0" />
        </div>

        <div className="space-y-2">
          {[
            { phase: 'Days 1–30', task: 'Tech Stack & Conversion Bottleneck Audit', kpi: 'Burn -28%' },
            { phase: 'Days 31–60', task: 'CRM + WhatsApp Workflow Consolidation', kpi: '40 hrs/wk Saved' },
            { phase: 'Days 61–90', task: 'SEO, Paid & LTV:CAC Scale Sprints', kpi: '3.4x ROI' },
          ].map((item) => (
            <div
              key={item.phase}
              className="rounded-xl bg-[#F8FAFF] border border-[#E4EAF8] px-3.5 py-2.5 flex items-center justify-between gap-3"
            >
              <div>
                <div className="text-[10px] font-bold text-[#0066FF] uppercase">{item.phase}</div>
                <div className="text-xs font-bold text-[#090F2E]">{item.task}</div>
              </div>
              <span className="text-xs font-extrabold font-mono-nums text-emerald-600 shrink-0">
                {item.kpi}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="hidden sm:flex items-center gap-2.5 bg-[#090F2E] text-white border border-[#223069] shadow-[0_20px_44px_-12px_rgba(9,15,46,0.45)] rounded-2xl px-4 py-2.5 absolute -right-1 bottom-0 animate-float-delayed z-20">
        <GlossyShieldBadgeIcon className="w-8 h-8 shrink-0" />
        <span className="text-xs font-bold">Technical &amp; Growth Architecture</span>
      </div>
    </div>
  </StudioStage>
);

/** 09. Brand Collaboration & Influencer — Collabsy Creator Roster + Attribution Pill */
const InfluencerCollabHeroScene: React.FC = () => (
  <StudioStage>
    <div className="relative w-full pt-10 pb-8 px-2 sm:px-7">
      <div className="rounded-[26px] bg-[#090F2E] text-white border border-[#223069] shadow-[0_32px_70px_-18px_rgba(9,15,46,0.45)] p-5 space-y-3">
        <div className="flex items-center justify-between pb-2 border-b border-white/10">
          <div className="flex items-center gap-2 text-sm font-extrabold">
            <Sparkles className="w-4 h-4 text-[#FF6B2C]" />
            <span>Collabsy Creator Match Console</span>
          </div>
          <span className="px-2.5 py-0.5 rounded-full bg-[#FF6B2C]/20 text-[#FF9B6A] text-[10px] font-bold">
            3.9x Collab ROI
          </span>
        </div>

        {[
          { name: 'Riya · Tech & AI Reviews', er: '6.8% ER', tag: 'Reel Live ✓' },
          { name: 'Kabir · SaaS & Founders', er: '5.4% ER', tag: 'Script Approved' },
          { name: 'Ananya · D2C Lifestyle', er: '7.1% ER', tag: 'UTM Tracked' },
        ].map((c) => (
          <div
            key={c.name}
            className="rounded-xl bg-white/[0.07] border border-white/10 px-3.5 py-2.5 flex items-center justify-between text-xs"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#FF6B2C] to-[#6D28D9] flex items-center justify-center font-bold text-xs">
                {c.name[0]}
              </div>
              <div>
                <div className="font-bold">{c.name}</div>
                <div className="text-[10px] text-slate-300">Verified Audience · {c.er}</div>
              </div>
            </div>
            <span className="px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-[10px] font-bold">
              {c.tag}
            </span>
          </div>
        ))}
      </div>

      <div className="hidden sm:flex items-center gap-2.5 bg-white/95 border border-[#E2E8F8] shadow-[0_18px_40px_-12px_rgba(9,15,46,0.18)] rounded-2xl px-3.5 py-2.5 absolute -left-2 top-0 animate-float-slow z-20">
        <GlossyCreatorCollabIcon className="w-9 h-9 shrink-0" />
        <div>
          <div className="text-xs font-extrabold text-[#090F2E]">Creator Network</div>
          <div className="text-[10px] font-semibold text-[#FF6B2C]">Vetted Audience</div>
        </div>
      </div>
    </div>
  </StudioStage>
);

/** 10. Custom Software & SaaS — Open Multi-Tenant Cloud Control Plane + Orbiting Cards */
const CustomSaasHeroScene: React.FC = () => (
  <StudioStage>
    <div className="relative w-full pt-10 pb-8 px-2 sm:px-7">
      <div className="rounded-[26px] bg-[#090F2E] text-white border border-[#223069] shadow-[0_32px_70px_-18px_rgba(9,15,46,0.45)] overflow-hidden">
        <div className="px-4 py-3 bg-[#101949] border-b border-white/10 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2 font-bold">
            <Server className="w-4 h-4 text-[#38BDF8]" />
            <span>Multi-Tenant SaaS Control Plane</span>
          </div>
          <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-bold">
            Monitored Hosting
          </span>
        </div>

        <div className="p-4 grid grid-cols-12 gap-3">
          <div className="col-span-4 rounded-xl bg-white/[0.06] border border-white/10 p-2.5 space-y-1.5 text-[10px] font-semibold text-slate-300">
            {['Workspaces', 'RBAC Roles', 'Billing Engine', 'Webhooks'].map((nav, i) => (
              <div
                key={nav}
                className={`px-2.5 py-1.5 rounded-lg ${i === 0 ? 'bg-[#0066FF] text-white font-bold' : ''}`}
              >
                {nav}
              </div>
            ))}
          </div>

          <div className="col-span-8 space-y-2.5">
            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-xl bg-white/[0.08] p-3">
                <div className="text-[10px] text-slate-300">Active Tenants</div>
                <div className="text-lg font-extrabold font-mono-nums mt-0.5">Multi-Tenant</div>
              </div>
              <div className="rounded-xl bg-white/[0.08] p-3">
                <div className="text-[10px] text-slate-300">API Latency</div>
                <div className="text-lg font-extrabold font-mono-nums text-emerald-300 mt-0.5">38 ms</div>
              </div>
            </div>
            <div className="rounded-xl bg-white/[0.05] border border-white/10 px-3 py-2.5 flex items-center justify-between text-[11px]">
              <span className="flex items-center gap-1.5 font-semibold text-sky-200">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Role-Based Access (RBAC)</span>
              </span>
              <span className="font-mono-nums font-bold text-slate-300">100% IP</span>
            </div>
          </div>
        </div>
      </div>

      <div className="hidden sm:flex items-center gap-2.5 bg-white/95 border border-[#E2E8F8] shadow-[0_18px_40px_-12px_rgba(9,15,46,0.18)] rounded-2xl px-3.5 py-2.5 absolute -left-2 -top-1 animate-float-slow z-20">
        <GlossySaaSModuleIcon className="w-9 h-9 shrink-0" />
        <div>
          <div className="text-xs font-extrabold text-[#090F2E]">Full Source Ownership</div>
          <div className="text-[10px] font-semibold text-[#0066FF]">Zero Vendor Lock-In</div>
        </div>
      </div>
    </div>
  </StudioStage>
);

const HERO_SCENE_BY_SLUG: Record<string, React.FC> = {
  'website-development': WebDevHeroScene,
  'mobile-app-development': MobileAppHeroScene,
  'ai-business-automation': AiAutomationHeroScene,
  'digital-marketing': DigitalMarketingHeroScene,
  'seo-services': SeoHeroScene,
  'social-media-management': SocialManagementHeroScene,
  'social-media-growth': SocialGrowthHeroScene,
  'business-consultation': ConsultationHeroScene,
  'brand-collaboration-influencer': InfluencerCollabHeroScene,
  'custom-software-saas': CustomSaasHeroScene,
};

export const ServiceHeroVisualShowcase: React.FC<ServiceHeroVisualProps> = ({ division }) => {
  const Scene = HERO_SCENE_BY_SLUG[division.slug] || WebDevHeroScene;
  return <Scene />;
};

const HUB_PREVIEW_TABS = [
  { id: 'mobile-app-development', label: 'Mobile App' },
  { id: 'website-development', label: 'Web Dev' },
  { id: 'ai-business-automation', label: 'AI WhatsApp' },
  { id: 'seo-services', label: 'SEO #1' },
];

export const ServicesHubHeroVisual: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('website-development');
  const Scene = HERO_SCENE_BY_SLUG[activeTab] || WebDevHeroScene;

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {HUB_PREVIEW_TABS.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                active
                  ? 'bg-[#090F2E] text-white shadow-sm'
                  : 'bg-white text-slate-600 border border-[#DCE5FA] hover:text-[#090F2E]'
              }`}
            >
              <span>{tab.label}</span>
              {active && <ArrowUpRight className="w-3 h-3" />}
            </button>
          );
        })}
      </div>
      <Scene />
    </div>
  );
};

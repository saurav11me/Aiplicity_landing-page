import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Bell,
  CheckCircle2,
  Code2,
  Copy,
  Database,
  Download,
  FileText,
  Globe,
  Key,
  Layers,
  PenTool,
  RefreshCcw,
  Search,
  Send,
  Sparkles,
  TrendingUp,
  Webhook,
  Zap,
} from 'lucide-react';
import {
  GlossyGrowthOrbIcon,
  GlossySeoLensIcon,
} from './Brand3DIcons';
import { SEO_SAMPLE_EDITOR_DATA } from '../data/seoProductData';

type SeoWorkspaceTab =
  | 'keywords'
  | 'draft-gen'
  | 'assistant'
  | 'publishing'
  | 'performance';

const WORKSPACE_TABS: {
  id: SeoWorkspaceTab;
  label: string;
  badge?: string;
  icon: React.FC<{ className?: string }>;
}[] = [
  { id: 'keywords', label: 'Website & Keywords', badge: 'Gap + Plan', icon: Key },
  { id: 'draft-gen', label: 'Article & Bulk SEO', badge: '2 Credits', icon: Sparkles },
  { id: 'assistant', label: 'Writing Assistant', badge: 'H1-H3 QA', icon: PenTool },
  { id: 'publishing', label: 'Publish & Headless', badge: '5 Modes', icon: Globe },
  { id: 'performance', label: 'GSC & Opportunities', badge: 'CTR + Refresh', icon: TrendingUp },
];

const KEYWORD_ROWS = [
  {
    kw: 'whatsapp crm automation for coaching institutes',
    vol: '1,900',
    kd: 'KD 28',
    cpc: '$1.40',
    intent: 'Commercial',
    gap: 'Competitor misses FAQ',
  },
  {
    kw: 'headless blog publishing api nextjs',
    vol: '880',
    kd: 'KD 22',
    cpc: '$2.15',
    intent: 'Transactional',
    gap: 'Missing page',
  },
  {
    kw: 'shopify collection meta optimization checklist',
    vol: '2,400',
    kd: 'KD 34',
    cpc: '$1.85',
    intent: 'Informational',
    gap: 'Striking Distance #9',
  },
];

const CHANNELS = [
  {
    id: 'wordpress',
    name: 'WordPress',
    auth: 'Application Password · REST API',
    payload: 'Title + HTML + Categories + Media Upload + Yoast / Rank Math meta fields',
  },
  {
    id: 'shopify',
    name: 'Shopify',
    auth: 'Admin API Token',
    payload: 'Store Blog Article publish + Product / Storefront SEO optimization checks',
  },
  {
    id: 'webflow',
    name: 'Webflow',
    auth: 'CMS Token · Collection ID',
    payload: 'Mapped Rich Text body + Meta Description + Slug directly into CMS item',
  },
  {
    id: 'blogger',
    name: 'Blogger',
    auth: 'Google OAuth Connection',
    payload: 'Connected blog lookup + direct HTML article publish with labels',
  },
  {
    id: 'headless',
    name: 'Custom / Headless API',
    auth: 'Header: x-aiplicity-api-key',
    payload: 'POST /api/v1/publish/headless (get_pending_posts / sanitized publish payload)',
  },
  {
    id: 'manual',
    name: 'Manual Export (No CMS)',
    auth: 'Zero Credentials Required',
    payload: 'Save Draft inside Articles Library -> Live HTML Preview -> Copy / Download HTML',
  },
];

/** Realistic Hero Workstation Preview for Aiplicity SEO Automation */
export const SeoHeroDashboardVisual: React.FC<{ onExploreClick: () => void }> = ({
  onExploreClick,
}) => (
  <div className="relative pt-11 pb-8 px-2 sm:px-6">
    {/* Luminous Tri-Color Halo */}
    <div
      aria-hidden="true"
      className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[440px] h-[340px] rounded-full bg-gradient-to-tr from-[#0066FF]/22 via-[#6D28D9]/18 to-[#0EA5E9]/20 blur-3xl"
    />

    <div className="relative z-10 rounded-[26px] bg-[#090F2E] text-white border border-[#243476] shadow-[0_36px_80px_-20px_rgba(9,15,46,0.52)] overflow-hidden">
      {/* Top Window Chrome */}
      <div className="px-4 py-2.5 bg-[#0E1740] border-b border-white/10 flex items-center justify-between gap-2 text-[10px]">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
          </div>
          <span className="font-mono text-sky-200 hidden sm:inline">
            seo.aiplicity.io / workspace / keyword-to-publish
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-300 font-bold">
            GSC + GA4 Ready
          </span>
          <span className="w-5 h-5 rounded-full bg-gradient-to-br from-[#0066FF] to-[#6D28D9] flex items-center justify-center font-bold text-[9px]">
            SA
          </span>
        </div>
      </div>

      {/* Responsive Split: Sidebar + Research-to-Publish Pipeline */}
      <div className="grid grid-cols-1 sm:grid-cols-12 min-h-[305px]">
        <div className="sm:col-span-4 bg-[#060B22] border-b sm:border-b-0 sm:border-r border-white/10 p-3 space-y-2">
          <div className="rounded-lg bg-white/[0.06] border border-white/10 p-2">
            <div className="text-[8px] font-bold uppercase tracking-wider text-[#38BDF8]">
              Active Website
            </div>
            <div className="text-[11px] font-bold mt-0.5 truncate">campusdrive.in</div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-1 gap-1 text-[10px]">
            {[
              { name: '01 Website Setup', meta: 'Brand Voice', active: false },
              { name: '02 Keyword Plan', meta: 'Gap · Intent', active: true },
              { name: '03 Draft Article', meta: '2 Credits', active: false },
              { name: '04 Publish / API', meta: 'WP · Shopify', active: false },
              { name: '05 GSC & CTR', meta: 'Refresh', active: false },
            ].map((item) => (
              <div
                key={item.name}
                className={`rounded-lg px-2.5 py-1.5 flex items-center justify-between gap-1 ${
                  item.active
                    ? 'bg-gradient-to-r from-[#0066FF] to-[#6D28D9] text-white font-bold shadow-sm'
                    : 'bg-white/[0.03] text-slate-300'
                }`}
              >
                <span className="truncate">{item.name}</span>
                <span className="text-[8px] opacity-80 shrink-0 hidden sm:inline">{item.meta}</span>
              </div>
            ))}
          </div>

          <div className="hidden sm:block pt-2 border-t border-white/10 text-[9px] text-slate-400">
            CMS Optional · Export Clean HTML Anytime
          </div>
        </div>

        {/* Pipeline Execution Right Pane */}
        <div className="sm:col-span-8 bg-[#0B1233] p-3.5 flex flex-col justify-between space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] text-slate-300 border-b border-white/10 pb-2">
            <span className="font-mono text-sky-300 flex items-center gap-1.5">
              <Search className="w-3.5 h-3.5" />
              <span>Seed → Structured Draft → WordPress / HTML</span>
            </span>
            <span className="px-2 py-0.5 rounded bg-sky-500/20 text-sky-300 font-bold">
              2 Credits / Draft
            </span>
          </div>

          <div className="space-y-2">
            <div className="rounded-xl bg-[#050819] border border-white/10 p-2.5">
              <div className="flex items-center justify-between gap-2 text-[10px]">
                <span className="font-bold text-white truncate">
                  Target: &ldquo;whatsapp crm automation for coaching&rdquo;
                </span>
                <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold shrink-0">
                  1,900 vol · KD 28
                </span>
              </div>
              <div className="mt-1.5 flex flex-wrap gap-1.5 text-[9px] text-slate-300">
                <span className="px-2 py-0.5 rounded bg-white/10">H1 + 4 H2 Outline</span>
                <span className="px-2 py-0.5 rounded bg-white/10">Meta Desc Ready</span>
                <span className="px-2 py-0.5 rounded bg-white/10">Yoast + FAQ Schema</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center text-[10px]">
              {[
                { k: 'Research', v: 'Planner + Gap', c: 'text-[#38BDF8]' },
                { k: 'Publishing', v: '4 CMS + API', c: 'text-emerald-300' },
                { k: 'Telemetry', v: 'GSC + GA4', c: 'text-amber-300' },
              ].map((stat) => (
                <div key={stat.k} className="rounded-xl bg-white/[0.06] border border-white/10 py-2 px-1.5">
                  <div className="text-[8px] text-slate-400">{stat.k}</div>
                  <div className={`font-extrabold mt-0.5 ${stat.c}`}>{stat.v}</div>
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={onExploreClick}
            className="w-full rounded-xl bg-gradient-to-r from-[#0066FF] to-[#6D28D9] hover:opacity-95 text-white text-[11px] font-bold py-2 cursor-pointer"
          >
            Explore Keyword → Draft → Publish Walkthrough ↓
          </button>
        </div>
      </div>
    </div>

    {/* Orbital Glossy 3D Badges */}
    <div className="hidden sm:flex items-center gap-2.5 bg-white/95 backdrop-blur-md border border-[#DCE5FA] shadow-[0_18px_40px_-12px_rgba(9,15,46,0.22)] rounded-2xl px-3.5 py-2.5 absolute -left-2 -top-1 z-20 animate-float-slow">
      <GlossySeoLensIcon className="w-8 h-8 shrink-0" />
      <div>
        <div className="text-[11px] font-extrabold text-[#090F2E]">Keyword → Draft</div>
        <div className="text-[9px] font-semibold text-[#0066FF]">2 Credits per Standard Article</div>
      </div>
    </div>

    <div className="hidden sm:flex items-center gap-2.5 bg-white/95 backdrop-blur-md border border-[#DCE5FA] shadow-[0_18px_40px_-12px_rgba(9,15,46,0.22)] rounded-2xl px-3.5 py-2.5 absolute -right-1 bottom-0 z-20 animate-float-delayed">
      <GlossyGrowthOrbIcon className="w-8 h-8 shrink-0" />
      <div>
        <div className="text-[11px] font-extrabold text-[#090F2E]">Publish + Improve</div>
        <div className="text-[9px] font-semibold text-emerald-600">CMS · Headless · GSC · GA4</div>
      </div>
    </div>
  </div>
);

/** Interactive Full-Width SEO Workspace Sandbox */
export const SeoWorkspaceWalkthrough: React.FC<{ onStartDraftClick: () => void }> = ({
  onStartDraftClick,
}) => {
  const [activeTab, setActiveTab] = useState<SeoWorkspaceTab>('keywords');
  const [selectedSite, setSelectedSite] = useState(0);
  const [selectedKeyword, setSelectedKeyword] = useState(0);
  const [genMode, setGenMode] = useState<'single' | 'autopilot' | 'pseo'>('single');
  const [assistantView, setAssistantView] = useState<'after' | 'before'>('after');
  const [selectedChannel, setSelectedChannel] = useState('wordpress');
  const [opportunityMode, setOpportunityMode] = useState<'ctr' | 'refresh'>('ctr');
  const [copiedHtml, setCopiedHtml] = useState(false);

  const sites = [
    { domain: 'campusdrive.in', cms: 'WordPress Connected (Yoast Fields)' },
    { domain: 'aiplicity.io', cms: 'Custom Headless API (/api/v1/publish/headless)' },
    { domain: 'drafts-only.local', cms: 'Manual Workspace (HTML Export · No CMS)' },
  ];

  const activeChannel = CHANNELS.find((c) => c.id === selectedChannel) || CHANNELS[0];
  const kwItem = KEYWORD_ROWS[selectedKeyword];

  const handleCopyPreview = () => {
    setCopiedHtml(true);
    window.setTimeout(() => setCopiedHtml(false), 1800);
  };

  return (
    <section
      id="seo-workspace-preview"
      className="py-16 sm:py-20 bg-[#05091F] text-white relative overflow-hidden border-y border-white/10"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/3 w-[640px] h-[300px] rounded-full bg-[#0066FF]/20 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-1/4 w-[560px] h-[280px] rounded-full bg-[#6D28D9]/20 blur-[120px]"
      />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#38BDF8] bg-white/10 border border-white/15 px-3.5 py-1.5 rounded-full">
              <Layers className="w-3.5 h-3.5" />
              <span>Interactive SEO Workspace · Website → Keyword → Draft → Publish → Measure</span>
            </div>
            <h2
              className="mt-4 font-display text-[clamp(1.8rem,3.4vw,2.75rem)] font-extrabold tracking-tight leading-[1.1]"
              style={{ textWrap: 'balance' }}
            >
              Inspect the Complete AI SEO &amp; Publishing Workflow
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
              Click through every step inside one workspace—from adding a website without mandatory
              CMS setup, researching keywords, editing drafts, shipping HTML or CMS posts, and reviewing
              GSC/GA4 signals.
            </p>
          </div>

          <div className="self-start lg:self-auto flex flex-wrap items-center gap-2">
            {sites.map((site, i) => (
              <button
                key={site.domain}
                type="button"
                onClick={() => setSelectedSite(i)}
                className={`px-3 py-2 rounded-xl text-xs font-semibold border cursor-pointer transition-colors ${
                  selectedSite === i
                    ? 'bg-white text-[#090F2E] border-white font-bold'
                    : 'bg-white/[0.06] text-slate-200 border-white/15 hover:bg-white/10'
                }`}
              >
                {site.domain}
              </button>
            ))}
          </div>
        </div>

        {/* Framed Multi-Tab SaaS Window */}
        <div className="rounded-[28px] bg-[#0B1233] border border-[#283978] shadow-[0_32px_90px_-20px_rgba(0,0,0,0.6)] overflow-hidden">
          <div className="px-4 sm:px-6 py-3 bg-[#090E27] border-b border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="flex items-center gap-1.5 shrink-0">
                <span className="w-3 h-3 rounded-full bg-rose-400" />
                <span className="w-3 h-3 rounded-full bg-amber-400" />
                <span className="w-3 h-3 rounded-full bg-emerald-400" />
              </div>
              <span className="px-2.5 py-1 rounded-md bg-white/[0.06] font-mono text-[11px] text-sky-200 truncate">
                {sites[selectedSite].domain} · {sites[selectedSite].cms}
              </span>
            </div>

            <div className="flex items-center gap-2 text-[11px]">
              <button
                type="button"
                onClick={onStartDraftClick}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#0066FF] text-white font-bold cursor-pointer hover:opacity-95"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Create First Draft (2 Credits)</span>
              </button>
              <span className="w-7 h-7 rounded-lg bg-white/[0.06] flex items-center justify-center relative shrink-0">
                <Bell className="w-3.5 h-3.5 text-slate-300" />
                <span className="w-2 h-2 rounded-full bg-emerald-400 absolute top-1 right-1" />
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[450px]">
            {/* Left Sidebar Tabs */}
            <aside className="lg:col-span-3 bg-[#070B21] border-b lg:border-b-0 lg:border-r border-white/10 p-3 sm:p-4 flex flex-col justify-between">
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-1.5">
                {WORKSPACE_TABS.map((tab) => {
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
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Workspace Modes Verified</span>
                </div>
                <p>
                  Includes Planner, Keyword Gap, Domain Explorer, Article Gen, Writing Assistant &amp; GSC/GA4 loop.
                </p>
              </div>
            </aside>

            {/* Right Light Canvas */}
            <div className="lg:col-span-9 bg-[#F7F9FF] text-[#090F2E] p-4 sm:p-6">
              <AnimatePresence mode="wait">
                {activeTab === 'keywords' && (
                  <motion.div
                    key="keywords"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.16 }}
                    className="space-y-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <div className="text-xs font-bold text-[#0066FF] uppercase">
                          Keyword Planner · Keyword Gap · Domain Explorer
                        </div>
                        <h3 className="text-lg font-extrabold text-[#090F2E]">
                          Click a Keyword Row to Queue Draft Generation
                        </h3>
                      </div>
                      <span className="text-[11px] font-semibold bg-amber-50 text-amber-800 border border-amber-200 px-3 py-1.5 rounded-lg">
                        DataForSEO Provider Connection Needed for Live Lookups
                      </span>
                    </div>

                    <div className="space-y-2">
                      {KEYWORD_ROWS.map((row, idx) => (
                        <button
                          key={row.kw}
                          type="button"
                          onClick={() => setSelectedKeyword(idx)}
                          className={`w-full text-left rounded-2xl border p-3.5 flex flex-wrap items-center justify-between gap-2.5 transition-all cursor-pointer ${
                            selectedKeyword === idx
                              ? 'bg-[#090F2E] text-white border-[#090F2E] shadow-md'
                              : 'bg-white border-[#E2EAF8] hover:border-[#0066FF]'
                          }`}
                        >
                          <div className="min-w-0">
                            <div className="text-xs sm:text-sm font-extrabold truncate">{row.kw}</div>
                            <div
                              className={`text-[11px] mt-0.5 ${
                                selectedKeyword === idx ? 'text-sky-200' : 'text-slate-500'
                              }`}
                            >
                              {row.intent} · Gap note: {row.gap}
                            </div>
                          </div>
                          <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
                            <span className="px-2 py-1 rounded bg-sky-500/15 text-[#0284C7] bg-white/95">
                              Vol {row.vol}
                            </span>
                            <span className="px-2 py-1 rounded bg-emerald-50 text-emerald-700">
                              {row.kd}
                            </span>
                            <span className="px-2 py-1 rounded bg-violet-50 text-violet-700">
                              CPC {row.cpc}
                            </span>
                          </div>
                        </button>
                      ))}
                    </div>

                    <div className="rounded-2xl bg-white border border-[#DCE5FA] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="text-xs text-slate-600">
                        Selected target: <strong className="text-[#090F2E]">{kwItem.kw}</strong> ({kwItem.intent}) · Ready for SEO Strategy &amp; 2-Credit Article Draft.
                      </div>
                      <button
                        type="button"
                        onClick={() => setActiveTab('draft-gen')}
                        className="inline-flex items-center gap-1.5 bg-[#0066FF] text-white text-xs font-bold px-3.5 py-2 rounded-xl cursor-pointer shrink-0"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Send to Draft Generator →</span>
                      </button>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'draft-gen' && (
                  <motion.div
                    key="draft-gen"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.16 }}
                    className="space-y-4"
                  >
                    <div className="flex flex-wrap gap-2">
                      {[
                        { id: 'single' as const, label: 'Single Article (2 Credits)' },
                        { id: 'autopilot' as const, label: 'Content Autopilot Queue' },
                        { id: 'pseo' as const, label: 'Programmatic SEO (CSV Bulk)' },
                      ].map((m) => (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => setGenMode(m.id)}
                          className={`px-3.5 py-2 rounded-xl text-xs font-bold border cursor-pointer ${
                            genMode === m.id
                              ? 'bg-[#090F2E] text-white border-[#090F2E]'
                              : 'bg-white text-slate-600 border-[#DCE5FA]'
                          }`}
                        >
                          {m.label}
                        </button>
                      ))}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                      <div className="md:col-span-7 rounded-2xl bg-white border border-[#DCE5FA] p-4 space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[10px] font-bold uppercase text-[#0066FF]">
                            {genMode === 'single'
                              ? 'Structured Generation Output'
                              : genMode === 'autopilot'
                              ? 'Background Pipeline Scheduler'
                              : 'Structured CSV Multi-Page Run'}
                          </span>
                          <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 text-[10px] font-bold">
                            Saved as Draft
                          </span>
                        </div>

                        <div className="text-sm sm:text-base font-extrabold text-[#090F2E]">
                          {genMode === 'single'
                            ? SEO_SAMPLE_EDITOR_DATA.afterTitle
                            : genMode === 'autopilot'
                            ? 'Weekly Topic Queue: 4 Scheduled Articles across Workspace Websites'
                            : 'CSV Import -> 12 City & Service Comparison Pages Ready for Draft Review'}
                        </div>

                        <p className="text-xs text-slate-600 leading-relaxed">
                          {genMode === 'single'
                            ? `Meta: ${SEO_SAMPLE_EDITOR_DATA.afterMeta}`
                            : genMode === 'autopilot'
                            ? 'Runs background generation + optional publishing jobs cleanly while reporting failed jobs directly inside SEO Opportunities.'
                            : 'Combines structured CSV columns with Brand Voice, Local SEO & internal link slots—saving drafts before pushing live.'}
                        </p>

                        <div className="flex flex-wrap gap-1.5 text-[10px] font-semibold">
                          {['Brand Voice Context', 'Internal Link Suggestions', 'Schema & FAQ Block', 'Optional AI Cover Image'].map(
                            (pill) => (
                              <span key={pill} className="px-2.5 py-1 rounded-lg bg-[#F2F6FF] border border-[#DCE5FA] text-[#090F2E]">
                                {pill}
                              </span>
                            )
                          )}
                        </div>
                      </div>

                      <div className="md:col-span-5 rounded-2xl bg-[#090F2E] text-white p-4 flex flex-col justify-between space-y-3">
                        <div>
                          <div className="text-xs font-bold text-[#38BDF8] flex items-center gap-1.5">
                            <Database className="w-4 h-4" />
                            <span>Credit &amp; Plan Usage Note</span>
                          </div>
                          <div className="mt-2 space-y-2 text-xs text-slate-300">
                            <div className="rounded-lg bg-white/10 p-2.5">
                              <span className="font-bold text-white">Standard Article = 2 Credits</span>
                              <div className="text-[11px] text-slate-300 mt-0.5">
                                Starter (30) · Small Business (80) · Agency (150)
                              </div>
                            </div>
                            <div className="rounded-lg bg-white/10 p-2.5">
                              <span className="font-bold text-white">Articles Library Actions</span>
                              <div className="text-[11px] text-slate-300 mt-0.5">
                                View Draft/Published · HTML Preview · Copy or Download HTML
                              </div>
                            </div>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={handleCopyPreview}
                          className="w-full rounded-xl bg-white text-[#090F2E] text-xs font-bold py-2 flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <Copy className="w-3.5 h-3.5" />
                          <span>{copiedHtml ? 'Sample HTML Copied!' : 'Preview / Copy Article HTML'}</span>
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'assistant' && (
                  <motion.div
                    key="assistant"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.16 }}
                    className="space-y-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <div className="text-xs font-bold text-[#0066FF] uppercase">
                          Writing Assistant + Single-Page Site Audit
                        </div>
                        <h3 className="text-base font-extrabold text-[#090F2E]">
                          Inspect Readability, Headings, Keyword Usage &amp; On-Page Checks
                        </h3>
                      </div>

                      <div className="inline-flex p-1 rounded-xl bg-white border border-[#DCE5FA]">
                        <button
                          type="button"
                          onClick={() => setAssistantView('before')}
                          className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                            assistantView === 'before' ? 'bg-[#090F2E] text-white' : 'text-slate-600'
                          }`}
                        >
                          Raw Input
                        </button>
                        <button
                          type="button"
                          onClick={() => setAssistantView('after')}
                          className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                            assistantView === 'after' ? 'bg-[#0066FF] text-white' : 'text-slate-600'
                          }`}
                        >
                          Edited Output
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      {SEO_SAMPLE_EDITOR_DATA.editorFixes.map((fix) => (
                        <div
                          key={fix.label}
                          className="rounded-2xl bg-white border border-[#DCE5FA] p-3.5 space-y-2"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-extrabold text-[#090F2E]">{fix.label}</span>
                            <span className="px-2 py-0.5 rounded bg-sky-50 text-[#0284C7] text-[10px] font-bold">
                              {fix.badge}
                            </span>
                          </div>
                          <p className="text-xs text-slate-600 leading-relaxed">
                            {assistantView === 'before' ? fix.before : fix.after}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="rounded-2xl bg-white border border-[#DCE5FA] p-3.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-bold text-[#090F2E]">Single-Page Site Audit Checks Verified:</span>
                      <div className="flex flex-wrap gap-1.5 text-[11px]">
                        {['Title & Meta', 'H1-H3 Hierarchy', 'Canonical', 'Robots Directive', 'Language', 'Image Alt Text'].map(
                          (chk) => (
                            <span key={chk} className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-semibold">
                              ✓ {chk}
                            </span>
                          )
                        )}
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'publishing' && (
                  <motion.div
                    key="publishing"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.16 }}
                    className="space-y-4"
                  >
                    <div className="flex flex-wrap gap-2">
                      {CHANNELS.map((c) => (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => setSelectedChannel(c.id)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                            selectedChannel === c.id
                              ? 'bg-[#090F2E] text-white border-[#090F2E]'
                              : 'bg-white text-slate-700 border-[#DCE5FA]'
                          }`}
                        >
                          {c.name}
                        </button>
                      ))}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                      <div className="md:col-span-6 rounded-2xl bg-white border border-[#DCE5FA] p-4 space-y-2.5">
                        <div className="text-[11px] font-bold text-[#0066FF]">{activeChannel.auth}</div>
                        <div className="text-base font-extrabold text-[#090F2E]">
                          {activeChannel.name} Delivery Path
                        </div>
                        <p className="text-xs text-slate-600 leading-relaxed">{activeChannel.payload}</p>
                        <div className="pt-2 flex flex-wrap gap-2 text-[11px]">
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#F2F6FF] font-semibold">
                            <Send className="w-3 h-3 text-[#0066FF]" /> Push / Pull Supported
                          </span>
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 font-semibold">
                            <Download className="w-3 h-3" /> HTML Download Always Available
                          </span>
                        </div>
                      </div>

                      <div className="md:col-span-6 rounded-2xl bg-[#090F2E] text-white p-4">
                        <div className="text-xs font-bold text-[#38BDF8] flex items-center gap-1.5 mb-2">
                          <Code2 className="w-4 h-4" />
                          <span>Headless API Payload (Custom Sites)</span>
                        </div>
                        <pre className="rounded-xl bg-[#050819] border border-white/10 p-3 font-mono text-[10px] leading-relaxed text-sky-200 overflow-x-auto whitespace-pre-wrap break-words">
{`POST /api/v1/publish/headless
Header: x-aiplicity-api-key: <workspace_key>
{
  "action": "get_pending_posts" | "publish",
  "slug": "/whatsapp-crm-for-institutes",
  "metaDescription": "...",
  "htmlContent": "<article>Sanitized HTML</article>"
}`}
                        </pre>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'performance' && (
                  <motion.div
                    key="performance"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.16 }}
                    className="space-y-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <div className="text-xs font-bold text-[#0066FF] uppercase">
                          GSC + GA4 · Rank History · Opportunities · CTR &amp; Refresh
                        </div>
                        <h3 className="text-base font-extrabold text-[#090F2E]">
                          Spot Declines or Low-CTR Pages &amp; Ship Verified Fixes
                        </h3>
                      </div>

                      <div className="inline-flex p-1 rounded-xl bg-white border border-[#DCE5FA]">
                        <button
                          type="button"
                          onClick={() => setOpportunityMode('ctr')}
                          className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                            opportunityMode === 'ctr' ? 'bg-[#090F2E] text-white' : 'text-slate-600'
                          }`}
                        >
                          CTR Optimizer
                        </button>
                        <button
                          type="button"
                          onClick={() => setOpportunityMode('refresh')}
                          className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                            opportunityMode === 'refresh' ? 'bg-[#0066FF] text-white' : 'text-slate-600'
                          }`}
                        >
                          Content Refresh
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-xs">
                      {[
                        { tag: 'LOW_CTR', title: 'High Impressions · Low Clicks', status: 'Observed (GSC)' },
                        { tag: 'RANKING_DECLINE', title: 'Position Drop Snapshot', status: 'Observed (History)' },
                        { tag: 'MISSING_METADATA', title: 'Draft Missing Meta Desc', status: 'Workspace Check' },
                        { tag: 'FAILED_AUTOMATION', title: 'Background Job Alert', status: 'Pipeline Queue' },
                      ].map((sig) => (
                        <div key={sig.tag} className="rounded-xl bg-white border border-[#DCE5FA] p-3">
                          <div className="font-mono text-[10px] font-bold text-[#0066FF]">{sig.tag}</div>
                          <div className="font-extrabold text-[#090F2E] mt-1">{sig.title}</div>
                          <div className="text-[10px] text-emerald-700 font-semibold mt-1">{sig.status}</div>
                        </div>
                      ))}
                    </div>

                    <div className="rounded-2xl bg-white border border-[#DCE5FA] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="text-xs text-slate-600 leading-relaxed">
                        {opportunityMode === 'ctr' ? (
                          <>
                            <strong className="text-[#090F2E]">CTR Optimizer:</strong> Tests new title &amp; meta variants informed by your page copy and Search Console CTR metrics.
                          </>
                        ) : (
                          <>
                            <strong className="text-[#090F2E]">Content Refresh:</strong> Triggers guided article regeneration on older posts experiencing ranking decay in Search Console snapshots.
                          </>
                        )}
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0066FF] shrink-0">
                        <RefreshCcw className="w-3.5 h-3.5" />
                        <span>Connected GSC &amp; GA4 Required</span>
                      </span>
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


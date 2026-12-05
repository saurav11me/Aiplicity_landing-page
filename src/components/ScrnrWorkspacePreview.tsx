import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Bell,
  Building2,
  Camera,
  CheckCircle2,
  ClipboardCheck,
  Code2,
  Database,
  Download,
  Eye,
  FileCode2,
  FolderTree,
  Headphones,
  Lock,
  Mail,
  Mic,
  Play,
  Search,
  Send,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Terminal,
  Upload,
  Webhook,
} from 'lucide-react';
import {
  SCRNR_CODING_SAMPLES,
  SCRNR_MIXED_ROSTER_ROWS,
  SCRNR_PROCTORING_EVENTS,
  SCRNR_QUESTION_TYPES,
  ScrnrCodeLangSample,
} from '../data/scrnrProductData';
import {
  GlossyCodeTerminalIcon,
  GlossyShieldBadgeIcon,
} from './Brand3DIcons';

type ScrnrTabId =
  | 'builder'
  | 'bank-ai'
  | 'ide-sql'
  | 'comm-proctor'
  | 'tpo-campus'
  | 'scorecards-sso';

const SCRNR_SIDEBAR_TABS: {
  id: ScrnrTabId;
  label: string;
  badge?: string;
  icon: React.FC<{ className?: string }>;
}[] = [
  { id: 'builder', label: 'Test Builder', badge: '4 Sections', icon: ClipboardCheck },
  { id: 'bank-ai', label: 'Bank & AI Studio', badge: '15 Types', icon: FolderTree },
  { id: 'ide-sql', label: 'Coding & SQL Lab', badge: '5 Langs', icon: Code2 },
  { id: 'comm-proctor', label: 'Comm & Proctoring', icon: ShieldAlert },
  { id: 'tpo-campus', label: 'College TPO & HOD', badge: 'Mixed CSV', icon: Building2 },
  { id: 'scorecards-sso', label: 'Scorecards & SSO', icon: Webhook },
];

/** Realistic Hero Workstation Preview for Scrnr */
export const ScrnrHeroDashboardVisual: React.FC<{ onExploreClick: () => void }> = ({
  onExploreClick,
}) => (
  <div className="relative pt-11 pb-8 px-2 sm:px-6">
    {/* Luminous Tri-Color Halo */}
    <div
      aria-hidden="true"
      className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[440px] h-[340px] rounded-full bg-gradient-to-tr from-[#0284C7]/24 via-[#0066FF]/18 to-[#6D28D9]/18 blur-3xl"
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
            scrnr.aiplicity.io / workspace / coding-sql-eval
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-300 font-bold">
            Proctor Ready
          </span>
          <span className="w-5 h-5 rounded-full bg-gradient-to-br from-[#0284C7] to-[#6D28D9] flex items-center justify-center font-bold text-[9px]">
            SC
          </span>
        </div>
      </div>

      {/* Responsive Split: Sidebar Nav + Multi-Modal IDE Canvas */}
      <div className="grid grid-cols-1 sm:grid-cols-12 min-h-[305px]">
        <div className="sm:col-span-4 bg-[#060B22] border-b sm:border-b-0 sm:border-r border-white/10 p-3 space-y-2">
          <div className="rounded-lg bg-white/[0.06] border border-white/10 p-2">
            <div className="text-[8px] font-bold uppercase tracking-wider text-[#38BDF8]">
              Assessment Blueprint
            </div>
            <div className="text-[11px] font-bold mt-0.5">Full-Stack Hiring Drive</div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-1 gap-1 text-[10px]">
            {[
              { name: '01 Aptitude', meta: '20m · Pool', active: false },
              { name: '02 Coding (5 Langs)', meta: '35m · IDE', active: true },
              { name: '03 SQL Schema Test', meta: '20m · DB', active: false },
              { name: '04 Communication', meta: '15m · Audio', active: false },
            ].map((sec) => (
              <div
                key={sec.name}
                className={`rounded-lg px-2.5 py-1.5 flex items-center justify-between gap-1 ${
                  sec.active
                    ? 'bg-gradient-to-r from-[#0284C7] to-[#0066FF] text-white font-bold shadow-sm'
                    : 'bg-white/[0.03] text-slate-300'
                }`}
              >
                <span className="truncate">{sec.name}</span>
                <span className="text-[8px] opacity-80 shrink-0 hidden sm:inline">{sec.meta}</span>
              </div>
            ))}
          </div>

          <div className="hidden sm:block pt-2 border-t border-white/10 text-[9px] text-slate-400">
            15 Question Formats · TPO &amp; HOD Drives
          </div>
        </div>

        {/* Coding + Verdict Live Right Pane */}
        <div className="sm:col-span-8 bg-[#0B1233] p-3.5 flex flex-col justify-between space-y-3">
          <div className="flex items-center justify-between text-[10px] text-slate-300 border-b border-white/10 pb-2">
            <span className="font-mono text-sky-300 flex items-center gap-1.5">
              <FileCode2 className="w-3.5 h-3.5" />
              <span>solution.py (Python 3 · Java · JS · C++ · C)</span>
            </span>
            <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">
              Sample 3/3 ✓
            </span>
          </div>

          <pre className="rounded-xl bg-[#050819] border border-white/10 p-2.5 sm:p-3 font-mono text-[9.5px] sm:text-[10px] leading-relaxed text-sky-200 overflow-x-auto whitespace-pre-wrap break-words">
            {`def count_balanced_windows(logs, k):\n  prefix, seen, total = 0, {0: 1}, 0\n  for val in logs:\n    prefix += val\n    total += seen.get(prefix - k, 0)`}
          </pre>

          <div className="grid grid-cols-3 gap-2 text-center text-[10px]">
            {[
              { k: 'Formats', v: '15 Types', c: 'text-[#38BDF8]' },
              { k: 'SQL Sandbox', v: 'Live Query', c: 'text-emerald-300' },
              { k: 'Proctoring', v: 'Flag Log', c: 'text-amber-300' },
            ].map((stat) => (
              <div key={stat.k} className="rounded-xl bg-white/[0.06] border border-white/10 py-2 px-1.5">
                <div className="text-[8px] text-slate-400">{stat.k}</div>
                <div className={`font-extrabold mt-0.5 ${stat.c}`}>{stat.v}</div>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={onExploreClick}
            className="w-full rounded-xl bg-gradient-to-r from-[#0284C7] to-[#0066FF] hover:opacity-95 text-white text-[11px] font-bold py-2 cursor-pointer"
          >
            Inspect Interactive 12-Module Workspace Below ↓
          </button>
        </div>
      </div>
    </div>

    {/* Floating Orbital Glossy 3D Badges */}
    <div className="hidden sm:flex items-center gap-2.5 bg-white/95 backdrop-blur-md border border-[#DCE5FA] shadow-[0_18px_40px_-12px_rgba(9,15,46,0.22)] rounded-2xl px-3.5 py-2.5 absolute -left-2 -top-1 z-20 animate-float-slow">
      <GlossyCodeTerminalIcon className="w-8 h-8 shrink-0" />
      <div>
        <div className="text-[11px] font-extrabold text-[#090F2E]">Coding · SQL · Comm</div>
        <div className="text-[9px] font-semibold text-[#0284C7]">15 Question Formats</div>
      </div>
    </div>

    <div className="hidden sm:flex items-center gap-2.5 bg-white/95 backdrop-blur-md border border-[#DCE5FA] shadow-[0_18px_40px_-12px_rgba(9,15,46,0.22)] rounded-2xl px-3.5 py-2.5 absolute -right-1 bottom-0 z-20 animate-float-delayed">
      <GlossyShieldBadgeIcon className="w-8 h-8 shrink-0" />
      <div>
        <div className="text-[11px] font-extrabold text-[#090F2E]">TPO · HOD · Enterprise</div>
        <div className="text-[9px] font-semibold text-emerald-600">Google · SAML · ATS Ready</div>
      </div>
    </div>
  </div>
);

/** Full Interactive 6-Tab Enterprise Assessment Workspace */
export const ScrnrWorkspaceWalkthrough: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ScrnrTabId>('builder');

  // Interactive Question Bank + AI Studio state
  const [selectedPromptIdx, setSelectedPromptIdx] = useState(0);
  const [aiSavedNotice, setAiSavedNotice] = useState<string | null>(null);

  // Interactive Coding + SQL Lab state
  const [ideMode, setIdeMode] = useState<'coding' | 'sql'>('coding');
  const [codeLang, setCodeLang] = useState<ScrnrCodeLangSample['id']>('python');
  const [customRunOutput, setCustomRunOutput] = useState<string | null>(null);

  // Interactive Comm + Proctor toggle
  const [commSubTab, setCommSubTab] = useState<'comm' | 'proctor'>('comm');

  // Interactive TPO / Campus Drive
  const [tpoSubTab, setTpoSubTab] = useState<'roster' | 'approvals'>('roster');

  const currentLangSample = SCRNR_CODING_SAMPLES[codeLang];

  const AI_PROMPTS = [
    {
      prompt: 'Generate 5 Medium SQL Join + Window Function questions for Data Analyst hiring',
      reply:
        'Drafted 5 SQL questions (RANK, DENSE_RANK, LEFT JOIN retention query) with expected output schemas & grading rubrics.',
    },
    {
      prompt: 'Create 4 Situational Judgment + Listening items for Graduate Engineer Trainees',
      reply:
        'Generated 2 workplace SJT scenarios and 2 customer-brief Listening audio comprehension scripts ready for Question Set grouping.',
    },
  ];

  return (
    <section
      id="scrnr-workspace-preview"
      className="relative py-20 bg-[#070B24] text-white overflow-x-clip border-y border-white/10"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[920px] h-[440px] rounded-full bg-gradient-to-tr from-[#0284C7]/22 via-[#0066FF]/20 to-[#6D28D9]/18 blur-3xl"
      />

      <div className="relative z-10 max-w-[1260px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3.5 py-1 text-xs font-bold text-[#38BDF8]">
              Interactive Platform Walkthrough · All 12 Functional Areas
            </span>
            <h2
              className="mt-3 font-display text-[clamp(1.9rem,3.4vw,2.9rem)] font-extrabold tracking-tight leading-tight"
              style={{ textWrap: 'balance' }}
            >
              Inspect the Complete Scrnr Assessment Suite
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-300 leading-relaxed">
              Click any module below to explore how Companies, Recruiters, College TPOs, HODs, and
              Candidates author, proctor, execute code/SQL, upload mixed rosters, and review
              scorecards.
            </p>
          </div>
          <div className="text-xs text-slate-300 bg-white/[0.06] border border-white/12 rounded-xl px-4 py-2.5 self-start lg:self-auto">
            Role Preview: Company Admin · Recruiter · College TPO · HOD
          </div>
        </div>

        {/* Full SaaS Application Frame */}
        <div className="rounded-[28px] bg-[#0B1130] border border-white/15 shadow-[0_40px_100px_-24px_rgba(0,0,0,0.8)] overflow-hidden">
          {/* Top Chrome */}
          <div className="px-4 sm:px-5 py-3 bg-[#0F1740] border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
              </div>
              <span className="hidden sm:inline-block px-3 py-1 rounded-lg bg-[#070B24] border border-white/10 font-mono text-[11px] text-sky-200">
                scrnr.aiplicity.io / admin / {activeTab}
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              <span className="hidden md:inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/[0.07] border border-white/10 text-[11px] text-slate-300">
                <Search className="w-3.5 h-3.5 text-slate-400" />
                <span>Search bank, skills, tests...</span>
              </span>
              <span className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center relative">
                <Bell className="w-4 h-4 text-slate-200" />
                <span className="w-2 h-2 rounded-full bg-[#38BDF8] absolute top-1.5 right-1.5" />
              </span>
              <span className="px-2.5 py-1 rounded-full bg-white/10 text-[11px] font-bold">
                Multi-Role Workspace
              </span>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row min-h-[540px]">
            {/* Responsive Navigation (2x3 mobile / 3x2 tablet / Left Sidebar desktop lg+) */}
            <aside
              role="tablist"
              aria-label="Scrnr workspace navigation"
              className="lg:w-64 bg-[#070B24] border-b lg:border-b-0 lg:border-r border-white/10 p-3 grid grid-cols-2 sm:grid-cols-3 lg:flex lg:flex-col gap-1.5 shrink-0"
            >
              {SCRNR_SIDEBAR_TABS.map((item) => {
                const Icon = item.icon;
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    role="tab"
                    aria-selected={active}
                    type="button"
                    onClick={() => setActiveTab(item.id)}
                    className={`flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-[11px] sm:text-xs font-bold transition-all cursor-pointer shrink-0 ${
                      active
                        ? 'bg-gradient-to-r from-[#0284C7] to-[#0066FF] text-white shadow-lg shadow-[#0284C7]/25'
                        : 'text-slate-300 bg-white/[0.03] lg:bg-transparent hover:bg-white/[0.06] hover:text-white'
                    }`}
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                      <span className="truncate">{item.label}</span>
                    </span>
                    {item.badge && (
                      <span
                        className={`hidden lg:inline-block px-2 py-0.5 rounded-full text-[9px] font-extrabold ${
                          active ? 'bg-white/20 text-white' : 'bg-white/10 text-sky-300'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}

              <div className="hidden lg:block mt-auto pt-4 border-t border-white/10 px-2 space-y-2 text-[11px] text-slate-400">
                <div className="flex items-center gap-2 text-emerald-300 font-semibold">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Pre-Publish Pool Checks On</span>
                </div>
                <div className="rounded-xl bg-white/[0.05] border border-white/10 p-2.5 text-[10px] text-slate-300">
                  Interactive Sandbox: Switch languages, toggle SQL, &amp; inspect mixed rosters.
                </div>
              </div>
            </aside>

            {/* Studio Content Viewport */}
            <div className="flex-1 bg-[#F4F7FF] text-[#090F2E] p-4 sm:p-6 overflow-hidden">
              <AnimatePresence mode="wait">
                {/* 1. ASSESSMENT BUILDER */}
                {activeTab === 'builder' && (
                  <motion.div
                    key="builder"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.18 }}
                    className="space-y-4"
                  >
                    <div className="rounded-2xl bg-white border border-[#DCE5FA] p-4 flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#0284C7]">
                          Assessment Draft · v2.1 (Version Control)
                        </span>
                        <h3 className="text-lg font-extrabold text-[#090F2E]">
                          Campus Graduate Engineer + Communication Drive
                        </h3>
                        <p className="text-xs text-slate-500">
                          Duration: 90 mins · Passing Score: 65% · Candidate Sample Preview Ready
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-2 text-xs font-bold">
                        <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-100 text-[#090F2E]">
                          <Eye className="w-3.5 h-3.5 text-[#0284C7]" /> Sample Paper Preview
                        </span>
                        <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Pool Check Passed
                        </span>
                      </div>
                    </div>

                    {/* Multi-Section Architecture Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                      {[
                        {
                          sec: 'Section 1 · Quantitative & Logical Aptitude',
                          rule: 'Auto-pick 15 from Pool (48 available)',
                          timer: '20 mins',
                          cutoff: 'Section Cutoff: 50%',
                        },
                        {
                          sec: 'Section 2 · Coding Algorithms (5 Languages)',
                          rule: 'Manual + Pool Pick · 2 Coding Problems',
                          timer: '35 mins',
                          cutoff: 'Partial Test-Case Scoring',
                        },
                        {
                          sec: 'Section 3 · Live SQL Dataset Queries',
                          rule: 'Schema-linked Query Evaluation · 2 Questions',
                          timer: '20 mins',
                          cutoff: 'Expected vs Actual Match',
                        },
                        {
                          sec: 'Section 4 · Business Communication',
                          rule: 'Listening + Reading + Writing + Read-Aloud',
                          timer: '15 mins',
                          cutoff: 'Rubric & Staff Review',
                        },
                      ].map((card) => (
                        <div key={card.sec} className="rounded-2xl bg-white border border-[#DCE5FA] p-4 space-y-2">
                          <div className="flex items-center justify-between text-xs font-bold text-[#0284C7]">
                            <span>{card.timer}</span>
                            <span className="text-slate-500">{card.cutoff}</span>
                          </div>
                          <div className="text-sm font-extrabold text-[#090F2E]">{card.sec}</div>
                          <div className="text-xs text-slate-600">{card.rule}</div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* 2. QUESTION BANK & AI STUDIO */}
                {activeTab === 'bank-ai' && (
                  <motion.div
                    key="bank-ai"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.18 }}
                    className="grid grid-cols-1 xl:grid-cols-12 gap-4"
                  >
                    <div className="xl:col-span-7 space-y-3">
                      <div className="rounded-2xl bg-white border border-[#DCE5FA] p-4">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                          <h4 className="text-sm font-extrabold">
                            Question Bank Folders &amp; 15 Supported Formats
                          </h4>
                          <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                            Org Folder Sharing Active
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {SCRNR_QUESTION_TYPES.map((qt) => (
                            <span
                              key={qt}
                              className="px-2.5 py-1 rounded-lg bg-[#F4F7FF] border border-[#DCE5FA] text-[10px] font-bold text-[#090F2E]"
                            >
                              {qt}
                            </span>
                          ))}
                        </div>
                        <div className="mt-3 pt-3 border-t border-slate-100 text-xs text-slate-600">
                          Supports bulk CSV import, nested subfolders, scenario/passage{' '}
                          <strong>Question Sets</strong>, and images in question stems &amp; options.
                        </div>
                      </div>
                    </div>

                    {/* AI Studio Prompt & Refine */}
                    <div className="xl:col-span-5 rounded-2xl bg-[#090F2E] text-white p-4 flex flex-col justify-between space-y-3">
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#38BDF8]">
                            <Sparkles className="w-4 h-4" /> AI Studio Generator
                          </span>
                          <span className="text-[9px] text-slate-300 bg-white/10 px-2 py-0.5 rounded">
                            Requires Provider Config
                          </span>
                        </div>
                        <div className="mt-3 flex gap-1.5">
                          {['SQL Joins', 'Campus SJT'].map((lbl, idx) => (
                            <button
                              key={lbl}
                              type="button"
                              onClick={() => {
                                setSelectedPromptIdx(idx);
                                setAiSavedNotice(null);
                              }}
                              className={`px-2.5 py-1 rounded-lg text-[10px] font-bold cursor-pointer ${
                                selectedPromptIdx === idx ? 'bg-[#0284C7] text-white' : 'bg-white/10 text-slate-300'
                              }`}
                            >
                              Prompt: {lbl}
                            </button>
                          ))}
                        </div>
                        <div className="mt-3 rounded-xl bg-white/10 p-3 text-xs text-slate-200 space-y-2">
                          <div className="text-[10px] font-bold text-sky-300">Prompt:</div>
                          <p>{AI_PROMPTS[selectedPromptIdx].prompt}</p>
                          <div className="pt-2 border-t border-white/10 text-emerald-300 text-[11px]">
                            ✓ {AI_PROMPTS[selectedPromptIdx].reply}
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="flex gap-2 text-[11px] font-bold">
                          <button
                            type="button"
                            onClick={() => setAiSavedNotice('Saved generated items to Folder: Backend & SQL')}
                            className="flex-1 rounded-xl bg-[#0284C7] py-2 cursor-pointer"
                          >
                            Save to Bank Folder
                          </button>
                          <button
                            type="button"
                            onClick={() => setAiSavedNotice('Created Assessment Draft from AI selection')}
                            className="flex-1 rounded-xl bg-white/15 py-2 cursor-pointer"
                          >
                            Create Draft
                          </button>
                        </div>
                        {aiSavedNotice && (
                          <div className="text-[10px] font-semibold text-sky-200">{aiSavedNotice}</div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* 3. CODING IDE (5 LANGUAGES) & SQL SANDBOX */}
                {activeTab === 'ide-sql' && (
                  <motion.div
                    key="ide-sql"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.18 }}
                    className="space-y-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-white border border-[#DCE5FA] p-3">
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setIdeMode('coding');
                            setCustomRunOutput(null);
                          }}
                          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer ${
                            ideMode === 'coding' ? 'bg-[#090F2E] text-white' : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          <Code2 className="w-3.5 h-3.5" /> Coding Runner (5 Languages)
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setIdeMode('sql');
                            setCustomRunOutput(null);
                          }}
                          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer ${
                            ideMode === 'sql' ? 'bg-[#090F2E] text-white' : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          <Database className="w-3.5 h-3.5" /> Interactive SQL Sandbox
                        </button>
                      </div>

                      {ideMode === 'coding' && (
                        <div className="flex flex-wrap gap-1">
                          {(Object.keys(SCRNR_CODING_SAMPLES) as ScrnrCodeLangSample['id'][]).map((lang) => (
                            <button
                              key={lang}
                              type="button"
                              onClick={() => {
                                setCodeLang(lang);
                                setCustomRunOutput(null);
                              }}
                              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${
                                codeLang === lang
                                  ? 'bg-[#0284C7] text-white'
                                  : 'bg-slate-100 text-slate-700'
                              }`}
                            >
                              {SCRNR_CODING_SAMPLES[lang].label}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    {ideMode === 'coding' ? (
                      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
                        <div className="xl:col-span-7 rounded-2xl bg-[#090F2E] text-white p-4 space-y-3">
                          <div className="flex items-center justify-between text-xs border-b border-white/10 pb-2">
                            <span className="font-mono text-sky-300 flex items-center gap-1.5">
                              <Terminal className="w-3.5 h-3.5" /> {currentLangSample.label} Editor
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                setCustomRunOutput(
                                  `Executed ${currentLangSample.label} · ${currentLangSample.runtime} · ${currentLangSample.sampleStatus}`
                                )
                              }
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-500 text-[#090F2E] text-[10px] font-extrabold cursor-pointer"
                            >
                              <Play className="w-3 h-3" /> Run Sample &amp; Custom Input
                            </button>
                          </div>
                          <pre className="rounded-xl bg-[#050819] p-3 font-mono text-[11px] leading-relaxed text-sky-100 overflow-x-auto">
                            {currentLangSample.starterCode}
                          </pre>
                          {customRunOutput && (
                            <div className="rounded-lg bg-emerald-500/20 border border-emerald-400/30 px-3 py-2 text-[11px] font-mono text-emerald-200">
                              ✓ {customRunOutput}
                            </div>
                          )}
                        </div>

                        <div className="xl:col-span-5 rounded-2xl bg-white border border-[#DCE5FA] p-4 space-y-3 text-xs">
                          <div className="font-extrabold text-sm text-[#090F2E]">
                            Execution &amp; Partial Scoring Outcome
                          </div>
                          <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3">
                            <div className="font-bold text-emerald-800">{currentLangSample.sampleStatus}</div>
                            <div className="text-[11px] text-emerald-700 mt-0.5">
                              Runtime: {currentLangSample.runtime}
                            </div>
                          </div>
                          <div className="rounded-xl bg-[#F8FAFF] border border-[#DCE5FA] p-3">
                            <div className="font-bold text-[#090F2E]">{currentLangSample.hiddenCasesPassed}</div>
                            <div className="text-[11px] text-slate-500 mt-0.5">
                              Candidates see pass/fail status only; hidden inputs &amp; expected outputs remain protected.
                            </div>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
                        <div className="xl:col-span-5 rounded-2xl bg-white border border-[#DCE5FA] p-4 space-y-2 text-xs">
                          <div className="font-extrabold text-sm">Configured Dataset Schema</div>
                          <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 font-mono text-[11px] space-y-1">
                            <div className="font-bold text-[#0284C7]">Table: candidates (id, name, dept)</div>
                            <div className="font-bold text-[#6D28D9]">Table: attempts (id, candidate_id, pct)</div>
                          </div>
                          <p className="text-slate-600 text-[11px]">
                            Query outputs compare row-for-row against expected result sets to calculate verdict &amp; marks.
                          </p>
                        </div>
                        <div className="xl:col-span-7 rounded-2xl bg-[#090F2E] text-white p-4 space-y-2.5 text-xs">
                          <div className="font-mono text-sky-300 text-[11px]">query.sql · Browser Runner</div>
                          <pre className="rounded-xl bg-[#050819] p-3 font-mono text-[11px] text-sky-100 overflow-x-auto">
                            {`SELECT c.dept, ROUND(AVG(a.pct), 1) AS avg_score\nFROM candidates c JOIN attempts a ON c.id = a.candidate_id\nGROUP BY c.dept HAVING AVG(a.pct) >= 70;`}
                          </pre>
                          <div className="rounded-lg bg-emerald-500/20 text-emerald-200 px-3 py-2 font-mono text-[11px]">
                            ✓ Output matched expected schema (3 rows returned) · 10 / 10 marks
                          </div>
                        </div>
                      </div>
                    )}
                  </motion.div>
                )}

                {/* 4. COMMUNICATION TEST & PROCTORING */}
                {activeTab === 'comm-proctor' && (
                  <motion.div
                    key="comm-proctor"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.18 }}
                    className="space-y-4"
                  >
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => setCommSubTab('comm')}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer ${
                          commSubTab === 'comm' ? 'bg-[#090F2E] text-white' : 'bg-white border border-[#DCE5FA]'
                        }`}
                      >
                        <Headphones className="w-3.5 h-3.5" /> Communication (Listen · Read · Write · Speak)
                      </button>
                      <button
                        type="button"
                        onClick={() => setCommSubTab('proctor')}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer ${
                          commSubTab === 'proctor' ? 'bg-[#090F2E] text-white' : 'bg-white border border-[#DCE5FA]'
                        }`}
                      >
                        <Camera className="w-3.5 h-3.5" /> Proctoring Timeline &amp; Integrity Review
                      </button>
                    </div>

                    {commSubTab === 'comm' ? (
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                        {[
                          { icon: Headphones, title: 'Listening Prompts', desc: 'Audio playback prompt with comprehension MCQs.' },
                          { icon: ClipboardCheck, title: 'Reading Sets', desc: 'Passage-linked analytical & inference items.' },
                          { icon: Mail, title: 'Writing Rubric', desc: 'Structured response evaluated against scoring rubric.' },
                          { icon: Mic, title: 'Speaking & Read-Aloud', desc: 'Consent-backed mic recording + provider transcript & staff review.' },
                        ].map((c) => {
                          const CIcon = c.icon;
                          return (
                            <div key={c.title} className="rounded-2xl bg-white border border-[#DCE5FA] p-4 space-y-2">
                              <CIcon className="w-5 h-5 text-[#0284C7]" />
                              <div className="font-extrabold text-sm">{c.title}</div>
                              <p className="text-slate-600">{c.desc}</p>
                            </div>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="rounded-2xl bg-white border border-[#DCE5FA] p-4 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                          <span className="font-extrabold text-sm">
                            Integrity Event Timeline (Shown Separately From Test Score)
                          </span>
                          <span className="px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 font-bold">
                            Policy Escalation · Snapshot Review
                          </span>
                        </div>
                        <div className="space-y-2">
                          {SCRNR_PROCTORING_EVENTS.map((ev) => (
                            <div
                              key={ev.time}
                              className="rounded-xl bg-[#F8FAFF] border border-[#DCE5FA] px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs"
                            >
                              <div>
                                <span className="font-mono font-bold text-[#0284C7] mr-2">{ev.time}</span>
                                <strong className="text-[#090F2E]">{ev.event}:</strong>{' '}
                                <span className="text-slate-600">{ev.detail}</span>
                              </div>
                              <span className="px-2 py-0.5 rounded bg-white border border-slate-200 text-[10px] font-bold">
                                {ev.severity}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </motion.div>
                )}

                {/* 5. COLLEGE TPO, HOD & MIXED ROSTER */}
                {activeTab === 'tpo-campus' && (
                  <motion.div
                    key="tpo-campus"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.18 }}
                    className="space-y-4"
                  >
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => setTpoSubTab('roster')}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer ${
                          tpoSubTab === 'roster' ? 'bg-[#090F2E] text-white' : 'bg-white border border-[#DCE5FA]'
                        }`}
                      >
                        <Upload className="w-3.5 h-3.5" /> Mixed Branch/Year Roster Preview
                      </button>
                      <button
                        type="button"
                        onClick={() => setTpoSubTab('approvals')}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer ${
                          tpoSubTab === 'approvals' ? 'bg-[#090F2E] text-white' : 'bg-white border border-[#DCE5FA]'
                        }`}
                      >
                        <Send className="w-3.5 h-3.5" /> Invitations &amp; HOD Approvals
                      </button>
                    </div>

                    {tpoSubTab === 'roster' ? (
                      <div className="rounded-2xl bg-white border border-[#DCE5FA] overflow-hidden">
                        <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200 flex flex-wrap justify-between gap-2 text-xs font-bold">
                          <span>Excel / CSV / Paste Pre-Upload Check (Name, Email, Roll Number Required)</span>
                          <span className="text-emerald-700">4 Valid · 1 Duplicate Flagged</span>
                        </div>
                        <div className="divide-y divide-slate-100 text-xs">
                          {SCRNR_MIXED_ROSTER_ROWS.map((row, idx) => (
                            <div key={row.roll + idx} className="px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
                              <div>
                                <strong className="text-[#090F2E]">{row.name}</strong> ·{' '}
                                <span className="font-mono text-slate-500">{row.roll}</span>
                                <div className="text-[11px] text-slate-500">
                                  {row.email} · {row.dept} · {row.year}
                                </div>
                              </div>
                              <span
                                className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                                  row.status === 'Valid'
                                    ? 'bg-emerald-50 text-emerald-700'
                                    : 'bg-rose-50 text-rose-700'
                                }`}
                              >
                                {row.status}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                        <div className="rounded-2xl bg-white border border-[#DCE5FA] p-4 space-y-2">
                          <div className="font-extrabold text-sm">HOD Draft → TPO Approval Control</div>
                          <p className="text-slate-600">
                            HODs author department tests; TPO approves, requests revision, or enables direct department publishing. Company campus drives delegate straight to selected department cohorts.
                          </p>
                        </div>
                        <div className="rounded-2xl bg-white border border-[#DCE5FA] p-4 space-y-2">
                          <div className="font-extrabold text-sm">Unique Test Invites &amp; Resend</div>
                          <p className="text-slate-600">
                            Track email delivery status, resend failed invitations, regenerate tokens cleanly, and enforce test windows with pre-test candidate detail verification.
                          </p>
                        </div>
                      </div>
                    )}
                  </motion.div>
                )}

                {/* 6. SCORECARDS, ORG ROLES & SSO/ATS */}
                {activeTab === 'scorecards-sso' && (
                  <motion.div
                    key="scorecards-sso"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.18 }}
                    className="grid grid-cols-1 xl:grid-cols-12 gap-4 text-xs"
                  >
                    <div className="xl:col-span-7 rounded-2xl bg-white border border-[#DCE5FA] p-4 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
                        <div>
                          <div className="text-[10px] font-bold text-[#0284C7]">SCORECARD &amp; MANUAL REVIEW</div>
                          <div className="text-base font-extrabold">Overall: 84% (Qualified)</div>
                        </div>
                        <div className="flex gap-1.5 font-bold">
                          <span className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-100">
                            <Download className="w-3 h-3" /> CSV Export
                          </span>
                          <span className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#090F2E] text-white">
                            <Download className="w-3 h-3" /> PDF Scorecard
                          </span>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
                        {[
                          { s: 'Aptitude', m: '13 / 15' },
                          { s: 'Coding', m: '18 / 20' },
                          { s: 'SQL', m: '10 / 10' },
                          { s: 'Comm (Rubric)', m: '14 / 15' },
                        ].map((row) => (
                          <div key={row.s} className="rounded-xl bg-[#F8FAFF] border border-[#DCE5FA] p-2.5">
                            <div className="text-[10px] text-slate-500">{row.s}</div>
                            <div className="font-extrabold font-mono-nums text-[#090F2E] mt-0.5">{row.m}</div>
                          </div>
                        ))}
                      </div>

                      <p className="text-slate-600 text-[11px]">
                        Authorized reviewers inspect code diffs, SQL outputs &amp; speaking transcripts and log manual marks + notes cleanly.
                      </p>
                    </div>

                    <div className="xl:col-span-5 rounded-2xl bg-[#090F2E] text-white p-4 space-y-2.5">
                      <div className="flex items-center gap-2 font-extrabold text-sm text-[#38BDF8]">
                        <Lock className="w-4 h-4" /> Roles, Google SSO, SAML &amp; ATS
                      </div>
                      {[
                        { t: 'Super Admin', d: 'Approve companies/colleges, manage users & audit logs' },
                        { t: 'Google Workspace & SAML SSO', d: 'Organization-level identity backend routes ready' },
                        { t: 'ATS Webhooks & Test Delivery', d: 'Configure endpoints, run test delivery & view logs' },
                      ].map((box) => (
                        <div key={box.t} className="rounded-xl bg-white/10 p-2.5">
                          <div className="font-bold text-white">{box.t}</div>
                          <div className="text-[11px] text-slate-300 mt-0.5">{box.d}</div>
                        </div>
                      ))}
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

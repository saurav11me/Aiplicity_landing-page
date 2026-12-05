import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  BarChart3,
  Bell,
  BookOpen,
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  ClipboardList,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Filter,
  FolderOpen,
  HelpCircle,
  KeyRound,
  Kanban,
  MessageCircle,
  MessageSquare,
  PlayCircle,
  Receipt,
  Search,
  Settings,
  Share2,
  ShieldCheck,
  Table2,
  Target,
  Trash2,
  Upload,
  UserCheck,
  Users,
  Video,
} from 'lucide-react';
import {
  CRM_DEMO_LEADS,
  CRM_DEMO_PLACEMENTS,
  CRM_DEMO_STUDENTS,
  DemoLeadRecord,
} from '../data/crmProductData';
import {
  GlossyAnalyticsPulseIcon,
  GlossyWorkflowIcon,
} from './Brand3DIcons';

type WorkspaceTabId =
  | 'overview'
  | 'admissions'
  | 'students-fees'
  | 'batches-lms'
  | 'placements'
  | 'team-ops';

const SIDEBAR_ITEMS: {
  id: WorkspaceTabId;
  label: string;
  section: string;
  badge?: string;
  icon: React.FC<{ className?: string }>;
}[] = [
  { id: 'overview', label: 'Dashboard', section: 'CORE', icon: BarChart3 },
  { id: 'admissions', label: 'Admissions CRM', section: 'CORE', badge: '42 due', icon: Users },
  { id: 'students-fees', label: 'Students & Fees', section: 'OPERATIONS', icon: Receipt },
  { id: 'batches-lms', label: 'Batches & LMS', section: 'LEARNING', badge: '14 live', icon: BookOpen },
  { id: 'placements', label: 'Placement CRM', section: 'CAREER', icon: Briefcase },
  { id: 'team-ops', label: 'Team Chat, HR & Roles', section: 'ADMIN', icon: ShieldCheck },
];

const SOURCE_BREAKDOWN = [
  { label: 'Website Forms', count: 545, pct: 38, color: 'bg-[#0066FF]' },
  { label: 'Meta Lead Ads', count: 444, pct: 31, color: 'bg-[#6D28D9]' },
  { label: 'Referrals', count: 258, pct: 18, color: 'bg-[#FF6B2C]' },
  { label: 'Walk-ins', count: 187, pct: 13, color: 'bg-emerald-500' },
];

const MONTHLY_TREND = [
  { month: 'Jul', enquiries: 190, enrolled: 32 },
  { month: 'Aug', enquiries: 220, enrolled: 38 },
  { month: 'Sep', enquiries: 245, enrolled: 41 },
  { month: 'Oct', enquiries: 230, enrolled: 39 },
  { month: 'Nov', enquiries: 268, enrolled: 47 },
  { month: 'Dec', enquiries: 281, enrolled: 51 },
];

const COUNSELLOR_BOARD = [
  { name: 'Sneha Kulkarni', role: 'Sr. Counsellor', enquiries: 512, enrolled: 94, due: 12 },
  { name: 'Vikram Nair', role: 'Admissions Lead', enquiries: 476, enrolled: 81, due: 16 },
  { name: 'Aarti Verma', role: 'Counsellor', enquiries: 446, enrolled: 73, due: 14 },
];

/** Realistic Enterprise Super Admin Workspace Frame in Hero */
export const CrmHeroDashboardVisual: React.FC<{ onExploreClick: () => void }> = ({
  onExploreClick,
}) => (
  <div className="relative pt-11 pb-8 px-2 sm:px-6">
    {/* Luminous Tri-Color Radial Halo */}
    <div
      aria-hidden="true"
      className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[460px] h-[360px] rounded-full bg-gradient-to-tr from-[#007BFF]/22 via-[#6D28D9]/20 to-[#FF6B2C]/16 blur-3xl"
    />

    {/* Full-SaaS Desktop App Window */}
    <div className="relative z-10 rounded-[26px] bg-[#090F2E] text-white border border-[#243476] shadow-[0_36px_80px_-20px_rgba(9,15,46,0.52)] overflow-hidden">
      {/* Top OS + App Search Chrome */}
      <div className="px-4 py-2.5 bg-[#0E1740] border-b border-white/10 flex items-center justify-between gap-2 text-[10px]">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
          </div>
          <span className="font-mono text-slate-300 hidden sm:inline">
            institute.aiplicity.in / dashboard
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-md bg-white/[0.08] border border-white/10 text-slate-300 font-medium">
            Search ⌘K
          </span>
          <span className="w-5 h-5 rounded-full bg-gradient-to-br from-[#0066FF] to-[#6D28D9] flex items-center justify-center font-bold text-[9px]">
            SA
          </span>
        </div>
      </div>

      {/* Sidebar + Main App Workspace Split (Stacks gracefully on 375px mobile) */}
      <div className="grid grid-cols-1 sm:grid-cols-12 min-h-[300px]">
        {/* Persistent Dark Sidebar */}
        <div className="sm:col-span-3 bg-[#060B22] border-b sm:border-b-0 sm:border-r border-white/10 p-2.5 flex flex-wrap sm:block gap-1 sm:space-y-1">
          <div className="hidden sm:block px-2 py-1.5 mb-2 rounded-lg bg-white/[0.06] border border-white/10">
            <div className="text-[8px] font-bold uppercase tracking-wider text-[#38BDF8]">
              Demo Academy
            </div>
            <div className="text-[10px] font-bold text-white truncate">Super Admin</div>
          </div>
          {[
            { label: 'Dashboard', active: true, icon: BarChart3 },
            { label: 'Admissions', active: false, icon: Users },
            { label: 'Fee Ledger', active: false, icon: Receipt },
            { label: 'Batches & LMS', active: false, icon: BookOpen },
            { label: 'Placements', active: false, icon: Briefcase },
            { label: 'Team Chat', active: false, icon: MessageSquare },
          ].map((nav) => {
            const NIcon = nav.icon;
            return (
              <div
                key={nav.label}
                className={`flex items-center gap-1.5 sm:gap-2 px-2 py-1.5 rounded-lg text-[10px] font-semibold ${
                  nav.active
                    ? 'bg-gradient-to-r from-[#0066FF] to-[#5B3DF5] text-white shadow-sm'
                    : 'text-slate-400'
                }`}
              >
                <NIcon className="w-3 h-3 shrink-0" />
                <span className="truncate">{nav.label}</span>
              </div>
            );
          })}
        </div>

        {/* Light App Content Body (Realistic SaaS Admin Interior!) */}
        <div className="sm:col-span-9 bg-[#F5F8FF] text-[#090F2E] p-3.5 space-y-3">
          {/* KPI Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {[
              { l: 'Enquiries', v: '1,434', tag: 'Synced', cls: 'text-[#0066FF]' },
              { l: 'Students', v: '248', tag: '14 Batches', cls: 'text-[#6D28D9]' },
              { l: 'Collections', v: '₹28.4L', tag: 'Receipt Log', cls: 'text-emerald-700' },
              { l: 'Follow-Ups', v: '42', tag: 'Due Today', cls: 'text-[#FF6B2C]' },
            ].map((k) => (
              <div key={k.l} className="rounded-xl bg-white border border-[#DCE5FA] p-2.5 shadow-2xs">
                <div className="text-[9px] font-semibold text-slate-500">{k.l}</div>
                <div className={`text-sm font-extrabold font-mono-nums mt-0.5 ${k.cls}`}>{k.v}</div>
                <div className="text-[8px] font-semibold text-slate-400">{k.tag}</div>
              </div>
            ))}
          </div>

          {/* Smooth SVG Area Velocity Curve + Live Lead Snippet */}
          <div className="grid grid-cols-12 gap-2.5">
            <div className="col-span-12 sm:col-span-7 rounded-xl bg-white border border-[#DCE5FA] p-3">
              <div className="flex items-center justify-between text-[10px] font-bold mb-1">
                <span>Monthly Enquiry Intake</span>
                <span className="text-[#0066FF] font-mono-nums">Jul – Dec</span>
              </div>
              <svg viewBox="0 0 240 68" className="w-full h-16 overflow-visible" aria-hidden="true">
                <defs>
                  <linearGradient id="crmAreaFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0066FF" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#0066FF" stopOpacity="0.02" />
                  </linearGradient>
                  <linearGradient id="crmLineGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#007BFF" />
                    <stop offset="55%" stopColor="#6D28D9" />
                    <stop offset="100%" stopColor="#FF6B2C" />
                  </linearGradient>
                </defs>
                <path
                  d="M 4 54 C 36 52, 62 38, 92 40 C 122 42, 152 24, 184 20 C 208 17, 224 10, 236 8 L 236 64 L 4 64 Z"
                  fill="url(#crmAreaFill)"
                />
                <path
                  d="M 4 54 C 36 52, 62 38, 92 40 C 122 42, 152 24, 184 20 C 208 17, 224 10, 236 8"
                  fill="none"
                  stroke="url(#crmLineGrad)"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
                <circle cx="236" cy="8" r="4" fill="#FF6B2C" />
              </svg>
            </div>

            <div className="col-span-12 sm:col-span-5 rounded-xl bg-white border border-[#DCE5FA] p-2.5 space-y-1.5">
              <div className="text-[10px] font-bold text-[#090F2E]">Latest Pipeline Activity</div>
              {CRM_DEMO_LEADS.slice(0, 2).map((l) => (
                <div key={l.id} className="rounded-lg bg-[#F8FAFF] border border-[#E6EEFA] px-2 py-1.5">
                  <div className="flex justify-between text-[9px] font-bold">
                    <span>{l.name}</span>
                    <span className="text-[#0066FF]">{l.source}</span>
                  </div>
                  <div className="text-[8px] text-slate-500 truncate">{l.courses[0]}</div>
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={onExploreClick}
            className="w-full rounded-xl bg-[#090F2E] hover:bg-[#141F56] text-white text-[11px] font-bold py-2 transition-colors cursor-pointer"
          >
            Launch Full Interactive 21-Module SaaS Preview ↓
          </button>
        </div>
      </div>
    </div>

    {/* Homepage Style Floating 3D Glass Cards (Outside Window Frame — Zero Overlap) */}
    <div className="hidden sm:flex items-center gap-2.5 bg-white/95 backdrop-blur-md border border-[#DCE5FA] shadow-[0_18px_40px_-12px_rgba(9,15,46,0.2)] rounded-2xl px-3.5 py-2.5 absolute -left-2 -top-1 z-20 animate-float-slow">
      <GlossyWorkflowIcon className="w-8 h-8 shrink-0" />
      <div>
        <div className="text-[11px] font-extrabold text-[#090F2E]">Enquiry → Placement</div>
        <div className="text-[9px] font-semibold text-[#0066FF]">21 Super Admin Modules</div>
      </div>
    </div>

    <div className="hidden sm:flex items-center gap-2.5 bg-white/95 backdrop-blur-md border border-[#DCE5FA] shadow-[0_18px_40px_-12px_rgba(9,15,46,0.2)] rounded-2xl px-3.5 py-2.5 absolute -right-1 bottom-0 z-20 animate-float-delayed">
      <GlossyAnalyticsPulseIcon className="w-8 h-8 shrink-0" />
      <div>
        <div className="text-[11px] font-extrabold text-[#090F2E]">Sample Demo Workspace</div>
        <div className="text-[9px] font-semibold text-emerald-600">Totals &amp; Dates Verified</div>
      </div>
    </div>
  </div>
);

/** Full Realistic Super Admin SaaS Application Shell with Persistent Left Sidebar */
export const CrmWorkspaceWalkthrough: React.FC = () => {
  const [activeTab, setActiveTab] = useState<WorkspaceTabId>('overview');

  // Interactive Admissions CRM
  const [leadViewMode, setLeadViewMode] = useState<'table' | 'kanban'>('table');
  const [leadSourceFilter, setLeadSourceFilter] = useState<string>('All');
  const [leadQuery, setLeadQuery] = useState('');
  const [selectedLeadId, setSelectedLeadId] = useState<string>(CRM_DEMO_LEADS[0].id);
  const [drawerTab, setDrawerTab] = useState<'notes' | 'docs' | 'links'>('notes');

  // Interactive Students & Fees
  const [feeFilter, setFeeFilter] = useState<'All' | 'Paid' | 'Pending' | 'Zero-Paid'>('All');
  const [selectedStudentId, setSelectedStudentId] = useState<string>(CRM_DEMO_STUDENTS[1].id);
  const [recordedReceiptMsg, setRecordedReceiptMsg] = useState<string | null>(null);

  // Interactive Batches & LMS
  const [lmsSubTab, setLmsSubTab] = useState<'videos' | 'materials' | 'doubts' | 'codes'>('videos');
  const [copiedCode, setCopiedCode] = useState(false);

  // Interactive Placements
  const [selectedOpeningId, setSelectedOpeningId] = useState<string>(CRM_DEMO_PLACEMENTS[0].id);
  const [copiedJobId, setCopiedJobId] = useState<string | null>(null);

  const filteredLeads = CRM_DEMO_LEADS.filter((lead) => {
    const matchesSource = leadSourceFilter === 'All' || lead.source === leadSourceFilter;
    const q = leadQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      lead.name.toLowerCase().includes(q) ||
      lead.courses.some((c) => c.toLowerCase().includes(q)) ||
      lead.counsellor.toLowerCase().includes(q);
    return matchesSource && matchesQuery;
  });

  const activeLead: DemoLeadRecord =
    CRM_DEMO_LEADS.find((l) => l.id === selectedLeadId) || CRM_DEMO_LEADS[0];

  const filteredStudents = CRM_DEMO_STUDENTS.filter(
    (s) => feeFilter === 'All' || s.feeStatus === feeFilter
  );
  const activeStudent =
    CRM_DEMO_STUDENTS.find((s) => s.id === selectedStudentId) || CRM_DEMO_STUDENTS[0];

  const activeOpening =
    CRM_DEMO_PLACEMENTS.find((p) => p.id === selectedOpeningId) || CRM_DEMO_PLACEMENTS[0];

  const handleCopyBatchCode = () => {
    setCopiedCode(true);
    window.setTimeout(() => setCopiedCode(false), 1800);
  };

  return (
    <section
      id="crm-dashboard-preview"
      className="relative py-20 bg-[#070B24] text-white overflow-x-clip border-y border-white/10"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[920px] h-[440px] rounded-full bg-gradient-to-tr from-[#0066FF]/20 via-[#6D28D9]/20 to-[#FF6B2C]/14 blur-3xl"
      />

      <div className="relative z-10 max-w-[1260px] mx-auto px-4 sm:px-6">
        {/* Section Intro */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3.5 py-1 text-xs font-bold text-[#38BDF8]">
              Interactive Super Admin App · Sample Demo Data
            </span>
            <h2
              className="mt-3 font-display text-[clamp(1.95rem,3.4vw,2.95rem)] font-extrabold tracking-tight leading-tight"
              style={{ textWrap: 'balance' }}
            >
              Inside the Live Institute Workspace
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-300 leading-relaxed">
              Use the left sidebar below—just like a logged-in Super Admin—to explore Admissions
              Kanban &amp; Follow-Up Drawers, Student Profiles, Fee Ledgers, Batch LMS &amp; Codes,
              Placement Openings, and Internal Team Operations.
            </p>
          </div>
          <div className="text-xs text-slate-300 bg-white/[0.06] border border-white/12 rounded-xl px-4 py-2.5 self-start lg:self-auto">
            Displays sanitized demo data · All totals &amp; dates reconciled
          </div>
        </div>

        {/* Full-Scale Desktop SaaS Window (Sidebar + Top Header + Canvas) */}
        <div className="rounded-[28px] bg-[#0B1130] border border-white/15 shadow-[0_40px_100px_-24px_rgba(0,0,0,0.8)] overflow-hidden">
          {/* Top App Chrome + Global Search Bar */}
          <div className="px-4 sm:px-5 py-3 bg-[#0F1740] border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
              </div>
              <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-lg bg-[#070B24] border border-white/10 text-[11px] font-mono text-sky-200">
                <span>https://portal.institute-demo.in/dashboard/{activeTab}</span>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/[0.07] border border-white/10 text-xs text-slate-300 w-56">
                <Search className="w-3.5 h-3.5 text-slate-400" />
                <span className="text-[11px] text-slate-400">Jump to lead or student...</span>
                <span className="ml-auto text-[10px] font-mono text-slate-400 bg-white/10 px-1.5 rounded">
                  ⌘K
                </span>
              </div>
              <span className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center relative">
                <Bell className="w-4 h-4 text-slate-200" />
                <span className="w-2 h-2 rounded-full bg-[#FF6B2C] absolute top-1.5 right-1.5" />
              </span>
              <div className="flex items-center gap-2 pl-2 border-l border-white/15">
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#0066FF] to-[#6D28D9] flex items-center justify-center text-[11px] font-extrabold">
                  SA
                </div>
                <div className="hidden sm:block text-left">
                  <div className="text-[11px] font-bold leading-none">Super Admin</div>
                  <div className="text-[9px] text-emerald-300 mt-0.5">Demo Tech Academy</div>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Horizontal Tabs + Desktop Persistent Sidebar */}
          <div className="flex flex-col lg:flex-row min-h-[540px]">
            {/* Responsive Module Grid (Mobile 2x3 / Tablet 3x2) + Desktop Persistent Sidebar */}
            <aside
              role="tablist"
              aria-label="Workspace modules navigation"
              className="lg:w-64 bg-[#070B24] border-b lg:border-b-0 lg:border-r border-white/10 p-3 grid grid-cols-2 sm:grid-cols-3 lg:flex lg:flex-col gap-1.5 shrink-0"
            >
              <div className="hidden lg:block px-3 pt-1 pb-2 text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                Institute Workspace
              </div>

              {SIDEBAR_ITEMS.map((item) => {
                const Icon = item.icon;
                const isSelected = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    role="tab"
                    aria-selected={isSelected}
                    type="button"
                    onClick={() => setActiveTab(item.id)}
                    className={`flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-[11px] sm:text-xs font-bold transition-all cursor-pointer shrink-0 ${
                      isSelected
                        ? 'bg-gradient-to-r from-[#0066FF] to-[#5B3DF5] text-white shadow-lg shadow-[#0066FF]/25'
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
                          isSelected ? 'bg-white/20 text-white' : 'bg-white/10 text-sky-300'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}

              <div className="hidden lg:block mt-auto pt-4 border-t border-white/10 px-2 space-y-2 text-[11px] text-slate-400">
                <div className="flex items-center gap-2">
                  <Settings className="w-3.5 h-3.5 text-[#38BDF8]" />
                  <span>Institute Logo &amp; Roles Ready</span>
                </div>
                <div className="rounded-xl bg-white/[0.05] border border-white/10 p-2.5 text-[10px] text-slate-300">
                  Interactive Demo View: Click any row, filter chip, or tab to test workflows.
                </div>
              </div>
            </aside>

            {/* Light Studio Main Viewport */}
            <div className="flex-1 bg-[#F4F7FF] text-[#090F2E] p-4 sm:p-6 overflow-hidden">
              <AnimatePresence mode="wait">
                {/* TAB 1: EXECUTIVE DASHBOARD */}
                {activeTab === 'overview' && (
                  <motion.div
                    key="overview"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.18 }}
                    className="space-y-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h3 className="text-lg font-extrabold text-[#090F2E]">
                          Institute Overview &amp; Analytics
                        </h3>
                        <p className="text-xs text-slate-500">
                          Synced totals across admissions CRM, student rosters, fees &amp; cohorts
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setActiveTab('admissions')}
                        className="px-3 py-1.5 rounded-xl bg-[#090F2E] text-white text-xs font-bold cursor-pointer hover:bg-[#141F56]"
                      >
                        Open Admissions Queue →
                      </button>
                    </div>

                    {/* 4 KPI Cards */}
                    <div className="grid grid-cols-2 xl:grid-cols-4 gap-3.5">
                      {[
                        { label: 'Total Enquiries (Synced)', val: '1,434', note: 'Matches CRM pipeline count', clr: 'text-[#0066FF]' },
                        { label: 'Enrolled Students', val: '248', note: 'Across 14 running batches', clr: 'text-[#6D28D9]' },
                        { label: 'Collections Logged', val: '₹28,40,000', note: '₹4,20,000 pending due', clr: 'text-emerald-700' },
                        { label: 'Follow-Ups Scheduled', val: '42', note: 'Assigned to 3 counsellors', clr: 'text-[#FF6B2C]' },
                      ].map((kpi) => (
                        <div key={kpi.label} className="rounded-2xl bg-white border border-[#DCE5FA] p-4 shadow-2xs">
                          <div className="text-xs font-semibold text-slate-500">{kpi.label}</div>
                          <div className={`mt-1 text-2xl font-extrabold font-mono-nums ${kpi.clr}`}>
                            {kpi.val}
                          </div>
                          <div className="mt-1 text-[11px] text-slate-500">{kpi.note}</div>
                        </div>
                      ))}
                    </div>

                    {/* Breakdown + Trend Chart + Counsellor Activity */}
                    <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
                      <div className="xl:col-span-4 rounded-2xl bg-white border border-[#DCE5FA] p-4 space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                            Lead Sources
                          </span>
                          <span className="text-xs font-bold text-[#0066FF]">1,434 Total</span>
                        </div>
                        {SOURCE_BREAKDOWN.map((src) => (
                          <div key={src.label}>
                            <div className="flex justify-between text-xs font-semibold">
                              <span>{src.label}</span>
                              <span className="font-mono-nums text-slate-600">
                                {src.count} ({src.pct}%)
                              </span>
                            </div>
                            <div className="mt-1 h-2 rounded-full bg-slate-100 overflow-hidden">
                              <div className={`h-full rounded-full ${src.color}`} style={{ width: `${src.pct}%` }} />
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="xl:col-span-4 rounded-2xl bg-white border border-[#DCE5FA] p-4 flex flex-col justify-between">
                        <div>
                          <div className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                            Inquiry vs Admission Trend
                          </div>
                          <div className="text-xs text-slate-500 mt-0.5">6-month intake volume</div>
                        </div>
                        <div className="mt-3 flex items-end gap-2.5 h-32">
                          {MONTHLY_TREND.map((m) => (
                            <div key={m.month} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                              <div className="w-full flex items-end gap-0.5 h-24 justify-center">
                                <div
                                  className="w-2.5 rounded-t bg-[#DCE5FA]"
                                  style={{ height: `${Math.round((m.enquiries / 290) * 100)}%` }}
                                />
                                <div
                                  className="w-2.5 rounded-t bg-[#0066FF]"
                                  style={{ height: `${Math.round((m.enrolled / 60) * 100)}%` }}
                                />
                              </div>
                              <span className="text-[10px] font-mono-nums text-slate-500">{m.month}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="xl:col-span-4 rounded-2xl bg-[#090F2E] text-white p-4 flex flex-col justify-between">
                        <div className="text-xs font-extrabold uppercase tracking-wider text-[#38BDF8]">
                          Counsellor Conversion Leaderboard
                        </div>
                        <div className="mt-3 space-y-2.5">
                          {COUNSELLOR_BOARD.map((c) => (
                            <div key={c.name} className="rounded-xl bg-white/10 px-3 py-2.5 text-xs">
                              <div className="flex justify-between font-bold">
                                <span>{c.name}</span>
                                <span className="text-emerald-300 font-mono-nums">{c.enrolled} enrolled</span>
                              </div>
                              <div className="text-[10px] text-slate-300 mt-0.5">
                                {c.role} · {c.enquiries} enquiries · {c.due} follow-ups
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* TAB 2: ADMISSIONS CRM & LEAD DRAWER */}
                {activeTab === 'admissions' && (
                  <motion.div
                    key="admissions"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.18 }}
                    className="space-y-4"
                  >
                    <div className="rounded-2xl bg-white border border-[#DCE5FA] p-3.5 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto">
                        <div className="relative w-full sm:w-48">
                          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                          <input
                            type="text"
                            value={leadQuery}
                            onChange={(e) => setLeadQuery(e.target.value)}
                            placeholder="Search student or course..."
                            className="pl-8 pr-3 py-1.5 rounded-lg border border-slate-200 text-xs w-full focus:outline-none focus:ring-2 focus:ring-[#0066FF]"
                          />
                        </div>
                        {['All', 'Website', 'Meta Ads', 'Referral', 'Walk-in'].map((src) => (
                          <button
                            key={src}
                            type="button"
                            onClick={() => setLeadSourceFilter(src)}
                            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${
                              leadSourceFilter === src
                                ? 'bg-[#090F2E] text-white'
                                : 'bg-slate-100 text-slate-600'
                            }`}
                          >
                            {src}
                          </button>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
                        <div className="flex rounded-lg border border-slate-200 p-0.5 bg-slate-50">
                          <button
                            type="button"
                            onClick={() => setLeadViewMode('table')}
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md cursor-pointer whitespace-nowrap ${
                              leadViewMode === 'table' ? 'bg-white shadow-2xs text-[#0066FF]' : 'text-slate-600'
                            }`}
                          >
                            <Table2 className="w-3.5 h-3.5" />
                            <span>Table</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setLeadViewMode('kanban')}
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md cursor-pointer whitespace-nowrap ${
                              leadViewMode === 'kanban' ? 'bg-white shadow-2xs text-[#0066FF]' : 'text-slate-600'
                            }`}
                          >
                            <Kanban className="w-3.5 h-3.5" />
                            <span>Kanban</span>
                          </button>
                        </div>
                        <span className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-100 text-slate-700 whitespace-nowrap">
                          <Download className="w-3.5 h-3.5" /> Export
                        </span>
                        <span className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-rose-50 text-rose-700 whitespace-nowrap">
                          <Trash2 className="w-3.5 h-3.5" /> Recycle Bin
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
                      <div className="xl:col-span-7">
                        {leadViewMode === 'table' ? (
                          <div className="rounded-2xl bg-white border border-[#DCE5FA] overflow-hidden divide-y divide-slate-100">
                            {filteredLeads.map((lead) => (
                              <button
                                key={lead.id}
                                type="button"
                                onClick={() => setSelectedLeadId(lead.id)}
                                className={`w-full text-left px-4 py-3 flex items-center justify-between gap-3 cursor-pointer ${
                                  lead.id === activeLead.id ? 'bg-[#EEF5FF]' : 'hover:bg-slate-50'
                                }`}
                              >
                                <div>
                                  <div className="flex items-center gap-2">
                                    <span className="font-bold text-sm">{lead.name}</span>
                                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white border border-slate-200 text-slate-600">
                                      {lead.source}
                                    </span>
                                  </div>
                                  <div className="text-xs text-slate-600 mt-0.5">
                                    {lead.courses.join(' · ')}
                                  </div>
                                  <div className="text-[11px] text-slate-500 mt-0.5">
                                    {lead.counsellor} · Follow-Up: {lead.nextFollowUp}
                                  </div>
                                </div>
                                <div className="text-right shrink-0 space-y-1">
                                  <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#090F2E] text-white">
                                    {lead.stage}
                                  </span>
                                  <div className="text-[10px] font-mono-nums font-bold text-[#0066FF]">
                                    Signal: {lead.intentScore}/100
                                  </div>
                                </div>
                              </button>
                            ))}
                          </div>
                        ) : (
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                            {(['Demo Scheduled', 'Counselling Done', 'Enrolled'] as const).map((col) => {
                              const colLeads = filteredLeads.filter((l) => l.stage === col);
                              return (
                                <div key={col} className="rounded-2xl bg-white border border-[#DCE5FA] p-3">
                                  <div className="text-xs font-extrabold pb-2 border-b border-slate-100 flex items-center justify-between gap-2">
                                    <span>{col}</span>
                                    <span className="text-[#0066FF] shrink-0">{colLeads.length}</span>
                                  </div>
                                  <div className="mt-2.5 space-y-2">
                                    {colLeads.map((l) => (
                                      <button
                                        key={l.id}
                                        type="button"
                                        onClick={() => setSelectedLeadId(l.id)}
                                        className={`w-full text-left rounded-xl p-2.5 border text-xs cursor-pointer ${
                                          l.id === activeLead.id
                                            ? 'bg-[#EEF5FF] border-[#0066FF]'
                                            : 'bg-slate-50 border-slate-200'
                                        }`}
                                      >
                                        <div className="font-bold">{l.name}</div>
                                        <div className="text-[10px] text-slate-600">{l.courses[0]}</div>
                                      </button>
                                    ))}
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>

                      {/* Lead Drawer */}
                      <div className="xl:col-span-5 rounded-2xl bg-white border-2 border-[#0066FF]/25 p-4 shadow-sm">
                        <div className="flex items-start justify-between border-b border-slate-100 pb-3">
                          <div>
                            <div className="text-[10px] font-bold text-[#0066FF] font-mono-nums">
                              LEAD DRAWER · {activeLead.id}
                            </div>
                            <h4 className="text-base font-extrabold">{activeLead.name}</h4>
                            <div className="text-xs text-slate-600">{activeLead.education}</div>
                          </div>
                          <span className="px-2.5 py-1 rounded-lg bg-[#090F2E] text-white text-[10px] font-bold">
                            Signal: {activeLead.intentScore}
                          </span>
                        </div>

                        <div className="mt-3 flex gap-1.5 border-b border-slate-200 pb-2">
                          {[
                            { id: 'notes', label: 'Notes & Timeline' },
                            { id: 'docs', label: `Docs (${activeLead.documents.length})` },
                            { id: 'links', label: 'Admission & Links' },
                          ].map((t) => (
                            <button
                              key={t.id}
                              type="button"
                              onClick={() => setDrawerTab(t.id as 'notes' | 'docs' | 'links')}
                              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${
                                drawerTab === t.id ? 'bg-[#0066FF] text-white' : 'bg-slate-100 text-slate-600'
                              }`}
                            >
                              {t.label}
                            </button>
                          ))}
                        </div>

                        <div className="mt-3 text-xs space-y-2 min-h-[140px]">
                          {drawerTab === 'notes' && (
                            <>
                              <div className="rounded-xl bg-[#F8FAFF] border border-[#DCE5FA] p-2.5 text-slate-700">
                                <strong>Note:</strong> {activeLead.notes[0]}
                              </div>
                              {activeLead.timeline.slice(0, 2).map((item) => (
                                <div key={item.date} className="flex justify-between text-[11px] text-slate-600">
                                  <span>• {item.action}</span>
                                  <span className="font-mono-nums text-slate-400 shrink-0 ml-2">{item.date}</span>
                                </div>
                              ))}
                            </>
                          )}
                          {drawerTab === 'docs' &&
                            activeLead.documents.map((doc) => (
                              <div
                                key={doc}
                                className="flex items-center justify-between rounded-xl bg-slate-50 border border-slate-200 px-3 py-2"
                              >
                                <span className="flex items-center gap-2 font-medium">
                                  <FileText className="w-3.5 h-3.5 text-[#0066FF]" />
                                  {doc}
                                </span>
                                <span className="text-[10px] font-bold text-emerald-700">Uploaded</span>
                              </div>
                            ))}
                          {drawerTab === 'links' && (
                            <div className="space-y-2">
                              <div className="rounded-xl bg-slate-50 border border-slate-200 p-2.5 flex justify-between">
                                <span>Self-Admission Portal Link</span>
                                <span className="text-[#0066FF] font-bold">Copy Link</span>
                              </div>
                              <div className="grid grid-cols-2 gap-2">
                                <span className="inline-flex items-center justify-center gap-1 rounded-xl bg-emerald-600 text-white py-2 font-bold">
                                  <MessageCircle className="w-3.5 h-3.5" /> Click-to-Chat
                                </span>
                                <span className="inline-flex items-center justify-center gap-1 rounded-xl bg-[#090F2E] text-white py-2 font-bold">
                                  <UserCheck className="w-3.5 h-3.5" /> Convert Lead
                                </span>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* TAB 3: STUDENTS & FEE LEDGER */}
                {activeTab === 'students-fees' && (
                  <motion.div
                    key="students-fees"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.18 }}
                    className="space-y-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white border border-[#DCE5FA] p-3.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-bold text-slate-500 flex items-center gap-1">
                          <Filter className="w-3.5 h-3.5" /> Fee Filter:
                        </span>
                        {(['All', 'Paid', 'Pending', 'Zero-Paid'] as const).map((status) => (
                          <button
                            key={status}
                            type="button"
                            onClick={() => setFeeFilter(status)}
                            className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                              feeFilter === status ? 'bg-[#090F2E] text-white' : 'bg-slate-100 text-slate-600'
                            }`}
                          >
                            {status}
                          </button>
                        ))}
                      </div>
                      <span className="text-xs font-bold text-slate-600">
                        Outstanding Dues View: <strong className="text-amber-600 font-mono-nums">₹54,000</strong>
                      </span>
                    </div>

                    <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
                      <div className="xl:col-span-7 rounded-2xl bg-white border border-[#DCE5FA] divide-y divide-slate-100">
                        {filteredStudents.map((st) => {
                          const due = Math.max(0, st.totalFee - st.discount - st.paidFee);
                          return (
                            <button
                              key={st.id}
                              type="button"
                              onClick={() => {
                                setSelectedStudentId(st.id);
                                setRecordedReceiptMsg(null);
                              }}
                              className={`w-full text-left px-4 py-3.5 flex items-center justify-between cursor-pointer ${
                                st.id === activeStudent.id ? 'bg-[#EEF5FF]' : 'hover:bg-slate-50'
                              }`}
                            >
                              <div>
                                <div className="font-bold text-sm">
                                  {st.name} <span className="text-[10px] font-mono text-slate-400">{st.id}</span>
                                </div>
                                <div className="text-xs text-slate-600">
                                  {st.course} · Batch {st.batch}
                                </div>
                              </div>
                              <div className="text-right">
                                <span
                                  className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                    st.feeStatus === 'Paid'
                                      ? 'bg-emerald-50 text-emerald-700'
                                      : st.feeStatus === 'Pending'
                                        ? 'bg-amber-50 text-amber-700'
                                        : 'bg-rose-50 text-rose-700'
                                  }`}
                                >
                                  {st.feeStatus}
                                </span>
                                <div className="text-xs font-mono-nums font-bold mt-1">
                                  Due: ₹{due.toLocaleString('en-IN')}
                                </div>
                              </div>
                            </button>
                          );
                        })}
                      </div>

                      <div className="xl:col-span-5 rounded-2xl bg-white border border-[#DCE5FA] p-4 space-y-3">
                        <div className="flex justify-between items-start border-b border-slate-100 pb-3">
                          <div>
                            <div className="text-[10px] font-bold text-[#6D28D9]">
                              STUDENT &amp; FEE LEDGER
                            </div>
                            <h4 className="text-base font-extrabold">{activeStudent.name}</h4>
                            <div className="text-xs text-slate-500">
                              {activeStudent.education} · LMS: {activeStudent.lmsStatus}
                            </div>
                          </div>
                          <span className="px-2 py-1 rounded-lg bg-slate-100 text-[10px] font-bold">
                            Trainer: {activeStudent.trainer}
                          </span>
                        </div>

                        <div className="grid grid-cols-3 gap-2 text-center text-xs">
                          <div className="rounded-xl bg-slate-50 p-2">
                            <div className="text-[10px] text-slate-500">Net Fee</div>
                            <div className="font-extrabold font-mono-nums">
                              ₹{(activeStudent.totalFee - activeStudent.discount).toLocaleString('en-IN')}
                            </div>
                          </div>
                          <div className="rounded-xl bg-emerald-50 p-2">
                            <div className="text-[10px] text-emerald-700">Paid</div>
                            <div className="font-extrabold font-mono-nums text-emerald-700">
                              ₹{activeStudent.paidFee.toLocaleString('en-IN')}
                            </div>
                          </div>
                          <div className="rounded-xl bg-amber-50 p-2">
                            <div className="text-[10px] text-amber-700">Due</div>
                            <div className="font-extrabold font-mono-nums text-amber-700">
                              ₹
                              {Math.max(
                                0,
                                activeStudent.totalFee - activeStudent.discount - activeStudent.paidFee
                              ).toLocaleString('en-IN')}
                            </div>
                          </div>
                        </div>

                        <div className="text-[11px] bg-slate-50 rounded-xl p-3 space-y-1">
                          <div className="flex justify-between">
                            <span>Receipt Ref:</span>
                            <strong className="font-mono-nums">{activeStudent.lastReceipt}</strong>
                          </div>
                          <div className="flex justify-between">
                            <span>Mode Logged:</span>
                            <strong>{activeStudent.paymentMode} (Manual Log)</strong>
                          </div>
                        </div>

                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              setRecordedReceiptMsg(`Manual collection dialog opened for ${activeStudent.name}`)
                            }
                            className="flex-1 bg-[#090F2E] text-white text-xs font-bold py-2 px-3 rounded-xl cursor-pointer"
                          >
                            Record Collection
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setRecordedReceiptMsg(`Receipt & discount history for ${activeStudent.id}`)
                            }
                            className="bg-slate-100 text-[#090F2E] text-xs font-bold py-2 px-3 rounded-xl cursor-pointer"
                          >
                            Receipt / Export
                          </button>
                        </div>
                        {recordedReceiptMsg && (
                          <div className="text-[11px] font-semibold text-[#0066FF] bg-[#EEF5FF] rounded-lg px-3 py-1.5">
                            {recordedReceiptMsg}
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* TAB 4: BATCHES & LMS */}
                {activeTab === 'batches-lms' && (
                  <motion.div
                    key="batches-lms"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.18 }}
                    className="space-y-4"
                  >
                    <div className="rounded-2xl bg-white border border-[#DCE5FA] p-4 flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <span className="px-2 py-0.5 rounded bg-[#0066FF] text-white text-[10px] font-bold">
                          BATCH FSD-Morning-04
                        </span>
                        <h4 className="mt-1.5 text-base font-extrabold">
                          Full-Stack Web + Cloud · Room B-204 (Morning Shift)
                        </h4>
                        <div className="text-xs text-slate-600">
                          Trainers: Kunal Phadke, Riya Sharma · 28 / 30 Enrolled
                        </div>
                      </div>
                      <div className="flex gap-2 text-xs font-bold">
                        <span className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-slate-100">
                          <ClipboardList className="w-3.5 h-3.5 text-[#0066FF]" /> Attendance
                        </span>
                        <span className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-[#090F2E] text-white">
                          <PlayCircle className="w-3.5 h-3.5 text-emerald-400" /> Go Live
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {[
                        { id: 'videos', label: 'Chapter Videos', icon: Video },
                        { id: 'materials', label: 'Study Materials (25 MB)', icon: FolderOpen },
                        { id: 'doubts', label: 'Student Doubts', icon: HelpCircle },
                        { id: 'codes', label: 'Batch Registration Codes', icon: KeyRound },
                      ].map((sub) => {
                        const SIcon = sub.icon;
                        return (
                          <button
                            key={sub.id}
                            type="button"
                            onClick={() =>
                              setLmsSubTab(sub.id as 'videos' | 'materials' | 'doubts' | 'codes')
                            }
                            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold cursor-pointer ${
                              lmsSubTab === sub.id
                                ? 'bg-[#090F2E] text-white'
                                : 'bg-white border border-[#DCE5FA] text-slate-600'
                            }`}
                          >
                            <SIcon className="w-3.5 h-3.5" />
                            <span>{sub.label}</span>
                          </button>
                        );
                      })}
                    </div>

                    {lmsSubTab === 'videos' && (
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        {[
                          { ch: 'Chapter 01 · React State & Hooks', dur: '54m', pub: 'Published ✓' },
                          { ch: 'Chapter 02 · REST Auth & Middleware', dur: '68m', pub: 'Published ✓' },
                          { ch: 'Chapter 03 · SQL Schema & Indexes', dur: '49m', pub: 'Draft Toggle' },
                        ].map((v) => (
                          <div key={v.ch} className="rounded-2xl bg-white border border-[#DCE5FA] p-4 space-y-2">
                            <div className="flex justify-between text-[10px] font-bold">
                              <span className="text-[#0066FF]">{v.dur}</span>
                              <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700">{v.pub}</span>
                            </div>
                            <div className="text-sm font-bold">{v.ch}</div>
                            <div className="text-[11px] text-slate-500 flex items-center gap-1">
                              <ExternalLink className="w-3 h-3" /> Video URL · Notes Link Attached
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {lmsSubTab === 'materials' && (
                      <div className="rounded-2xl bg-white border border-[#DCE5FA] p-4 space-y-3 text-xs">
                        <div className="flex justify-between font-bold">
                          <span>Supported: PDF, DOCX, PPTX, XLSX, CSV (Max 25 MB / external URL)</span>
                          <span className="text-[#0066FF] flex items-center gap-1">
                            <Upload className="w-3.5 h-3.5" /> Upload Resource
                          </span>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                          {[
                            'System_Design_Notes.pdf (4.2 MB)',
                            'SQL_Lab_Sheet.xlsx (1.8 MB)',
                            'Capstone_Deck.pptx (11.4 MB)',
                          ].map((f) => (
                            <div key={f} className="rounded-xl bg-slate-50 border border-slate-200 p-3 font-medium">
                              {f}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {lmsSubTab === 'doubts' && (
                      <div className="rounded-2xl bg-white border border-[#DCE5FA] p-4 text-xs">
                        <strong>Doubt Management Console:</strong> Trainers filter active cohorts by batch,
                        view student doubt submissions, and keep resolution status organized per chapter.
                      </div>
                    )}

                    {lmsSubTab === 'codes' && (
                      <div className="rounded-2xl bg-white border border-[#DCE5FA] p-4 flex flex-wrap items-center justify-between gap-4">
                        <div>
                          <div className="text-xs font-bold text-slate-500">Batch Registration Code</div>
                          <div className="font-mono text-lg font-extrabold">REG-FSDM04-8821</div>
                        </div>
                        <div className="flex flex-wrap gap-2 text-xs font-bold">
                          <button
                            type="button"
                            onClick={handleCopyBatchCode}
                            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#0066FF] text-white cursor-pointer"
                          >
                            <Copy className="w-3.5 h-3.5" />
                            <span>{copiedCode ? 'Copied ✓' : 'Copy Code'}</span>
                          </button>
                          <span className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-600 text-white">
                            <Share2 className="w-3.5 h-3.5" /> WhatsApp Share Link
                          </span>
                          <span className="px-3 py-2 rounded-xl bg-rose-50 text-rose-700 border border-rose-200">
                            Revoke
                          </span>
                        </div>
                      </div>
                    )}
                  </motion.div>
                )}

                {/* TAB 5: PLACEMENT CRM & OPENINGS */}
                {activeTab === 'placements' && (
                  <motion.div
                    key="placements"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.18 }}
                    className="grid grid-cols-1 xl:grid-cols-12 gap-4"
                  >
                    <div className="xl:col-span-6 space-y-2.5">
                      {CRM_DEMO_PLACEMENTS.map((op) => (
                        <button
                          key={op.id}
                          type="button"
                          onClick={() => setSelectedOpeningId(op.id)}
                          className={`w-full text-left rounded-2xl border p-4 cursor-pointer ${
                            op.id === activeOpening.id
                              ? 'bg-[#EEF5FF] border-[#0066FF]'
                              : 'bg-white border-[#DCE5FA]'
                          }`}
                        >
                          <div className="flex justify-between text-xs font-bold">
                            <span className="text-[#6D28D9] flex items-center gap-1">
                              <Building2 className="w-3.5 h-3.5" /> {op.company}
                            </span>
                            <span className="px-2 py-0.5 rounded-full bg-[#090F2E] text-white text-[10px]">
                              {op.pipelineStage}
                            </span>
                          </div>
                          <div className="mt-1 text-sm font-extrabold">{op.roleTitle}</div>
                          <div className="mt-1 flex gap-3 text-[11px] text-slate-600">
                            <span>{op.vacancies} Vacancies</span>
                            <span>{op.salaryRange}</span>
                            <span>{op.workMode}</span>
                          </div>
                        </button>
                      ))}
                    </div>

                    <div className="xl:col-span-6 rounded-2xl bg-white border border-[#DCE5FA] p-4 space-y-3">
                      <div className="flex justify-between items-start border-b border-slate-100 pb-3">
                        <div>
                          <div className="text-[10px] font-bold text-[#0066FF]">OPENING SPEC</div>
                          <h4 className="text-base font-extrabold">{activeOpening.roleTitle}</h4>
                          <div className="text-xs text-slate-600">HR: {activeOpening.hrContact}</div>
                        </div>
                        <button
                          type="button"
                          onClick={() => setCopiedJobId(activeOpening.id)}
                          className="px-2.5 py-1.5 rounded-lg bg-slate-100 text-[11px] font-bold cursor-pointer"
                        >
                          {copiedJobId === activeOpening.id ? 'Copied ✓' : 'Copy Job Link'}
                        </button>
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div className="rounded-xl bg-slate-50 p-2.5">
                          <div className="text-[10px] text-slate-500">Passout &amp; Cutoff</div>
                          <strong>
                            {activeOpening.passoutYear} · {activeOpening.cutoff}
                          </strong>
                        </div>
                        <div className="rounded-xl bg-slate-50 p-2.5">
                          <div className="text-[10px] text-slate-500">Deadline</div>
                          <strong>{activeOpening.deadline}</strong>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {activeOpening.skills.map((sk) => (
                          <span key={sk} className="px-2 py-0.5 rounded bg-[#EEF5FF] text-[#0066FF] text-[10px] font-bold">
                            {sk}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* TAB 6: TEAM CHAT, HR & ROLES */}
                {activeTab === 'team-ops' && (
                  <motion.div
                    key="team-ops"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.18 }}
                    className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3.5 text-xs"
                  >
                    <div className="rounded-2xl bg-white border border-[#DCE5FA] p-4 space-y-2">
                      <div className="flex items-center gap-2 font-extrabold text-sm">
                        <MessageSquare className="w-4 h-4 text-[#0066FF]" /> Team Chat
                      </div>
                      {['#announcements', '#admissions-desk', '#trainer-room', '#placements-cell'].map(
                        (ch) => (
                          <div key={ch} className="rounded-lg bg-slate-50 px-2.5 py-2 font-semibold">
                            {ch}
                          </div>
                        )
                      )}
                    </div>

                    <div className="rounded-2xl bg-white border border-[#DCE5FA] p-4 space-y-2">
                      <div className="flex items-center gap-2 font-extrabold text-sm">
                        <Calendar className="w-4 h-4 text-[#6D28D9]" /> Staff &amp; Leave
                      </div>
                      <div className="rounded-xl bg-slate-50 p-2.5">
                        <strong>14 Dec 2026</strong>
                        <p className="text-slate-600 mt-0.5">Punch-in, leave &amp; regularization approvals</p>
                      </div>
                      <div className="rounded-xl bg-slate-50 p-2.5">
                        <strong>Payroll &amp; Payslip</strong>
                        <p className="text-slate-600 mt-0.5">Work-hour logs &amp; admin controls</p>
                      </div>
                    </div>

                    <div className="rounded-2xl bg-white border border-[#DCE5FA] p-4 space-y-2">
                      <div className="flex items-center gap-2 font-extrabold text-sm">
                        <Target className="w-4 h-4 text-[#FF6B2C]" /> Targets
                      </div>
                      <div className="rounded-xl bg-slate-50 p-2.5">
                        <div className="flex justify-between font-bold">
                          <span>Q4 Admissions</span>
                          <span className="text-[#0066FF]">82%</span>
                        </div>
                        <div className="mt-1.5 h-1.5 rounded-full bg-slate-200">
                          <div className="h-full w-[82%] rounded-full bg-[#0066FF]" />
                        </div>
                      </div>
                      <p className="text-slate-500">Active &amp; expired goals by date range</p>
                    </div>

                    <div className="rounded-2xl bg-[#090F2E] text-white p-4 space-y-2">
                      <div className="flex items-center gap-2 font-extrabold text-sm">
                        <ShieldCheck className="w-4 h-4 text-[#38BDF8]" /> Roles &amp; Branding
                      </div>
                      {['Super Admin · Full Matrix', 'Counsellor · Leads View', 'Trainer · Batch LMS', 'Placement · Drives'].map(
                        (r) => (
                          <div key={r} className="rounded-lg bg-white/10 px-2.5 py-1.5 font-semibold">
                            {r}
                          </div>
                        )
                      )}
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

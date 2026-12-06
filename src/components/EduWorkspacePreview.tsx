import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Award,
  BookOpen,
  CalendarCheck,
  CheckCircle2,
  Code2,
  Compass,
  FolderGit2,
  GraduationCap,
  Layers,
  MessageCircle,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  EDUVERB_METHOD_STAGES,
  EDUVERB_PATHWAYS,
  EDUVERB_PATHWAY_QUESTIONS,
  EDUVERB_PROGRAMMES,
  EduPathwayId,
} from '../data/eduverbProductData';
import {
  GlossyCodeTerminalIcon,
  GlossySparkleGemIcon,
} from './Brand3DIcons';

type EduTabId = 'finder' | 'programmes' | 'method-ptm';

const EDU_TABS: {
  id: EduTabId;
  label: string;
  badge?: string;
  icon: React.FC<{ className?: string }>;
}[] = [
  { id: 'finder', label: 'Pathway Finder (5 Qs)', badge: 'Interactive', icon: Compass },
  { id: 'programmes', label: 'All 13 Programmes', badge: 'Sessions', icon: BookOpen },
  { id: 'method-ptm', label: '1:1 Classroom & PTM', badge: 'Every 10th', icon: Users },
];

/** Realistic 1:1 Mentorship Classroom & Pathway Studio Hero Preview */
export const EduHeroClassroomVisual: React.FC<{ onExploreClick: () => void }> = ({
  onExploreClick,
}) => (
  <div className="relative pt-11 pb-8 px-2 sm:px-6">
    <div
      aria-hidden="true"
      className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[440px] h-[340px] rounded-full bg-gradient-to-tr from-[#059669]/22 via-[#0066FF]/18 to-[#6D28D9]/18 blur-3xl"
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
          <span className="font-mono text-emerald-200 hidden sm:inline">
            eduverb.in / 1-on-1-classroom / young-creators
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-300 font-bold">
            Live 1:1 Session
          </span>
          <span className="w-5 h-5 rounded-full bg-gradient-to-br from-[#059669] to-[#0066FF] flex items-center justify-center font-bold text-[9px]">
            EV
          </span>
        </div>
      </div>

      {/* Classroom Split */}
      <div className="grid grid-cols-1 sm:grid-cols-12 min-h-[305px]">
        <div className="sm:col-span-4 bg-[#060B22] border-b sm:border-b-0 sm:border-r border-white/10 p-3 space-y-2">
          <div className="rounded-lg bg-white/[0.06] border border-white/10 p-2">
            <div className="text-[8px] font-bold uppercase tracking-wider text-emerald-300">
              Teaching Method
            </div>
            <div className="text-[11px] font-bold mt-0.5">Think → Design → Build</div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-1 gap-1 text-[10px]">
            {[
              { step: '01 Think', meta: 'Logic', active: false },
              { step: '02 Design', meta: 'Flow', active: false },
              { step: '03 Code', meta: '1:1 IDE', active: true },
              { step: '04 Debug', meta: 'Check', active: false },
              { step: '05 Build', meta: 'Project', active: false },
            ].map((s) => (
              <div
                key={s.step}
                className={`rounded-lg px-2.5 py-1.5 flex items-center justify-between gap-1 ${
                  s.active
                    ? 'bg-gradient-to-r from-[#059669] to-[#0066FF] text-white font-bold shadow-sm'
                    : 'bg-white/[0.03] text-slate-300'
                }`}
              >
                <span className="truncate">{s.step}</span>
                <span className="text-[8px] opacity-80 shrink-0 hidden sm:inline">{s.meta}</span>
              </div>
            ))}
          </div>

          <div className="hidden sm:block pt-2 border-t border-white/10 text-[9px] text-slate-400">
            Parent Meeting Every 10 Sessions
          </div>
        </div>

        {/* Live Student Code & Progress Right Pane */}
        <div className="sm:col-span-8 bg-[#0B1233] p-3.5 flex flex-col justify-between space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] text-slate-300 border-b border-white/10 pb-2">
            <span className="font-mono text-sky-300 flex items-center gap-1.5">
              <Code2 className="w-3.5 h-3.5" />
              <span>Python Track · 40 Sessions · GitHub Synced</span>
            </span>
            <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">
              PDF + Homework Ready
            </span>
          </div>

          <pre className="rounded-xl bg-[#050819] border border-white/10 p-2.5 sm:p-3 font-mono text-[9.5px] sm:text-[10px] leading-relaxed text-emerald-200 overflow-x-auto whitespace-pre-wrap break-words">
            {`# Step 3: Code & Step 4: Debug with 1:1 Mentor\ndef check_mission_score(points, bonus):\n  total = points + (bonus * 2)\n  return "Level Unlocked!" if total >= 50 else "Try Again"`}
          </pre>

          <div className="grid grid-cols-3 gap-2 text-center text-[10px]">
            {[
              { k: 'Programmes', v: '13 Courses', c: 'text-[#38BDF8]' },
              { k: 'Pathways', v: '5 Tracks', c: 'text-emerald-300' },
              { k: 'First Month', v: '10% Enq.', c: 'text-amber-300' },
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
            className="w-full rounded-xl bg-gradient-to-r from-[#059669] via-[#0066FF] to-[#6D28D9] hover:opacity-95 text-white text-[11px] font-bold py-2 cursor-pointer"
          >
            Try 5-Question Pathway Finder Below ↓
          </button>
        </div>
      </div>
    </div>

    {/* Orbital Glossy 3D Badges */}
    <div className="hidden sm:flex items-center gap-2.5 bg-white/95 backdrop-blur-md border border-[#DCE5FA] shadow-[0_18px_40px_-12px_rgba(9,15,46,0.22)] rounded-2xl px-3.5 py-2.5 absolute -left-2 -top-1 z-20 animate-float-slow">
      <GlossySparkleGemIcon className="w-8 h-8 shrink-0" />
      <div>
        <div className="text-[11px] font-extrabold text-[#090F2E]">Personalised 1:1 Live</div>
        <div className="text-[9px] font-semibold text-emerald-700">PTM Every 10 Sessions</div>
      </div>
    </div>

    <div className="hidden sm:flex items-center gap-2.5 bg-white/95 backdrop-blur-md border border-[#DCE5FA] shadow-[0_18px_40px_-12px_rgba(9,15,46,0.22)] rounded-2xl px-3.5 py-2.5 absolute -right-1 bottom-0 z-20 animate-float-delayed">
      <GlossyCodeTerminalIcon className="w-8 h-8 shrink-0" />
      <div>
        <div className="text-[11px] font-extrabold text-[#090F2E]">GitHub + Certificate</div>
        <div className="text-[9px] font-semibold text-[#0066FF]">13 Coding Programmes</div>
      </div>
    </div>
  </div>
);

/** Interactive Dark Workspace: Working 5-Question Pathway Finder + 13 Programmes Filter + PTM Lab */
export const EduInteractivePathwayAndSandbox: React.FC<{
  onSelectPathwayForDemo: (pathwayName: string) => void;
}> = ({ onSelectPathwayForDemo }) => {
  const [activeTab, setActiveTab] = useState<EduTabId>('finder');
  const [answers, setAnswers] = useState<Record<string, EduPathwayId>>({
    age: 'young-innovators',
    experience: 'young-innovators',
    interest: 'young-innovators',
    goal: 'programming-cs',
    cadence: 'young-innovators',
  });
  const [programmeFilter, setProgrammeFilter] = useState<'all' | EduPathwayId>('all');
  const [activeMethodIdx, setActiveMethodIdx] = useState(0);

  const recommendedPathway = useMemo(() => {
    const counts = new Map<EduPathwayId, number>();
    Object.values(answers).forEach((pid) => {
      counts.set(pid, (counts.get(pid) || 0) + 1);
    });
    let bestId: EduPathwayId = 'young-innovators';
    let bestCount = -1;
    counts.forEach((count, pid) => {
      if (count > bestCount) {
        bestCount = count;
        bestId = pid;
      }
    });
    return EDUVERB_PATHWAYS.find((p) => p.id === bestId) || EDUVERB_PATHWAYS[0];
  }, [answers]);

  const filteredProgrammes =
    programmeFilter === 'all'
      ? EDUVERB_PROGRAMMES
      : EDUVERB_PROGRAMMES.filter((p) => p.pathwayId === programmeFilter);

  const methodStage = EDUVERB_METHOD_STAGES[activeMethodIdx];

  return (
    <section
      id="eduverb-pathway-finder"
      className="py-16 sm:py-20 bg-[#05091F] text-white relative overflow-hidden border-y border-white/10"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/3 w-[620px] h-[300px] rounded-full bg-[#059669]/20 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-1/4 w-[540px] h-[280px] rounded-full bg-[#6D28D9]/22 blur-[120px]"
      />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-300 bg-white/10 border border-white/15 px-3.5 py-1.5 rounded-full">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Pathway Finder (5 Questions) · 13 Programmes · Mentorship Lab</span>
            </div>
            <h2
              className="mt-4 font-display text-[clamp(1.8rem,3.4vw,2.75rem)] font-extrabold tracking-tight leading-[1.1]"
              style={{ textWrap: 'balance' }}
            >
              Find Your Child’s Starting Pathway &amp; Inspect All 13 Programmes
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
              Answer 5 quick questions to preview a recommended starting pathway, browse exact
              session counts across all 13 courses (including provisional Proposed plans), or explore
              how every 1:1 lesson works.
            </p>
          </div>
        </div>

        <div className="rounded-[28px] bg-[#0B1233] border border-[#283978] shadow-[0_32px_90px_-20px_rgba(0,0,0,0.6)] overflow-hidden">
          <div className="px-4 sm:px-6 py-3 bg-[#090E27] border-b border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="flex items-center gap-1.5 shrink-0">
                <span className="w-3 h-3 rounded-full bg-rose-400" />
                <span className="w-3 h-3 rounded-full bg-amber-400" />
                <span className="w-3 h-3 rounded-full bg-emerald-400" />
              </div>
              <span className="px-2.5 py-1 rounded-md bg-white/[0.06] font-mono text-[11px] text-emerald-200 truncate">
                eduverb.in · Interactive Curriculum &amp; Pathway Advisor
              </span>
            </div>

            <div className="flex items-center gap-2 text-[11px]">
              <span className="px-2.5 py-1 rounded-md bg-emerald-500/20 text-emerald-300 font-bold">
                10% First-Month Scholarship Enquiry
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[450px]">
            <aside className="lg:col-span-3 bg-[#070B21] border-b lg:border-b-0 lg:border-r border-white/10 p-3 sm:p-4 flex flex-col justify-between">
              <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-1.5">
                {EDU_TABS.map((tab) => {
                  const Icon = tab.icon;
                  const active = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer text-left ${
                        active
                          ? 'bg-gradient-to-r from-[#059669] to-[#0066FF] text-white shadow-md'
                          : 'text-slate-300 hover:bg-white/[0.06]'
                      }`}
                    >
                      <span className="flex items-center gap-2 min-w-0">
                        <Icon className="w-4 h-4 shrink-0" />
                        <span className="truncate">{tab.label}</span>
                      </span>
                      {tab.badge && (
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-black/25 text-emerald-200 font-bold shrink-0 hidden xl:inline">
                          {tab.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="hidden lg:block mt-6 pt-4 border-t border-white/10 text-[11px] text-slate-400 space-y-2">
                <div className="flex items-center gap-1.5 text-emerald-300 font-semibold">
                  <GraduationCap className="w-3.5 h-3.5" />
                  <span>Fees Confirmed on Counselling</span>
                </div>
                <p>
                  No fixed public table—sessions &amp; plan fees are shared during your free
                  assessment conversation.
                </p>
              </div>
            </aside>

            <div className="lg:col-span-9 bg-[#F7FAFF] text-[#090F2E] p-4 sm:p-6">
              <AnimatePresence mode="wait">
                {activeTab === 'finder' && (
                  <motion.div
                    key="finder"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.16 }}
                    className="grid grid-cols-1 xl:grid-cols-12 gap-5"
                  >
                    {/* Left 5 Questions */}
                    <div className="xl:col-span-7 space-y-3">
                      {EDUVERB_PATHWAY_QUESTIONS.map((q) => (
                        <div
                          key={q.id}
                          className="rounded-2xl bg-white border border-[#DCE5FA] p-3.5 space-y-2"
                        >
                          <div className="text-xs font-extrabold text-[#090F2E]">{q.question}</div>
                          <div className="flex flex-wrap gap-1.5">
                            {q.options.map((opt) => {
                              const picked = answers[q.id] === opt.score;
                              return (
                                <button
                                  key={opt.label}
                                  type="button"
                                  onClick={() =>
                                    setAnswers((prev) => ({ ...prev, [q.id]: opt.score }))
                                  }
                                  className={`px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border cursor-pointer transition-colors ${
                                    picked
                                      ? 'bg-[#090F2E] text-white border-[#090F2E]'
                                      : 'bg-[#F8FAFF] text-slate-700 border-[#E2EAF8] hover:border-[#0066FF]'
                                  }`}
                                >
                                  {opt.label}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Right Recommended Pathway Result */}
                    <div className="xl:col-span-5 rounded-2xl bg-[#090F2E] text-white p-5 flex flex-col justify-between space-y-4">
                      <div className="space-y-3">
                        <div className="text-[11px] font-bold uppercase text-emerald-300">
                          Recommended Starting Pathway
                        </div>
                        <h3 className="text-xl font-extrabold text-white">
                          {recommendedPathway.name}
                        </h3>
                        <div className="text-xs font-semibold text-[#38BDF8]">
                          {recommendedPathway.tag} · {recommendedPathway.ageHint}
                        </div>
                        <p className="text-xs text-slate-300 leading-relaxed">
                          {recommendedPathway.summary}
                        </p>

                        <div className="pt-2 space-y-1.5">
                          <div className="text-[11px] font-bold text-slate-300">
                            Included Programmes in This Pathway:
                          </div>
                          {recommendedPathway.programmes.map((prog) => (
                            <div
                              key={prog}
                              className="rounded-lg bg-white/10 px-3 py-2 text-xs font-semibold text-white flex items-center gap-2"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                              <span>{prog}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <button
                          type="button"
                          onClick={() => onSelectPathwayForDemo(recommendedPathway.name)}
                          className="w-full rounded-xl bg-gradient-to-r from-[#059669] to-[#0066FF] hover:opacity-95 text-white text-xs font-bold py-3 px-4 flex items-center justify-center gap-2 cursor-pointer"
                        >
                          <MessageCircle className="w-4 h-4" />
                          <span>Enquire Free Demo for {recommendedPathway.name} →</span>
                        </button>
                        <div className="text-[10px] text-slate-400 text-center">
                          Ask about the 10% first-month scholarship enquiry before enrolment.
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'programmes' && (
                  <motion.div
                    key="programmes"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.16 }}
                    className="space-y-4"
                  >
                    <div className="flex flex-wrap gap-1.5">
                      <button
                        type="button"
                        onClick={() => setProgrammeFilter('all')}
                        className={`px-3 py-1.5 rounded-full text-xs font-bold border cursor-pointer ${
                          programmeFilter === 'all'
                            ? 'bg-[#090F2E] text-white border-[#090F2E]'
                            : 'bg-white text-slate-700 border-[#DCE5FA]'
                        }`}
                      >
                        All 13 Programmes
                      </button>
                      {EDUVERB_PATHWAYS.map((pw) => (
                        <button
                          key={pw.id}
                          type="button"
                          onClick={() => setProgrammeFilter(pw.id)}
                          className={`px-3 py-1.5 rounded-full text-xs font-bold border cursor-pointer ${
                            programmeFilter === pw.id
                              ? 'bg-[#090F2E] text-white border-[#090F2E]'
                              : 'bg-white text-slate-700 border-[#DCE5FA]'
                          }`}
                        >
                          {pw.name}
                        </button>
                      ))}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {filteredProgrammes.map((prog) => (
                        <div
                          key={prog.id}
                          className="rounded-2xl bg-white border border-[#DCE5FA] p-4 flex flex-col justify-between gap-2"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <div className="text-sm font-extrabold text-[#090F2E]">{prog.name}</div>
                              <div className="text-[11px] font-semibold text-[#0066FF]">
                                {prog.pathwayName}
                              </div>
                            </div>
                            <span
                              className={`text-[11px] font-bold px-2.5 py-1 rounded-lg shrink-0 ${
                                prog.provisional
                                  ? 'bg-amber-50 text-amber-800 border border-amber-200'
                                  : 'bg-emerald-50 text-emerald-700'
                              }`}
                            >
                              {prog.sessions} {prog.provisional ? 'sessions (Proposed)' : 'sessions'}
                            </span>
                          </div>
                          <p className="text-xs text-slate-600 leading-relaxed">{prog.focus}</p>
                          {prog.githubIncluded && (
                            <div className="text-[10px] font-semibold text-slate-500 flex items-center gap-1">
                              <FolderGit2 className="w-3 h-3 text-[#090F2E]" />
                              <span>GitHub repository supported in track</span>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>

                    <div className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-4 py-2.5 font-medium">
                      Note: Programmes marked “Proposed” have provisional session plans finalized with parents during learning plan discussion.
                    </div>
                  </motion.div>
                )}

                {activeTab === 'method-ptm' && (
                  <motion.div
                    key="method-ptm"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.16 }}
                    className="space-y-4"
                  >
                    <div className="flex flex-wrap gap-2">
                      {EDUVERB_METHOD_STAGES.map((st, idx) => (
                        <button
                          key={st.step}
                          type="button"
                          onClick={() => setActiveMethodIdx(idx)}
                          className={`px-3.5 py-2 rounded-xl text-xs font-bold border cursor-pointer ${
                            activeMethodIdx === idx
                              ? 'bg-[#090F2E] text-white border-[#090F2E]'
                              : 'bg-white text-slate-700 border-[#DCE5FA]'
                          }`}
                        >
                          {st.step} · {st.shortTitle}
                        </button>
                      ))}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                      <div className="md:col-span-7 rounded-2xl bg-white border border-[#DCE5FA] p-5 space-y-3">
                        <div className="text-xs font-bold text-[#059669] uppercase">
                          {methodStage.subtitle}
                        </div>
                        <h3 className="text-lg font-extrabold text-[#090F2E]">{methodStage.title}</h3>
                        <p className="text-xs text-slate-600 leading-relaxed">{methodStage.detail}</p>
                        <div className="space-y-1.5 pt-1">
                          {methodStage.highlights.map((h) => (
                            <div key={h} className="flex items-center gap-2 text-xs font-semibold text-[#090F2E]">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                              <span>{h}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="md:col-span-5 rounded-2xl bg-[#090F2E] text-white p-5 flex flex-col justify-between space-y-3">
                        <div className="space-y-2.5">
                          <div className="text-xs font-bold text-[#38BDF8] flex items-center gap-1.5">
                            <CalendarCheck className="w-4 h-4" />
                            <span>Parent Progress Cadence</span>
                          </div>
                          <div className="rounded-xl bg-white/10 p-3 text-xs space-y-1">
                            <div className="font-bold">Every 10 Completed Sessions</div>
                            <div className="text-slate-300 text-[11px]">
                              Live parent–teacher meeting covering project fluency, assignments &amp; next steps.
                            </div>
                          </div>
                          <div className="rounded-xl bg-white/10 p-3 text-xs space-y-1">
                            <div className="font-bold flex items-center gap-1.5">
                              <Award className="w-3.5 h-3.5 text-amber-300" /> Completion Certificate
                            </div>
                            <div className="text-slate-300 text-[11px]">
                              Awarded upon completing programme requirements + practical build milestones.
                            </div>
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


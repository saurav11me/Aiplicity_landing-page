import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  Code2,
  Compass,
  ExternalLink,
  FolderGit2,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { DIGITAL_PRODUCTS } from '../data/aiplicityData';
import {
  EDUVERB_FAQS,
  EDUVERB_INCLUSIONS,
  EDUVERB_LIVE_SITE_URL,
  EDUVERB_PATHWAYS,
  EDUVERB_PROGRAMMES,
  EDUVERB_SHOWCASE_PROJECTS,
} from '../data/eduverbProductData';
import { buildProductDetailPath } from '../utils/router';
import {
  buildMailtoInquiryUrl,
  ContactSubmissionPayload,
  splitEmailOrPhone,
  submitContactInquiry,
} from '../utils/contactSubmit';
import {
  GlossyBotVisorIcon,
  GlossyCodeTerminalIcon,
  GlossyCreatorCollabIcon,
  GlossyRocketEngineIcon,
  GlossySaaSModuleIcon,
  GlossyShieldBadgeIcon,
  GlossySparkleGemIcon,
  GlossyWorkflowIcon,
} from './Brand3DIcons';
import {
  EduHeroClassroomVisual,
  EduInteractivePathwayAndSandbox,
} from './EduWorkspacePreview';
import {
  EduNarrativeAndBentoSection,
  EduStickyMethodSection,
} from './EduScrollSections';

interface EduProductPageProps {
  onNavigate: (path: string) => void;
  onOpenLeadModal: (prefillService?: string) => void;
}

const PATHWAY_3D_ICONS = [
  GlossySparkleGemIcon,
  GlossyCodeTerminalIcon,
  GlossyRocketEngineIcon,
  GlossyBotVisorIcon,
  GlossyWorkflowIcon,
];

const INCLUSION_3D_ICONS = [
  GlossyCreatorCollabIcon,
  GlossyCodeTerminalIcon,
  GlossySaaSModuleIcon,
  GlossyWorkflowIcon,
  GlossyShieldBadgeIcon,
  GlossyRocketEngineIcon,
  GlossyBotVisorIcon,
  GlossySparkleGemIcon,
];

export const EduProductPage: React.FC<EduProductPageProps> = ({
  onNavigate,
  onOpenLeadModal,
}) => {
  const [openFaq, setOpenFaq] = useState<number>(0);

  const [parentOrStudentName, setParentOrStudentName] = useState('');
  const [studentAgeOrGrade, setStudentAgeOrGrade] = useState('');
  const [preferredPathway, setPreferredPathway] = useState('Young Innovators (Scratch / Apps)');
  const [whatsappOrEmail, setWhatsappOrEmail] = useState('');
  const [askScholarship, setAskScholarship] = useState(true);
  const [formSubmitting, setFormSubmitting] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formError, setFormError] = useState('');
  const [submittedRef, setSubmittedRef] = useState('');
  const [submittedPayload, setSubmittedPayload] = useState<ContactSubmissionPayload | null>(null);

  const otherProducts = DIGITAL_PRODUCTS.filter((p) => p.id !== 'eduverb');

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectPathwayFromFinder = (pathwayName: string) => {
    setPreferredPathway(pathwayName);
    scrollToSection('eduverb-demo-form');
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (parentOrStudentName.trim().length < 2) {
      setFormError('Please enter student/parent name and WhatsApp number or email.');
      return;
    }
    const { email, phone } = splitEmailOrPhone(whatsappOrEmail);
    const digits = (phone || '').replace(/\D/g, '').length;
    if (!email && digits < 7) {
      setFormError('Please enter a valid WhatsApp number or email address.');
      return;
    }
    setFormError('');
    setFormSubmitting(true);
    const scholarshipText = askScholarship ? 'Yes (10% First-Month Scholarship Enquiry)' : 'No';
    const payload: ContactSubmissionPayload = {
      fullName: parentOrStudentName.trim(),
      email,
      phone,
      contact: whatsappOrEmail.trim(),
      companyOrWebsite: studentAgeOrGrade.trim() || 'Student Assessment',
      selectedService: 'EduVerb 1:1 Coding for Kids (Digital Product)',
      projectNotes: `EduVerb 1:1 Free Assessment | Pathway: ${preferredPathway} | Student Age/Grade: ${studentAgeOrGrade.trim() || 'Not specified'} | Scholarship Enquiry: ${scholarshipText}`,
      sourcePage: '/products/eduverb',
    };
    try {
      const res = await submitContactInquiry(payload);
      setSubmittedPayload(payload);
      setSubmittedRef(res.referenceId);
      setFormSubmitted(true);
    } finally {
      setFormSubmitting(false);
    }
  };

  return (
    <article className="bg-white pb-20 overflow-x-clip">
      {/* 1. HERO SECTION */}
      <section className="pt-8 sm:pt-12 pb-14 bg-[radial-gradient(circle_at_14%_12%,#ECFDF5_0%,#EEF5FF_45%,#F6F1FF_84%,#FFFFFF_100%)] border-b border-[#CFEFE4]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-medium text-slate-500">
              <button type="button" onClick={() => onNavigate('/')} className="hover:text-[#090F2E] cursor-pointer">
                Home
              </button>
              <span aria-hidden="true">/</span>
              <button
                type="button"
                onClick={() => onNavigate('/products')}
                className="hover:text-[#090F2E] cursor-pointer"
              >
                Products
              </button>
              <span aria-hidden="true">/</span>
              <span className="text-[#090F2E] font-semibold">EduVerb · 1:1 Coding &amp; Tech</span>
            </nav>

            <button
              type="button"
              onClick={() => onNavigate('/products')}
              className="text-xs font-bold text-[#059669] hover:underline cursor-pointer"
            >
              ← All 5 Products
            </button>
          </div>

          <div className="mt-7 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 bg-white/95 border border-[#CFEFE4] shadow-2xs px-3.5 py-1.5 rounded-full text-xs font-bold text-[#047857]">
                <GraduationCap className="w-3.5 h-3.5" />
                <span>Product P5 · Personalised Live 1:1 Coding &amp; Technology Classes</span>
              </div>

              <h1
                className="font-display text-[clamp(2.1rem,4.1vw,3.45rem)] font-extrabold text-[#090F2E] tracking-tight leading-[1.07]"
                style={{ textWrap: 'balance' }}
              >
                Raising Thinkers.{' '}
                <span className="bg-gradient-to-r from-[#059669] via-[#0066FF] to-[#6D28D9] bg-clip-text text-transparent">
                  Building Creators.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                Personalised, live 1:1 coding and technology classes for children and young learners—focused
                on logical thinking, structured problem solving, and building real projects through our{' '}
                <strong className="text-[#090F2E]">Think → Design → Code → Debug → Build</strong> method.
              </p>

              <div className="flex flex-wrap gap-2 text-xs font-semibold text-[#090F2E]">
                {[
                  '13 Programmes · 5 Pathways',
                  'Private 1:1 Mentorship',
                  'Parent Meeting Every 10 Sessions',
                  '10% First-Month Scholarship Enquiry',
                ].map((chip) => (
                  <span
                    key={chip}
                    className="inline-flex items-center gap-1.5 bg-white border border-[#DCE5FA] rounded-full px-3 py-1.5 shadow-2xs"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>{chip}</span>
                  </span>
                ))}
              </div>

              <div className="pt-1 flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() => scrollToSection('eduverb-demo-form')}
                  className="inline-flex items-center justify-center gap-2 aiplicity-btn-primary text-white text-sm sm:text-base font-bold px-6 py-3.5 rounded-2xl cursor-pointer"
                >
                  <span>Book Free Assessment / Demo</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href={EDUVERB_LIVE_SITE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-white hover:bg-[#F8FAFF] text-[#090F2E] border border-[#DCE5FA] text-sm sm:text-base font-bold px-6 py-3.5 rounded-2xl shadow-xs"
                >
                  <span>Visit EduVerb.in</span>
                  <ExternalLink className="w-4 h-4 text-[#059669]" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <EduHeroClassroomVisual onExploreClick={() => scrollToSection('eduverb-pathway-finder')} />
            </div>
          </div>

          {/* Quick Jump Pills */}
          <div className="mt-10 pt-6 border-t border-[#CFEFE4] flex flex-wrap items-center gap-2 text-xs">
            <span className="font-bold text-slate-500 mr-1">Jump to:</span>
            {[
              { id: 'eduverb-pathway-finder', label: 'Pathway Finder (5 Qs)' },
              { id: 'eduverb-pathways', label: '5 Learning Pathways' },
              { id: 'eduverb-programmes', label: '13 Programmes & Sessions' },
              { id: 'eduverb-method', label: 'Think → Build Method' },
              { id: 'eduverb-inclusions', label: 'What Is Included' },
              { id: 'eduverb-projects', label: '8 Showcase Projects' },
              { id: 'eduverb-demo-form', label: 'Free Assessment & Scholarship' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className="px-3 py-1.5 rounded-full bg-white hover:bg-[#090F2E] hover:text-white text-[#090F2E] border border-[#DCE5FA] font-semibold transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 2. FIVE LEARNING PATHWAYS OVERVIEW */}
      <section id="eduverb-pathways" className="py-16 sm:py-20 bg-white border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-wider text-[#059669]">
                Structured Multi-Year Progression
              </span>
              <h2 className="mt-2 font-display text-[clamp(1.85rem,3.4vw,2.75rem)] font-extrabold text-[#090F2E] tracking-tight">
                Five Structured Learning Pathways
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-slate-600">
                From beginner visual block logic in Scratch to Python, C++, MERN Stack, Data Science,
                and supervised AI Agent workflows.
              </p>
            </div>

            <button
              type="button"
              onClick={() => scrollToSection('eduverb-pathway-finder')}
              className="self-start lg:self-auto inline-flex items-center gap-2 bg-[#090F2E] hover:opacity-90 text-white text-xs sm:text-sm font-bold px-5 py-3 rounded-xl cursor-pointer"
            >
              <Compass className="w-4 h-4 text-emerald-300" />
              <span>Run 5-Question Pathway Finder</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {EDUVERB_PATHWAYS.map((pw, idx) => {
              const Icon3D = PATHWAY_3D_ICONS[idx % PATHWAY_3D_ICONS.length];
              return (
                <div
                  key={pw.id}
                  data-edu-pathway-card
                  className={`rounded-[26px] border ${pw.surface} p-6 flex flex-col justify-between shadow-2xs`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <Icon3D className="w-11 h-11 shrink-0 drop-shadow-sm" />
                      <span
                        className="text-[10px] font-bold px-2.5 py-1 rounded-full text-white"
                        style={{ backgroundColor: pw.accent }}
                      >
                        {pw.tag}
                      </span>
                    </div>

                    <div className="mt-3 text-[11px] font-semibold text-slate-500">{pw.ageHint}</div>
                    <h3 className="mt-1 font-display text-lg font-extrabold text-[#090F2E]">{pw.name}</h3>
                    <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">{pw.summary}</p>
                  </div>

                  <div className="mt-4 pt-3.5 border-t border-black/10 space-y-1.5">
                    {pw.programmes.map((progName) => (
                      <div key={progName} className="flex items-center gap-2 text-xs font-semibold text-[#090F2E]">
                        <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>{progName}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* INTERACTIVE PATHWAY FINDER (5 QUESTIONS) & SANDBOX */}
      <EduInteractivePathwayAndSandbox onSelectPathwayForDemo={handleSelectPathwayFromFinder} />

      {/* NARRATIVE & BENTO + TEACHING METHOD STEPPER */}
      <EduNarrativeAndBentoSection onBookAssessment={() => scrollToSection('eduverb-demo-form')} />
      <EduStickyMethodSection onBookAssessment={() => scrollToSection('eduverb-demo-form')} />

      {/* 3. ALL 13 CODING PROGRAMMES & SESSION PLANS */}
      <section
        id="eduverb-programmes"
        className="py-16 sm:py-20 bg-[#F7FAFF] border-b border-slate-200"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#059669] bg-white border border-[#CFEFE4] px-3.5 py-1.5 rounded-full">
                <BookOpen className="w-3.5 h-3.5" />
                <span>Complete Curriculum Catalogue · 13 Programmes</span>
              </div>
              <h2 className="mt-3 font-display text-[clamp(1.85rem,3.4vw,2.75rem)] font-extrabold text-[#090F2E] tracking-tight">
                13 Coding Programmes &amp; Session Breakdown
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-600">
                Inspect every curriculum module alongside session counts. Programmes labelled{' '}
                <strong className="text-amber-800">Proposed</strong> have provisional session plans
                confirmed prior to enrolment.
              </p>
            </div>
          </div>

          <div className="rounded-[28px] bg-white border border-[#DCE5FA] shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#090F2E] text-white text-xs uppercase tracking-wider">
                    <th className="py-3.5 px-4 sm:px-6 font-bold">Programme</th>
                    <th className="py-3.5 px-4 font-bold">Pathway</th>
                    <th className="py-3.5 px-4 font-bold">Sessions</th>
                    <th className="py-3.5 px-4 font-bold hidden md:table-cell">Core Focus</th>
                    <th className="py-3.5 px-4 sm:px-6 font-bold text-right">Artifacts</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                  {EDUVERB_PROGRAMMES.map((prog) => (
                    <tr key={prog.id} className="hover:bg-[#F8FAFF] transition-colors">
                      <td className="py-3.5 px-4 sm:px-6 font-extrabold text-[#090F2E]">
                        {prog.name}
                      </td>
                      <td className="py-3.5 px-4 text-slate-600 font-medium">{prog.pathwayName}</td>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-bold ${
                            prog.provisional
                              ? 'bg-amber-50 text-amber-800 border border-amber-200'
                              : 'bg-emerald-50 text-emerald-700'
                          }`}
                        >
                          {prog.sessions} {prog.provisional ? '(Proposed)' : 'sessions'}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-xs text-slate-600 hidden md:table-cell">
                        {prog.focus}
                      </td>
                      <td className="py-3.5 px-4 sm:px-6 text-right whitespace-nowrap text-xs font-semibold text-slate-600">
                        {prog.githubIncluded ? 'GitHub Repo + PDF + Cert' : 'Project + PDF + Cert'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 4. WHAT COMES WITH EVERY CLASS (8 INCLUSIONS) */}
      <section id="eduverb-inclusions" className="py-16 sm:py-20 bg-white border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="max-w-3xl mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0066FF]">
              Mentorship &amp; Parent Assurance
            </span>
            <h2 className="mt-2 font-display text-[clamp(1.8rem,3.3vw,2.65rem)] font-extrabold text-[#090F2E] tracking-tight">
              What Every Learner &amp; Family Receives
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {EDUVERB_INCLUSIONS.map((item, idx) => {
              const Icon3D = INCLUSION_3D_ICONS[idx % INCLUSION_3D_ICONS.length];
              return (
                <div
                  key={item.title}
                  className="rounded-[26px] border border-[#DCE5FA] bg-[radial-gradient(circle_at_15%_15%,#F8FAFF_0%,#FFFFFF_80%)] p-5 flex flex-col justify-between shadow-2xs"
                >
                  <div>
                    <Icon3D className="w-10 h-10 shrink-0 drop-shadow-sm" />
                    <h3 className="mt-3.5 text-base font-extrabold text-[#090F2E]">{item.title}</h3>
                    <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">{item.detail}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. 8 FOUNDER / TEAM SHOWCASE PROJECTS (HONEST DISCLOSURE) */}
      <section
        id="eduverb-projects"
        className="py-16 sm:py-20 bg-[radial-gradient(circle_at_85%_10%,#F4F0FF_0%,#EEF5FF_45%,#FFFFFF_90%)] border-b border-slate-200"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-10">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#6D28D9] bg-white border border-[#E6DCFF] px-3.5 py-1.5 rounded-full">
                <FolderGit2 className="w-3.5 h-3.5" />
                <span>8 Featured Build Showcases</span>
              </div>
              <h2 className="mt-3 font-display text-[clamp(1.85rem,3.4vw,2.75rem)] font-extrabold text-[#090F2E] tracking-tight">
                Project Architecture Showcase
              </h2>
            </div>

            <div className="rounded-2xl bg-amber-50 border border-amber-200 px-4 py-3 text-xs text-amber-900 max-w-md">
              <strong className="font-bold">Transparency Note:</strong> These 8 builds are{' '}
              <strong>founder &amp; team showcase projects</strong> illustrating real software workflows; they are not presented as verified student-submitted portfolios.
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {EDUVERB_SHOWCASE_PROJECTS.map((proj) => (
              <div
                key={proj.name}
                data-edu-showcase-card
                className="rounded-3xl bg-white border border-[#DCE5FA] p-5 flex flex-col justify-between shadow-2xs"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-[#F4F0FF] text-[#6D28D9]">
                      {proj.category}
                    </span>
                    <span className="text-[10px] font-semibold text-amber-700">Team Showcase</span>
                  </div>
                  <h3 className="mt-3 text-base font-extrabold text-[#090F2E]">{proj.name}</h3>
                  <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">{proj.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FAQS & WHATSAPP ASSESSMENT + 10% SCHOLARSHIP ENQUIRY */}
      <section id="eduverb-faqs" className="py-16 sm:py-20 bg-white border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* FAQs + Counselling / Scholarship Policy Card */}
          <div className="lg:col-span-6 space-y-5">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#059669]">
                Parent &amp; Learner FAQs
              </span>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-[#090F2E] tracking-tight">
                Curriculum, Provisional Tracks, Fees &amp; Progress Check-Ins
              </h2>
            </div>

            <div className="space-y-3">
              {EDUVERB_FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.question}
                    className="rounded-2xl border border-slate-200 bg-[#FAFBFD] overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                    >
                      <span className="text-sm font-bold text-[#090F2E]">{faq.question}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#059669] shrink-0 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3 bg-white">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="rounded-2xl bg-[#ECFDF5] border border-[#CFEFE4] p-4 flex items-start gap-3">
              <Award className="w-5 h-5 text-[#059669] shrink-0 mt-0.5" />
              <div className="text-xs text-[#090F2E] leading-relaxed">
                <strong>Fee Discussion &amp; Scholarship Policy:</strong> Fixed flat pricing is not
                published upfront—learning plans and session fees are confirmed transparently with
                parents during consultation, including enquiries for a <strong>10% scholarship</strong>{' '}
                on the first monthly learning payment subject to pre-enrolment confirmation.
              </div>
            </div>
          </div>

          {/* Right Form: Free Assessment / WhatsApp Demo & Scholarship Enquiry */}
          <div id="eduverb-demo-form" className="lg:col-span-6">
            <div className="rounded-[30px] p-[2px] bg-gradient-to-br from-[#059669] via-[#0066FF] to-[#6D28D9] shadow-[0_28px_65px_-22px_rgba(5,150,105,0.28)]">
              <div className="rounded-[28px] bg-white p-6 sm:p-8">
                <div className="inline-flex items-center gap-2 text-xs font-bold text-[#047857] bg-[#ECFDF5] px-3 py-1 rounded-full">
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp Assessment · Free 1:1 Trial Session</span>
                </div>
                <h3 className="mt-3 font-display text-2xl font-extrabold text-[#090F2E]">
                  Book a Free Assessment &amp; Check Scholarship Eligibility
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-slate-600">
                  Discover the ideal starting pathway among our 13 coding programmes, discuss custom
                  learning fees, and ask about the 10% first-month scholarship enquiry.
                </p>

                {formSubmitted ? (
                  <div className="mt-6 rounded-2xl bg-emerald-50 border border-emerald-200 p-6 text-center space-y-3">
                    <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                    {submittedRef && (
                      <div className="inline-block font-mono text-[11px] font-bold text-[#059669] bg-white px-3 py-1 rounded-full border border-[#CFEFE4]">
                        Reference: {submittedRef}
                      </div>
                    )}
                    <div className="text-base font-extrabold text-[#090F2E]">
                      Free Assessment Request Received
                    </div>
                    <p className="text-xs text-slate-600">
                      Thank you, <strong>{parentOrStudentName}</strong>! Your assessment inquiry for{' '}
                      <strong>{preferredPathway}</strong> has been sent to enquire@aiplicity.io.
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                      {submittedPayload && (
                        <a
                          href={buildMailtoInquiryUrl(submittedPayload, submittedRef || 'AIPL-EDU')}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-white border border-[#CFEFE4] px-3.5 py-2 text-xs font-bold text-[#047857]"
                        >
                          Email Brief Directly
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => {
                          setFormSubmitted(false);
                          setSubmittedRef('');
                        }}
                        className="text-xs font-bold text-[#090F2E] hover:underline cursor-pointer"
                      >
                        Submit another enquiry
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="mt-5 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label className="block text-xs font-bold text-[#090F2E] mb-1">
                          Parent / Student Name *
                        </label>
                        <input
                          type="text"
                          value={parentOrStudentName}
                          onChange={(e) => setParentOrStudentName(e.target.value)}
                          placeholder="e.g. Ananya & Aarav Sharma"
                          className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-[#090F2E] focus:outline-none focus:border-[#059669]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#090F2E] mb-1">
                          Student Age / Grade
                        </label>
                        <input
                          type="text"
                          value={studentAgeOrGrade}
                          onChange={(e) => setStudentAgeOrGrade(e.target.value)}
                          placeholder="e.g. Age 11 · Class 6"
                          className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-[#090F2E] focus:outline-none focus:border-[#059669]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#090F2E] mb-1">
                        Starting Pathway Interest
                      </label>
                      <select
                        value={preferredPathway}
                        onChange={(e) => setPreferredPathway(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm text-[#090F2E] bg-white focus:outline-none focus:border-[#059669]"
                      >
                        <option>Young Innovators (Scratch / Apps)</option>
                        <option>Programming &amp; Computer Science (Python, Java, C++, DSA)</option>
                        <option>Software &amp; Web Engineering (HTML/CSS, JS, MERN, Java Backend)</option>
                        <option>AI &amp; Data Science (Proposed Tracks)</option>
                        <option>Agentic AI &amp; Automation (AI Agent Development)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#090F2E] mb-1">
                        WhatsApp Number or Email *
                      </label>
                      <input
                        type="text"
                        value={whatsappOrEmail}
                        onChange={(e) => setWhatsappOrEmail(e.target.value)}
                        placeholder="+91 98... / parent@email.com"
                        className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-[#090F2E] focus:outline-none focus:border-[#059669]"
                      />
                    </div>

                    <label className="flex items-start gap-2.5 rounded-xl bg-[#F8FAFF] border border-[#DCE5FA] p-3 cursor-pointer text-xs text-[#090F2E]">
                      <input
                        type="checkbox"
                        checked={askScholarship}
                        onChange={(e) => setAskScholarship(e.target.checked)}
                        className="mt-0.5 rounded border-slate-300 text-[#059669]"
                      />
                      <span>
                        <strong>Include 10% First-Month Scholarship Enquiry:</strong> Check eligibility on
                        the first monthly learning payment prior to enrolment confirmation.
                      </span>
                    </label>

                    {formError && <p className="text-xs font-semibold text-rose-600">{formError}</p>}

                    <button
                      type="submit"
                      disabled={formSubmitting}
                      className="w-full aiplicity-btn-primary text-white text-sm font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>
                        {formSubmitting
                          ? 'Submitting Assessment Request...'
                          : 'Request Free WhatsApp Assessment Demo'}
                      </span>
                    </button>

                    <div className="pt-2 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-[#059669]" /> Lane No. 2, Karve Nagar, Pune
                      </span>
                      <span className="flex items-center gap-1">
                        <Mail className="w-3.5 h-3.5 text-[#059669]" /> enquire@aiplicity.io
                      </span>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EXPLORE OTHER SAAS PRODUCTS */}
      <section className="pt-14 max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-display text-2xl font-extrabold text-[#090F2E] tracking-tight">
            Explore Other Aiplicity SaaS Products
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('/products')}
            className="text-sm font-bold text-[#0066FF] hover:underline cursor-pointer"
          >
            View all 5 products →
          </button>
        </div>
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {otherProducts.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(buildProductDetailPath(item.slug))}
              className="text-left rounded-2xl border border-[#DCE5FA] bg-[#F8FAFF] hover:bg-white hover:border-[#0066FF] p-5 transition-all cursor-pointer group"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono-nums font-bold px-2.5 py-1 rounded-lg bg-[#090F2E] text-white">
                  {item.number}
                </span>
                <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#0066FF]" />
              </div>
              <div className="mt-3 text-base font-extrabold text-[#090F2E] group-hover:text-[#0066FF]">
                {item.name}
              </div>
              <div className="text-xs text-slate-500 mt-0.5">{item.badgeLabel}</div>
            </button>
          ))}
        </div>
      </section>
    </article>
  );
};


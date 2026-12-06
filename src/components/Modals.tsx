import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, CheckCircle2, Globe, Sparkles, X } from 'lucide-react';
import {
  GrowthProjection,
  LeadFormErrors,
  validateLeadForm,
} from '../utils/growthEngine';
import {
  buildMailtoInquiryUrl,
  ContactSubmissionPayload,
  submitContactInquiry,
} from '../utils/contactSubmit';

interface GrowthAuditModalProps {
  projection: GrowthProjection | null;
  onClose: () => void;
  onProceedToOnboarding: (domain: string, stackSummary: string) => void;
}

export const GrowthAuditModal: React.FC<GrowthAuditModalProps> = ({
  projection,
  onClose,
  onProceedToOnboarding,
}) => {
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (projection) window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [projection, onClose]);

  return (
    <AnimatePresence>
      {projection && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="audit-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-lg w-full p-6 sm:p-8 relative"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close growth audit modal"
              className="absolute top-5 right-5 w-9 h-9 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#6D28D9]">
              <Sparkles className="w-4 h-4" />
              <span>Instant 90-Day Aiplicity Growth Audit</span>
            </div>

            <h3 id="audit-modal-title" className="mt-2 text-2xl font-extrabold text-[#090F2E] tracking-tight">
              Projection for <span className="text-[#0066FF]">{projection.normalizedDomain}</span>
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Industry Benchmark: {projection.industryLabel} · Onboarding in{' '}
              {projection.onboardingWindow}
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3.5">
              <div className="rounded-2xl bg-[#EEF6FF] border border-[#D7E9FF] p-4">
                <div className="text-xs text-slate-600">Projected Traffic Lift</div>
                <div className="mt-1 text-2xl font-extrabold text-[#0369A1] font-mono-nums">
                  +{projection.projectedTrafficLiftPct}%
                </div>
              </div>
              <div className="rounded-2xl bg-[#ECFDF5] border border-[#D1FAE5] p-4">
                <div className="text-xs text-slate-600">90-Day Pipeline Potential</div>
                <div className="mt-1 text-2xl font-extrabold text-[#047857] font-mono-nums">
                  {projection.projectedPipeline90Days}
                </div>
              </div>
              <div className="rounded-2xl bg-[#F4F0FF] border border-[#E6DCFF] p-4">
                <div className="text-xs text-slate-600">Lead Velocity</div>
                <div className="mt-1 text-2xl font-extrabold text-[#6D28D9] font-mono-nums">
                  {projection.projectedLeadMultiplier}
                </div>
              </div>
              <div className="rounded-2xl bg-[#FFF0F3] border border-[#FFD9E2] p-4">
                <div className="text-xs text-slate-600">Automation Savings</div>
                <div className="mt-1 text-2xl font-extrabold text-[#E11D48] font-mono-nums">
                  {projection.estimatedHoursSavedWeekly} hrs/wk
                </div>
              </div>
            </div>

            <div className="mt-5 rounded-2xl bg-slate-50 border border-slate-200/80 p-4">
              <div className="text-xs font-semibold text-[#090F2E]">
                Recommended Aiplicity Stack
              </div>
              <div className="mt-2 flex flex-wrap gap-2 text-xs text-slate-600">
                {projection.recommendedStack.map((item, idx) => (
                  <React.Fragment key={item}>
                    <span className="font-medium text-[#090F2E]">{item}</span>
                    {idx < projection.recommendedStack.length - 1 && (
                      <span aria-hidden="true" className="text-slate-300">
                        ·
                      </span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() =>
                  onProceedToOnboarding(
                    projection.normalizedDomain,
                    projection.recommendedStack.join(', ')
                  )
                }
                className="flex-1 inline-flex items-center justify-center gap-2 aiplicity-btn-primary text-white font-semibold text-sm px-5 py-3.5 rounded-xl transition-all cursor-pointer"
              >
                <span>Activate this growth plan</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-3.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
              >
                Close
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

interface LeadModalProps {
  isOpen: boolean;
  initialDomain?: string;
  initialService?: string;
  onClose: () => void;
}

export const LeadCaptureModal: React.FC<LeadModalProps> = ({
  isOpen,
  initialDomain = '',
  initialService = 'Full Growth Ecosystem',
  onClose,
}) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState(initialDomain);
  const [serviceFocus, setServiceFocus] = useState(initialService);
  const [errors, setErrors] = useState<LeadFormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setWebsite(initialDomain);
      setServiceFocus(initialService || 'Full Growth Ecosystem');
      setErrors({});
      setSubmitted(false);
    }
  }, [isOpen, initialDomain, initialService]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = validateLeadForm({
      fullName,
      email,
      website,
      serviceFocus,
    });
    if (!result.valid) {
      setErrors(result.errors);
      return;
    }
    setErrors({});
    setSubmitting(true);
    try {
      const res = await submitContactInquiry({
        fullName: fullName.trim(),
        email: email.trim(),
        companyOrWebsite: website.trim(),
        selectedService: serviceFocus,
        projectNotes: `Modal onboarding lead for ${website.trim()} (${serviceFocus})`,
        sourcePage: typeof window !== 'undefined' ? window.location.pathname : '/',
      });
      setSubmittedRef(res.referenceId);
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lead-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-md w-full p-6 sm:p-8 relative"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close onboarding modal"
              className="absolute top-5 right-5 w-9 h-9 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {!submitted ? (
              <>
                <div className="inline-flex items-center">
                  <img
                    src="/assets/aistudio/WhatsApp_Image_2026-11-21_at_11.44.12_AM_0b2cd4b2.jpeg"
                    alt="Aiplicity"
                    className="h-7 w-auto object-contain brightness-[1.06] contrast-[1.08] mix-blend-multiply"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <h3
                  id="lead-modal-title"
                  className="mt-4 text-2xl font-extrabold text-[#090F2E] tracking-tight"
                >
                  Start your 48h Aiplicity launch
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Tell us about your project and our engineers will prepare your live roadmap.
                </p>

                <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
                  <div>
                    <label htmlFor="lead-name" className="block text-xs font-semibold text-[#090F2E]">
                      Full Name
                    </label>
                    <input
                      id="lead-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Aarav Mehta"
                      className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-[#090F2E] focus:outline-none focus:ring-2 focus:ring-[#0066FF]"
                    />
                    {errors.fullName && (
                      <p role="alert" className="mt-1 text-xs text-rose-600">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="lead-email" className="block text-xs font-semibold text-[#090F2E]">
                      Work Email
                    </label>
                    <input
                      id="lead-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="aarav@company.io"
                      className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-[#090F2E] focus:outline-none focus:ring-2 focus:ring-[#0066FF]"
                    />
                    {errors.email && (
                      <p role="alert" className="mt-1 text-xs text-rose-600">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="lead-website" className="block text-xs font-semibold text-[#090F2E]">
                      Website or Brand Name
                    </label>
                    <div className="relative mt-1">
                      <Globe className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        id="lead-website"
                        type="text"
                        value={website}
                        onChange={(e) => setWebsite(e.target.value)}
                        placeholder="company.io"
                        className="w-full rounded-xl border border-slate-200 pl-9 pr-3.5 py-2.5 text-sm text-[#090F2E] focus:outline-none focus:ring-2 focus:ring-[#0066FF]"
                      />
                    </div>
                    {errors.website && (
                      <p role="alert" className="mt-1 text-xs text-rose-600">
                        {errors.website}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="lead-service" className="block text-xs font-semibold text-[#090F2E]">
                      Primary Goal
                    </label>
                    <select
                      id="lead-service"
                      value={serviceFocus}
                      onChange={(e) => setServiceFocus(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-[#090F2E] bg-white focus:outline-none focus:ring-2 focus:ring-[#0066FF]"
                    >
                      <option value="Full Growth Ecosystem">Full Growth Ecosystem</option>
                      <option value="Website Development">Website Development</option>
                      <option value="Mobile App Development">Mobile App Development (Android &amp; iOS)</option>
                      <option value="AI & Business Automation">AI &amp; WhatsApp Business Automation</option>
                      <option value="Digital Marketing">Digital Marketing (Google &amp; Meta Ads)</option>
                      <option value="SEO Services">SEO Services &amp; Automation</option>
                      <option value="Social Media Management & Content Creation">Social Media Management &amp; Reels</option>
                      <option value="Social Media Growth Services">Social Media &amp; YouTube Growth</option>
                      <option value="Business Consultation">Business &amp; Startup Consultation</option>
                      <option value="Brand Collaboration & Influencer Marketing">Brand Collaboration &amp; Influencers</option>
                      <option value="Custom Software & SaaS Solutions">Custom Software &amp; SaaS Solutions</option>
                      <option value="Aiplicity CRM / Assessment / EduVerb">Aiplicity Digital Products (CRM · EduVerb)</option>
                      {initialService &&
                        ![
                          'Full Growth Ecosystem',
                          'Website Development',
                          'Mobile App Development',
                          'AI & Business Automation',
                          'Digital Marketing',
                          'SEO Services',
                          'Social Media Management & Content Creation',
                          'Social Media Growth Services',
                          'Business Consultation',
                          'Brand Collaboration & Influencer Marketing',
                          'Custom Software & SaaS Solutions',
                          'Aiplicity CRM / Assessment / EduVerb',
                        ].includes(initialService) && (
                          <option value={initialService}>{initialService}</option>
                        )}
                    </select>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full inline-flex items-center justify-center gap-2 aiplicity-btn-primary text-white font-semibold text-sm px-5 py-3.5 rounded-xl transition-all cursor-pointer disabled:opacity-60"
                  >
                    <span>{submitting ? 'Submitting...' : 'Book my 48h onboarding'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              </>
            ) : (
              <div className="py-6 text-center space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                {submittedRef && (
                  <div className="inline-block font-mono text-[11px] font-bold text-[#0066FF] bg-[#EEF5FF] px-3 py-1 rounded-full">
                    Reference: {submittedRef}
                  </div>
                )}
                <h3 id="lead-modal-title" className="text-2xl font-extrabold text-[#090F2E]">
                  Roadmap request confirmed
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Thanks, <span className="font-semibold text-[#090F2E]">{fullName}</span>. Our
                  Aiplicity onboarding team has queued a custom growth &amp; engineering plan for{' '}
                  <span className="font-semibold text-[#090F2E]">{website}</span> and prepared next
                  steps for <span className="font-semibold text-[#090F2E]">{email}</span>.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
                  <a
                    href={buildMailtoInquiryUrl(
                      {
                        fullName,
                        email,
                        companyOrWebsite: website,
                        selectedService: serviceFocus,
                        projectNotes: `Modal onboarding lead for ${website} (${serviceFocus})`,
                      } as ContactSubmissionPayload,
                      submittedRef || 'AIPL-MODAL'
                    )}
                    className="inline-flex items-center justify-center bg-[#F4F7FF] border border-[#DCE5FA] hover:bg-white text-[#090F2E] text-xs font-bold px-4 py-2.5 rounded-xl"
                  >
                    Email Brief Directly →
                  </a>
                  <button
                    type="button"
                    onClick={onClose}
                    className="inline-flex items-center justify-center bg-[#090F2E] hover:bg-[#1E1E28] text-white text-xs sm:text-sm font-semibold px-6 py-2.5 rounded-xl transition-colors cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Copy, ExternalLink, Mail, Sparkles } from 'lucide-react';
import { DIGITAL_PRODUCTS, SERVICE_DIVISIONS } from '../data/aiplicityData';
import { ContactFormErrors, validateContactForm } from '../utils/growthEngine';
import {
  buildInquiryBriefText,
  buildMailtoInquiryUrl,
  ContactSubmissionPayload,
  ContactSubmissionResult,
  submitContactInquiry,
} from '../utils/contactSubmit';

interface ConsultationFormCardProps {
  defaultService?: string;
  sourcePage?: string;
  badgeText?: string;
  heading?: string;
  subheading?: string;
  onExploreServices?: () => void;
}

const TIMELINE_OPTIONS = [
  'As Soon As Possible (Priority)',
  'Launch Within 2 Weeks',
  '1 Month+ Growth Roadmap',
  'Exploring Architecture & Pricing',
];

export const ConsultationFormCard: React.FC<ConsultationFormCardProps> = ({
  defaultService,
  sourcePage,
  badgeText = 'Direct Consultation · Engineering & Growth Brief',
  heading = 'Request Your Custom Technology & Growth Plan',
  subheading = 'Share your scope below—we verify your brief immediately and follow up via email or WhatsApp.',
  onExploreServices,
}) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [companyOrWebsite, setCompanyOrWebsite] = useState('');
  const [selectedService, setSelectedService] = useState(
    defaultService || 'Website Development'
  );
  const [timeline, setTimeline] = useState(TIMELINE_OPTIONS[0]);
  const [projectNotes, setProjectNotes] = useState('');
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{
    payload: ContactSubmissionPayload;
    res: ContactSubmissionResult;
  } | null>(null);
  const [copiedBrief, setCopiedBrief] = useState(false);

  useEffect(() => {
    if (defaultService) {
      setSelectedService(defaultService);
    }
  }, [defaultService]);

  const serviceOptions = [
    ...SERVICE_DIVISIONS.map((d) => d.title),
    ...DIGITAL_PRODUCTS.map((p) => `${p.name} (Digital Product)`),
    'Complete Business Growth Bundle',
    'Industry Solutions & Custom Stack',
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateContactForm({
      fullName,
      email,
      phone,
      companyOrWebsite,
      selectedService,
      projectNotes,
    });

    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    const payload: ContactSubmissionPayload = {
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim() || undefined,
      companyOrWebsite: companyOrWebsite.trim() || undefined,
      selectedService,
      timeline,
      projectNotes: projectNotes.trim(),
      sourcePage: sourcePage || (typeof window !== 'undefined' ? window.location.pathname : '/contact'),
    };

    try {
      const submission = await submitContactInquiry(payload);
      setResult({ payload, res: submission });
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyBrief = () => {
    if (!result || typeof navigator === 'undefined' || !navigator.clipboard) return;
    navigator.clipboard
      .writeText(buildInquiryBriefText(result.payload, result.res.referenceId))
      .then(() => {
        setCopiedBrief(true);
        window.setTimeout(() => setCopiedBrief(false), 1800);
      })
      .catch(() => {});
  };

  return (
    <div className="rounded-[30px] p-[2px] bg-gradient-to-br from-[#0066FF] via-[#6D28D9] to-[#FF6B2C] shadow-[0_28px_70px_-24px_rgba(9,15,46,0.28)]">
      <div className="rounded-[28px] bg-white p-6 sm:p-8 lg:p-9">
        {!result ? (
          <>
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#0066FF] bg-[#EEF5FF] border border-[#DCE5FA] px-3.5 py-1.5 rounded-full">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{badgeText}</span>
            </div>

            <h2 className="mt-3 font-display text-2xl sm:text-[1.75rem] font-extrabold text-[#090F2E] tracking-tight leading-snug">
              {heading}
            </h2>
            <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
              {subheading}
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="consult-name" className="block text-xs font-bold text-[#090F2E]">
                    Full Name *
                  </label>
                  <input
                    id="consult-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Rohan Kulkarni"
                    className="mt-1.5 w-full bg-[#F9FBFF] rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-[#090F2E] focus:outline-none focus:bg-white focus:border-[#0066FF]"
                  />
                  {errors.fullName && (
                    <p role="alert" className="mt-1 text-xs text-rose-600">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="consult-email" className="block text-xs font-bold text-[#090F2E]">
                    Work Email *
                  </label>
                  <input
                    id="consult-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="rohan@company.io"
                    className="mt-1.5 w-full bg-[#F9FBFF] rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-[#090F2E] focus:outline-none focus:bg-white focus:border-[#0066FF]"
                  />
                  {errors.email && (
                    <p role="alert" className="mt-1 text-xs text-rose-600">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="consult-phone" className="block text-xs font-bold text-[#090F2E]">
                    Phone / WhatsApp (Optional)
                  </label>
                  <input
                    id="consult-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98..."
                    className="mt-1.5 w-full bg-[#F9FBFF] rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-[#090F2E] focus:outline-none focus:bg-white focus:border-[#0066FF]"
                  />
                  {errors.phone && (
                    <p role="alert" className="mt-1 text-xs text-rose-600">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="consult-company" className="block text-xs font-bold text-[#090F2E]">
                    Company or Website
                  </label>
                  <input
                    id="consult-company"
                    type="text"
                    value={companyOrWebsite}
                    onChange={(e) => setCompanyOrWebsite(e.target.value)}
                    placeholder="yourbrand.com"
                    className="mt-1.5 w-full bg-[#F9FBFF] rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-[#090F2E] focus:outline-none focus:bg-white focus:border-[#0066FF]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="consult-service" className="block text-xs font-bold text-[#090F2E]">
                    Service, Product or Solution *
                  </label>
                  <select
                    id="consult-service"
                    value={selectedService}
                    onChange={(e) => setSelectedService(e.target.value)}
                    className="mt-1.5 w-full bg-[#F9FBFF] rounded-xl border border-slate-200 px-3 py-2.5 text-sm text-[#090F2E] focus:outline-none focus:bg-white focus:border-[#0066FF]"
                  >
                    {serviceOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                    {!serviceOptions.includes(selectedService) && selectedService && (
                      <option value={selectedService}>{selectedService}</option>
                    )}
                  </select>
                  {errors.selectedService && (
                    <p role="alert" className="mt-1 text-xs text-rose-600">
                      {errors.selectedService}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="consult-timeline" className="block text-xs font-bold text-[#090F2E]">
                    Target Timeline
                  </label>
                  <select
                    id="consult-timeline"
                    value={timeline}
                    onChange={(e) => setTimeline(e.target.value)}
                    className="mt-1.5 w-full bg-[#F9FBFF] rounded-xl border border-slate-200 px-3 py-2.5 text-sm text-[#090F2E] focus:outline-none focus:bg-white focus:border-[#0066FF]"
                  >
                    {TIMELINE_OPTIONS.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="consult-notes" className="block text-xs font-bold text-[#090F2E]">
                  Project Goals &amp; Requirements *
                </label>
                <textarea
                  id="consult-notes"
                  rows={4}
                  value={projectNotes}
                  onChange={(e) => setProjectNotes(e.target.value)}
                  placeholder="Tell us what you want to build or scale—website, mobile app, WhatsApp AI, CRM, SEO, or custom SaaS..."
                  className="mt-1.5 w-full bg-[#F9FBFF] rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-[#090F2E] focus:outline-none focus:bg-white focus:border-[#0066FF]"
                />
                {errors.projectNotes && (
                  <p role="alert" className="mt-1 text-xs text-rose-600">
                    {errors.projectNotes}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full inline-flex items-center justify-center gap-2 aiplicity-btn-primary text-white font-bold text-sm sm:text-base px-6 py-3.5 rounded-xl transition-all cursor-pointer disabled:opacity-60"
              >
                <span>{submitting ? 'Submitting Inquiry...' : 'Submit Consultation Request'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </>
        ) : (
          <div className="py-6 text-center space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-9 h-9" />
            </div>

            <div>
              <span className="inline-block font-mono text-xs font-bold text-[#0066FF] bg-[#EEF5FF] px-3 py-1 rounded-full">
                Reference: {result.res.referenceId} ·{' '}
                {result.res.delivered
                  ? `Delivered via ${result.res.channels.join(', ')}`
                  : 'Verified Brief Ready'}
              </span>
              <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold text-[#090F2E]">
                Consultation request received
              </h2>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
              Thank you, <span className="font-bold text-[#090F2E]">{result.payload.fullName}</span>.
              Your <span className="font-bold text-[#090F2E]">{result.payload.selectedService}</span>{' '}
              brief ({result.payload.timeline}) is queued for <span className="font-bold">enquire@aiplicity.io</span>.
              {!result.res.delivered &&
                ' You can also open this brief in your email client or copy it below for instant handoff.'}
            </p>

            <div className="flex flex-wrap justify-center gap-2.5 pt-2">
              <a
                href={buildMailtoInquiryUrl(result.payload, result.res.referenceId)}
                className="inline-flex items-center gap-1.5 aiplicity-btn-primary text-white text-xs sm:text-sm font-bold px-4 py-2.5 rounded-xl"
              >
                <Mail className="w-4 h-4" />
                <span>Send Directly via Email</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <button
                type="button"
                onClick={handleCopyBrief}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#DCE5FA] bg-[#F8FAFF] text-xs sm:text-sm font-bold text-[#090F2E] cursor-pointer hover:bg-white"
              >
                <Copy className="w-4 h-4 text-[#0066FF]" />
                <span>{copiedBrief ? 'Brief Copied!' : 'Copy Brief Text'}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setResult(null);
                  setProjectNotes('');
                }}
                className="px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm font-semibold text-slate-700 cursor-pointer hover:bg-slate-50"
              >
                Send another inquiry
              </button>

              {onExploreServices && (
                <button
                  type="button"
                  onClick={onExploreServices}
                  className="px-4 py-2.5 rounded-xl bg-[#090F2E] text-white text-xs sm:text-sm font-semibold cursor-pointer"
                >
                  Explore all services
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};


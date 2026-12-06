import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { DIGITAL_PRODUCTS, SERVICE_DIVISIONS } from '../data/aiplicityData';
import { ContactFormErrors, validateContactForm } from '../utils/growthEngine';
import {
  buildMailtoInquiryUrl,
  ContactSubmissionPayload,
  submitContactInquiry,
} from '../utils/contactSubmit';

interface ServiceEnquiryFormProps {
  defaultServiceTitle: string;
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  onNavigate?: (path: string) => void;
}

const TIMELINE_OPTIONS = [
  'Immediate Priority',
  'This Month (2–4 weeks target)',
  'Planning Stage (Architecture & Budget Quote)',
];

export const ServiceEnquiryForm: React.FC<ServiceEnquiryFormProps> = ({
  defaultServiceTitle,
  eyebrow = 'Free Strategy Blueprint & Quote',
  heading,
  subheading,
  onNavigate,
}) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [companyOrWebsite, setCompanyOrWebsite] = useState('');
  const [selectedService, setSelectedService] = useState(defaultServiceTitle);
  const [timeline, setTimeline] = useState(TIMELINE_OPTIONS[0]);
  const [projectNotes, setProjectNotes] = useState('');
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState('');
  const [submittedPayload, setSubmittedPayload] = useState<ContactSubmissionPayload | null>(null);

  useEffect(() => {
    setSelectedService(defaultServiceTitle);
    setSubmittedRef('');
    setSubmittedPayload(null);
    setErrors({});
  }, [defaultServiceTitle]);

  const serviceOptions = [
    ...SERVICE_DIVISIONS.map((d) => d.title),
    ...DIGITAL_PRODUCTS.map((p) => `${p.name} (SaaS Product)`),
    'Complete Custom Web + AI + Growth Bundle',
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = validateContactForm({
      fullName,
      email,
      phone,
      companyOrWebsite,
      selectedService,
      projectNotes: `${timeline} | ${projectNotes}`.trim(),
    });

    if (!res.valid) {
      setErrors(res.errors);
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
      sourcePage: typeof window !== 'undefined' ? window.location.pathname : '/services',
    };
    try {
      const result = await submitContactInquiry(payload);
      setSubmittedPayload(payload);
      setSubmittedRef(result.referenceId);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="service-enquiry-form"
      aria-labelledby="service-enquiry-heading"
      className="mt-16 rounded-[32px] bg-gradient-to-br from-[#070B24] via-[#0E1744] to-[#1E164B] text-white border border-[#243478] p-6 sm:p-10 lg:p-12 shadow-[0_32px_80px_-24px_rgba(9,15,46,0.6)]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left Conversion Value Proposition */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-3 py-1 text-xs font-bold text-[#7DD3FC]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{eyebrow}</span>
            </span>
            <h2
              id="service-enquiry-heading"
              className="mt-4 font-display text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight text-white"
              style={{ textWrap: 'balance' }}
            >
              {heading || `Request your custom ${defaultServiceTitle} roadmap`}
            </h2>
            <p className="mt-3 text-sm text-blue-100/85 leading-relaxed">
              {subheading ||
                'Share your business goals below to get a tailored technical blueprint, realistic delivery schedule, and clear budget breakdown directly from our senior engineering team.'}
            </p>
          </div>

          <div className="space-y-3 pt-1">
            {[
              {
                Icon: Clock,
                title: 'Fast Response & Direct Review',
                sub: 'Direct engineering scope review — zero generic sales pitches.',
              },
              {
                Icon: ShieldCheck,
                title: '100% Code, Domain & Account Ownership',
                sub: 'No lock-in. Full Git codebase and cloud infrastructure transferred to you.',
              },
              {
                Icon: MapPin,
                title: 'Pune Headquarters · Global Delivery',
                sub: 'Lane No. 2, Karve Nagar, Pune, Maharashtra · India, Dubai & London.',
              },
            ].map((item) => {
              const Icon = item.Icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl bg-white/[0.06] border border-white/12 p-4 flex items-start gap-3"
                >
                  <div className="w-9 h-9 rounded-xl bg-[#0066FF]/20 border border-[#38BDF8]/30 text-[#7DD3FC] flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs sm:text-sm font-bold text-white">{item.title}</div>
                    <p className="mt-0.5 text-xs text-slate-300 leading-relaxed">{item.sub}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-1 flex items-center gap-2 text-xs text-blue-200">
            <Mail className="w-4 h-4 text-[#7DD3FC] shrink-0" />
            <span>Direct Desk: enquire@aiplicity.io · hello@aiplicity.io</span>
          </div>
        </div>

        {/* Right High-Converting Validated Lead Form */}
        <div className="lg:col-span-7">
          <div className="rounded-3xl bg-white text-[#090F2E] p-6 sm:p-8 shadow-2xl border border-white/80">
            {!submittedRef ? (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="svc-enq-name"
                      className="block text-xs font-bold text-[#090F2E]"
                    >
                      Full Name *
                    </label>
                    <input
                      id="svc-enq-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Rohan Kulkarni"
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#FAFAFC] px-3.5 py-2.5 text-sm text-[#090F2E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0066FF]"
                    />
                    {errors.fullName && (
                      <p role="alert" className="mt-1 text-xs font-medium text-rose-600">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="svc-enq-email"
                      className="block text-xs font-bold text-[#090F2E]"
                    >
                      Work Email *
                    </label>
                    <input
                      id="svc-enq-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="founder@yourcompany.com"
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#FAFAFC] px-3.5 py-2.5 text-sm text-[#090F2E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0066FF]"
                    />
                    {errors.email && (
                      <p role="alert" className="mt-1 text-xs font-medium text-rose-600">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="svc-enq-phone"
                      className="block text-xs font-bold text-[#090F2E]"
                    >
                      Phone / WhatsApp Number
                    </label>
                    <input
                      id="svc-enq-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#FAFAFC] px-3.5 py-2.5 text-sm text-[#090F2E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0066FF]"
                    />
                    {errors.phone && (
                      <p role="alert" className="mt-1 text-xs font-medium text-rose-600">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="svc-enq-company"
                      className="block text-xs font-bold text-[#090F2E]"
                    >
                      Business Name or Current Website
                    </label>
                    <input
                      id="svc-enq-company"
                      type="text"
                      value={companyOrWebsite}
                      onChange={(e) => setCompanyOrWebsite(e.target.value)}
                      placeholder="https://yourbrand.com"
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#FAFAFC] px-3.5 py-2.5 text-sm text-[#090F2E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0066FF]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="svc-enq-service"
                      className="block text-xs font-bold text-[#090F2E]"
                    >
                      Primary Service Needed *
                    </label>
                    <select
                      id="svc-enq-service"
                      value={selectedService}
                      onChange={(e) => setSelectedService(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#FAFAFC] px-3.5 py-2.5 text-sm text-[#090F2E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0066FF]"
                    >
                      {serviceOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="svc-enq-timeline"
                      className="block text-xs font-bold text-[#090F2E]"
                    >
                      Target Launch Timeline
                    </label>
                    <select
                      id="svc-enq-timeline"
                      value={timeline}
                      onChange={(e) => setTimeline(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#FAFAFC] px-3.5 py-2.5 text-sm text-[#090F2E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0066FF]"
                    >
                      {TIMELINE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="svc-enq-notes"
                    className="block text-xs font-bold text-[#090F2E]"
                  >
                    Project Requirements &amp; Goals
                  </label>
                  <textarea
                    id="svc-enq-notes"
                    rows={3}
                    value={projectNotes}
                    onChange={(e) => setProjectNotes(e.target.value)}
                    placeholder={`Tell us what you want to achieve with ${defaultServiceTitle} (features, city/market focus, integrations)...`}
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#FAFAFC] px-3.5 py-2.5 text-sm text-[#090F2E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0066FF]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full inline-flex items-center justify-center gap-2 aiplicity-btn-primary text-white text-sm sm:text-base font-bold px-6 py-4 rounded-xl cursor-pointer shadow-lg shadow-[#0066FF]/20 disabled:opacity-60"
                >
                  <span>
                    {submitting ? 'Submitting Enquiry...' : 'Get Free Audit & Custom Proposal'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <p className="text-[11px] text-center text-slate-500">
                  Zero spam. Your inquiry is routed directly to our Pune project architects (enquire@aiplicity.io).
                </p>
              </form>
            ) : (
              <div className="py-6 text-center space-y-4">
                <div className="w-14 h-14 mx-auto rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <span className="inline-block font-mono text-xs font-bold text-[#0066FF] bg-[#EEF5FF] px-3 py-1 rounded-full">
                  Reference: {submittedRef}
                </span>
                <h3 className="text-2xl font-extrabold text-[#090F2E]">
                  Enquiry Logged for {selectedService}
                </h3>
                <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                  Thank you, <strong className="text-[#090F2E]">{fullName}</strong>! Our senior
                  team will review your brief for{' '}
                  <strong className="text-[#090F2E]">{companyOrWebsite || 'your business'}</strong>{' '}
                  and reply to <strong className="text-[#0066FF]">{email}</strong>.
                </p>

                <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                  {submittedPayload && (
                    <a
                      href={buildMailtoInquiryUrl(submittedPayload, submittedRef)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#EEF5FF] border border-[#DCE5FA] text-[#0066FF] text-xs sm:text-sm font-bold px-4 py-2.5"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Email Brief Directly</span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedRef('');
                      setSubmittedPayload(null);
                      setProjectNotes('');
                    }}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#090F2E] text-white text-xs sm:text-sm font-bold px-4 py-2.5 cursor-pointer"
                  >
                    Send Another Enquiry
                  </button>
                  {onNavigate && (
                    <a
                      href="/clients"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('/clients');
                      }}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 text-[#090F2E] hover:bg-slate-50 text-xs sm:text-sm font-bold px-4 py-2.5"
                    >
                      <span>Explore 500+ Client Work</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};


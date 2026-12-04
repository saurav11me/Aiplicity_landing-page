import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Clock, Mail, MessageSquare, ShieldCheck } from 'lucide-react';
import { DIGITAL_PRODUCTS, SERVICE_DIVISIONS } from '../data/aiplicityData';
import { ContactFormErrors, validateContactForm } from '../utils/growthEngine';

interface ContactPageProps {
  prefillService?: string;
  onNavigate: (path: string) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ prefillService, onNavigate }) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [companyOrWebsite, setCompanyOrWebsite] = useState('');
  const [selectedService, setSelectedService] = useState(
    prefillService || 'Website Development'
  );
  const [projectNotes, setProjectNotes] = useState('');
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (prefillService) {
      setSelectedService(prefillService);
    }
  }, [prefillService]);

  const serviceOptions = [
    ...SERVICE_DIVISIONS.map((d) => d.title),
    ...DIGITAL_PRODUCTS.map((p) => `${p.name} (Digital Product)`),
    'Complete Business Growth Bundle',
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = validateContactForm({
      fullName,
      email,
      phone,
      companyOrWebsite,
      selectedService,
      projectNotes,
    });

    if (!res.valid) {
      setErrors(res.errors);
      return;
    }

    setErrors({});
    setSubmitted(true);
  };

  return (
    <div className="bg-white py-14 md:py-20">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Consultation Info */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-semibold text-[#0066FF]">
                Book Discovery &amp; Consultation
              </p>
              <h1
                className="mt-2 text-[clamp(2rem,3.6vw,3rem)] font-extrabold text-[#090F2E] tracking-tight leading-[1.08]"
                style={{ textWrap: 'balance' }}
              >
                Let&apos;s architect your digital growth stack
              </h1>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                Tell us which services or Aiplicity Digital Products you need—from custom websites
                and mobile apps to WhatsApp automation, SEO, and EduVerb integration.
              </p>
            </div>

            <div className="space-y-4 pt-2">
              <div className="rounded-2xl bg-[#FAFAFC] border border-slate-200 p-5 flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#EEF6FF] text-[#0284C7] flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-bold text-[#090F2E]">48–72 Hour Launch Blueprint</div>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Receive a structured architecture, timeline &amp; pricing roadmap after your
                    inquiry.
                  </p>
                </div>
              </div>

              <div className="rounded-2xl bg-[#FAFAFC] border border-slate-200 p-5 flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#ECFDF5] text-[#047857] flex items-center justify-center shrink-0">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-bold text-[#090F2E]">Direct WhatsApp &amp; Strategy Support</div>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Dedicated engineers and marketing leads collaborate directly on Slack or
                    WhatsApp.
                  </p>
                </div>
              </div>

              <div className="rounded-2xl bg-[#FAFAFC] border border-slate-200 p-5 flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#F4F0FF] text-[#6D28D9] flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-bold text-[#090F2E]">Full IP &amp; Account Ownership</div>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Every codebase, domain, CRM pipeline, and ad account stays 100% yours.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-2 flex items-center gap-2 text-xs text-slate-500">
              <Mail className="w-4 h-4 text-[#0066FF]" />
              <span>Direct desk: hello@aiplicity.io · aiplicity.io</span>
            </div>
          </div>

          {/* Right Column: Validated Consultation Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-[#FAFAFC] border border-slate-200 p-6 sm:p-9 shadow-sm">
              {!submitted ? (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-semibold text-[#090F2E]">
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Aarav Mehta"
                        className="mt-1.5 w-full bg-white rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-[#090F2E] focus:outline-none focus:ring-2 focus:ring-[#0066FF]"
                      />
                      {errors.fullName && (
                        <p role="alert" className="mt-1 text-xs text-rose-600">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-semibold text-[#090F2E]">
                        Work Email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="aarav@company.io"
                        className="mt-1.5 w-full bg-white rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-[#090F2E] focus:outline-none focus:ring-2 focus:ring-[#0066FF]"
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
                      <label htmlFor="contact-phone" className="block text-xs font-semibold text-[#090F2E]">
                        Phone / WhatsApp (Optional)
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="mt-1.5 w-full bg-white rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-[#090F2E] focus:outline-none focus:ring-2 focus:ring-[#0066FF]"
                      />
                      {errors.phone && (
                        <p role="alert" className="mt-1 text-xs text-rose-600">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-company" className="block text-xs font-semibold text-[#090F2E]">
                        Company or Website
                      </label>
                      <input
                        id="contact-company"
                        type="text"
                        value={companyOrWebsite}
                        onChange={(e) => setCompanyOrWebsite(e.target.value)}
                        placeholder="company.io"
                        className="mt-1.5 w-full bg-white rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-[#090F2E] focus:outline-none focus:ring-2 focus:ring-[#0066FF]"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-service" className="block text-xs font-semibold text-[#090F2E]">
                      Primary Service or Product *
                    </label>
                    <select
                      id="contact-service"
                      value={selectedService}
                      onChange={(e) => setSelectedService(e.target.value)}
                      className="mt-1.5 w-full bg-white rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-[#090F2E] focus:outline-none focus:ring-2 focus:ring-[#0066FF]"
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
                    <label htmlFor="contact-notes" className="block text-xs font-semibold text-[#090F2E]">
                      Project Goals &amp; Requirements *
                    </label>
                    <textarea
                      id="contact-notes"
                      rows={4}
                      value={projectNotes}
                      onChange={(e) => setProjectNotes(e.target.value)}
                      placeholder="Describe your target website, mobile app, WhatsApp automation, SEO, or Digital Product requirements..."
                      className="mt-1.5 w-full bg-white rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-[#090F2E] focus:outline-none focus:ring-2 focus:ring-[#0066FF]"
                    />
                    {errors.projectNotes && (
                      <p role="alert" className="mt-1 text-xs text-rose-600">
                        {errors.projectNotes}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 aiplicity-btn-primary text-white font-semibold text-sm sm:text-base px-6 py-3.5 rounded-xl transition-all cursor-pointer"
                  >
                    <span>Submit consultation request</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              ) : (
                <div className="py-10 text-center space-y-4">
                  <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-9 h-9" />
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#090F2E]">
                    Consultation request received
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 max-w-md mx-auto leading-relaxed">
                    Thank you, <span className="font-bold text-[#090F2E]">{fullName}</span>. Your{' '}
                    <span className="font-bold text-[#090F2E]">{selectedService}</span> brief has
                    been assigned to our architecture team. We will respond to{' '}
                    <span className="font-bold text-[#090F2E]">{email}</span> within 24 hours.
                  </p>
                  <div className="pt-2 flex flex-wrap justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setProjectNotes('');
                      }}
                      className="px-5 py-2.5 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm font-semibold text-[#090F2E] cursor-pointer"
                    >
                      Send another inquiry
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('/services')}
                      className="px-5 py-2.5 rounded-xl bg-[#090F2E] text-white text-xs sm:text-sm font-semibold cursor-pointer"
                    >
                      Explore all services
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

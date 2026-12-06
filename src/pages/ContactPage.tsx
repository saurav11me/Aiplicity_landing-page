import React from 'react';
import { Clock, Globe, Mail, MapPin, MessageSquare, ShieldCheck } from 'lucide-react';
import { ConsultationFormCard } from '../components/ConsultationFormCard';
import {
  GlossyRocketEngineIcon,
  GlossyShieldBadgeIcon,
  GlossyWhatsAppIcon,
} from '../components/Brand3DIcons';

interface ContactPageProps {
  prefillService?: string;
  onNavigate: (path: string) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ prefillService, onNavigate }) => {
  return (
    <div className="bg-white pb-20 overflow-x-clip">
      {/* Ambient Hero Header */}
      <section className="pt-10 sm:pt-14 pb-12 bg-[radial-gradient(circle_at_15%_12%,#EEF5FF_0%,#F6F1FF_45%,#FFF4EF_85%,#FFFFFF_100%)] border-b border-[#DCE5FA]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Official Channels & Guarantees */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#0066FF] bg-white border border-[#DCE5FA] px-3.5 py-1.5 rounded-full shadow-2xs">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span>Book Discovery &amp; Architecture Consultation</span>
              </div>

              <h1
                className="mt-4 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-extrabold text-[#090F2E] tracking-tight leading-[1.08]"
                style={{ textWrap: 'balance' }}
              >
                Let&apos;s architect your{' '}
                <span className="bg-gradient-to-r from-[#0066FF] via-[#6D28D9] to-[#FF6B2C] bg-clip-text text-transparent">
                  digital growth stack
                </span>
              </h1>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                Share the services or flagship Aiplicity SaaS products you want to launch—from
                custom web &amp; mobile engineering to AI/WhatsApp automation, CRM, Scrnr, SEO, YatraSathi,
                or EduVerb.
              </p>
            </div>

            <div className="space-y-3.5">
              <div className="rounded-2xl bg-white/95 border border-[#DCE5FA] p-4 sm:p-5 flex items-start gap-3.5 shadow-2xs">
                <GlossyRocketEngineIcon className="w-10 h-10 shrink-0" />
                <div>
                  <div className="text-sm font-extrabold text-[#090F2E] flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#0066FF]" />
                    <span>48–72 Hour Launch Blueprint</span>
                  </div>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    Receive a structured architecture, sprint plan &amp; transparent estimate after your inquiry.
                  </p>
                </div>
              </div>

              <div className="rounded-2xl bg-white/95 border border-[#CFEFE4] p-4 sm:p-5 flex items-start gap-3.5 shadow-2xs">
                <GlossyWhatsAppIcon className="w-10 h-10 shrink-0" />
                <div>
                  <div className="text-sm font-extrabold text-[#090F2E] flex items-center gap-1.5">
                    <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Direct Engineering &amp; Strategy Desk</span>
                  </div>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    Collaborate directly with Aiplicity engineers and growth leads with zero middlemen.
                  </p>
                </div>
              </div>

              <div className="rounded-2xl bg-white/95 border border-[#E6DCFF] p-4 sm:p-5 flex items-start gap-3.5 shadow-2xs">
                <GlossyShieldBadgeIcon className="w-10 h-10 shrink-0" />
                <div>
                  <div className="text-sm font-extrabold text-[#090F2E] flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#6D28D9]" />
                    <span>100% Source IP &amp; Account Ownership</span>
                  </div>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    Every codebase, domain, CRM pipeline, and ad account belongs strictly to your brand.
                  </p>
                </div>
              </div>
            </div>

            {/* Official Contact Box matching About & Products */}
            <div className="rounded-2xl bg-[#090F2E] text-white border border-[#223069] p-5 space-y-2.5 text-xs">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#38BDF8]">
                Official Aiplicity Desk · Founded 2022
              </div>
              <div className="flex items-start gap-2 text-slate-200">
                <MapPin className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                <span>Lane No. 2, Karve Nagar, Pune, Maharashtra</span>
              </div>
              <div className="flex items-center gap-2 text-slate-200">
                <Mail className="w-4 h-4 text-[#38BDF8] shrink-0" />
                <a href="mailto:enquire@aiplicity.io" className="hover:text-[#38BDF8] font-semibold">
                  enquire@aiplicity.io
                </a>
                <span aria-hidden="true">·</span>
                <a href="mailto:hello@aiplicity.io" className="hover:text-[#38BDF8]">
                  hello@aiplicity.io
                </a>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <Globe className="w-4 h-4 text-emerald-300 shrink-0" />
                <span>India · Dubai (UAE) · London (UK)</span>
              </div>
            </div>
          </div>

          {/* Right Column: Upgraded Interactive Consultation Form */}
          <div className="lg:col-span-7">
            <ConsultationFormCard
              defaultService={prefillService}
              sourcePage="/contact"
              onExploreServices={() => onNavigate('/services')}
            />
          </div>
        </div>
      </section>
    </div>
  );
};

import React, { useState } from 'react';
import { ArrowRight, Globe, MapPin } from 'lucide-react';
import { GlossyRocketEngineIcon } from './Brand3DIcons';

interface FooterProps {
  onNavigate: (path: string) => void;
  onOpenLeadModal: (prefillService?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenLeadModal }) => {
  const [language, setLanguage] = useState('English');

  const go = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="bg-gradient-to-b from-[#F8FAFF] via-[#F8FAFF] to-white border-t border-[#E4ECFA] pt-16 pb-0 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Top Multi-Column Directory */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-12 gap-8 pb-10">
          {/* Midnight Sapphire Studio Launch Card */}
          <div className="col-span-2 lg:col-span-4 relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#090F2E] via-[#131F5A] to-[#231955] text-white border border-[#243478] p-6 shadow-[0_24px_56px_-22px_rgba(9,15,46,0.5)] flex flex-col justify-between">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-14 -right-14 w-44 h-44 rounded-full bg-gradient-to-br from-[#007BFF]/40 via-[#6D28D9]/35 to-[#FF6B2C]/30 blur-3xl"
            />
            <div className="relative z-10">
              <div className="flex items-center gap-3">
                <GlossyRocketEngineIcon className="w-10 h-10 shrink-0 drop-shadow-md" />
                <div className="text-xs font-semibold text-blue-200">
                  10 Service Divisions · 4 Flagship Products
                </div>
              </div>
              <h3 className="mt-4 font-display text-2xl font-extrabold tracking-tight">
                Get started for free
              </h3>
              <p className="mt-1.5 text-sm text-slate-300 leading-relaxed">
                Flexible kickoff &amp; onboarding. Full website, app, automation &amp; marketing ownership.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenLeadModal('Complete Business Growth Bundle')}
              className="relative z-10 mt-6 inline-flex items-center justify-center gap-2 aiplicity-btn-primary text-white font-semibold text-sm px-5 py-3 rounded-xl transition-all cursor-pointer"
            >
              <span>Launch your roadmap</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="lg:col-span-2 space-y-3 text-sm pt-1">
            <div className="font-display font-extrabold text-[#090F2E]">Services</div>
            <ul className="space-y-2.5 text-slate-600">
              <li>
                <a
                  href="/services/website-development"
                  onClick={(e) => go(e, '/services/website-development')}
                  className="hover:text-[#0066FF] transition-colors"
                >
                  Website Development
                </a>
              </li>
              <li>
                <a
                  href="/services/mobile-app-development"
                  onClick={(e) => go(e, '/services/mobile-app-development')}
                  className="hover:text-[#0066FF] transition-colors"
                >
                  Mobile Apps
                </a>
              </li>
              <li>
                <a
                  href="/services/ai-business-automation"
                  onClick={(e) => go(e, '/services/ai-business-automation')}
                  className="hover:text-[#0066FF] transition-colors"
                >
                  AI &amp; WhatsApp Bot
                </a>
              </li>
              <li>
                <a
                  href="/services/digital-marketing"
                  onClick={(e) => go(e, '/services/digital-marketing')}
                  className="hover:text-[#0066FF] transition-colors"
                >
                  Digital Marketing
                </a>
              </li>
              <li>
                <a
                  href="/services"
                  onClick={(e) => go(e, '/services')}
                  className="font-semibold text-[#090F2E] hover:text-[#0066FF] transition-colors"
                >
                  All 10 Divisions
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3 text-sm pt-1">
            <div className="font-display font-extrabold text-[#090F2E]">Products &amp; Growth</div>
            <ul className="space-y-2.5 text-slate-600">
              <li>
                <a
                  href="/products/crm"
                  onClick={(e) => go(e, '/products/crm')}
                  className="hover:text-[#0066FF] transition-colors"
                >
                  Educational CRM
                </a>
              </li>
              <li>
                <a
                  href="/products/scrnr"
                  onClick={(e) => go(e, '/products/scrnr')}
                  className="hover:text-[#0066FF] transition-colors"
                >
                  Scrnr Assessments
                </a>
              </li>
              <li>
                <a
                  href="/products/seo-automation"
                  onClick={(e) => go(e, '/products/seo-automation')}
                  className="hover:text-[#0066FF] transition-colors"
                >
                  SEO Automation
                </a>
              </li>
              <li>
                <a
                  href="/products/travel"
                  onClick={(e) => go(e, '/products/travel')}
                  className="hover:text-[#0066FF] transition-colors"
                >
                  YatraSathi Travel &amp; SaaS
                </a>
              </li>
              <li>
                <a
                  href="/products/eduverb"
                  onClick={(e) => go(e, '/products/eduverb')}
                  className="hover:text-[#0066FF] transition-colors"
                >
                  EduVerb Coding for Kids
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3 text-sm pt-1">
            <div className="font-display font-extrabold text-[#090F2E]">Security &amp; Company</div>
            <p className="text-xs text-slate-500 leading-relaxed">
              Websites, mobile apps, AI automation, SEO, and EduVerb—powered by Aiplicity.
            </p>
            <div className="flex flex-col gap-1.5">
              <a
                href="/about"
                onClick={(e) => go(e, '/about')}
                className="text-xs font-bold text-[#090F2E] hover:text-[#0066FF] transition-colors"
              >
                About Us · Since 2022 →
              </a>
              <a
                href="/clients"
                onClick={(e) => go(e, '/clients')}
                className="text-xs font-bold text-[#0066FF] hover:text-[#5B3DF5] transition-colors"
              >
                Our Clients · 500+ Websites Delivered →
              </a>
            </div>
            <div className="flex items-start gap-2 rounded-xl bg-white border border-[#DCE5F8] px-3 py-2.5 text-xs font-medium text-[#090F2E] shadow-xs">
              <MapPin className="w-3.5 h-3.5 text-[#0066FF] shrink-0 mt-0.5" />
              <span>Lane No. 2, Karve Nagar, Pune, Maharashtra</span>
            </div>
            <div className="pt-1 flex flex-wrap items-center gap-2.5">
              <label htmlFor="footer-lang" className="sr-only">
                Select language
              </label>
              <div className="inline-flex items-center gap-2 bg-white border border-[#DCE5F8] rounded-xl px-3 py-2 shadow-sm">
                <Globe className="w-4 h-4 text-[#0066FF]" />
                <select
                  id="footer-lang"
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="text-xs font-semibold text-[#090F2E] bg-transparent focus:outline-none cursor-pointer"
                >
                  <option value="English">English</option>
                  <option value="Hindi / Hinglish">English (IN)</option>
                  <option value="Español">Español</option>
                  <option value="Deutsch">Deutsch</option>
                </select>
              </div>
              <div className="inline-flex items-center gap-1.5 bg-white border border-[#DCE5F8] rounded-xl px-3 py-2 shadow-sm text-xs font-medium text-slate-600">
                <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                <span>All Systems Operational</span>
              </div>
            </div>
            <div className="text-xs text-slate-500 pt-1">
              © 2026 Aiplicity (aiplicity.io). All rights reserved.
            </div>
          </div>
        </div>
      </div>

      {/* Monumental Edge-to-Edge Half-Cut Aiplicity Wordmark Flush at Page Bottom */}
      <div className="w-full max-w-[1480px] mx-auto px-2 sm:px-6 pt-2 sm:pt-4 overflow-hidden">
        <div className="mix-blend-multiply">
          <img
            src="/assets/aistudio/WhatsApp_Image_2026-11-21_at_11.44.12_AM_0b2cd4b2.jpeg"
            alt="Aiplicity"
            className="w-[108%] max-w-none -ml-[4%] h-auto block select-none brightness-[1.06] contrast-[1.08] -mb-[14%]"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>
    </footer>
  );
};

import React from 'react';
import { ArrowRight, Briefcase, CheckCircle2, Handshake, TrendingUp } from 'lucide-react';
import { IndustryShowcaseSection } from '../components/IndustryShowcaseSection';
import { SERVICE_DIVISIONS } from '../data/aiplicityData';
import { buildContactPath, buildServicePath } from '../utils/router';

interface SolutionsPageProps {
  onNavigate: (path: string) => void;
  onOpenLeadModal: (prefillService?: string) => void;
}

export const SolutionsPage: React.FC<SolutionsPageProps> = ({
  onNavigate,
  onOpenLeadModal,
}) => {
  const consultationDivision = SERVICE_DIVISIONS.find((d) => d.id === 'business-consultation');
  const collabDivision = SERVICE_DIVISIONS.find((d) => d.id === 'brand-collaboration-influencer');

  return (
    <div className="bg-white pb-16">
      <section className="pt-12 pb-12 bg-[#FAFAFC] border-b border-slate-200/80">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 text-center">
          <p className="text-xs font-semibold text-[#6D28D9]">
            Industry Transformations · Business Consultation · Brand Partnerships
          </p>
          <h1
            className="mt-2 text-[clamp(2.1rem,4vw,3.4rem)] font-extrabold text-[#090F2E] tracking-tight leading-[1.08] max-w-3xl mx-auto"
            style={{ textWrap: 'balance' }}
          >
            Built for startups, high-growth brands &amp; enterprises
          </h1>
          <p className="mt-3 text-base text-slate-600 max-w-2xl mx-auto">
            See real Before &amp; After transformations across 8 industries, plus dedicated
            Business Consultation and Brand Collaboration engines.
          </p>
        </div>
      </section>

      {/* Reuse Interactive 8-Industry Showcase */}
      <IndustryShowcaseSection onOpenLeadModal={onOpenLeadModal} />

      {/* Consultation & Brand Collaborations Split */}
      <section className="py-16 max-w-[1160px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {consultationDivision && (
            <div className="rounded-3xl bg-[#EEF2FF] border border-[#C7D2FE] p-7 sm:p-9 flex flex-col justify-between">
              <div>
                <div className="w-11 h-11 rounded-2xl bg-[#4338CA] text-white flex items-center justify-center">
                  <Briefcase className="w-5 h-5" />
                </div>
                <h2 className="mt-5 text-2xl font-extrabold text-[#090F2E] tracking-tight">
                  {consultationDivision.title}
                </h2>
                <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
                  {consultationDivision.summary}
                </p>

                <ul className="mt-5 space-y-2.5">
                  {consultationDivision.deliverables.map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-sm text-[#090F2E]">
                      <CheckCircle2 className="w-4 h-4 text-[#4338CA] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate(buildServicePath(consultationDivision.slug))}
                  className="inline-flex items-center gap-2 bg-[#090F2E] text-white text-sm font-semibold px-5 py-3 rounded-xl cursor-pointer"
                >
                  <span>Explore Consultation</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate(buildContactPath(consultationDivision.title))}
                  className="inline-flex items-center gap-2 bg-white text-[#090F2E] border border-slate-200 text-sm font-semibold px-5 py-3 rounded-xl cursor-pointer"
                >
                  <span>Book Strategy Call</span>
                </button>
              </div>
            </div>
          )}

          {collabDivision && (
            <div className="rounded-3xl bg-[#ECFDF5] border border-[#D1FAE5] p-7 sm:p-9 flex flex-col justify-between">
              <div>
                <div className="w-11 h-11 rounded-2xl bg-[#047857] text-white flex items-center justify-center">
                  <Handshake className="w-5 h-5" />
                </div>
                <h2 className="mt-5 text-2xl font-extrabold text-[#090F2E] tracking-tight">
                  {collabDivision.title}
                </h2>
                <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
                  {collabDivision.summary}
                </p>

                <ul className="mt-5 space-y-2.5">
                  {collabDivision.deliverables.map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-sm text-[#090F2E]">
                      <CheckCircle2 className="w-4 h-4 text-[#047857] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate(buildServicePath(collabDivision.slug))}
                  className="inline-flex items-center gap-2 bg-[#090F2E] text-white text-sm font-semibold px-5 py-3 rounded-xl cursor-pointer"
                >
                  <span>Explore Collaborations</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenLeadModal(collabDivision.title)}
                  className="inline-flex items-center gap-2 bg-white text-[#090F2E] border border-slate-200 text-sm font-semibold px-5 py-3 rounded-xl cursor-pointer"
                >
                  <span>Launch Creator Campaign</span>
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="mt-10 rounded-3xl bg-[#090F2E] text-white p-7 sm:p-9 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex items-start sm:items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#0066FF] to-[#6D28D9] flex items-center justify-center shrink-0">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-extrabold">Need a custom technology + growth plan?</h3>
              <p className="text-sm text-slate-300 mt-0.5">
                Get a tailored 90-day engineering, automation &amp; marketing roadmap within 48 hours.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/contact')}
            className="aiplicity-btn-primary inline-flex items-center gap-2 text-sm font-semibold px-6 py-3.5 rounded-xl shrink-0 cursor-pointer whitespace-nowrap"
          >
            <span>Book Discovery Session</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
};

import React, { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { ReviewsAndPricingSection } from '../components/ReviewsAndPricingSection';

interface PricingPageProps {
  onNavigate: (path: string) => void;
  onOpenLeadModal: (prefillService?: string) => void;
}

const FAQS = [
  {
    q: 'Can we bundle Website Development, Mobile Apps, and WhatsApp Automation together?',
    a: 'Yes. Growth Ecosystem and Enterprise Custom plans are designed to combine full-stack web or app engineering with CRM pipelines, WhatsApp Business automation, SEO, and paid ads under one transparent retainer.',
  },
  {
    q: 'How does Aiplicity onboarding and delivery work?',
    a: 'We start with a discovery consultation matched to your schedule, map the exact workflows or deliverables you need, and roll out automation setups, websites, or custom software in transparent agile milestones.',
  },
  {
    q: 'Do we get full source code and data ownership?',
    a: 'Yes, 100%. Every custom website, mobile app, and SaaS module built for your company belongs strictly to you with full repository, CRM export, and ad account ownership.',
  },
  {
    q: 'Are EduVerb Learning and the Assessment Platform available separately?',
    a: 'Yes. Organizations, training institutes, and hiring teams can license Aiplicity CRM, Assessment Platform, SEO Automation, or EduVerb Learning standalone or bundled inside an Enterprise workspace.',
  },
];

export const PricingPage: React.FC<PricingPageProps> = ({
  onNavigate,
  onOpenLeadModal,
}) => {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  return (
    <div className="bg-white pb-16">
      <ReviewsAndPricingSection onOpenLeadModal={onOpenLeadModal} />

      <section className="py-12 max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#090F2E] tracking-tight">
            Frequently asked engagement questions
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Clear terms, flexible scheduling, and zero agency lock-in.
          </p>
        </div>

        <div className="space-y-3">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaqIdx === idx;
            return (
              <div
                key={faq.q}
                className="rounded-2xl border border-[#E2E8F8] bg-[#F7F9FF] overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-[#090F2E] cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-500 transition-transform shrink-0 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm text-slate-600 leading-relaxed">{faq.a}</div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={() => onNavigate('/contact')}
            className="inline-flex items-center gap-2 bg-[#090F2E] hover:bg-[#1E1E28] text-white text-sm font-semibold px-6 py-3.5 rounded-xl cursor-pointer"
          >
            <span>Request a custom scope quote</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
};

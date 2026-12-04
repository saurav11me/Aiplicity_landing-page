import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { CLIENT_REVIEWS } from '../data/aiplicityData';
import {
  GlossyLayersStackIcon,
  GlossyStarMedalIcon,
} from './Brand3DIcons';
import { IndianFounderAvatar } from './IndianAvatars';

interface ReviewsAndPricingSectionProps {
  onOpenLeadModal: (prefillService?: string) => void;
}

const MARQUEE_ROW_1 = [
  'Website Development',
  'Android & iOS Apps',
  'AI & WhatsApp Automation',
  'Google & Meta Ads',
  'SEO & Local Ranking',
  'Reels & Social Growth',
];

const MARQUEE_ROW_2 = [
  'Custom Software & SaaS',
  'Aiplicity CRM',
  'Assessment Platform',
  'EduVerb Learning',
  'Brand Collaborations',
  '100% Source Code Ownership',
];

const REVIEW_STAGE_ACCENTS = [
  'border-[#DCE5FF] bg-[radial-gradient(circle_at_14%_12%,#EFF6FF_0%,#F5F0FF_58%,#FFFFFF_100%)]',
  'border-[#CFEFE4] bg-[radial-gradient(circle_at_14%_12%,#ECFDF5_0%,#EEF7FF_58%,#FFFFFF_100%)]',
  'border-[#F4DCF0] bg-[radial-gradient(circle_at_14%_12%,#FFF1F5_0%,#F4EEFF_58%,#FFFFFF_100%)]',
];

export const ReviewsAndPricingSection: React.FC<ReviewsAndPricingSectionProps> = ({
  onOpenLeadModal,
}) => {
  const [showAllReviews, setShowAllReviews] = useState(false);

  return (
    <>
      {/* Reviews Section with Bespoke Indian Founder Avatars */}
      <section
        id="reviews"
        className="py-20 md:py-26 bg-[#F8FAFF] border-t border-[#E4ECFA] overflow-x-clip"
      >
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5">
            <div>
              <div className="inline-flex items-center gap-2.5 text-sm font-bold text-[#090F2E]">
                <GlossyStarMedalIcon className="w-8 h-8 shrink-0 drop-shadow-sm" />
                <span className="font-mono-nums">4.98 / 5</span>
                <span className="text-slate-500 font-medium">from Indian &amp; global founders</span>
              </div>
              <h2 className="mt-2.5 font-display text-[clamp(1.9rem,3.5vw,2.85rem)] font-extrabold tracking-tight text-[#090F2E] leading-[1.08]">
                Founders shipping &amp; scaling with{' '}
                <span className="aiplicity-gradient-text">Aiplicity</span>
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setShowAllReviews((prev) => !prev)}
              className="inline-flex items-center gap-2 bg-[#090F2E] hover:bg-[#16225C] text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-xl shadow-[0_10px_24px_-10px_rgba(9,15,46,0.45)] transition-colors self-start sm:self-auto cursor-pointer whitespace-nowrap"
            >
              <span>{showAllReviews ? 'Show featured reviews' : 'Read all Aiplicity reviews'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {CLIENT_REVIEWS.map((review, idx) => (
              <motion.article
                key={review.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className={`rounded-[28px] border ${
                  REVIEW_STAGE_ACCENTS[idx % REVIEW_STAGE_ACCENTS.length]
                } p-5 sm:p-6 shadow-[0_18px_46px_-22px_rgba(9,15,46,0.14)] flex flex-col justify-between`}
              >
                <div className="rounded-2xl bg-white/95 backdrop-blur-sm border border-white p-5 shadow-[0_12px_28px_-14px_rgba(9,15,46,0.12)] flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs pb-3 border-b border-slate-100">
                      <span className="font-bold text-[#047857]">{review.outcome}</span>
                      <span className="font-mono-nums font-extrabold text-[#090F2E] shrink-0">
                        ★ {review.rating}
                      </span>
                    </div>
                    <p className="mt-4 text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                      &ldquo;{review.quote}&rdquo;
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-2xl overflow-hidden border border-[#DCE5F8] shadow-sm shrink-0 bg-[#F4F7FF]">
                      <IndianFounderAvatar
                        avatarId={review.avatarId}
                        name={review.name}
                        className="w-full h-full"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-[#090F2E] truncate">{review.name}</div>
                      <div className="text-xs text-slate-500 truncate">
                        {review.role} · {review.company}
                      </div>
                      <div className="text-[11px] font-medium text-[#5B3DF5] truncate mt-0.5">
                        {review.city}, India
                      </div>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          {showAllReviews && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              <article className="rounded-[26px] border border-[#DCE5FF] bg-white p-6 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="text-xs font-bold text-[#6D28D9]">
                    Patient Portal &amp; WhatsApp Intake · Healthcare
                  </div>
                  <p className="mt-3 text-sm text-slate-700 leading-relaxed">
                    &ldquo;Aiplicity engineered our multi-clinic appointment portal and automated
                    our patient intake on WhatsApp while ranking all our Pune clinics on local
                    Google Search.&rdquo;
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl overflow-hidden border border-[#DCE5F8] shrink-0">
                    <IndianFounderAvatar
                      avatarId="priya"
                      name="Dr. Priya Menon"
                      className="w-full h-full"
                    />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-[#090F2E]">Dr. Priya Menon</div>
                    <div className="text-xs text-slate-500">
                      Operations Director · Meridian Care · Pune
                    </div>
                  </div>
                </div>
              </article>

              <article className="rounded-[26px] border border-[#CFEFE4] bg-white p-6 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="text-xs font-bold text-[#0284C7]">
                    White-Label Web, Mobile &amp; CRM Systems · B2B Agency
                  </div>
                  <p className="mt-3 text-sm text-slate-700 leading-relaxed">
                    &ldquo;Partnering with Aiplicity gave our Gurugram agency a reliable in-house
                    web, Android/iOS, and AI automation team that ships production software on
                    schedule.&rdquo;
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl overflow-hidden border border-[#DCE5F8] shrink-0">
                    <IndianFounderAvatar
                      avatarId="siddharth"
                      name="Siddharth Verma"
                      className="w-full h-full"
                    />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-[#090F2E]">Siddharth Verma</div>
                    <div className="text-xs text-slate-500">
                      Founder · Northstar Digital · Gurugram
                    </div>
                  </div>
                </div>
              </article>
            </motion.div>
          )}
        </div>
      </section>

      {/* Dark Dual-Marquee Full-Service Aiplicity Agency Banner */}
      <section className="relative bg-[#070B24] text-white py-24 md:py-36 overflow-hidden">
        {/* Centered Luminous Studio Halo */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[680px] h-[300px] rounded-full bg-gradient-to-r from-[#0066FF]/20 via-[#6D28D9]/22 to-[#FF6B2C]/16 blur-3xl"
        />

        {/* Background Dual Infinite Marquee Rows (100% Aligned with Aiplicity's Actual Business) */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 flex flex-col justify-center gap-6 opacity-[0.11] font-display font-extrabold text-[clamp(2.5rem,5.5vw,4.5rem)] tracking-tight whitespace-nowrap"
        >
          <div className="flex w-max animate-marquee-left">
            {[...MARQUEE_ROW_1, ...MARQUEE_ROW_1].map((item, i) => (
              <span key={i} className="mx-6">
                {item} <span className="text-[#38BDF8]">·</span>
              </span>
            ))}
          </div>
          <div className="flex w-max animate-marquee-right">
            {[...MARQUEE_ROW_2, ...MARQUEE_ROW_2].map((item, i) => (
              <span key={i} className="mx-6">
                {item} <span className="text-[#7C3AED]">·</span>
              </span>
            ))}
          </div>
        </div>

        {/* Centered Foreground Agency Statement + Custom 3D Stack Emblem + CTA */}
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="inline-flex items-center justify-center mb-5">
            <GlossyLayersStackIcon className="w-16 h-16 drop-shadow-[0_16px_30px_rgba(91,61,245,0.48)]" />
          </div>
          <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#38BDF8] mb-3">
            10 Service Divisions · 4 Proprietary Digital Products
          </p>
          <h2
            className="font-display text-[clamp(2.1rem,4.6vw,3.85rem)] font-extrabold tracking-tight leading-[1.06]"
            style={{ textWrap: 'balance' }}
          >
            Websites, mobile apps, AI automation &amp; marketing—under one roof.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            From custom websites, Android &amp; iOS apps, and WhatsApp AI bots to SEO, Google
            &amp; Meta Ads, Reels, CRM, and EduVerb—our in-house team builds and manages your
            complete digital ecosystem.
          </p>
          <div className="mt-8">
            <button
              type="button"
              onClick={() => onOpenLeadModal('Custom Agency Consultation')}
              className="inline-flex items-center gap-2 aiplicity-btn-primary text-white font-semibold text-sm sm:text-base px-7 py-3.5 rounded-xl transition-all cursor-pointer"
            >
              <span>Discuss your project with our team</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </>
  );
};

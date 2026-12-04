import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Check } from 'lucide-react';
import { DIGITAL_PRODUCTS, DigitalProductItem } from '../data/aiplicityData';
import { buildProductDetailPath } from '../utils/router';
import {
  GlossyGlobeAdsIcon,
  GlossyGrowthOrbIcon,
  GlossySaaSModuleIcon,
  GlossySparkleGemIcon,
  GlossyWorkflowIcon,
} from './Brand3DIcons';

interface DigitalProductsSectionProps {
  onNavigate: (path: string) => void;
  onOpenLeadModal: (prefillService?: string) => void;
}

const PRODUCT_3D_ICONS: Record<DigitalProductItem['id'], React.FC<{ className?: string }>> = {
  crm: GlossyWorkflowIcon,
  assessment: GlossySaaSModuleIcon,
  'seo-automation': GlossyGrowthOrbIcon,
  travel: GlossyGlobeAdsIcon,
  eduverb: GlossySparkleGemIcon,
};

const PRODUCT_STAGE_BACKGROUNDS: Record<DigitalProductItem['id'], string> = {
  crm: 'border-[#DCE5FF] bg-[radial-gradient(circle_at_82%_14%,#E0EEFF_0%,#EFE9FF_54%,#FFF1F5_100%)]',
  assessment:
    'border-[#CFEFE4] bg-[radial-gradient(circle_at_82%_14%,#DCFCE7_0%,#E6F7FF_56%,#F2EEFF_100%)]',
  'seo-automation':
    'border-[#E5DCFA] bg-[radial-gradient(circle_at_82%_14%,#F3E8FF_0%,#E6F0FF_56%,#ECFDF5_100%)]',
  travel:
    'border-[#BAE6FD] bg-[radial-gradient(circle_at_82%_14%,#E0F2FE_0%,#EFF6FF_56%,#FFF7ED_100%)]',
  eduverb:
    'border-[#F6DDD6] bg-[radial-gradient(circle_at_82%_14%,#FFEAD5_0%,#FCE7F3_54%,#EEF2FF_100%)]',
};

export const DigitalProductsSection: React.FC<DigitalProductsSectionProps> = ({
  onNavigate,
  onOpenLeadModal,
}) => {
  const [selectedProductId, setSelectedProductId] = useState<DigitalProductItem['id']>('crm');
  const activeProduct =
    DIGITAL_PRODUCTS.find((p) => p.id === selectedProductId) || DIGITAL_PRODUCTS[0];
  const Active3DIcon = PRODUCT_3D_ICONS[activeProduct.id];
  const activeStageStyle =
    PRODUCT_STAGE_BACKGROUNDS[activeProduct.id] || PRODUCT_STAGE_BACKGROUNDS.crm;

  return (
    <section id="digital-products" className="py-20 md:py-28 bg-white overflow-x-clip">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#0066FF]">
              Aiplicity Digital Products · Proprietary SaaS Platforms
            </p>
            <h2
              className="mt-2 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-extrabold tracking-tight text-[#090F2E] leading-[1.08]"
              style={{ textWrap: 'balance' }}
            >
              Ready-to-deploy software products{' '}
              <span className="bg-gradient-to-r from-[#007BFF] via-[#6D28D9] to-[#FF6B2C] bg-clip-text text-transparent">
                built by Aiplicity
              </span>
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Launch Educational CRM, Scrnr, SEO Automation, Travel Super Website, and EduVerb in days.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('/products')}
            className="inline-flex items-center gap-2 border border-[#DCE5F8] bg-[#F8FAFF] hover:bg-[#090F2E] text-[#090F2E] hover:text-white text-sm font-semibold px-5 py-3 rounded-xl transition-colors self-start lg:self-auto shrink-0 whitespace-nowrap cursor-pointer"
          >
            <span>Open Digital Products Hub</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* 5-Product Selector Tabs with Custom Sculpted 3D Icons */}
        <div
          role="tablist"
          aria-label="Aiplicity digital products"
          className="mt-9 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5"
        >
          {DIGITAL_PRODUCTS.map((product) => {
            const Icon3D = PRODUCT_3D_ICONS[product.id];
            const isActive = product.id === activeProduct.id;
            return (
              <button
                key={product.id}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => setSelectedProductId(product.id)}
                className={`text-left rounded-[22px] border p-4 sm:p-5 transition-all duration-150 cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-br from-[#090F2E] via-[#131F5A] to-[#231955] text-white border-[#1E2E70] shadow-[0_18px_40px_-14px_rgba(9,15,46,0.45)]'
                    : 'bg-[#F8FAFF] text-[#090F2E] border-[#E2EAF8] hover:border-[#C5D5F5] hover:bg-white'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <Icon3D className="w-10 h-10 shrink-0 drop-shadow-[0_8px_14px_rgba(9,15,46,0.2)]" />
                  <span
                    className={`text-xs font-mono-nums font-bold ${
                      isActive ? 'text-[#38BDF8]' : 'text-slate-400'
                    }`}
                  >
                    {product.number}
                  </span>
                </div>
                <div className="mt-3.5 font-display text-base font-extrabold tracking-tight">
                  {product.name}
                </div>
                <div
                  className={`mt-0.5 text-xs ${isActive ? 'text-blue-200' : 'text-slate-500'}`}
                >
                  {product.badgeLabel}
                </div>
              </button>
            );
          })}
        </div>

        {/* Luminous Split Product Studio Spotlight */}
        <div
          className={`mt-6 rounded-[32px] border ${activeStageStyle} p-6 sm:p-8 lg:p-10 shadow-[0_24px_60px_-24px_rgba(9,15,46,0.14)] transition-colors duration-300`}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeProduct.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-stretch"
            >
              {/* Left Editorial Narrative & Capability Grid */}
              <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
                    <span className="font-bold text-[#090F2E]">{activeProduct.name}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeProduct.badgeLabel}</span>
                  </div>
                  <h3
                    className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-[#090F2E] tracking-tight leading-tight"
                    style={{ textWrap: 'balance' }}
                  >
                    {activeProduct.headline}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                    {activeProduct.description}
                  </p>

                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {activeProduct.highlights.map((item) => (
                      <div
                        key={item}
                        className="flex items-start gap-2.5 rounded-2xl bg-white/90 backdrop-blur-sm border border-white px-3.5 py-3 shadow-[0_8px_20px_-12px_rgba(9,15,46,0.12)]"
                      >
                        <span className="w-5 h-5 rounded-md bg-[#EEF4FF] text-[#0066FF] flex items-center justify-center mt-0.5 shrink-0">
                          <Check className="w-3 h-3 stroke-[3]" />
                        </span>
                        <span className="text-xs sm:text-sm font-semibold text-[#090F2E] leading-snug">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => onOpenLeadModal(`${activeProduct.name} Demo`)}
                    className="inline-flex items-center gap-2 aiplicity-btn-primary text-white text-sm font-semibold px-5 py-3 rounded-xl transition-all cursor-pointer whitespace-nowrap"
                  >
                    <span>Book {activeProduct.name} demo</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate(buildProductDetailPath(activeProduct.slug))}
                    className="inline-flex items-center gap-2 bg-white hover:bg-[#090F2E] text-[#090F2E] hover:text-white border border-white/90 text-sm font-semibold px-5 py-3 rounded-xl shadow-sm transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Open product page</span>
                  </button>
                </div>
              </div>

              {/* Right Floating Studio Console */}
              <div className="lg:col-span-5">
                <div className="h-full rounded-[26px] bg-white/95 backdrop-blur-sm border border-white p-5 sm:p-6 shadow-[0_20px_48px_-18px_rgba(9,15,46,0.16)] flex flex-col justify-between">
                  {/* Dark Sapphire Metric Banner */}
                  <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#090F2E] via-[#131F5A] to-[#261B68] p-4 sm:p-5 text-white">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-10 -right-10 w-32 h-32 rounded-full bg-gradient-to-br from-[#007BFF]/45 via-[#6D28D9]/35 to-[#FF6B2C]/35 blur-2xl"
                    />
                    <div className="relative flex items-center justify-between gap-4">
                      <Active3DIcon className="w-14 h-14 shrink-0 drop-shadow-[0_12px_20px_rgba(0,0,0,0.35)]" />
                      <div className="text-right">
                        <div className="text-2xl sm:text-3xl font-extrabold text-[#38BDF8] font-mono-nums leading-none">
                          {activeProduct.primaryMetric}
                        </div>
                        <div className="mt-1 text-xs font-medium text-blue-200">
                          {activeProduct.primaryMetricLabel}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 3 Crisp Numbered Module Cards */}
                  <div className="mt-4 space-y-2.5">
                    {activeProduct.modules.map((mod, idx) => (
                      <div
                        key={mod.title}
                        className="rounded-2xl bg-[#F8FAFF] border border-[#E7EEFA] p-3.5 flex items-start gap-3"
                      >
                        <span className="text-[11px] font-extrabold font-mono-nums text-[#0066FF] bg-[#E8F1FF] rounded-lg px-2 py-1 shrink-0">
                          0{idx + 1}
                        </span>
                        <div className="min-w-0">
                          <div className="text-sm font-bold text-[#090F2E]">{mod.title}</div>
                          <div className="mt-0.5 text-xs text-slate-600 leading-relaxed">
                            {mod.detail}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

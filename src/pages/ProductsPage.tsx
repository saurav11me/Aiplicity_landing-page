import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ClipboardCheck,
  Database,
  GraduationCap,
  Layers,
  Plane,
  Search,
  Sparkles,
} from 'lucide-react';
import { DIGITAL_PRODUCTS, DigitalProductItem } from '../data/aiplicityData';
import { buildContactPath, buildProductDetailPath } from '../utils/router';
import { CrmProductPage } from '../components/CrmProductPage';
import { CrmHeroDashboardVisual } from '../components/CrmDashboardPreview';
import { ScrnrProductPage } from '../components/ScrnrProductPage';
import { ScrnrHeroDashboardVisual } from '../components/ScrnrWorkspacePreview';
import { SeoProductPage } from '../components/SeoProductPage';
import { SeoHeroDashboardVisual } from '../components/SeoWorkspacePreview';
import { YatraProductPage } from '../components/YatraProductPage';
import { YatraHeroDualPreview } from '../components/YatraWorkspacePreview';
import { EduProductPage } from '../components/EduProductPage';
import { EduHeroClassroomVisual } from '../components/EduWorkspacePreview';
import {
  GlossyGlobeAdsIcon,
  GlossyGrowthOrbIcon,
  GlossySaaSModuleIcon,
  GlossySparkleGemIcon,
  GlossyWorkflowIcon,
} from '../components/Brand3DIcons';

interface ProductsPageProps {
  initialProductId?: string;
  selectedSlug?: string;
  onNavigate: (path: string) => void;
  onOpenLeadModal: (prefillService?: string) => void;
}

const PRODUCT_ICONS: Record<DigitalProductItem['id'], React.ComponentType<{ className?: string }>> = {
  crm: Database,
  assessment: ClipboardCheck,
  'seo-automation': Search,
  travel: Plane,
  eduverb: GraduationCap,
};

const PRODUCT_3D_ICONS: Record<DigitalProductItem['id'], React.FC<{ className?: string }>> = {
  crm: GlossyWorkflowIcon,
  assessment: GlossySaaSModuleIcon,
  'seo-automation': GlossyGrowthOrbIcon,
  travel: GlossyGlobeAdsIcon,
  eduverb: GlossySparkleGemIcon,
};

const PRODUCT_STAGE_SURFACES: Record<DigitalProductItem['id'], string> = {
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

const findProductByKey = (key?: string): DigitalProductItem | undefined => {
  if (!key) return undefined;
  return DIGITAL_PRODUCTS.find((p) => p.slug === key || p.id === key);
};

export const ProductsPage: React.FC<ProductsPageProps> = ({
  initialProductId,
  selectedSlug,
  onNavigate,
  onOpenLeadModal,
}) => {
  const initialMatch = findProductByKey(initialProductId);
  const [activeId, setActiveId] = useState<DigitalProductItem['id']>(
    initialMatch ? initialMatch.id : 'crm'
  );

  useEffect(() => {
    const matched = findProductByKey(initialProductId);
    if (matched) {
      setActiveId(matched.id);
    }
  }, [initialProductId]);

  const renderDeepDiveCard = (product: DigitalProductItem, showPageLink: boolean) => {
    const Icon = PRODUCT_ICONS[product.id];
    return (
      <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
              <span className="font-bold text-[#090F2E]">{product.name}</span>
              <span aria-hidden="true">·</span>
              <span>{product.badgeLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{product.deliveryWindow}</span>
            </div>
            <h2
              className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#090F2E] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              {product.headline}
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              {product.description}
            </p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {product.highlights.map((feat) => (
                <div
                  key={feat}
                  className="rounded-xl bg-[#FAFAFC] border border-slate-200/80 p-3.5 flex items-start gap-2.5 text-sm font-medium text-[#090F2E]"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-slate-500">Ideal for:</span>
              {product.idealFor.map((tag) => (
                <span
                  key={tag}
                  className="text-xs font-semibold text-[#090F2E] bg-[#F4F7FF] border border-[#DCE5FA] px-2.5 py-1 rounded-lg"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onOpenLeadModal(`${product.name} Deployment`)}
              className="inline-flex items-center gap-2 aiplicity-btn-primary text-white text-sm font-semibold px-6 py-3.5 rounded-xl transition-all cursor-pointer"
            >
              <span>Request {product.name} Access</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate(buildContactPath(product.name))}
              className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 text-[#090F2E] border border-slate-200 text-sm font-semibold px-5 py-3.5 rounded-xl transition-colors cursor-pointer"
            >
              <span>Talk to Product Architect</span>
            </button>
            {showPageLink && (
              <button
                type="button"
                onClick={() => onNavigate(buildProductDetailPath(product.slug))}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0066FF] hover:text-[#5B3DF5] px-2 py-2 cursor-pointer"
              >
                <span>Open product page</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        <div className="lg:col-span-5">
          {product.id === 'crm' && showPageLink ? (
            <div className="space-y-4">
              <CrmHeroDashboardVisual onExploreClick={() => onNavigate(buildProductDetailPath('crm'))} />
            </div>
          ) : product.id === 'assessment' && showPageLink ? (
            <div className="space-y-4">
              <ScrnrHeroDashboardVisual onExploreClick={() => onNavigate(buildProductDetailPath('scrnr'))} />
            </div>
          ) : product.id === 'seo-automation' && showPageLink ? (
            <div className="space-y-4">
              <SeoHeroDashboardVisual
                onExploreClick={() => onNavigate(buildProductDetailPath('seo-automation'))}
              />
            </div>
          ) : product.id === 'travel' && showPageLink ? (
            <div className="space-y-4">
              <YatraHeroDualPreview
                onExploreClick={() => onNavigate(buildProductDetailPath('travel'))}
              />
            </div>
          ) : product.id === 'eduverb' && showPageLink ? (
            <div className="space-y-4">
              <EduHeroClassroomVisual
                onExploreClick={() => onNavigate(buildProductDetailPath('eduverb'))}
              />
            </div>
          ) : (
            <div
              className={`h-full rounded-3xl ${product.panelBg} border border-black/5 p-6 sm:p-8 flex flex-col justify-between`}
            >
              <div className="flex items-center justify-between gap-4">
                <div
                  className="w-12 h-12 rounded-2xl text-white flex items-center justify-center shadow-md"
                  style={{ backgroundColor: product.accentColor }}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <div className="text-right">
                  <div className="text-2xl font-extrabold text-[#090F2E] font-mono-nums">
                    {product.primaryMetric}
                  </div>
                  <div className="text-xs text-slate-600">{product.primaryMetricLabel}</div>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                {product.modules.map((mod) => (
                  <div key={mod.title} className="bg-white rounded-2xl border border-black/5 p-4 shadow-sm">
                    <div className="text-sm font-bold text-[#090F2E]">{mod.title}</div>
                    <p className="mt-1 text-xs text-slate-600 leading-relaxed">{mod.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  if (selectedSlug === 'crm') {
    return <CrmProductPage onNavigate={onNavigate} onOpenLeadModal={onOpenLeadModal} />;
  }

  if (selectedSlug === 'scrnr' || selectedSlug === 'assessment') {
    return <ScrnrProductPage onNavigate={onNavigate} onOpenLeadModal={onOpenLeadModal} />;
  }

  if (selectedSlug === 'seo-automation' || selectedSlug === 'seo') {
    return <SeoProductPage onNavigate={onNavigate} onOpenLeadModal={onOpenLeadModal} />;
  }

  if (selectedSlug === 'travel' || selectedSlug === 'yatrasathi') {
    return <YatraProductPage onNavigate={onNavigate} onOpenLeadModal={onOpenLeadModal} />;
  }

  if (selectedSlug === 'eduverb') {
    return <EduProductPage onNavigate={onNavigate} onOpenLeadModal={onOpenLeadModal} />;
  }

  if (selectedSlug) {
    const product = findProductByKey(selectedSlug);
    if (!product) {
      return (
        <section className="py-20 bg-white">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
            <h1 className="text-3xl font-extrabold text-[#090F2E]">Product not found</h1>
            <p className="mt-2 text-slate-600">
              Explore all 5 Aiplicity software products below.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('/products')}
              className="mt-6 inline-flex items-center gap-2 bg-[#090F2E] text-white text-sm font-semibold px-5 py-3 rounded-xl cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to all products</span>
            </button>
          </div>
        </section>
      );
    }

    const otherProducts = DIGITAL_PRODUCTS.filter((p) => p.id !== product.id);
    const DetailIcon = PRODUCT_ICONS[product.id];

    return (
      <article className="bg-white pb-20">
        {/* Dedicated Product Page Hero */}
        <section className="pt-10 pb-14 bg-[radial-gradient(circle_at_15%_12%,#EEF5FF_0%,#F6F1FF_44%,#FFF5F0_84%,#FFFFFF_100%)] border-b border-[#DCE5FA]">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-medium text-slate-500">
              <button
                type="button"
                onClick={() => onNavigate('/')}
                className="hover:text-[#090F2E] cursor-pointer"
              >
                Home
              </button>
              <span aria-hidden="true">/</span>
              <button
                type="button"
                onClick={() => onNavigate('/products')}
                className="hover:text-[#090F2E] cursor-pointer"
              >
                Products
              </button>
              <span aria-hidden="true">/</span>
              <span className="text-[#090F2E] font-semibold">{product.name}</span>
            </nav>

            <div className="mt-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="max-w-3xl">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#0066FF]">
                  <span className="font-mono-nums">{product.number}</span>
                  <span aria-hidden="true">·</span>
                  <span>{product.badgeLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-slate-500">{product.deliveryWindow}</span>
                </div>
                <h1
                  className="mt-2.5 text-[clamp(2.1rem,4vw,3.4rem)] font-extrabold text-[#090F2E] tracking-tight leading-[1.08]"
                  style={{ textWrap: 'balance' }}
                >
                  {product.name}
                </h1>
                <p className="mt-3 text-lg font-medium text-slate-700">{product.headline}</p>
              </div>

              <div className="flex items-center gap-3 self-start lg:self-auto bg-white border border-slate-200 rounded-2xl px-4 py-3 shadow-sm shrink-0">
                <div
                  className="w-11 h-11 rounded-xl text-white flex items-center justify-center"
                  style={{ backgroundColor: product.accentColor }}
                >
                  <DetailIcon className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xl font-extrabold font-mono-nums text-[#090F2E]">
                    {product.primaryMetric}
                  </div>
                  <div className="text-xs text-slate-500">{product.primaryMetricLabel}</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Dedicated Product Deep Dive */}
        <section className="pt-12 max-w-[1200px] mx-auto px-4 sm:px-6">
          {renderDeepDiveCard(product, false)}

          {/* Explore Other Products */}
          <div className="mt-14">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-2xl font-extrabold text-[#090F2E] tracking-tight">
                Explore Other Aiplicity Products
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('/products')}
                className="text-sm font-bold text-[#0066FF] hover:text-[#5B3DF5] cursor-pointer"
              >
                View all 5 products →
              </button>
            </div>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {otherProducts.map((item) => {
                const ItemIcon = PRODUCT_ICONS[item.id];
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onNavigate(buildProductDetailPath(item.slug))}
                    className="text-left rounded-2xl border border-slate-200 bg-[#FAFAFC] hover:bg-white hover:border-[#C7DCFF] p-5 transition-all cursor-pointer group"
                  >
                    <div className="flex items-center justify-between">
                      <div
                        className="w-9 h-9 rounded-xl text-white flex items-center justify-center"
                        style={{ backgroundColor: item.accentColor }}
                      >
                        <ItemIcon className="w-4 h-4" />
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-slate-300 group-hover:text-[#0066FF]" />
                    </div>
                    <div className="mt-3 text-base font-extrabold text-[#090F2E] group-hover:text-[#0066FF]">
                      {item.name}
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">{item.badgeLabel}</div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      </article>
    );
  }

  const activeProduct = DIGITAL_PRODUCTS.find((p) => p.id === activeId) || DIGITAL_PRODUCTS[0];

  return (
    <div className="bg-white pb-20">
      <section className="pt-12 pb-14 bg-[radial-gradient(circle_at_15%_12%,#EEF5FF_0%,#F6F1FF_44%,#FFF5F0_84%,#FFFFFF_100%)] border-b border-[#DCE5FA]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold text-[#0066FF]">
              Aiplicity Proprietary Software Suite · 5 Flagship Products
            </p>
            <h1
              className="mt-2 text-[clamp(2.1rem,4vw,3.4rem)] font-extrabold text-[#090F2E] tracking-tight leading-[1.08]"
              style={{ textWrap: 'balance' }}
            >
              Aiplicity Digital Products
            </h1>
            <p className="mt-3 text-base sm:text-lg text-slate-600">
              Explore Educational CRM, Scrnr assessments, SEO Automation, Travel Super Website, and
              EduVerb coding for kids.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Aiplicity digital products selector"
            className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5"
          >
            {DIGITAL_PRODUCTS.map((product) => {
              const Icon3D = PRODUCT_3D_ICONS[product.id];
              const isSelected = product.id === activeId;
              return (
                <button
                  key={product.id}
                  role="tab"
                  aria-selected={isSelected}
                  type="button"
                  onClick={() => setActiveId(product.id)}
                  className={`text-left rounded-[22px] border p-4 sm:p-5 transition-all duration-150 cursor-pointer ${
                    isSelected
                      ? 'bg-gradient-to-br from-[#090F2E] via-[#131F5A] to-[#231955] text-white border-[#1E2E70] shadow-[0_18px_40px_-14px_rgba(9,15,46,0.45)]'
                      : 'bg-white/95 text-[#090F2E] border-[#E2EAF8] hover:border-[#0066FF]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <Icon3D className="w-10 h-10 shrink-0 drop-shadow-[0_8px_14px_rgba(9,15,46,0.2)]" />
                    <span
                      className={`text-xs font-mono-nums font-bold ${
                        isSelected ? 'text-[#38BDF8]' : 'text-slate-400'
                      }`}
                    >
                      {product.number}
                    </span>
                  </div>
                  <div className="mt-3.5 font-display text-base font-extrabold">{product.name}</div>
                  <div
                    className={`mt-0.5 text-xs ${isSelected ? 'text-blue-200' : 'text-slate-500'}`}
                  >
                    {product.badgeLabel}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Active Product Deep Dive */}
      <section className="pt-12 max-w-[1200px] mx-auto px-4 sm:px-6">
        {renderDeepDiveCard(activeProduct, true)}

        {/* All 5 Digital Products Overview Matrix */}
        <div className="mt-14">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#090F2E] tracking-tight">
            All 5 Aiplicity Platforms at a Glance
          </h2>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {DIGITAL_PRODUCTS.map((item, idx) => {
              const Icon3D = PRODUCT_3D_ICONS[item.id];
              const surface = PRODUCT_STAGE_SURFACES[item.id];
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                  className={`rounded-[28px] border ${surface} p-6 flex flex-col justify-between shadow-[0_18px_40px_-22px_rgba(9,15,46,0.16)]`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <Icon3D className="w-11 h-11 shrink-0 drop-shadow-sm" />
                        <div>
                          <div className="text-base font-extrabold text-[#090F2E]">{item.name}</div>
                          <div className="text-xs font-semibold text-slate-600">{item.badgeLabel}</div>
                        </div>
                      </div>
                      <span className="text-xs font-mono-nums font-bold px-2 py-0.5 rounded-md bg-white/80 text-[#090F2E]">
                        {item.number}
                      </span>
                    </div>
                    <p className="mt-4 text-sm font-bold text-[#090F2E] leading-snug">{item.headline}</p>
                    <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-black/10 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onNavigate(buildProductDetailPath(item.slug))}
                      className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#090F2E] hover:text-[#0066FF] cursor-pointer"
                    >
                      <Layers className="w-3.5 h-3.5" />
                      <span>Open product page</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenLeadModal(item.name)}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#0066FF] hover:underline cursor-pointer"
                    >
                      <span>Book live demo</span>
                      <Sparkles className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

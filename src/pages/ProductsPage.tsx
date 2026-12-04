import React, { useEffect, useState } from 'react';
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
        </div>
      </div>
    );
  };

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
        <section className="pt-10 pb-14 bg-[#FAFAFC] border-b border-slate-200/80">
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
      <section className="pt-12 pb-14 bg-[#FAFAFC] border-b border-slate-200/80">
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
            className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3"
          >
            {DIGITAL_PRODUCTS.map((product) => {
              const Icon = PRODUCT_ICONS[product.id];
              const isSelected = product.id === activeId;
              return (
                <button
                  key={product.id}
                  role="tab"
                  aria-selected={isSelected}
                  type="button"
                  onClick={() => setActiveId(product.id)}
                  className={`text-left rounded-2xl border p-4 transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#090F2E] text-white border-[#090F2E] shadow-md'
                      : 'bg-white text-[#090F2E] border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                        isSelected ? 'bg-white/15 text-white' : 'bg-slate-100 text-[#090F2E]'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-mono-nums font-bold opacity-70">
                      {product.number}
                    </span>
                  </div>
                  <div className="mt-3 text-base font-bold">{product.name}</div>
                  <div
                    className={`mt-0.5 text-xs ${isSelected ? 'text-slate-300' : 'text-slate-500'}`}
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
          <h2 className="text-2xl font-extrabold text-[#090F2E] tracking-tight">
            All 5 Aiplicity Platforms at a Glance
          </h2>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {DIGITAL_PRODUCTS.map((item) => {
              const ItemIcon = PRODUCT_ICONS[item.id];
              return (
                <div
                  key={item.id}
                  className="rounded-3xl border border-slate-200 bg-[#FAFAFC] p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-10 h-10 rounded-xl text-white flex items-center justify-center"
                          style={{ backgroundColor: item.accentColor }}
                        >
                          <ItemIcon className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="text-base font-extrabold text-[#090F2E]">{item.name}</div>
                          <div className="text-xs text-slate-500">{item.badgeLabel}</div>
                        </div>
                      </div>
                      <span className="text-xs font-mono-nums font-bold text-slate-400">
                        {item.number}
                      </span>
                    </div>
                    <p className="mt-3 text-sm font-semibold text-[#090F2E]">{item.headline}</p>
                    <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-200/80 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onNavigate(buildProductDetailPath(item.slug))}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#090F2E] hover:text-[#0066FF] cursor-pointer"
                    >
                      <Layers className="w-3.5 h-3.5" />
                      <span>Open product page</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenLeadModal(item.name)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#0066FF] hover:underline cursor-pointer"
                    >
                      <span>Book live demo</span>
                      <Sparkles className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

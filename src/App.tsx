/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { motion, useMotionValueEvent, useScroll } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { SmartWaySection } from './components/SmartWaySection';
import { KineticGuaranteeBand } from './components/KineticGuaranteeBand';
import { EcosystemBentoSection } from './components/EcosystemBentoSection';
import { ServicesCatalogSection } from './components/ServicesCatalogSection';
import { DigitalProductsSection } from './components/DigitalProductsSection';
import { IndustryShowcaseSection } from './components/IndustryShowcaseSection';
import { DarkDeviceRevealSection } from './components/DarkDeviceRevealSection';
import { ProcessScrollerSection } from './components/ProcessScrollerSection';
import { ReviewsAndPricingSection } from './components/ReviewsAndPricingSection';
import { Footer } from './components/Footer';
import { GrowthAuditModal, LeadCaptureModal } from './components/Modals';
import { ServicesDirectoryPage } from './pages/ServicesDirectoryPage';
import { ProductsPage } from './pages/ProductsPage';
import { ClientsPage } from './pages/ClientsPage';
import { AboutPage } from './pages/AboutPage';
import { SolutionsPage } from './pages/SolutionsPage';
import { ContactPage } from './pages/ContactPage';
import {
  calculateGrowthProjection,
  GrowthProjection,
  IndustryId,
} from './utils/growthEngine';
import { AppRoute, parseRoute } from './utils/router';
import { applyRouteSeo } from './utils/seo';

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() =>
    typeof window !== 'undefined'
      ? parseRoute(window.location.pathname, window.location.search)
      : { page: 'home' }
  );
  const [auditProjection, setAuditProjection] = useState<GrowthProjection | null>(null);
  const [leadModalOpen, setLeadModalOpen] = useState(false);
  const [leadPrefillDomain, setLeadPrefillDomain] = useState('');
  const [leadPrefillService, setLeadPrefillService] = useState('Full Growth Ecosystem');
  const [showFloatingCta, setShowFloatingCta] = useState(false);

  const { scrollYProgress, scrollY } = useScroll();

  useEffect(() => {
    applyRouteSeo(route);
  }, [route]);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(parseRoute(window.location.pathname, window.location.search));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const shouldShow = latest > 520;
    if (shouldShow !== showFloatingCta) {
      setShowFloatingCta(shouldShow);
    }
  });

  const handleNavigate = (targetPath: string) => {
    if (typeof window === 'undefined') return;
    const [pathnamePart, searchPart] = targetPath.split('?');
    const search = searchPart ? `?${searchPart}` : '';
    window.history.pushState({}, '', targetPath);
    setRoute(parseRoute(pathnamePart || '/', search));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenLeadModal = (prefillService?: string) => {
    setLeadPrefillDomain('');
    setLeadPrefillService(prefillService || 'Full Growth Ecosystem');
    setLeadModalOpen(true);
  };

  const handleRunGrowthAudit = (domain: string, industry: IndustryId) => {
    const result = calculateGrowthProjection(domain, industry);
    if (result) {
      setAuditProjection(result);
    }
  };

  const handleProceedFromAudit = (domain: string, stackSummary: string) => {
    setAuditProjection(null);
    setLeadPrefillDomain(domain);
    setLeadPrefillService(stackSummary);
    setLeadModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#090F2E]">
      {/* Subtle Top Scroll Progress Bar */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: scrollYProgress }}
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#007BFF] via-[#6D28D9] to-[#FF6B2C] origin-left z-50 pointer-events-none"
      />

      <Navbar
        currentRoute={route}
        onNavigate={handleNavigate}
        onOpenLeadModal={handleOpenLeadModal}
      />

      <main className="flex-1">
        {route.page === 'home' && (
          <>
            <HeroSection
              onOpenLeadModal={handleOpenLeadModal}
              onRunGrowthAudit={handleRunGrowthAudit}
            />

            <SmartWaySection onSelectPillar={handleOpenLeadModal} />

            <KineticGuaranteeBand />

            <EcosystemBentoSection onOpenLeadModal={handleOpenLeadModal} />

            <ServicesCatalogSection
              onNavigate={handleNavigate}
              onOpenLeadModal={handleOpenLeadModal}
            />

            <DigitalProductsSection
              onNavigate={handleNavigate}
              onOpenLeadModal={handleOpenLeadModal}
            />

            <IndustryShowcaseSection onOpenLeadModal={handleOpenLeadModal} />

            <DarkDeviceRevealSection onOpenLeadModal={handleOpenLeadModal} />

            <ProcessScrollerSection onOpenLeadModal={handleOpenLeadModal} />

            <ReviewsAndPricingSection onOpenLeadModal={handleOpenLeadModal} />
          </>
        )}

        {route.page === 'services' && (
          <ServicesDirectoryPage
            onNavigate={handleNavigate}
            onOpenLeadModal={handleOpenLeadModal}
          />
        )}

        {route.page === 'service-detail' && (
          <ServicesDirectoryPage
            selectedSlug={route.slug}
            onNavigate={handleNavigate}
            onOpenLeadModal={handleOpenLeadModal}
          />
        )}

        {route.page === 'products' && (
          <ProductsPage
            initialProductId={route.activeProductId}
            onNavigate={handleNavigate}
            onOpenLeadModal={handleOpenLeadModal}
          />
        )}

        {route.page === 'product-detail' && (
          <ProductsPage
            selectedSlug={route.slug}
            onNavigate={handleNavigate}
            onOpenLeadModal={handleOpenLeadModal}
          />
        )}

        {route.page === 'clients' && (
          <ClientsPage
            highlightSlug={route.highlightSlug}
            onNavigate={handleNavigate}
            onOpenLeadModal={handleOpenLeadModal}
          />
        )}

        {route.page === 'about' && (
          <AboutPage
            onNavigate={handleNavigate}
            onOpenLeadModal={handleOpenLeadModal}
          />
        )}

        {route.page === 'solutions' && (
          <SolutionsPage
            onNavigate={handleNavigate}
            onOpenLeadModal={handleOpenLeadModal}
          />
        )}

        {route.page === 'pricing' && (
          <ContactPage
            prefillService="Custom Project Quote"
            onNavigate={handleNavigate}
          />
        )}

        {route.page === 'contact' && (
          <ContactPage
            prefillService={route.prefillService}
            onNavigate={handleNavigate}
          />
        )}
      </main>

      <Footer onNavigate={handleNavigate} onOpenLeadModal={handleOpenLeadModal} />

      {/* Video-Matched Floating Bottom Action Bar on Landing Page */}
      {route.page === 'home' && (
        <motion.div
          initial={false}
          animate={{
            opacity: showFloatingCta ? 1 : 0,
            y: showFloatingCta ? 0 : 28,
            pointerEvents: showFloatingCta ? 'auto' : 'none',
          }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-4 left-1/2 -translate-x-1/2 z-30"
        >
          <button
            type="button"
            onClick={() => handleOpenLeadModal('Full Growth Ecosystem')}
            className="inline-flex items-center gap-3 bg-[#090F2E] hover:bg-[#141F56] text-white text-xs sm:text-sm font-semibold pl-4 pr-3 py-2.5 rounded-2xl shadow-2xl border border-[#24326B] cursor-pointer whitespace-nowrap"
          >
            <span className="text-slate-300 font-normal hidden sm:inline">500+ Businesses</span>
            <span className="inline-flex items-center gap-1.5 aiplicity-btn-primary text-white px-3 py-1 rounded-xl">
              <span>Get started for free</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </button>
        </motion.div>
      )}

      <GrowthAuditModal
        projection={auditProjection}
        onClose={() => setAuditProjection(null)}
        onProceedToOnboarding={handleProceedFromAudit}
      />

      <LeadCaptureModal
        isOpen={leadModalOpen}
        initialDomain={leadPrefillDomain}
        initialService={leadPrefillService}
        onClose={() => setLeadModalOpen(false)}
      />
    </div>
  );
}

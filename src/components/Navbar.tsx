import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  Bot,
  Briefcase,
  Building2,
  Check,
  ChevronDown,
  ClipboardCheck,
  Code2,
  Compass,
  Database,
  Globe,
  GraduationCap,
  Layers,
  Megaphone,
  Menu,
  Plane,
  QrCode,
  Search,
  Smartphone,
  Sparkles,
  Star,
  TrendingUp,
  Truck,
  Users,
  Video,
  X,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { AppRoute, buildClientPath, buildProductDetailPath, buildServicePath } from '../utils/router';
import {
  CLIENT_PORTFOLIO,
  DIGITAL_PRODUCTS,
  DigitalProductItem,
  SERVICE_DIVISIONS,
} from '../data/aiplicityData';
import {
  AiplicityScaleEmblemIcon,
  GlossyBotVisorIcon,
  GlossyCodeTerminalIcon,
  GlossyRocketEngineIcon,
} from './Brand3DIcons';
import { IndianAvatarId, IndianFounderAvatar } from './IndianAvatars';

interface NavbarProps {
  currentRoute: AppRoute;
  onNavigate: (path: string) => void;
  onOpenLeadModal: (prefillService?: string) => void;
}

const DIVISION_META: Record<
  string,
  {
    shortTitle: string;
    caption: string;
    badge?: string;
    icon: React.FC<{ className?: string }>;
  }
> = {
  'website-development': {
    shortTitle: 'Website Development',
    caption: 'Corporate sites, e-commerce, landing pages, UI/UX & more.',
    icon: Globe,
  },
  'mobile-app-development': {
    shortTitle: 'Mobile Apps',
    caption: 'Android, iOS, cross-platform & custom business apps.',
    icon: Smartphone,
  },
  'ai-business-automation': {
    shortTitle: 'AI & WhatsApp Bots',
    caption: 'WhatsApp automation, AI chatbots, CRM & workflow sync.',
    badge: 'NEW!',
    icon: Bot,
  },
  'digital-marketing': {
    shortTitle: 'Digital Marketing',
    caption: 'Google Ads, Meta Ads, performance funnels & lead gen.',
    icon: Megaphone,
  },
  'seo-services': {
    shortTitle: 'SEO Services',
    caption: 'Technical SEO, local rankings, audits & SEO automation.',
    badge: 'NEW!',
    icon: Search,
  },
  'social-media-management': {
    shortTitle: 'Social Media & Reels',
    caption: 'Instagram & Facebook creatives, Reels, Shorts & strategy.',
    icon: Video,
  },
  'social-media-growth': {
    shortTitle: 'Social Media Growth',
    caption: 'Targeted followers, Reels reach, YouTube views & watch time.',
    icon: TrendingUp,
  },
  'business-consultation': {
    shortTitle: 'Business Consultation',
    caption: 'Startup strategy, digital transformation & growth plans.',
    icon: Briefcase,
  },
  'brand-collaboration-influencer': {
    shortTitle: 'Brand & Creator Collabs',
    caption: 'Influencer partnerships, sponsored Reels & launch promos.',
    icon: Users,
  },
  'custom-software-saas': {
    shortTitle: 'Custom Software & SaaS',
    caption: 'Bespoke CRMs, admin dashboards & multi-tenant platforms.',
    badge: 'NEW!',
    icon: Code2,
  },
};

type MegaMenuKind = 'services' | 'products' | 'clients';

interface MegaMenuListItem {
  id: string;
  title: string;
  caption: string;
  badge?: string;
  href: string;
  icon: React.FC<{ className?: string }>;
}

const CLIENT_MENU_ICONS: Record<string, React.FC<{ className?: string }>> = {
  eduverb: GraduationCap,
  yeda: Building2,
  advanto: Sparkles,
  saitechflow: BarChart3,
  smartoqr: QrCode,
  beautify: Sparkles,
  yatrasathi: Compass,
  'enrc-packers': Truck,
};

const HAPPY_CLIENT_FACES: {
  id: IndianAvatarId;
  name: string;
  sizeClass: string;
  ringClass: string;
}[] = [
  { id: 'vikram', name: 'Vikramaditya Nair', sizeClass: 'w-10 h-10 z-0', ringClass: 'border-[#1A2B6D]' },
  { id: 'priya', name: 'Dr. Priya Menon', sizeClass: 'w-11 h-11 z-10', ringClass: 'border-[#1A2B6D]' },
  {
    id: 'ananya',
    name: 'Ananya Deshmukh',
    sizeClass: 'w-14 h-14 z-20 shadow-[0_12px_28px_rgba(56,189,248,0.38)]',
    ringClass: 'border-[#38BDF8]',
  },
  { id: 'rohan', name: 'Rohan Kulkarni', sizeClass: 'w-11 h-11 z-10', ringClass: 'border-[#1A2B6D]' },
  { id: 'siddharth', name: 'Siddharth Verma', sizeClass: 'w-10 h-10 z-0', ringClass: 'border-[#1A2B6D]' },
];

const PRODUCT_MENU_META: Record<
  DigitalProductItem['id'],
  {
    title: string;
    caption: string;
    badge?: string;
    icon: React.FC<{ className?: string }>;
  }
> = {
  crm: {
    title: 'CRM · Institute Platform',
    caption: 'Institute Management Platform: Admissions, Fees, LMS & Placements.',
    icon: Database,
  },
  assessment: {
    title: 'Scrnr · Assessment Platform',
    caption: '15 question formats, Coding (5 langs), SQL, AI Studio & TPO workspaces.',
    badge: 'NEW!',
    icon: ClipboardCheck,
  },
  'seo-automation': {
    title: 'SEO · AI SEO & Publishing',
    caption: 'Keyword research, 2-credit AI articles, WordPress/Headless sync & GSC insights.',
    badge: 'NEW!',
    icon: Search,
  },
  travel: {
    title: 'Travel · YatraSathi SaaS',
    caption: 'Traveller discovery + tourism SaaS for bookings, capacity, QR tickets & entry.',
    badge: 'NEW!',
    icon: Plane,
  },
  eduverb: {
    title: 'EduVerb · 1:1 Coding for Kids',
    caption: 'Live 1:1 classes across 13 programmes, 5 pathways & every-10-session PTMs.',
    badge: 'KIDS',
    icon: GraduationCap,
  },
};

export const Navbar: React.FC<NavbarProps> = ({
  currentRoute,
  onNavigate,
  onOpenLeadModal,
}) => {
  const [activeMenu, setActiveMenu] = useState<MegaMenuKind | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const servicesTriggerRef = useRef<HTMLDivElement>(null);
  const productsTriggerRef = useRef<HTMLDivElement>(null);
  const clientsTriggerRef = useRef<HTMLDivElement>(null);
  const megaMenuRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  const clearCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const openMenu = (menu: MegaMenuKind) => {
    clearCloseTimer();
    setActiveMenu(menu);
  };

  const scheduleCloseMenu = () => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setActiveMenu(null);
    }, 150);
  };

  useEffect(() => {
    return () => clearCloseTimer();
  }, []);

  useEffect(() => {
    if (!activeMenu) return;
    const handleOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        !servicesTriggerRef.current?.contains(target) &&
        !productsTriggerRef.current?.contains(target) &&
        !clientsTriggerRef.current?.contains(target) &&
        !megaMenuRef.current?.contains(target)
      ) {
        setActiveMenu(null);
      }
    };
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveMenu(null);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [activeMenu]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    clearCloseTimer();
    setActiveMenu(null);
    setMobileMenuOpen(false);
    onNavigate(path);
  };

  const isServicesActive =
    currentRoute.page === 'services' || currentRoute.page === 'service-detail';
  const isProductsActive =
    currentRoute.page === 'products' || currentRoute.page === 'product-detail';
  const isClientsActive = currentRoute.page === 'clients';

  const serviceMenuItems: MegaMenuListItem[] = SERVICE_DIVISIONS.map((division) => {
    const meta = DIVISION_META[division.id];
    return {
      id: division.id,
      title: meta?.shortTitle || division.title,
      caption: meta?.caption || division.summary,
      badge: meta?.badge,
      href: buildServicePath(division.slug),
      icon: meta?.icon || Globe,
    };
  });

  const productMenuItems: MegaMenuListItem[] = DIGITAL_PRODUCTS.map((product) => {
    const meta = PRODUCT_MENU_META[product.id];
    return {
      id: product.id,
      title: meta?.title || product.name,
      caption: meta?.caption || product.description,
      badge: meta?.badge,
      href: buildProductDetailPath(product.slug),
      icon: meta?.icon || Database,
    };
  });

  const featuredClientMenuItems: MegaMenuListItem[] = CLIENT_PORTFOLIO.filter(
    (client) => client.featuredInMenu
  )
    .slice(0, 7)
    .map((client) => ({
      id: client.id,
      title: client.name,
      caption: `${client.domainLabel} · ${client.industry}`,
      badge: client.liveUrl ? 'LIVE' : undefined,
      href: buildClientPath(client.slug),
      icon: CLIENT_MENU_ICONS[client.id] || Globe,
    }));

  const clientMenuItems: MegaMenuListItem[] = [
    ...featuredClientMenuItems,
    {
      id: 'clients-500-plus',
      title: '500+ Websites Delivered & More',
      caption: 'Full portfolio across EdTech, SaaS, B2B, D2C & healthcare.',
      badge: '500+',
      href: '/clients',
      icon: Layers,
    },
  ];

  const currentItems =
    activeMenu === 'products'
      ? productMenuItems
      : activeMenu === 'clients'
        ? clientMenuItems
        : serviceMenuItems;

  const currentFooterLink =
    activeMenu === 'products'
      ? { label: 'List all 5 products', href: '/products' }
      : activeMenu === 'clients'
        ? { label: 'Explore 500+ delivered websites & live previews', href: '/clients' }
        : { label: 'List all 10 services', href: '/services' };

  const dropdownTriggers: {
    id: MegaMenuKind;
    label: string;
    isActive: boolean;
    ref: React.RefObject<HTMLDivElement | null>;
  }[] = [
    { id: 'services', label: 'Services', isActive: isServicesActive, ref: servicesTriggerRef },
    { id: 'products', label: 'Products', isActive: isProductsActive, ref: productsTriggerRef },
    { id: 'clients', label: 'Our Clients', isActive: isClientsActive, ref: clientsTriggerRef },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Lockup */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          aria-label="Aiplicity home"
          className="inline-flex items-center shrink-0 transition-transform duration-150 hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0066FF]"
        >
          <img
            src="/assets/aistudio/WhatsApp_Image_2026-11-21_at_11.44.12_AM_0b2cd4b2.jpeg"
            alt="Aiplicity"
            className="h-9 sm:h-10 w-auto object-contain brightness-[1.06] contrast-[1.08] mix-blend-multiply"
            referrerPolicy="no-referrer"
          />
        </a>

        {/* Zone 2: Single-line Navigation Links (Desktop lg+) */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-4 lg:gap-5 xl:gap-6 text-[13px] lg:text-sm font-medium text-slate-600">
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className={`transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 ${
              currentRoute.page === 'home'
                ? 'border-[#0066FF] text-[#090F2E] font-semibold'
                : 'border-transparent text-slate-700 hover:text-[#090F2E]'
            }`}
          >
            Home
          </a>
          {dropdownTriggers.map((trigger) => {
            const isOpen = activeMenu === trigger.id;
            return (
              <div
                key={trigger.id}
                ref={trigger.ref}
                onMouseEnter={() => openMenu(trigger.id)}
                onMouseLeave={scheduleCloseMenu}
                className="relative"
              >
                <button
                  type="button"
                  onClick={() => {
                    clearCloseTimer();
                    setActiveMenu((prev) => (prev === trigger.id ? null : trigger.id));
                  }}
                  aria-haspopup="true"
                  aria-expanded={isOpen}
                  className={`inline-flex items-center gap-1 py-5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    trigger.isActive || isOpen
                      ? 'text-[#090F2E] font-semibold'
                      : 'text-slate-700 hover:text-[#090F2E]'
                  }`}
                >
                  <span
                    className={`py-1 border-b-2 transition-colors ${
                      trigger.isActive || isOpen ? 'border-[#0066FF]' : 'border-transparent'
                    }`}
                  >
                    {trigger.label}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#0066FF]' : ''
                    }`}
                  />
                </button>
              </div>
            );
          })}
          <a
            href="/about"
            onClick={(e) => handleLinkClick(e, '/about')}
            className={`transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 ${
              currentRoute.page === 'about'
                ? 'border-[#0066FF] text-[#090F2E] font-semibold'
                : 'border-transparent text-slate-700 hover:text-[#090F2E]'
            }`}
          >
            About Us
          </a>
          <a
            href="/solutions"
            onClick={(e) => handleLinkClick(e, '/solutions')}
            className={`transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 ${
              currentRoute.page === 'solutions'
                ? 'border-[#0066FF] text-[#090F2E] font-semibold'
                : 'border-transparent hover:text-[#090F2E]'
            }`}
          >
            Solutions
          </a>
          <a
            href="/contact"
            onClick={(e) => handleLinkClick(e, '/contact')}
            className={`transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 ${
              currentRoute.page === 'contact'
                ? 'border-[#0066FF] text-[#090F2E] font-semibold'
                : 'border-transparent hover:text-[#090F2E]'
            }`}
          >
            Contact
          </a>
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Drawer Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onOpenLeadModal()}
            className="hidden sm:inline-flex items-center gap-1.5 bg-[#090F2E] hover:bg-[#141F56] text-white text-sm font-semibold px-4 py-2 rounded-xl transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0066FF]"
          >
            <span>Start for free</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Full-Width Mega-Menu for Services & Products */}
      <AnimatePresence>
        {activeMenu && (
          <motion.div
            ref={megaMenuRef}
            onMouseEnter={() => openMenu(activeMenu)}
            onMouseLeave={scheduleCloseMenu}
            initial={{ opacity: 0, y: 6, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.99 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="hidden lg:block absolute left-0 right-0 top-full pt-2.5 z-50"
          >
            <div className="max-w-[1220px] mx-auto px-4 sm:px-6">
              <div className="rounded-[28px] bg-white border border-[#DCE5FA] shadow-[0_32px_80px_-16px_rgba(9,15,46,0.22)] p-6 lg:p-7 max-h-[calc(100vh-5.5rem)] overflow-y-auto">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
                  {/* Left: Shared Clean 2-Column List + Bottom Link */}
                  <div className="lg:col-span-8 flex flex-col justify-between">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
                      {currentItems.map((item) => {
                        const Icon = item.icon;
                        return (
                          <a
                            key={item.id}
                            href={item.href}
                            onClick={(e) => handleLinkClick(e, item.href)}
                            className={`group flex items-start gap-3.5 rounded-2xl p-2.5 -mx-2.5 transition-colors duration-150 ${
                              item.id === 'clients-500-plus'
                                ? 'bg-[#F4F7FF] border border-[#D8E3FA] hover:bg-[#EAF1FF]'
                                : 'hover:bg-[#F4F7FF]'
                            }`}
                          >
                            <div
                              className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors mt-0.5 ${
                                item.id === 'clients-500-plus'
                                  ? 'bg-[#090F2E] border border-[#090F2E] text-white group-hover:bg-[#0066FF] group-hover:border-[#0066FF]'
                                  : 'bg-[#F4F7FF] border border-[#E4ECFA] text-[#090F2E] group-hover:bg-white group-hover:border-[#C7DCFF] group-hover:text-[#0066FF]'
                              }`}
                            >
                              <Icon className="w-[18px] h-[18px] stroke-[1.85]" />
                            </div>
                            <div className="min-w-0">
                              <div className="flex items-center gap-2">
                                <span className="text-[14px] font-bold text-[#090F2E] group-hover:text-[#0066FF] transition-colors leading-tight">
                                  {item.title}
                                </span>
                                {item.badge && (
                                  <span className="inline-flex items-center px-1.5 py-0.5 rounded-md bg-gradient-to-r from-[#0066FF] to-[#7C3AED] text-white text-[9px] font-extrabold uppercase tracking-wider leading-none shrink-0">
                                    {item.badge}
                                  </span>
                                )}
                              </div>
                              <p className="mt-1 text-[12px] text-slate-500 leading-[1.45] line-clamp-2">
                                {item.caption}
                              </p>
                            </div>
                          </a>
                        );
                      })}
                    </div>

                    <div className="mt-5 pt-4 border-t border-[#EEF2FC]">
                      <a
                        href={currentFooterLink.href}
                        onClick={(e) => handleLinkClick(e, currentFooterLink.href)}
                        className="inline-flex items-center gap-2 text-sm font-bold text-[#090F2E] hover:text-[#0066FF] transition-colors group"
                      >
                        <span>{currentFooterLink.label}</span>
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                      </a>
                    </div>
                  </div>

                  {/* Right: Distinct Spotlight Design for Services vs Products */}
                  <div className="lg:col-span-4">
                    {activeMenu === 'services' ? (
                      <div className="h-full rounded-[24px] p-[2px] bg-gradient-to-br from-[#0066FF] via-[#6D28D9] to-[#FF6B2C] shadow-[0_18px_44px_-16px_rgba(91,61,245,0.28)]">
                        <div className="h-full rounded-[22px] bg-white p-6 flex flex-col items-center justify-between text-center">
                          <div className="relative w-32 h-32 rounded-full bg-gradient-to-br from-[#EEF5FF] via-[#F5F0FF] to-[#FFF4EC] border border-[#DCE5FA] flex items-center justify-center my-1">
                            <AiplicityScaleEmblemIcon className="w-[74px] h-[74px] drop-shadow-[0_12px_24px_rgba(91,61,245,0.26)]" />
                            <GlossyCodeTerminalIcon className="w-9 h-9 absolute -top-1 -left-2 drop-shadow-md" />
                            <GlossyBotVisorIcon className="w-9 h-9 absolute -bottom-1 -left-1 drop-shadow-md" />
                            <GlossyRocketEngineIcon className="w-9 h-9 absolute -bottom-1 -right-2 drop-shadow-md" />
                          </div>

                          <div className="mt-4">
                            <div className="font-display text-lg font-extrabold text-[#090F2E] tracking-tight leading-snug">
                              Save 20% on builds with Aiplicity Studio+
                            </div>
                            <p className="mt-1.5 text-xs text-slate-500 leading-relaxed max-w-[240px] mx-auto">
                              Dedicated engineering pod, AI automation &amp; 100% code ownership.
                            </p>
                          </div>

                          <a
                            href="/pricing"
                            onClick={(e) => handleLinkClick(e, '/pricing')}
                            className="mt-5 inline-flex items-center justify-center gap-2 w-full aiplicity-btn-primary text-white text-sm font-bold px-5 py-3 rounded-xl transition-transform hover:scale-[1.01]"
                          >
                            <span>View plans</span>
                            <ArrowRight className="w-4 h-4" />
                          </a>
                        </div>
                      </div>
                    ) : activeMenu === 'products' ? (
                      <div className="h-full rounded-[24px] bg-gradient-to-br from-[#EEF5FF] via-[#F4F0FF] to-[#FFF4EC] border border-[#D8E3FA] p-5 flex flex-col justify-between">
                        {/* Mini White SaaS Product Stack Preview */}
                        <div className="rounded-2xl bg-white border border-[#DCE5FA]/90 shadow-[0_14px_34px_-14px_rgba(9,15,46,0.14)] p-4">
                          <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#EEF2FC]">
                            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#090F2E]">
                              <Layers className="w-3.5 h-3.5 text-[#0066FF]" />
                              <span>White-Label SaaS Suite</span>
                            </span>
                            <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                              Ready
                            </span>
                          </div>

                          <div className="mt-3 flex flex-wrap gap-1.5">
                            {DIGITAL_PRODUCTS.map((p) => (
                              <span
                                key={p.id}
                                className="inline-flex items-center gap-1.5 rounded-lg bg-[#F8FAFF] border border-[#E2EAFA] px-2.5 py-1 text-[11px] font-bold text-[#090F2E]"
                              >
                                <span
                                  className="w-2 h-2 rounded-full shrink-0"
                                  style={{ backgroundColor: p.accentColor }}
                                />
                                <span>{p.shortName}</span>
                              </span>
                            ))}
                          </div>

                          <div className="mt-3 pt-2.5 border-t border-[#EEF2FC] space-y-1.5 text-[11px] text-slate-600">
                            {[
                              'Custom domain & brand theme',
                              '48–72h rapid deployment',
                              'Full admin portal & IP rights',
                            ].map((point) => (
                              <div key={point} className="flex items-center gap-1.5 font-medium">
                                <Check className="w-3.5 h-3.5 text-[#0066FF] shrink-0 stroke-[2.5]" />
                                <span>{point}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Bottom Offer & Midnight-Navy CTA */}
                        <div className="mt-4">
                          <div className="font-display text-base font-extrabold text-[#090F2E] tracking-tight leading-snug">
                            Launch your own branded platform
                          </div>
                          <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                            Deploy one product or bundle all 5 with custom workflows.
                          </p>
                          <button
                            type="button"
                            onClick={() => {
                              clearCloseTimer();
                              setActiveMenu(null);
                              onOpenLeadModal('White-Label Product Suite Demo');
                            }}
                            className="mt-3.5 inline-flex items-center justify-center gap-2 w-full bg-[#090F2E] hover:bg-[#141F56] text-white text-sm font-bold px-5 py-3 rounded-xl shadow-sm transition-colors cursor-pointer"
                          >
                            <span>Book Product Demo</span>
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="relative overflow-hidden h-full rounded-[24px] bg-gradient-to-br from-[#090F2E] via-[#121F58] to-[#231955] text-white border border-[#243478] p-6 flex flex-col justify-between shadow-[0_24px_56px_-18px_rgba(9,15,46,0.55)]">
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 w-56 h-36 rounded-full bg-gradient-to-r from-[#0066FF]/35 via-[#7C3AED]/35 to-[#FF6B2C]/25 blur-3xl"
                        />

                        <div className="relative text-center">
                          {/* Smiling Client Founder Avatar Cluster */}
                          <div className="flex items-center justify-center -space-x-2.5 pt-1">
                            {HAPPY_CLIENT_FACES.map((face) => (
                              <div
                                key={face.id}
                                className={`relative ${face.sizeClass} rounded-2xl overflow-hidden border-2 ${face.ringClass} bg-white shrink-0 shadow-lg`}
                              >
                                <IndianFounderAvatar
                                  avatarId={face.id}
                                  name={face.name}
                                  className="w-full h-full"
                                />
                              </div>
                            ))}
                          </div>

                          {/* 5-Star Happy Client Rating Pill */}
                          <div className="mt-3.5 inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3 py-1">
                            <span className="inline-flex items-center gap-0.5 text-[#FBBF24]">
                              {[0, 1, 2, 3, 4].map((idx) => (
                                <Star key={idx} className="w-3 h-3 fill-[#FBBF24] text-[#FBBF24]" />
                              ))}
                            </span>
                            <span className="text-[11px] font-bold font-mono-nums text-white">
                              4.98 / 5
                            </span>
                            <span className="text-[11px] text-blue-200/90">· 500+ Delivered</span>
                          </div>

                          <div className="mt-3.5 font-display text-lg font-extrabold text-white leading-snug">
                            Loved by founders across India
                          </div>

                          {/* Frosted Client Quote Bubble */}
                          <div className="mt-3 rounded-2xl bg-white/[0.08] border border-white/12 p-3.5 text-left">
                            <p className="text-[12px] text-slate-200 leading-relaxed">
                              &ldquo;Rebuilt our platform in 3 weeks and automated our SEO &amp; CRM
                              workflow end-to-end.&rdquo;
                            </p>
                            <div className="mt-2 text-[11px] font-semibold text-[#7DD3FC]">
                              — Rohan Kulkarni · Co-Founder, VeloStack
                            </div>
                          </div>
                        </div>

                        <div className="relative mt-4">
                          <a
                            href="/clients"
                            onClick={(e) => handleLinkClick(e, '/clients')}
                            className="inline-flex items-center justify-center gap-2 w-full aiplicity-btn-primary text-white text-sm font-bold px-5 py-3 rounded-xl transition-transform hover:scale-[1.01]"
                          >
                            <span>Explore 500+ Client Work</span>
                            <ArrowRight className="w-4 h-4" />
                          </a>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-t border-slate-200 bg-white overflow-hidden"
          >
            <div className="px-4 py-4 space-y-2">
              <a
                href="/"
                onClick={(e) => handleLinkClick(e, '/')}
                className="block px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Home
              </a>
              <a
                href="/services"
                onClick={(e) => handleLinkClick(e, '/services')}
                className="block px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                All 10 Service Divisions
              </a>
              <a
                href="/products"
                onClick={(e) => handleLinkClick(e, '/products')}
                className="block px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                All 5 Digital Products
              </a>
              <div className="pl-3 space-y-1">
                {DIGITAL_PRODUCTS.map((product) => (
                  <a
                    key={product.id}
                    href={buildProductDetailPath(product.slug)}
                    onClick={(e) => handleLinkClick(e, buildProductDetailPath(product.slug))}
                    className="block px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-50 hover:text-[#0066FF]"
                  >
                    {product.name} · {product.badgeLabel}
                  </a>
                ))}
              </div>
              <a
                href="/clients"
                onClick={(e) => handleLinkClick(e, '/clients')}
                className="block px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Our Clients · 500+ Websites Delivered
              </a>
              <a
                href="/about"
                onClick={(e) => handleLinkClick(e, '/about')}
                className="block px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                About Us · Since 2022
              </a>
              <a
                href="/solutions"
                onClick={(e) => handleLinkClick(e, '/solutions')}
                className="block px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Industry Solutions &amp; Consulting
              </a>
              <a
                href="/contact"
                onClick={(e) => handleLinkClick(e, '/contact')}
                className="block px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Book Consultation
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenLeadModal();
                }}
                className="w-full mt-2 inline-flex items-center justify-center gap-2 aiplicity-btn-primary text-white text-sm font-semibold px-4 py-3 rounded-xl cursor-pointer"
              >
                <span>Start for free</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};


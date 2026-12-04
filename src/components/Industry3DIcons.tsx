import React, { useId } from 'react';
import { IndustryId } from '../utils/growthEngine';

interface IconProps {
  className?: string;
}

/**
 * 1. SaaS & Tech — Sculpted Cobalt-Indigo Cloud & Code Prism
 */
export const IndustrySaasIcon: React.FC<IconProps> = ({ className = 'w-11 h-11' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`saasBg_${uid}`} x1="6" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#007BFF" />
          <stop offset="55%" stopColor="#4F46E5" />
          <stop offset="100%" stopColor="#1E1B4B" />
        </linearGradient>
        <linearGradient id={`saasRim_${uid}`} x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#7DD3FC" stopOpacity="0.16" />
        </linearGradient>
      </defs>
      <rect x="5" y="5" width="54" height="54" rx="18" fill={`url(#saasBg_${uid})`} />
      <rect x="6" y="6" width="52" height="52" rx="17" stroke={`url(#saasRim_${uid})`} strokeWidth="1.8" />
      <ellipse cx="22" cy="14" rx="11" ry="4" transform="rotate(-18 22 14)" fill="#FFFFFF" fillOpacity="0.28" />
      {/* Sculpted Stacked SaaS Cloud / Window */}
      <path
        d="M21 41H44C47.866 41 51 37.866 51 34C51 30.39 48.27 27.42 44.76 27.04C43.52 21.86 38.86 18 33.3 18C27.1 18 22 22.8 21.55 28.88C17.86 29.46 15 32.65 15 36.5C15 39 17.7 41 21 41Z"
        fill="#FFFFFF"
        fillOpacity="0.95"
      />
      <path
        d="M27.5 31.5L24 34.5L27.5 37.5M38.5 31.5L42 34.5L38.5 37.5M34.5 29.5L31.5 39"
        stroke="#4F46E5"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

/**
 * 2. E-Commerce — Sculpted Coral-Magenta Boutique Bag & Tag
 */
export const IndustryEcommerceIcon: React.FC<IconProps> = ({ className = 'w-11 h-11' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`ecBg_${uid}`} x1="6" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF6B2C" />
          <stop offset="52%" stopColor="#EC4899" />
          <stop offset="100%" stopColor="#7C3AED" />
        </linearGradient>
        <linearGradient id={`ecRim_${uid}`} x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#FBCFE8" stopOpacity="0.16" />
        </linearGradient>
      </defs>
      <rect x="5" y="5" width="54" height="54" rx="18" fill={`url(#ecBg_${uid})`} />
      <rect x="6" y="6" width="52" height="52" rx="17" stroke={`url(#ecRim_${uid})`} strokeWidth="1.8" />
      <ellipse cx="22" cy="14" rx="11" ry="4" transform="rotate(-18 22 14)" fill="#FFFFFF" fillOpacity="0.3" />
      {/* Bag Handle */}
      <path
        d="M25 25V22C25 18.134 28.134 15 32 15C35.866 15 39 18.134 39 22V25"
        stroke="#FFFFFF"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      {/* Sculpted Bag Body */}
      <rect x="17" y="24" width="30" height="23" rx="6.5" fill="#FFFFFF" fillOpacity="0.96" />
      <circle cx="26" cy="31" r="2.2" fill="#EC4899" />
      <circle cx="38" cy="31" r="2.2" fill="#EC4899" />
      <path d="M26 37.5C28 39.8 36 39.8 38 37.5" stroke="#FF6B2C" strokeWidth="2.8" strokeLinecap="round" />
    </svg>
  );
};

/**
 * 3. EdTech & Education — Sculpted Royal Violet Mortarboard & Spark
 */
export const IndustryEdtechIcon: React.FC<IconProps> = ({ className = 'w-11 h-11' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`edBg_${uid}`} x1="6" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6366F1" />
          <stop offset="52%" stopColor="#7C3AED" />
          <stop offset="100%" stopColor="#C026D3" />
        </linearGradient>
        <linearGradient id={`edRim_${uid}`} x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#DDD6FE" stopOpacity="0.16" />
        </linearGradient>
      </defs>
      <rect x="5" y="5" width="54" height="54" rx="18" fill={`url(#edBg_${uid})`} />
      <rect x="6" y="6" width="52" height="52" rx="17" stroke={`url(#edRim_${uid})`} strokeWidth="1.8" />
      <ellipse cx="22" cy="14" rx="11" ry="4" transform="rotate(-18 22 14)" fill="#FFFFFF" fillOpacity="0.28" />
      {/* Cap Top Diamond */}
      <path d="M32 18L49 26.5L32 35L15 26.5L32 18Z" fill="#FFFFFF" />
      {/* Cap Base */}
      <path
        d="M22 32.5V40.5C22 43.2 26.5 46 32 46C37.5 46 42 43.2 42 40.5V32.5L32 37.5L22 32.5Z"
        fill="#E0E7FF"
      />
      {/* Tassel */}
      <path d="M47 28V39" stroke="#FDE047" strokeWidth="2.8" strokeLinecap="round" />
      <circle cx="47" cy="40.5" r="2.6" fill="#FDE047" />
    </svg>
  );
};

/**
 * 4. Healthcare — Sculpted Emerald-Teal Care Shield & Medical Cross
 */
export const IndustryHealthcareIcon: React.FC<IconProps> = ({ className = 'w-11 h-11' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`hcBg_${uid}`} x1="6" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#14B8A6" />
          <stop offset="55%" stopColor="#059669" />
          <stop offset="100%" stopColor="#0284C7" />
        </linearGradient>
        <linearGradient id={`hcRim_${uid}`} x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#99F6E4" stopOpacity="0.16" />
        </linearGradient>
      </defs>
      <rect x="5" y="5" width="54" height="54" rx="18" fill={`url(#hcBg_${uid})`} />
      <rect x="6" y="6" width="52" height="52" rx="17" stroke={`url(#hcRim_${uid})`} strokeWidth="1.8" />
      <ellipse cx="22" cy="14" rx="11" ry="4" transform="rotate(-18 22 14)" fill="#FFFFFF" fillOpacity="0.28" />
      {/* Sculpted Shield */}
      <path
        d="M32 16L46 21.5V32.5C46 40.8 40 46.8 32 49.5C24 46.8 18 40.8 18 32.5V21.5L32 16Z"
        fill="#FFFFFF"
        fillOpacity="0.96"
      />
      {/* Precision Medical Cross */}
      <rect x="29.5" y="25" width="5" height="15" rx="2" fill="#059669" />
      <rect x="24.5" y="30" width="15" height="5" rx="2" fill="#059669" />
    </svg>
  );
};

/**
 * 5. Real Estate — Sculpted Sapphire-Sky Architectural Towers
 */
export const IndustryRealEstateIcon: React.FC<IconProps> = ({ className = 'w-11 h-11' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`reBg_${uid}`} x1="6" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0284C7" />
          <stop offset="55%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#1E293B" />
        </linearGradient>
        <linearGradient id={`reRim_${uid}`} x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#BAE6FD" stopOpacity="0.16" />
        </linearGradient>
      </defs>
      <rect x="5" y="5" width="54" height="54" rx="18" fill={`url(#reBg_${uid})`} />
      <rect x="6" y="6" width="52" height="52" rx="17" stroke={`url(#reRim_${uid})`} strokeWidth="1.8" />
      <ellipse cx="22" cy="14" rx="11" ry="4" transform="rotate(-18 22 14)" fill="#FFFFFF" fillOpacity="0.28" />
      {/* Secondary Tower */}
      <rect x="16" y="27" width="13" height="20" rx="3" fill="#BAE6FD" />
      {/* Primary Skyline Tower */}
      <path d="M27 18C27 16.9 27.9 16 29 16H45C46.1 16 47 16.9 47 18V47H27V18Z" fill="#FFFFFF" />
      {/* Windows */}
      <rect x="31.5" y="21" width="4" height="4" rx="1" fill="#2563EB" />
      <rect x="38.5" y="21" width="4" height="4" rx="1" fill="#2563EB" />
      <rect x="31.5" y="28.5" width="4" height="4" rx="1" fill="#2563EB" />
      <rect x="38.5" y="28.5" width="4" height="4" rx="1" fill="#2563EB" />
      <rect x="34.5" y="38" width="5" height="9" rx="1.5" fill="#090F2E" />
    </svg>
  );
};

/**
 * 6. FinTech — Sculpted Deep Indigo & Gold Ledger Coin Emblem
 */
export const IndustryFintechIcon: React.FC<IconProps> = ({ className = 'w-11 h-11' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`ftBg_${uid}`} x1="6" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1E3A8A" />
          <stop offset="52%" stopColor="#4338CA" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>
        <linearGradient id={`ftGold_${uid}`} x1="18" y1="18" x2="46" y2="46" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="55%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#EA580C" />
        </linearGradient>
        <linearGradient id={`ftRim_${uid}`} x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#FDE68A" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      <rect x="5" y="5" width="54" height="54" rx="18" fill={`url(#ftBg_${uid})`} />
      <rect x="6" y="6" width="52" height="52" rx="17" stroke={`url(#ftRim_${uid})`} strokeWidth="1.8" />
      <ellipse cx="22" cy="14" rx="11" ry="4" transform="rotate(-18 22 14)" fill="#FFFFFF" fillOpacity="0.24" />
      {/* Sculpted Credit / Vault Card + Coin */}
      <rect x="15" y="21" width="34" height="23" rx="6" fill="#FFFFFF" fillOpacity="0.96" />
      <rect x="15" y="27" width="34" height="5" fill="#1E3A8A" />
      <rect x="20" y="36" width="11" height="3.5" rx="1.75" fill="#94A3B8" />
      <circle cx="42" cy="39" r="7.5" fill={`url(#ftGold_${uid})`} stroke="#FFFFFF" strokeWidth="2" />
      <path d="M42 35.5V42.5M39.5 38H44.5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
};

/**
 * 7. Travel & Hospitality — Sculpted Sunset-Amber Compass Globe
 */
export const IndustryHospitalityIcon: React.FC<IconProps> = ({ className = 'w-11 h-11' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`hsBg_${uid}`} x1="6" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F59E0B" />
          <stop offset="55%" stopColor="#EA580C" />
          <stop offset="100%" stopColor="#E11D48" />
        </linearGradient>
        <linearGradient id={`hsRim_${uid}`} x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#FED7AA" stopOpacity="0.16" />
        </linearGradient>
      </defs>
      <rect x="5" y="5" width="54" height="54" rx="18" fill={`url(#hsBg_${uid})`} />
      <rect x="6" y="6" width="52" height="52" rx="17" stroke={`url(#hsRim_${uid})`} strokeWidth="1.8" />
      <ellipse cx="22" cy="14" rx="11" ry="4" transform="rotate(-18 22 14)" fill="#FFFFFF" fillOpacity="0.3" />
      {/* Sculpted Compass Circle */}
      <circle cx="32" cy="32" r="15" fill="#FFFFFF" fillOpacity="0.96" />
      <circle cx="32" cy="32" r="11.5" stroke="#FED7AA" strokeWidth="1.5" />
      {/* Compass Needle */}
      <path d="M38.5 25.5L34.2 34.2L25.5 38.5L29.8 29.8L38.5 25.5Z" fill="#EA580C" />
      <circle cx="32" cy="32" r="2.2" fill="#FFFFFF" />
    </svg>
  );
};

/**
 * 8. Food & Dining — Sculpted Warm Crimson Chef Cloche Dome
 */
export const IndustryFoodIcon: React.FC<IconProps> = ({ className = 'w-11 h-11' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`fdBg_${uid}`} x1="6" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FB7185" />
          <stop offset="52%" stopColor="#E11D48" />
          <stop offset="100%" stopColor="#9F1239" />
        </linearGradient>
        <linearGradient id={`fdRim_${uid}`} x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#FECDD3" stopOpacity="0.16" />
        </linearGradient>
      </defs>
      <rect x="5" y="5" width="54" height="54" rx="18" fill={`url(#fdBg_${uid})`} />
      <rect x="6" y="6" width="52" height="52" rx="17" stroke={`url(#fdRim_${uid})`} strokeWidth="1.8" />
      <ellipse cx="22" cy="14" rx="11" ry="4" transform="rotate(-18 22 14)" fill="#FFFFFF" fillOpacity="0.28" />
      {/* Cloche Top Knob */}
      <circle cx="32" cy="21" r="3" fill="#FDE047" />
      {/* Cloche Dome */}
      <path d="M18 39C18 30.7157 24.268 24 32 24C39.732 24 46 30.7157 46 39H18Z" fill="#FFFFFF" />
      {/* Specular Dome Highlight */}
      <path d="M23.5 34.5C24.5 30.8 27.2 28.4 30.5 27.8" stroke="#FB7185" strokeWidth="2.4" strokeLinecap="round" />
      {/* Platter Base */}
      <rect x="14" y="41" width="36" height="4.5" rx="2.25" fill="#FFE4E6" />
    </svg>
  );
};

/**
 * 9. Creators & Media — Sculpted Magenta-Violet Cinema Play Prism
 */
export const IndustryCreatorsIcon: React.FC<IconProps> = ({ className = 'w-11 h-11' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`crBg_${uid}`} x1="6" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#A855F7" />
          <stop offset="52%" stopColor="#EC4899" />
          <stop offset="100%" stopColor="#F97316" />
        </linearGradient>
        <linearGradient id={`crRim_${uid}`} x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#F5D0FE" stopOpacity="0.18" />
        </linearGradient>
      </defs>
      <rect x="5" y="5" width="54" height="54" rx="18" fill={`url(#crBg_${uid})`} />
      <rect x="6" y="6" width="52" height="52" rx="17" stroke={`url(#crRim_${uid})`} strokeWidth="1.8" />
      <ellipse cx="22" cy="14" rx="11" ry="4" transform="rotate(-18 22 14)" fill="#FFFFFF" fillOpacity="0.3" />
      {/* Rounded Cinema Frame */}
      <rect x="15" y="19" width="34" height="26" rx="8" fill="#FFFFFF" fillOpacity="0.96" />
      {/* Play Prism */}
      <path d="M28.5 26.2L39 32L28.5 37.8V26.2Z" fill="#EC4899" />
      {/* Spark Star */}
      <circle cx="44" cy="23.5" r="2.2" fill="#F97316" />
    </svg>
  );
};

/**
 * 10. B2B Agencies — Sculpted Electric Blue-Violet Partner Briefcase
 */
export const IndustryAgenciesIcon: React.FC<IconProps> = ({ className = 'w-11 h-11' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`agBg_${uid}`} x1="6" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2563EB" />
          <stop offset="55%" stopColor="#6D28D9" />
          <stop offset="100%" stopColor="#312E81" />
        </linearGradient>
        <linearGradient id={`agRim_${uid}`} x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#C7D2FE" stopOpacity="0.16" />
        </linearGradient>
      </defs>
      <rect x="5" y="5" width="54" height="54" rx="18" fill={`url(#agBg_${uid})`} />
      <rect x="6" y="6" width="52" height="52" rx="17" stroke={`url(#agRim_${uid})`} strokeWidth="1.8" />
      <ellipse cx="22" cy="14" rx="11" ry="4" transform="rotate(-18 22 14)" fill="#FFFFFF" fillOpacity="0.28" />
      {/* Handle */}
      <path d="M26 23V20.5C26 18.8 27.3 17.5 29 17.5H35C36.7 17.5 38 18.8 38 20.5V23" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
      {/* Case */}
      <rect x="16" y="23" width="32" height="23" rx="6" fill="#FFFFFF" fillOpacity="0.96" />
      <path d="M16 32.5H48" stroke="#E0E7FF" strokeWidth="2.5" />
      <rect x="28.5" y="29.5" width="7" height="6" rx="2" fill="#4F46E5" />
    </svg>
  );
};

/**
 * 11. Logistics & Auto — Sculpted Cyan-Cobalt Express Cube & Velocity Track
 */
export const IndustryLogisticsIcon: React.FC<IconProps> = ({ className = 'w-11 h-11' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`lgBg_${uid}`} x1="6" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#06B6D4" />
          <stop offset="55%" stopColor="#0284C7" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>
        <linearGradient id={`lgRim_${uid}`} x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#A5F3FC" stopOpacity="0.16" />
        </linearGradient>
      </defs>
      <rect x="5" y="5" width="54" height="54" rx="18" fill={`url(#lgBg_${uid})`} />
      <rect x="6" y="6" width="52" height="52" rx="17" stroke={`url(#lgRim_${uid})`} strokeWidth="1.8" />
      <ellipse cx="22" cy="14" rx="11" ry="4" transform="rotate(-18 22 14)" fill="#FFFFFF" fillOpacity="0.3" />
      {/* Sculpted Isometric Express Package Cube */}
      <path d="M32 16L46 23.5L32 31L18 23.5L32 16Z" fill="#FFFFFF" />
      <path d="M18 23.5L32 31V47L18 39.5V23.5Z" fill="#E0F2FE" />
      <path d="M46 23.5L32 31V47L46 39.5V23.5Z" fill="#BAE6FD" />
      <path d="M25 19.7L39 27.2" stroke="#0284C7" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
};

/**
 * 12. Local Brands — Sculpted Emerald-Mint Storefront & Location Pin
 */
export const IndustryLocalIcon: React.FC<IconProps> = ({ className = 'w-11 h-11' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`lcBg_${uid}`} x1="6" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#10B981" />
          <stop offset="55%" stopColor="#059669" />
          <stop offset="100%" stopColor="#0F766E" />
        </linearGradient>
        <linearGradient id={`lcRim_${uid}`} x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#A7F3D0" stopOpacity="0.16" />
        </linearGradient>
      </defs>
      <rect x="5" y="5" width="54" height="54" rx="18" fill={`url(#lcBg_${uid})`} />
      <rect x="6" y="6" width="52" height="52" rx="17" stroke={`url(#lcRim_${uid})`} strokeWidth="1.8" />
      <ellipse cx="22" cy="14" rx="11" ry="4" transform="rotate(-18 22 14)" fill="#FFFFFF" fillOpacity="0.28" />
      {/* Sculpted Map Pin + Store Core */}
      <path
        d="M32 16C24.268 16 18 22.05 18 29.5C18 38.6 32 49 32 49C32 49 46 38.6 46 29.5C46 22.05 39.732 16 32 16Z"
        fill="#FFFFFF"
        fillOpacity="0.96"
      />
      <circle cx="32" cy="29" r="6" fill="#059669" />
      <circle cx="32" cy="29" r="2.4" fill="#A7F3D0" />
    </svg>
  );
};

export const INDUSTRY_3D_ICONS: Record<IndustryId, React.FC<IconProps>> = {
  saas: IndustrySaasIcon,
  ecommerce: IndustryEcommerceIcon,
  edtech: IndustryEdtechIcon,
  healthcare: IndustryHealthcareIcon,
  realestate: IndustryRealEstateIcon,
  fintech: IndustryFintechIcon,
  hospitality: IndustryHospitalityIcon,
  restaurants: IndustryFoodIcon,
  creators: IndustryCreatorsIcon,
  agencies: IndustryAgenciesIcon,
  logistics: IndustryLogisticsIcon,
  local: IndustryLocalIcon,
};

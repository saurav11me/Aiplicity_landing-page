import React, { useId } from 'react';

interface IconProps {
  className?: string;
}

/**
 * 1. Sculpted 3D Glossy Orb with Upward Growth Arrow (matches SmartWay left badge)
 */
export const GlossyGrowthOrbIcon: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <radialGradient id={`gOrb_${uid}`} cx="32%" cy="24%" r="76%">
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="45%" stopColor="#3B38F5" />
          <stop offset="100%" stopColor="#1E1065" />
        </radialGradient>
        <linearGradient id={`gRim_${uid}`} x1="12" y1="6" x2="52" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.65" />
          <stop offset="50%" stopColor="#A5B4FC" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#090F2E" stopOpacity="0.4" />
        </linearGradient>
        <linearGradient id={`gArrow_${uid}`} x1="32" y1="16" x2="32" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#DBEAFE" />
        </linearGradient>
      </defs>
      <circle cx="32" cy="32" r="28" fill={`url(#gOrb_${uid})`} />
      <circle cx="32" cy="32" r="27" stroke={`url(#gRim_${uid})`} strokeWidth="2" />
      <ellipse cx="24" cy="17" rx="12" ry="6" transform="rotate(-24 24 17)" fill="#FFFFFF" fillOpacity="0.28" />
      <path
        d="M32 16.5L44.5 29C45.7 30.2 44.85 32.25 43.15 32.25H36.5V45C36.5 46.93 34.93 48.5 33 48.5H31C29.07 48.5 27.5 46.93 27.5 45V32.25H20.85C19.15 32.25 18.3 30.2 19.5 29L32 16.5Z"
        fill={`url(#gArrow_${uid})`}
      />
    </svg>
  );
};

/**
 * 2. Sculpted 3D Glossy Sparkle / Star Gem Squircle (matches SmartWay right badge + Brand emblem)
 */
export const GlossySparkleGemIcon: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`sBg_${uid}`} x1="8" y1="8" x2="58" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF7A45" />
          <stop offset="48%" stopColor="#EC4899" />
          <stop offset="100%" stopColor="#6D28D9" />
        </linearGradient>
        <linearGradient id={`sGlass_${uid}`} x1="12" y1="8" x2="48" y2="52" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.06" />
        </linearGradient>
      </defs>
      <rect x="6" y="6" width="52" height="52" rx="17" fill={`url(#sBg_${uid})`} />
      <rect x="7" y="7" width="50" height="50" rx="16" stroke={`url(#sGlass_${uid})`} strokeWidth="2" />
      <ellipse cx="23" cy="17" rx="12" ry="5" transform="rotate(-18 23 17)" fill="#FFFFFF" fillOpacity="0.3" />
      {/* Main 4-point sculpted Aiplicity star */}
      <path
        d="M32 15C33.4 24.4 39.6 30.6 49 32C39.6 33.4 33.4 39.6 32 49C30.6 39.6 24.4 33.4 15 32C24.4 30.6 30.6 24.4 32 15Z"
        fill="#FFFFFF"
      />
      {/* Orbit accent sphere echoing Aiplicity logo */}
      <circle cx="46.5" cy="18.5" r="3.5" fill="#FFE082" />
    </svg>
  );
};

/**
 * 3. Sculpted 3D Layered Architecture Tile (Hero headline line 1)
 */
export const GlossyLayersStackIcon: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`lBg_${uid}`} x1="6" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0084FF" />
          <stop offset="55%" stopColor="#6D28D9" />
          <stop offset="100%" stopColor="#FF6B2C" />
        </linearGradient>
      </defs>
      <rect x="6" y="6" width="52" height="52" rx="16" fill={`url(#lBg_${uid})`} />
      <rect x="7" y="7" width="50" height="50" rx="15" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="1.8" />
      <ellipse cx="22" cy="15" rx="11" ry="4" transform="rotate(-15 22 15)" fill="#FFFFFF" fillOpacity="0.28" />
      {/* Bottom Plate */}
      <path d="M16 39.5L32 47.5L48 39.5L32 31.5L16 39.5Z" fill="#FFFFFF" fillOpacity="0.45" />
      {/* Middle Plate */}
      <path d="M16 32L32 40L48 32L32 24L16 32Z" fill="#FFFFFF" fillOpacity="0.72" />
      {/* Top Plate */}
      <path d="M16 24.5L32 32.5L48 24.5L32 16.5L16 24.5Z" fill="#FFFFFF" />
    </svg>
  );
};

/**
 * 4. Sculpted 3D Midnight Code Cube (Hero headline line 2 & Corporate Web card)
 */
export const GlossyCodeTerminalIcon: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`cBg_${uid}`} x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1B2B7B" />
          <stop offset="55%" stopColor="#090F2E" />
          <stop offset="100%" stopColor="#05081B" />
        </linearGradient>
        <linearGradient id={`cStroke_${uid}`} x1="16" y1="22" x2="48" y2="46" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="60%" stopColor="#A78BFA" />
          <stop offset="100%" stopColor="#FF7A45" />
        </linearGradient>
      </defs>
      <rect x="6" y="6" width="52" height="52" rx="16" fill={`url(#cBg_${uid})`} />
      <rect x="7" y="7" width="50" height="50" rx="15" stroke="#60A5FA" strokeOpacity="0.4" strokeWidth="1.8" />
      <ellipse cx="22" cy="14" rx="12" ry="4" fill="#FFFFFF" fillOpacity="0.14" />
      {/* Top Window Dots */}
      <circle cx="17.5" cy="17.5" r="2.2" fill="#FF6B2C" />
      <circle cx="24.5" cy="17.5" r="2.2" fill="#FBBF24" />
      <circle cx="31.5" cy="17.5" r="2.2" fill="#38BDF8" />
      {/* Sculpted Code Chevrons */}
      <path
        d="M24 27L16.5 34.5L24 42M40 27L47.5 34.5L40 42M34.5 25L29.5 44"
        stroke={`url(#cStroke_${uid})`}
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

/**
 * 5. Sculpted 3D Mobile App Tile (Card 1 Android & iOS)
 */
export const GlossySmartphoneIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`mBg_${uid}`} x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#4F46E5" />
        </linearGradient>
      </defs>
      <circle cx="32" cy="32" r="28" fill={`url(#mBg_${uid})`} />
      <ellipse cx="24" cy="16" rx="10" ry="5" transform="rotate(-22 24 16)" fill="#FFFFFF" fillOpacity="0.28" />
      <rect x="21" y="14" width="22" height="36" rx="5.5" fill="#090F2E" stroke="#FFFFFF" strokeWidth="2.5" />
      <rect x="24.5" y="18.5" width="15" height="23" rx="2.5" fill="#60A5FA" fillOpacity="0.35" />
      <circle cx="32" cy="45.5" r="1.8" fill="#FFFFFF" />
      <rect x="27" y="23" width="10" height="4" rx="1.5" fill="#FFFFFF" />
      <rect x="27" y="29" width="7" height="3" rx="1.5" fill="#C4B5FD" />
    </svg>
  );
};

/**
 * 6. Sculpted 3D Custom SaaS Module Emblem (Card 1 Custom SaaS)
 */
export const GlossySaaSModuleIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`saBg_${uid}`} x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#EC4899" />
          <stop offset="100%" stopColor="#FF6B2C" />
        </linearGradient>
      </defs>
      <circle cx="32" cy="32" r="28" fill={`url(#saBg_${uid})`} />
      <ellipse cx="24" cy="16" rx="10" ry="5" transform="rotate(-22 24 16)" fill="#FFFFFF" fillOpacity="0.3" />
      <rect x="17" y="19" width="30" height="26" rx="6" fill="#FFFFFF" />
      <rect x="21" y="23.5" width="22" height="4.5" rx="2" fill="#EC4899" />
      <rect x="21" y="31" width="10" height="10" rx="2.5" fill="#090F2E" />
      <rect x="33.5" y="31" width="9.5" height="4" rx="1.5" fill="#FF6B2C" />
      <rect x="33.5" y="37" width="9.5" height="4" rx="1.5" fill="#CBD5E1" />
    </svg>
  );
};

/**
 * 7. Sculpted 3D Glossy Bolt Orb (Card 1 bottom-left action sphere)
 */
export const GlossyBoltOrbIcon: React.FC<IconProps> = ({ className = 'w-7 h-7' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`bOrb_${uid}`} x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#007BFF" />
          <stop offset="52%" stopColor="#6D28D9" />
          <stop offset="100%" stopColor="#FF6B2C" />
        </linearGradient>
      </defs>
      <circle cx="32" cy="32" r="29" fill={`url(#bOrb_${uid})`} />
      <circle cx="32" cy="32" r="28" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="2" />
      <ellipse cx="23" cy="16" rx="10" ry="5" transform="rotate(-24 23 16)" fill="#FFFFFF" fillOpacity="0.35" />
      <path
        d="M35.5 14L20 35H31.5L28.5 50L44 29H32.5L35.5 14Z"
        fill="#FFFFFF"
      />
    </svg>
  );
};

/**
 * 8. Frosted 3D Glassmorphic AI Bubble (matches reference video 00:04 Card 2 translucent bubble)
 */
export const FrostedAIGlassBubble: React.FC<IconProps> = ({ className = 'w-16 h-16' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`fFill_${uid}`} x1="10" y1="8" x2="70" y2="70" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.72" />
          <stop offset="50%" stopColor="#7C3AED" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#4F46E5" stopOpacity="0.9" />
        </linearGradient>
        <linearGradient id={`fRim_${uid}`} x1="12" y1="10" x2="66" y2="66" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#C4B5FD" stopOpacity="0.25" />
        </linearGradient>
      </defs>
      {/* Speech-bubble 3D squircle silhouette */}
      <path
        d="M14 26C14 16.06 22.06 8 32 8H48C57.94 8 66 16.06 66 26V42C66 51.94 57.94 60 48 60H32L20 69C17.8 70.65 14.7 69.08 14.7 66.33V58.5C14.24 56.1 14 53.6 14 51V26Z"
        fill={`url(#fFill_${uid})`}
        stroke={`url(#fRim_${uid})`}
        strokeWidth="2.5"
      />
      <ellipse cx="32" cy="18" rx="14" ry="5" fill="#FFFFFF" fillOpacity="0.32" />
      {/* Glowing Triple Neural / Chat Orbs */}
      <circle cx="29" cy="34" r="4.2" fill="#FFFFFF" />
      <circle cx="40" cy="34" r="4.2" fill="#E0F2FE" />
      <circle cx="51" cy="34" r="4.2" fill="#FFFFFF" />
      {/* Mini Aiplicity Spark */}
      <path
        d="M55 15C55.6 18.2 57.8 20.4 61 21C57.8 21.6 55.6 23.8 55 27C54.4 23.8 52.2 21.6 49 21C52.2 20.4 54.4 18.2 55 15Z"
        fill="#FFFFFF"
        fillOpacity="0.95"
      />
    </svg>
  );
};

/**
 * 9. Sculpted 3D WhatsApp / Messaging Orb (Card 2 Row 1)
 */
export const GlossyWhatsAppIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`wBg_${uid}`} x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#0284C7" />
        </linearGradient>
      </defs>
      <circle cx="32" cy="32" r="28" fill={`url(#wBg_${uid})`} />
      <ellipse cx="23" cy="16" rx="10" ry="5" transform="rotate(-24 23 16)" fill="#FFFFFF" fillOpacity="0.3" />
      <path
        d="M32 16C23.16 16 16 22.64 16 30.82C16 34.12 17.16 37.16 19.12 39.62L17.4 47L25.05 44.62C27.2 45.28 29.55 45.64 32 45.64C40.84 45.64 48 39 48 30.82C48 22.64 40.84 16 32 16Z"
        fill="#FFFFFF"
      />
      <circle cx="26.5" cy="30.8" r="2.2" fill="#0284C7" />
      <circle cx="32" cy="30.8" r="2.2" fill="#0D9488" />
      <circle cx="37.5" cy="30.8" r="2.2" fill="#10B981" />
    </svg>
  );
};

/**
 * 10. Sculpted 3D AI Bot Visor Emblem (Card 2 Row 2 & Hero AI badge)
 */
export const GlossyBotVisorIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`boBg_${uid}`} x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#7C3AED" />
          <stop offset="100%" stopColor="#2563EB" />
        </linearGradient>
      </defs>
      <circle cx="32" cy="32" r="28" fill={`url(#boBg_${uid})`} />
      <ellipse cx="23" cy="15" rx="10" ry="5" transform="rotate(-24 23 15)" fill="#FFFFFF" fillOpacity="0.28" />
      {/* Antenna */}
      <rect x="30" y="13" width="4" height="7" rx="2" fill="#FFFFFF" />
      <circle cx="32" cy="12" r="3.2" fill="#38BDF8" />
      {/* Bot Head */}
      <rect x="16" y="20" width="32" height="25" rx="10" fill="#FFFFFF" />
      {/* Dark Navy Visor */}
      <rect x="20.5" y="25.5" width="23" height="12" rx="6" fill="#090F2E" />
      {/* Glowing Cyan Eyes */}
      <circle cx="27" cy="31.5" r="2.8" fill="#38BDF8" />
      <circle cx="37" cy="31.5" r="2.8" fill="#A78BFA" />
    </svg>
  );
};

/**
 * 11. Sculpted 3D Automation Workflow Nodes (Card 2 Row 3)
 */
export const GlossyWorkflowIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`wfBg_${uid}`} x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#EC4899" />
          <stop offset="100%" stopColor="#FF6B2C" />
        </linearGradient>
      </defs>
      <circle cx="32" cy="32" r="28" fill={`url(#wfBg_${uid})`} />
      <ellipse cx="23" cy="16" rx="10" ry="5" transform="rotate(-24 23 16)" fill="#FFFFFF" fillOpacity="0.3" />
      <path
        d="M23 24H37C41 24 41 32 35 32H29C23 32 23 40 27 40H41"
        stroke="#FFFFFF"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <circle cx="21" cy="24" r="5" fill="#FFFFFF" />
      <circle cx="43" cy="40" r="5" fill="#FFE082" />
    </svg>
  );
};

/**
 * 12. Sculpted 3D Golden/Coral Notification Bell (matches reference video 00:05 Card 3 Bell)
 */
export const GlossyGoldenBellIcon: React.FC<IconProps> = ({ className = 'w-16 h-16' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
      <defs>
        <radialGradient id={`bellDome_${uid}`} cx="34%" cy="26%" r="74%">
          <stop offset="0%" stopColor="#FFE58F" />
          <stop offset="45%" stopColor="#FFA928" />
          <stop offset="100%" stopColor="#FF5A2C" />
        </radialGradient>
        <linearGradient id={`bellRim_${uid}`} x1="18" y1="50" x2="62" y2="62" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF7D6" />
          <stop offset="100%" stopColor="#EA580C" />
        </linearGradient>
      </defs>
      {/* Top knob */}
      <circle cx="40" cy="14" r="5.5" fill="#FFC542" />
      {/* Clapper sphere */}
      <circle cx="40" cy="63.5" r="7" fill="#EA580C" />
      <circle cx="38.5" cy="62" r="2.2" fill="#FFE082" fillOpacity="0.65" />
      {/* 3D Bell Dome */}
      <path
        d="M40 16C28.4 16 20 24.4 20 36V44.5L14.5 53.5C13.6 54.9 14.6 56.8 16.3 56.8H63.7C65.4 56.8 66.4 54.9 65.5 53.5L60 44.5V36C60 24.4 51.6 16 40 16Z"
        fill={`url(#bellDome_${uid})`}
        stroke={`url(#bellRim_${uid})`}
        strokeWidth="1.5"
      />
      {/* Glossy 3D Highlight Streak */}
      <path
        d="M27.5 38C27.5 29.8 31.8 23.8 37.5 22"
        stroke="#FFFFFF"
        strokeOpacity="0.65"
        strokeWidth="4"
        strokeLinecap="round"
      />
      {/* Notification Badge Dot */}
      <circle cx="57" cy="23" r="7.5" fill="#EF4444" stroke="#FFFFFF" strokeWidth="2.5" />
    </svg>
  );
};

/**
 * 13. Sculpted 3D Royal Shield Check (Card 3 Managed Growth)
 */
export const GlossyShieldBadgeIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`shBg_${uid}`} x1="6" y1="4" x2="34" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0084FF" />
          <stop offset="100%" stopColor="#5B3DF5" />
        </linearGradient>
      </defs>
      <path
        d="M20 4L33 9.5V19C33 27.6 27.4 34.4 20 36.5C12.6 34.4 7 27.6 7 19V9.5L20 4Z"
        fill={`url(#shBg_${uid})`}
      />
      <path
        d="M14.5 20.5L18.2 24.2L26 16.2"
        stroke="#FFFFFF"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

/**
 * 14. Sculpted 3D Star Medal (Hero Proof Chip)
 */
export const GlossyStarMedalIcon: React.FC<IconProps> = ({ className = 'w-10 h-10' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`stBg_${uid}`} x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#007BFF" />
          <stop offset="52%" stopColor="#6D28D9" />
          <stop offset="100%" stopColor="#FF6B2C" />
        </linearGradient>
      </defs>
      <rect x="6" y="6" width="52" height="52" rx="16" fill={`url(#stBg_${uid})`} />
      <ellipse cx="22" cy="15" rx="10" ry="4" transform="rotate(-18 22 15)" fill="#FFFFFF" fillOpacity="0.28" />
      <path
        d="M32 16L36.8 25.8L47.6 27.4L39.8 35L41.6 45.8L32 40.7L22.4 45.8L24.2 35L16.4 27.4L27.2 25.8L32 16Z"
        fill="#FFFFFF"
      />
    </svg>
  );
};

/**
 * 15. Sculpted 3D Globe / Performance Growth Badge (DarkDeviceReveal & ProcessScroller)
 */
export const GlossyGlobeAdsIcon: React.FC<IconProps> = ({ className = 'w-10 h-10' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`glBg_${uid}`} x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#EC4899" />
          <stop offset="100%" stopColor="#FF6B2C" />
        </linearGradient>
      </defs>
      <rect x="6" y="6" width="52" height="52" rx="16" fill={`url(#glBg_${uid})`} />
      <ellipse cx="22" cy="15" rx="10" ry="4" transform="rotate(-18 22 15)" fill="#FFFFFF" fillOpacity="0.28" />
      <circle cx="32" cy="32" r="14" stroke="#FFFFFF" strokeWidth="3" />
      <ellipse cx="32" cy="32" rx="6.5" ry="14" stroke="#FFFFFF" strokeWidth="2.5" />
      <path d="M18.5 32H45.5" stroke="#FFFFFF" strokeWidth="2.5" />
    </svg>
  );
};

/**
 * 16. Monumental Sculpted 3D Orbital Zero & Scale Emblem (KineticGuaranteeBand centerpiece)
 * Reads cleanly as the sculpted '0' in 100% with an engineered ascending growth-chevron core.
 */
export const AiplicityScaleEmblemIcon: React.FC<IconProps> = ({ className = 'w-20 h-20' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 96 96" fill="none" className={className} aria-hidden="true">
      <defs>
        {/* Sculpted outer 3D metallic-glass torus gradient */}
        <linearGradient id={`scRing_${uid}`} x1="12" y1="10" x2="86" y2="86" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="32%" stopColor="#0066FF" />
          <stop offset="68%" stopColor="#7C3AED" />
          <stop offset="100%" stopColor="#FF6B2C" />
        </linearGradient>
        {/* Top-left specular bevel highlight */}
        <linearGradient id={`scSpec_${uid}`} x1="16" y1="12" x2="72" y2="80" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
          <stop offset="40%" stopColor="#BAE6FD" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#FF8A4C" stopOpacity="0.45" />
        </linearGradient>
        {/* Recessed deep sapphire glass core */}
        <radialGradient id={`scCore_${uid}`} cx="36%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#1E348F" />
          <stop offset="55%" stopColor="#0C1442" />
          <stop offset="100%" stopColor="#060A24" />
        </radialGradient>
        {/* Ascending chevron metallic white-to-cyan sheen */}
        <linearGradient id={`scMark_${uid}`} x1="32" y1="28" x2="64" y2="66" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="65%" stopColor="#E0F2FE" />
          <stop offset="100%" stopColor="#7DD3FC" />
        </linearGradient>
        {/* Warm orbital sun dot echoing Aiplicity's brand mark */}
        <radialGradient id={`scOrb_${uid}`} cx="35%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#FFF3C4" />
          <stop offset="55%" stopColor="#FF8A3D" />
          <stop offset="100%" stopColor="#EC4899" />
        </radialGradient>
      </defs>

      {/* Outer sculpted 3D ring body */}
      <circle cx="48" cy="48" r="42" fill={`url(#scRing_${uid})`} />

      {/* Crisp bevel rim */}
      <circle
        cx="48"
        cy="48"
        r="40.5"
        stroke={`url(#scSpec_${uid})`}
        strokeWidth="2.4"
      />

      {/* Recessed inner obsidian-sapphire glass aperture (makes the ring unmistakably read as '0') */}
      <circle cx="48" cy="48" r="28" fill={`url(#scCore_${uid})`} />
      <circle
        cx="48"
        cy="48"
        r="28"
        stroke="#FFFFFF"
        strokeOpacity="0.22"
        strokeWidth="1.5"
      />

      {/* Subtle glass reflection arc inside the core */}
      <path
        d="M29 37C33.5 29 42 24.5 51.5 25.5"
        stroke="#FFFFFF"
        strokeOpacity="0.34"
        strokeWidth="3.2"
        strokeLinecap="round"
      />

      {/* Precision Ascending Scale / Code-Launch Mark inside core */}
      <path
        d="M36 56L56.5 35.5M56.5 35.5H42.5M56.5 35.5V49.5"
        stroke={`url(#scMark_${uid})`}
        strokeWidth="5.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M35.5 44.5L42.5 37.5"
        stroke="#38BDF8"
        strokeOpacity="0.7"
        strokeWidth="3.2"
        strokeLinecap="round"
      />

      {/* Sculpted orbital accent node on upper-right rim */}
      <circle cx="77" cy="21" r="6.5" fill={`url(#scOrb_${uid})`} />
      <circle cx="75.2" cy="19.2" r="2" fill="#FFFFFF" fillOpacity="0.85" />
    </svg>
  );
};

/**
 * 17. Sculpted 3D Growth Engine Core Emblem (Ecosystem Bento Card 1)
 */
export const GlossyRocketEngineIcon: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`engBg_${uid}`} x1="6" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#007BFF" />
          <stop offset="52%" stopColor="#6D28D9" />
          <stop offset="100%" stopColor="#FF5E62" />
        </linearGradient>
        <linearGradient id={`engRim_${uid}`} x1="10" y1="8" x2="54" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.1" />
        </linearGradient>
        <linearGradient id={`engFlame_${uid}`} x1="20" y1="44" x2="30" y2="34" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFE082" />
          <stop offset="100%" stopColor="#FF7A45" />
        </linearGradient>
      </defs>
      <rect x="5" y="5" width="54" height="54" rx="18" fill={`url(#engBg_${uid})`} />
      <rect x="6" y="6" width="52" height="52" rx="17" stroke={`url(#engRim_${uid})`} strokeWidth="2" />
      <ellipse cx="22" cy="15" rx="12" ry="4.5" transform="rotate(-18 22 15)" fill="#FFFFFF" fillOpacity="0.32" />
      {/* Thrust flare */}
      <path
        d="M21 43C18.5 40.5 18.5 36.8 21 34.4L24.5 31L33 39.5L29.6 43C27.2 45.5 23.5 45.5 21 43Z"
        fill={`url(#engFlame_${uid})`}
      />
      {/* Sculpted Rocket Fuselage */}
      <path
        d="M46.5 17.5C41.2 17.2 34.8 19.6 29.8 24.6L24.2 30.2L33.8 39.8L39.4 34.2C44.4 29.2 46.8 22.8 46.5 17.5Z"
        fill="#FFFFFF"
      />
      {/* Fins */}
      <path d="M26 28.5L19 29.5L23.5 34L26 28.5Z" fill="#E0E7FF" />
      <path d="M35.5 38L34.5 45L30 40.5L35.5 38Z" fill="#E0E7FF" />
      {/* Precision Cockpit Viewport */}
      <circle cx="37.5" cy="26.5" r="4" fill="#090F2E" />
      <circle cx="36.6" cy="25.6" r="1.4" fill="#38BDF8" />
    </svg>
  );
};

/**
 * 18. Sculpted 3D Live Attribution Analytics Emblem (Ecosystem Bento Card 2)
 */
export const GlossyAnalyticsPulseIcon: React.FC<IconProps> = ({ className = 'w-11 h-11' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`anBg_${uid}`} x1="6" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#10B981" />
          <stop offset="55%" stopColor="#059669" />
          <stop offset="100%" stopColor="#0284C7" />
        </linearGradient>
        <linearGradient id={`anRim_${uid}`} x1="10" y1="8" x2="54" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#A7F3D0" stopOpacity="0.12" />
        </linearGradient>
      </defs>
      <rect x="5" y="5" width="54" height="54" rx="18" fill={`url(#anBg_${uid})`} />
      <rect x="6" y="6" width="52" height="52" rx="17" stroke={`url(#anRim_${uid})`} strokeWidth="2" />
      <ellipse cx="22" cy="15" rx="12" ry="4.5" transform="rotate(-18 22 15)" fill="#FFFFFF" fillOpacity="0.3" />
      {/* Sculpted Ascending Bars */}
      <rect x="17" y="34" width="7" height="13" rx="3.5" fill="#FFFFFF" fillOpacity="0.55" />
      <rect x="28.5" y="27" width="7" height="20" rx="3.5" fill="#FFFFFF" fillOpacity="0.82" />
      <rect x="40" y="18" width="7" height="29" rx="3.5" fill="#FFFFFF" />
      {/* Rising Signal Spark */}
      <path
        d="M18 27L29 20.5L36 22.5L46 14.5"
        stroke="#FEF08A"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="46" cy="14.5" r="3" fill="#FEF08A" />
    </svg>
  );
};

/**
 * 19. Sculpted 3D Encrypted Security Vault Emblem (Ecosystem Bento Card 3)
 */
export const GlossyVaultLockIcon: React.FC<IconProps> = ({ className = 'w-11 h-11' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`vlBg_${uid}`} x1="6" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0084FF" />
          <stop offset="56%" stopColor="#4F46E5" />
          <stop offset="100%" stopColor="#1E1B4B" />
        </linearGradient>
        <linearGradient id={`vlRim_${uid}`} x1="10" y1="8" x2="54" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#BFDBFE" stopOpacity="0.14" />
        </linearGradient>
      </defs>
      <rect x="5" y="5" width="54" height="54" rx="18" fill={`url(#vlBg_${uid})`} />
      <rect x="6" y="6" width="52" height="52" rx="17" stroke={`url(#vlRim_${uid})`} strokeWidth="2" />
      <ellipse cx="22" cy="15" rx="12" ry="4.5" transform="rotate(-18 22 15)" fill="#FFFFFF" fillOpacity="0.28" />
      {/* Padlock Shackle */}
      <path
        d="M24 29V24C24 19.58 27.58 16 32 16C36.42 16 40 19.58 40 24V29"
        stroke="#E0E7FF"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      {/* Sculpted Lock Body */}
      <rect x="18" y="28" width="28" height="20" rx="6.5" fill="#FFFFFF" />
      {/* Keyhole + Glow Accent */}
      <circle cx="32" cy="36.5" r="3.2" fill="#090F2E" />
      <rect x="30.6" y="38.5" width="2.8" height="5" rx="1.4" fill="#090F2E" />
      <circle cx="43.5" cy="29.5" r="4" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="1.8" />
    </svg>
  );
};

/**
 * 20. Sculpted 3D SEO Search & Rank Lens Emblem (Process Step 02: SEO Engine)
 */
export const GlossySeoLensIcon: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`seoBg_${uid}`} x1="6" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#10B981" />
          <stop offset="52%" stopColor="#0284C7" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>
        <linearGradient id={`seoRim_${uid}`} x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#A7F3D0" stopOpacity="0.16" />
        </linearGradient>
      </defs>
      <rect x="5" y="5" width="54" height="54" rx="18" fill={`url(#seoBg_${uid})`} />
      <rect x="6" y="6" width="52" height="52" rx="17" stroke={`url(#seoRim_${uid})`} strokeWidth="2" />
      <ellipse cx="22" cy="15" rx="12" ry="4.5" transform="rotate(-18 22 15)" fill="#FFFFFF" fillOpacity="0.3" />
      {/* Magnifying Lens */}
      <circle cx="29" cy="29" r="12" fill="#FFFFFF" fillOpacity="0.18" stroke="#FFFFFF" strokeWidth="3.6" />
      {/* Rising Search Bars inside lens */}
      <rect x="23" y="30" width="3" height="5" rx="1.2" fill="#A7F3D0" />
      <rect x="27.5" y="26.5" width="3" height="8.5" rx="1.2" fill="#FFFFFF" />
      <rect x="32" y="23" width="3" height="12" rx="1.2" fill="#38BDF8" />
      {/* Lens Handle */}
      <path d="M38.5 38.5L47.5 47.5" stroke="#FFFFFF" strokeWidth="4.6" strokeLinecap="round" />
    </svg>
  );
};

/**
 * 21. Sculpted 3D Social Reels & Media Play Emblem (Process Step 05: Social & Reels)
 */
export const GlossyReelsPlayIcon: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`rlBg_${uid}`} x1="6" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF6B2C" />
          <stop offset="48%" stopColor="#EC4899" />
          <stop offset="100%" stopColor="#6D28D9" />
        </linearGradient>
        <linearGradient id={`rlRim_${uid}`} x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#FBCFE8" stopOpacity="0.16" />
        </linearGradient>
      </defs>
      <rect x="5" y="5" width="54" height="54" rx="18" fill={`url(#rlBg_${uid})`} />
      <rect x="6" y="6" width="52" height="52" rx="17" stroke={`url(#rlRim_${uid})`} strokeWidth="2" />
      <ellipse cx="22" cy="15" rx="12" ry="4.5" transform="rotate(-18 22 15)" fill="#FFFFFF" fillOpacity="0.32" />
      {/* Reels Clapper Frame */}
      <rect x="17" y="18" width="30" height="28" rx="8" fill="#FFFFFF" fillOpacity="0.18" stroke="#FFFFFF" strokeWidth="2.4" />
      <path d="M18 26H46" stroke="#FFFFFF" strokeWidth="2.2" strokeOpacity="0.85" />
      <path d="M25 18.5L28 25.5M35 18.5L38 25.5" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
      {/* Crisp Play Triangle */}
      <path d="M29 31.2L39 36.2L29 41.2V31.2Z" fill="#FFFFFF" />
    </svg>
  );
};

/**
 * 22. Sculpted 3D Brand Collaboration & Partner Rings Emblem (Process Step 07: Brand Collabs)
 */
export const GlossyCreatorCollabIcon: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`ccBg_${uid}`} x1="6" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#059669" />
          <stop offset="52%" stopColor="#007BFF" />
          <stop offset="100%" stopColor="#5B3DF5" />
        </linearGradient>
        <linearGradient id={`ccRim_${uid}`} x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#BFDBFE" stopOpacity="0.16" />
        </linearGradient>
      </defs>
      <rect x="5" y="5" width="54" height="54" rx="18" fill={`url(#ccBg_${uid})`} />
      <rect x="6" y="6" width="52" height="52" rx="17" stroke={`url(#ccRim_${uid})`} strokeWidth="2" />
      <ellipse cx="22" cy="15" rx="12" ry="4.5" transform="rotate(-18 22 15)" fill="#FFFFFF" fillOpacity="0.3" />
      {/* Interlocking Partner Rings */}
      <circle cx="26.5" cy="33" r="10" stroke="#FFFFFF" strokeWidth="3.6" fill="#FFFFFF" fillOpacity="0.14" />
      <circle cx="37.5" cy="33" r="10" stroke="#A7F3D0" strokeWidth="3.6" fill="#38BDF8" fillOpacity="0.16" />
      {/* Spark Node at Intersection */}
      <path d="M32 27.5L33.4 31.6L37.5 33L33.4 34.4L32 38.5L30.6 34.4L26.5 33L30.6 31.6L32 27.5Z" fill="#FFFFFF" />
    </svg>
  );
};




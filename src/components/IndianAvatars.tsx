import React, { useId } from 'react';

export type IndianAvatarId = 'rohan' | 'ananya' | 'vikram' | 'priya' | 'siddharth';

interface IndianFounderAvatarProps {
  avatarId: IndianAvatarId;
  name: string;
  className?: string;
}

export const IndianFounderAvatar: React.FC<IndianFounderAvatarProps> = ({
  avatarId,
  name,
  className = 'w-12 h-12',
}) => {
  const uid = useId().replace(/:/g, '');

  if (avatarId === 'rohan') {
    // Rohan Kulkarni — Bengaluru SaaS Founder (navy blazer, light-blue shirt, warm medium-brown skin, short neat beard)
    return (
      <svg
        viewBox="0 0 80 80"
        fill="none"
        role="img"
        aria-label={`${name} portrait`}
        className={className}
      >
        <defs>
          <linearGradient id={`bg_${uid}`} x1="0" y1="0" x2="80" y2="80" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E6F0FF" />
            <stop offset="100%" stopColor="#D6E0FF" />
          </linearGradient>
          <linearGradient id={`coat_${uid}`} x1="16" y1="54" x2="64" y2="80" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#172554" />
            <stop offset="100%" stopColor="#090F2E" />
          </linearGradient>
          <clipPath id={`clip_${uid}`}>
            <rect width="80" height="80" rx="18" />
          </clipPath>
        </defs>
        <g clipPath={`url(#clip_${uid})`}>
          <rect width="80" height="80" fill={`url(#bg_${uid})`} />
          <circle cx="62" cy="18" r="22" fill="#3B82F6" fillOpacity="0.14" />
          {/* Shoulders & Navy Blazer */}
          <path d="M12 82C14 63 25 56 40 56C55 56 66 63 68 82H12Z" fill={`url(#coat_${uid})`} />
          {/* Sky-blue Shirt V-neck */}
          <path d="M31 57L40 74L49 57H31Z" fill="#DBEAFE" />
          <path d="M34 57L40 65L46 57" stroke="#93C5FD" strokeWidth="1.5" />
          {/* Neck */}
          <rect x="34" y="47" width="12" height="12" rx="5" fill="#B87A52" />
          <path d="M34 52C37 54 43 54 46 52V49H34V52Z" fill="#9A5F3C" fillOpacity="0.45" />
          {/* Ears */}
          <circle cx="23.5" cy="36" r="4" fill="#C2835B" />
          <circle cx="56.5" cy="36" r="4" fill="#C2835B" />
          {/* Face */}
          <rect x="24" y="19" width="32" height="35" rx="15" fill="#C98A61" />
          {/* Soft Beard / Stubble Shadow */}
          <path d="M25 39C25 48 31.5 54 40 54C48.5 54 55 48 55 39V42C55 49 48.5 54.5 40 54.5C31.5 54.5 25 49 25 42V39Z" fill="#2A1D18" fillOpacity="0.82" />
          <path d="M26 42C28 49 33 52.5 40 52.5C47 52.5 52 49 54 42C52 46.5 46.5 48.5 40 48.5C33.5 48.5 28 46.5 26 42Z" fill="#2A1D18" fillOpacity="0.28" />
          {/* Styled Hair */}
          <path d="M23 32C22 21 29 14 40 14C51 14 58 21 57 32C55 26 51 22 44 21C37 20 31 22 26 26C24.5 27.5 23.8 29.5 23 32Z" fill="#18151A" />
          <path d="M29 17.5C35 15 44 15 51 18.5" stroke="#332E3A" strokeWidth="2" strokeLinecap="round" />
          {/* Brows */}
          <path d="M29.5 31.5C31.5 30.2 34.5 30.2 36.5 31.2" stroke="#1E1716" strokeWidth="1.9" strokeLinecap="round" />
          <path d="M43.5 31.2C45.5 30.2 48.5 30.2 50.5 31.5" stroke="#1E1716" strokeWidth="1.9" strokeLinecap="round" />
          {/* Eyes */}
          <circle cx="33" cy="35.2" r="2" fill="#161112" />
          <circle cx="33.7" cy="34.5" r="0.6" fill="#FFFFFF" />
          <circle cx="47" cy="35.2" r="2" fill="#161112" />
          <circle cx="47.7" cy="34.5" r="0.6" fill="#FFFFFF" />
          {/* Nose */}
          <path d="M40 35.5V40.5C40 41.3 39.2 41.8 38.4 41.8" stroke="#9B603D" strokeWidth="1.5" strokeLinecap="round" />
          {/* Mustache & Warm Smile */}
          <path d="M35.2 43.4C37.5 42.3 42.5 42.3 44.8 43.4" stroke="#241916" strokeWidth="2" strokeLinecap="round" />
          <path d="M35.5 45.2C37.6 47.4 42.4 47.4 44.5 45.2" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      </svg>
    );
  }

  if (avatarId === 'ananya') {
    // Ananya Deshmukh — Mumbai D2C Brand Founder (flowing wavy dark hair, subtle bindi, pearl earrings, modern ivory/rose blazer)
    return (
      <svg
        viewBox="0 0 80 80"
        fill="none"
        role="img"
        aria-label={`${name} portrait`}
        className={className}
      >
        <defs>
          <linearGradient id={`bg_${uid}`} x1="0" y1="0" x2="80" y2="80" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFF0F5" />
            <stop offset="100%" stopColor="#EDE9FE" />
          </linearGradient>
          <linearGradient id={`blazer_${uid}`} x1="16" y1="56" x2="64" y2="80" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#4C1D95" />
            <stop offset="100%" stopColor="#7C3AED" />
          </linearGradient>
          <clipPath id={`clip_${uid}`}>
            <rect width="80" height="80" rx="18" />
          </clipPath>
        </defs>
        <g clipPath={`url(#clip_${uid})`}>
          <rect width="80" height="80" fill={`url(#bg_${uid})`} />
          <circle cx="18" cy="16" r="20" fill="#EC4899" fillOpacity="0.12" />
          {/* Back Flowing Hair */}
          <path d="M18 35C18 19 27 13 40 13C53 13 62 19 62 35C62 49 60 60 56 64H24C20 60 18 49 18 35Z" fill="#1A151B" />
          {/* Shoulders & Modern Plum Blazer */}
          <path d="M13 82C15 64 26 57 40 57C54 57 65 64 67 82H13Z" fill={`url(#blazer_${uid})`} />
          <path d="M32 58L40 73L48 58H32Z" fill="#FFF7ED" />
          {/* Delicate Gold Necklace */}
          <path d="M33.5 59.5C36 63.5 44 63.5 46.5 59.5" stroke="#F59E0B" strokeWidth="1.3" strokeLinecap="round" />
          {/* Neck */}
          <rect x="35" y="48" width="10" height="12" rx="4.5" fill="#CE926B" />
          {/* Gold-Pearl Drop Earrings */}
          <circle cx="24" cy="40.5" r="2.2" fill="#FDE68A" stroke="#D97706" strokeWidth="0.9" />
          <circle cx="56" cy="40.5" r="2.2" fill="#FDE68A" stroke="#D97706" strokeWidth="0.9" />
          {/* Face */}
          <rect x="25" y="20" width="30" height="33" rx="14.5" fill="#D89B73" />
          {/* Side-Parted Front Hair */}
          <path d="M24 31C24 21 31 15 41 15C50 15 56 21 56 31C52 24.5 46 21.5 38 22.5C31 23.5 27 26.5 24 31Z" fill="#1A151B" />
          {/* Subtle Classic Maroon Bindi */}
          <circle cx="40" cy="29.3" r="1.4" fill="#BE123C" />
          {/* Arched Brows */}
          <path d="M29.8 32C31.8 30.8 34.4 30.9 36.2 31.8" stroke="#1E1716" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M43.8 31.8C45.6 30.9 48.2 30.8 50.2 32" stroke="#1E1716" strokeWidth="1.6" strokeLinecap="round" />
          {/* Eyes with Subtle Kajal Wing */}
          <circle cx="33.2" cy="35.6" r="1.9" fill="#161112" />
          <circle cx="33.8" cy="35" r="0.55" fill="#FFFFFF" />
          <circle cx="46.8" cy="35.6" r="1.9" fill="#161112" />
          <circle cx="47.4" cy="35" r="0.55" fill="#FFFFFF" />
          {/* Soft Blush */}
          <ellipse cx="29.5" cy="40.5" rx="3" ry="1.6" fill="#E11D48" fillOpacity="0.16" />
          <ellipse cx="50.5" cy="40.5" rx="3" ry="1.6" fill="#E11D48" fillOpacity="0.16" />
          {/* Nose */}
          <path d="M40 36V40.2C40 40.9 39.4 41.3 38.8 41.3" stroke="#AD6E48" strokeWidth="1.35" strokeLinecap="round" />
          {/* Warm Smile */}
          <path d="M35.5 44.5C37.8 47 42.2 47 44.5 44.5" stroke="#9F1239" strokeWidth="1.9" strokeLinecap="round" />
        </g>
      </svg>
    );
  }

  if (avatarId === 'vikram') {
    // Vikramaditya Nair — Hyderabad Managing Partner (sharp Bandhgala/Mandarin blazer, neatly groomed beard, warm bronze skin)
    return (
      <svg
        viewBox="0 0 80 80"
        fill="none"
        role="img"
        aria-label={`${name} portrait`}
        className={className}
      >
        <defs>
          <linearGradient id={`bg_${uid}`} x1="0" y1="0" x2="80" y2="80" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E6FAF5" />
            <stop offset="100%" stopColor="#E0F2FE" />
          </linearGradient>
          <linearGradient id={`jacket_${uid}`} x1="14" y1="54" x2="66" y2="80" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1E293B" />
            <stop offset="100%" stopColor="#0F172A" />
          </linearGradient>
          <clipPath id={`clip_${uid}`}>
            <rect width="80" height="80" rx="18" />
          </clipPath>
        </defs>
        <g clipPath={`url(#clip_${uid})`}>
          <rect width="80" height="80" fill={`url(#bg_${uid})`} />
          <circle cx="64" cy="16" r="20" fill="#0EA5E9" fillOpacity="0.14" />
          {/* Bandhgala Collar Jacket */}
          <path d="M11 82C13 62 24 56 40 56C56 56 67 62 69 82H11Z" fill={`url(#jacket_${uid})`} />
          <path d="M32 56H48V63C48 64.5 44.5 66 40 66C35.5 66 32 64.5 32 63V56Z" fill="#334155" />
          {/* Pocket Square Accent */}
          <path d="M51 69L58 67L59 71L52 72L51 69Z" fill="#38BDF8" />
          {/* Neck */}
          <rect x="34" y="47" width="12" height="11" rx="5" fill="#A66A46" />
          {/* Ears */}
          <circle cx="23.5" cy="36" r="4" fill="#B2744E" />
          <circle cx="56.5" cy="36" r="4" fill="#B2744E" />
          {/* Face */}
          <rect x="24" y="19" width="32" height="35" rx="14.5" fill="#BC7D56" />
          {/* Groomed Full Beard & Moustache */}
          <path d="M24.5 37.5C24.5 48.5 31 55 40 55C49 55 55.5 48.5 55.5 37.5V41.5C55.5 50 48.8 55.5 40 55.5C31.2 55.5 24.5 50 24.5 41.5V37.5Z" fill="#1C1917" />
          <path d="M25.5 41C27.5 50 32.8 54 40 54C47.2 54 52.5 50 54.5 41C52.5 45.2 47.5 47.5 40 47.5C32.5 47.5 27.5 45.2 25.5 41Z" fill="#1C1917" fillOpacity="0.92" />
          {/* Hair with subtle salt-and-pepper temple */}
          <path d="M23 32C22.5 20.5 29.5 14 40 14C50.5 14 57.5 20.5 57 32C54.5 25.5 50 22 40 21.5C30 22 25.5 25.5 23 32Z" fill="#18181B" />
          <path d="M24 28.5L26 32" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M56 28.5L54 32" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" />
          {/* Brows */}
          <path d="M29.2 31.2H36.2" stroke="#18181B" strokeWidth="2" strokeLinecap="round" />
          <path d="M43.8 31.2H50.8" stroke="#18181B" strokeWidth="2" strokeLinecap="round" />
          {/* Eyes */}
          <circle cx="33" cy="35" r="2" fill="#141112" />
          <circle cx="33.6" cy="34.4" r="0.6" fill="#FFFFFF" />
          <circle cx="47" cy="35" r="2" fill="#141112" />
          <circle cx="47.6" cy="34.4" r="0.6" fill="#FFFFFF" />
          {/* Nose */}
          <path d="M40 35.5V40.5C40 41.2 39.2 41.7 38.4 41.7" stroke="#8C5332" strokeWidth="1.5" strokeLinecap="round" />
          {/* Smile inside beard */}
          <path d="M35.5 45.3C37.8 47.2 42.2 47.2 44.5 45.3" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" />
        </g>
      </svg>
    );
  }

  if (avatarId === 'priya') {
    // Dr. Priya Menon — Pune Healthcare Director (neat low bun, round gold spectacles, small bindi, teal-slate blazer)
    return (
      <svg
        viewBox="0 0 80 80"
        fill="none"
        role="img"
        aria-label={`${name} portrait`}
        className={className}
      >
        <defs>
          <linearGradient id={`bg_${uid}`} x1="0" y1="0" x2="80" y2="80" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#EEF2FF" />
            <stop offset="100%" stopColor="#E0F2FE" />
          </linearGradient>
          <clipPath id={`clip_${uid}`}>
            <rect width="80" height="80" rx="18" />
          </clipPath>
        </defs>
        <g clipPath={`url(#clip_${uid})`}>
          <rect width="80" height="80" fill={`url(#bg_${uid})`} />
          {/* Low Hair Bun */}
          <circle cx="40" cy="49" r="14" fill="#1B161C" />
          {/* Teal-Slate Clinical Blazer */}
          <path d="M13 82C15 64 26 57 40 57C54 57 65 64 67 82H13Z" fill="#0F766E" />
          <path d="M32 58L40 73L48 58H32Z" fill="#FFFFFF" />
          {/* Neck */}
          <rect x="35" y="47" width="10" height="12" rx="4.5" fill="#C48862" />
          {/* Face */}
          <rect x="25" y="20" width="30" height="33" rx="14.5" fill="#CE916B" />
          {/* Pulled-back Hair */}
          <path d="M23.5 33C23 20 30 14 40 14C50 14 57 20 56.5 33C53.5 25 48 21.5 40 21.5C32 21.5 26.5 25 23.5 33Z" fill="#1B161C" />
          {/* Subtle Bindi */}
          <circle cx="40" cy="29" r="1.3" fill="#0F766E" />
          {/* Round Gold Spectacles */}
          <circle cx="33" cy="35.5" r="5" stroke="#B45309" strokeWidth="1.5" fill="#FFFFFF" fillOpacity="0.18" />
          <circle cx="47" cy="35.5" r="5" stroke="#B45309" strokeWidth="1.5" fill="#FFFFFF" fillOpacity="0.18" />
          <path d="M38 35.5H42" stroke="#B45309" strokeWidth="1.4" />
          {/* Eyes */}
          <circle cx="33" cy="35.5" r="1.8" fill="#161112" />
          <circle cx="47" cy="35.5" r="1.8" fill="#161112" />
          {/* Smile */}
          <path d="M35.8 44.8C38 47 42 47 44.2 44.8" stroke="#881337" strokeWidth="1.8" strokeLinecap="round" />
        </g>
      </svg>
    );
  }

  // Siddharth Verma — Gurugram Agency Founder (modern dark-indigo blazer over crisp white tee, tapered hair, warm golden-brown skin)
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      role="img"
      aria-label={`${name} portrait`}
      className={className}
    >
      <defs>
        <linearGradient id={`bg_${uid}`} x1="0" y1="0" x2="80" y2="80" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#EFF6FF" />
          <stop offset="100%" stopColor="#F5F3FF" />
        </linearGradient>
        <clipPath id={`clip_${uid}`}>
          <rect width="80" height="80" rx="18" />
        </clipPath>
      </defs>
      <g clipPath={`url(#clip_${uid})`}>
        <rect width="80" height="80" fill={`url(#bg_${uid})`} />
        <path d="M12 82C14 63 25 56 40 56C55 56 66 63 68 82H12Z" fill="#312E81" />
        <path d="M33 56C35 61 45 61 47 56L46 78H34L33 56Z" fill="#F8FAFC" />
        <rect x="34.5" y="47" width="11" height="11" rx="5" fill="#C4855C" />
        <circle cx="24" cy="36" r="3.8" fill="#CC8E65" />
        <circle cx="56" cy="36" r="3.8" fill="#CC8E65" />
        <rect x="24.5" y="19.5" width="31" height="34" rx="14.5" fill="#D4956C" />
        {/* Light trimmed beard */}
        <path d="M26 42C28 49.5 33 53 40 53C47 53 52 49.5 54 42C51.5 46.5 46.5 48.5 40 48.5C33.5 48.5 28.5 46.5 26 42Z" fill="#29211E" fillOpacity="0.4" />
        {/* Modern Quiff Hair */}
        <path d="M23.5 32C22.5 20 29 13 40.5 13C51 13 57.5 20 56.5 32C54 25 49 21 41 21C32.5 21 27 25 23.5 32Z" fill="#18151A" />
        <circle cx="33.5" cy="35.2" r="1.9" fill="#161112" />
        <circle cx="46.5" cy="35.2" r="1.9" fill="#161112" />
        <path d="M35.5 44.8C37.8 47 42.2 47 44.5 44.8" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" />
      </g>
    </svg>
  );
};

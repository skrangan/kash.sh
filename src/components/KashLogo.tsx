import React, { useId } from 'react';

interface KashLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
  subtitle?: string;
}

export const KashLogo: React.FC<KashLogoProps> = ({
  size = 'md',
  showWordmark = true,
  subtitle,
}) => {
  const uid = useId().replace(/:/g, '');

  const sizeMap = {
    sm: { box: 'w-8 h-8', wordmark: 'text-lg', sub: 'text-[10px]' },
    md: { box: 'w-10 h-10', wordmark: 'text-xl', sub: 'text-[11px]' },
    lg: { box: 'w-14 h-14', wordmark: 'text-3xl', sub: 'text-xs' },
  };

  const dims = sizeMap[size];

  return (
    <div className="inline-flex items-center gap-3 group select-none">
      {/* Custom Colorful Prism Squircle Mark */}
      <div
        className={`${dims.box} rounded-2xl shadow-sm shadow-slate-900/5 transition-all duration-300 ease-out group-hover:scale-105 group-hover:-rotate-3 group-hover:shadow-md shrink-0`}
      >
        <svg viewBox="0 0 64 64" fill="none" className="w-full h-full">
          <defs>
            <linearGradient id={`bg-${uid}`} x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#f5f5f7" />
            </linearGradient>
            <linearGradient id={`stem-${uid}`} x1="16" y1="14" x2="26" y2="50" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0071e3" />
              <stop offset="100%" stopColor="#7c3aed" />
            </linearGradient>
            <linearGradient id={`top-${uid}`} x1="26" y1="32" x2="48" y2="14" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#7c3aed" />
              <stop offset="60%" stopColor="#f43f5e" />
              <stop offset="100%" stopColor="#f59e0b" />
            </linearGradient>
            <linearGradient id={`bot-${uid}`} x1="26" y1="32" x2="48" y2="50" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0071e3" />
              <stop offset="100%" stopColor="#10b981" />
            </linearGradient>
          </defs>

          <rect
            x="2"
            y="2"
            width="60"
            height="60"
            rx="16"
            fill={`url(#bg-${uid})`}
            stroke="rgba(0,0,0,0.08)"
            strokeWidth="2"
          />

          {/* Prism K Vertical Stem */}
          <rect x="17" y="15" width="8.5" height="34" rx="4.25" fill={`url(#stem-${uid})`} />

          {/* Upper Arm */}
          <path
            d="M26.5 31.5 L42.5 16.5 C44.2 14.9 46.8 15 48.3 16.7 C49.8 18.4 49.7 21 48 22.5 L31.5 37.5 Z"
            fill={`url(#top-${uid})`}
          />

          {/* Lower Arm */}
          <path
            d="M25.5 33.5 L41.5 48.5 C43.2 50.1 45.8 50 47.3 48.3 C48.8 46.6 48.7 44 47 42.5 L30.5 27.5 Z"
            fill={`url(#bot-${uid})`}
            opacity="0.92"
          />

          {/* .sh Accent Spark */}
          <circle cx="48" cy="46.5" r="4.5" fill="#10b981" stroke="#ffffff" strokeWidth="1.5" />
        </svg>
      </div>

      {/* Wordmark */}
      {showWordmark && (
        <div className="flex flex-col">
          <div className="flex items-center leading-none">
            <span className={`${dims.wordmark} font-extrabold tracking-tight text-[#1d1d1f]`}>
              kash
            </span>
            <span className={`${dims.wordmark} font-extrabold tracking-tight apple-gradient-text`}>
              .sh
            </span>
          </div>
          {subtitle && (
            <span className={`${dims.sub} font-medium text-[#6e6e73] mt-0.5 tracking-tight`}>
              {subtitle}
            </span>
          )}
        </div>
      )}
    </div>
  );
};

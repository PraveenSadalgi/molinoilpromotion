import React from 'react';

interface MolinolLogoProps {
  size?: 'sm' | 'md' | 'lg';
  centered?: boolean;
}

export const MolinolLogo: React.FC<MolinolLogoProps> = ({
  size = 'md',
  centered = false,
}) => {
  const iconSizes = {
    sm: 'w-9 h-9',
    md: 'w-11 h-11 sm:w-12 sm:h-12',
    lg: 'w-14 h-14',
  };

  const titleSizes = {
    sm: 'text-xl tracking-tight',
    md: 'text-2xl sm:text-3xl tracking-tight',
    lg: 'text-3xl sm:text-4xl tracking-tight',
  };

  const subtitleSizes = {
    sm: 'text-[9px] tracking-[0.22em]',
    md: 'text-[10px] sm:text-[11px] tracking-[0.24em]',
    lg: 'text-xs tracking-[0.26em]',
  };

  return (
    <div
      className={`inline-flex items-center gap-2.5 sm:gap-3 select-none ${
        centered ? 'justify-center' : ''
      }`}
    >
      {/* Original MOLINOL Red Square Mark with Yellow M & Black Top Notch */}
      <svg
        viewBox="0 0 100 100"
        className={`${iconSizes[size]} shrink-0 rounded-[4px] shadow-[0_0_20px_rgba(227,6,19,0.4)]`}
        aria-hidden="true"
      >
        <rect x="0" y="0" width="100" height="100" rx="6" fill="#E30613" />
        {/* Inner red frame highlight */}
        <rect
          x="2"
          y="2"
          width="96"
          height="96"
          rx="4"
          fill="none"
          stroke="rgba(255,255,255,0.22)"
          strokeWidth="2"
        />
        {/* Bold Yellow M */}
        <path
          d="M14 86 V14 H33 L50 47 L67 14 H86 V86 H68 V45 L50 76 L32 45 V86 Z"
          fill="#FFEB00"
        />
        {/* Signature Black Inverted Triangle Notch at Top Center */}
        <polygon points="36,4 64,4 50,28" fill="#111111" />
      </svg>

      {/* Wordmark & Subtitle */}
      <div className="flex flex-col leading-none text-left">
        <div className="flex items-start">
          <span
            className={`font-black text-white ${titleSizes[size]} leading-[0.9]`}
            style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
          >
            MOLINOL
          </span>
          <span className="text-[10px] sm:text-xs font-bold text-[#FFD700] ml-0.5 -mt-0.5">
            ®
          </span>
        </div>
        <span
          className={`font-semibold text-[#FFEB00] uppercase mt-1 ${subtitleSizes[size]}`}
        >
          GERMAN LUBRICANTS
        </span>
      </div>
    </div>
  );
};

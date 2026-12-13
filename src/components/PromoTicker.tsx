import React from 'react';

const TICKER_TEXT =
  '₹50 OFF ✦ ₹100 OFF ✦ ₹150 OFF ✦ UP TO ₹200 OFF ✦ EXCITING IN-STORE OFFERS ✦';

export const PromoTicker: React.FC = () => {
  return (
    <div
      className="relative w-full overflow-hidden bg-[#FFEB00] text-[#111111] border-y-2 border-[#E30613] py-2.5 sm:py-3 select-none"
      aria-label="Promotional offers ticker"
    >
      <div className="animate-ticker flex items-center whitespace-nowrap">
        {[0, 1, 2, 3].map((idx) => (
          <span
            key={idx}
            className="font-display font-extrabold text-base sm:text-lg tracking-[0.12em] uppercase px-4"
            aria-hidden={idx > 0}
          >
            {TICKER_TEXT}
          </span>
        ))}
      </div>
    </div>
  );
};

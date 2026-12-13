import React from 'react';
import { MapPin } from 'lucide-react';
import { STORE_CONFIG } from '../config/storeConfig';

export const MobileStickyCta: React.FC = () => {
  const handleClick = () => {
    if (STORE_CONFIG.googleMapsUrl) {
      window.open(STORE_CONFIG.googleMapsUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    const target = document.getElementById('store-info') ?? document.getElementById('visit-store');
    target?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-2 bg-gradient-to-t from-[#111111] via-[#111111]/95 to-transparent pointer-events-none">
      <button
        type="button"
        onClick={handleClick}
        className="pointer-events-auto w-full flex items-center justify-center gap-2 rounded-full bg-[#FFEB00] active:scale-[0.98] text-[#111111] font-display font-black text-base tracking-wide uppercase py-3.5 px-5 shadow-[0_8px_28px_rgba(255,235,0,0.35)] border-2 border-[#111111] cursor-pointer"
      >
        <MapPin className="w-4 h-4 text-[#E30613] shrink-0" />
        <span>Offers Up to ₹200 | Visit Our Store</span>
      </button>
    </div>
  );
};

import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Store, MapPin, ArrowRight, ExternalLink } from 'lucide-react';
import { STORE_CONFIG } from '../config/storeConfig';

export const VisitStoreSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [highlighted, setHighlighted] = useState(false);

  const handleVisitStoreClick = () => {
    if (STORE_CONFIG.googleMapsUrl) {
      window.open(STORE_CONFIG.googleMapsUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    const el = document.getElementById('store-info');
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'center' });
      setHighlighted(true);
      window.setTimeout(() => setHighlighted(false), 1800);
    }
  };

  return (
    <section
      id="visit-store"
      className="relative bg-[#FFEB00] text-[#111111] py-14 sm:py-20 px-4 sm:px-6 overflow-hidden"
    >
      {/* Subtle diagonal racing accent */}
      <div
        className="pointer-events-none absolute top-0 left-0 right-0 h-2 bg-[#E30613]"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        {/* Animated Store Icon + Gift Emojis */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.85 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="inline-flex items-center justify-center gap-3 mb-4"
        >
          <motion.span
            className="text-2xl sm:text-3xl"
            animate={
              prefersReducedMotion
                ? undefined
                : { y: [-3, 3, -3], rotate: [-8, 8, -8] }
            }
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
            aria-hidden="true"
          >
            🎁
          </motion.span>

          <motion.div
            animate={
              prefersReducedMotion
                ? undefined
                : { scale: [1, 1.07, 1] }
            }
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#111111] text-[#FFEB00] flex items-center justify-center shadow-[0_10px_24px_rgba(17,17,17,0.25)]"
          >
            <Store className="w-7 h-7 sm:w-8 sm:h-8" />
          </motion.div>

          <motion.span
            className="text-2xl sm:text-3xl"
            animate={
              prefersReducedMotion
                ? undefined
                : { y: [3, -3, 3], rotate: [8, -8, 8] }
            }
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
            aria-hidden="true"
          >
            🎁
          </motion.span>
        </motion.div>

        {/* Small Heading */}
        <p className="font-display font-extrabold text-xs sm:text-sm tracking-[0.18em] uppercase text-[#E30613]">
          🎁 YOUR NEXT PURCHASE COULD SAVE YOU MORE!
        </p>

        {/* Main Heading */}
        <h2 className="mt-2 font-display font-black text-4xl sm:text-6xl tracking-tight leading-[0.95] text-[#111111] uppercase">
          Great Products.
          <br />
          Even Better Prices.
        </h2>

        {/* Supporting Description */}
        <p className="mt-4 text-sm sm:text-lg font-medium text-[#111111]/85 max-w-xl mx-auto leading-relaxed">
          Visit our store to discover the best prices, explore our premium lubricant
          range and avail exciting offers of up to ₹200 on eligible products.
        </p>

        {/* Main Pulsing CTA Button */}
        <div className="mt-7 sm:mt-8 flex justify-center">
          <button
            type="button"
            onClick={handleVisitStoreClick}
            className="animate-cta-pulse inline-flex items-center justify-center gap-2.5 rounded-full bg-[#111111] hover:bg-[#1f1f1f] active:scale-[0.97] text-[#FFEB00] font-display font-extrabold text-xl sm:text-2xl tracking-wider uppercase px-8 py-4 sm:px-10 sm:py-4.5 shadow-[0_14px_30px_rgba(17,17,17,0.3)] transition cursor-pointer min-h-[56px]"
          >
            <MapPin className="w-5 h-5 sm:w-6 sm:h-6 text-[#FFEB00]" />
            <span>Visit Our Store</span>
            {STORE_CONFIG.googleMapsUrl ? (
              <ExternalLink className="w-5 h-5" />
            ) : (
              <ArrowRight className="w-5 h-5" />
            )}
          </button>
        </div>

        {/* Secondary Message */}
        <p className="mt-5 font-display font-extrabold text-sm sm:text-base tracking-[0.12em] uppercase text-[#111111]/90">
          More Savings. More Performance. More Value.
        </p>

        {/* Configurable Store Information Section */}
        <div
          id="store-info"
          className={`mt-8 max-w-lg mx-auto rounded-2xl bg-[#111111] text-white p-5 sm:p-6 text-left border-2 transition-all duration-500 ${
            highlighted
              ? 'border-[#E30613] shadow-[0_0_0_4px_rgba(227,6,19,0.35)] scale-[1.01]'
              : 'border-[#111111]'
          }`}
        >
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-[#FFEB00]/15 border border-[#FFEB00]/40 flex items-center justify-center shrink-0 mt-0.5">
              <MapPin className="w-5 h-5 text-[#FFEB00]" />
            </div>
            <div>
              <h3 className="font-display font-extrabold text-lg sm:text-xl tracking-wide text-[#FFEB00] uppercase">
                {STORE_CONFIG.storeName}
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-white/80 leading-relaxed">
                {STORE_CONFIG.storeNote}
              </p>
              {STORE_CONFIG.googleMapsUrl && (
                <a
                  href={STORE_CONFIG.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#FFEB00] hover:underline"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

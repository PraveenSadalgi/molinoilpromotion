import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Tag, Sparkles } from 'lucide-react';
import { OFFER_STAGES } from '../config/storeConfig';

export const OfferCardsSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="offers"
      className="relative py-12 sm:py-16 px-4 sm:px-6 max-w-5xl mx-auto"
    >
      {/* Section Header */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.45 }}
        className="text-center mb-8 sm:mb-10"
      >
        <div className="inline-flex items-center gap-1.5 rounded-full bg-[#FFD700]/10 border border-[#FFD700]/30 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FFD700] mb-3">
          <Tag className="w-3.5 h-3.5" />
          <span>In-Store Offer Tiers</span>
        </div>
        <h2 className="font-display font-black text-3xl sm:text-5xl tracking-tight text-white uppercase">
          More Reasons to <span className="text-[#FFEB00]">Celebrate!</span>
        </h2>
        <p className="mt-2 text-xs sm:text-sm text-white/60 max-w-md mx-auto">
          Possible promotional discounts available across eligible MOLINOL® packs at participating stores.
        </p>
      </motion.div>

      {/* 4 Offer Cards Grid — ₹200 card stands out visually */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 items-stretch">
        {OFFER_STAGES.map((offer, index) => {
          const isTopOffer = offer.amount === 200;
          const isRedAccent = offer.amount === 150;

          return (
            <motion.div
              key={offer.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: prefersReducedMotion ? 0 : index * 0.08,
              }}
              whileHover={
                prefersReducedMotion
                  ? undefined
                  : { y: -6, scale: isTopOffer ? 1.04 : 1.02 }
              }
              whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
              className={`relative flex flex-col justify-between rounded-2xl transition-shadow ${
                isTopOffer
                  ? 'p-[2px] animated-gold-border shadow-[0_12px_40px_rgba(255,215,0,0.28)] lg:scale-[1.06] z-10'
                  : isRedAccent
                  ? 'border border-[#E30613]/60 bg-gradient-to-b from-[#231214] to-[#141414] shadow-[0_8px_24px_rgba(227,6,19,0.16)]'
                  : offer.amount === 100
                  ? 'border border-[#FFD700]/45 bg-gradient-to-b from-[#201c10] to-[#141414] shadow-[0_8px_24px_rgba(255,215,0,0.12)]'
                  : 'border border-white/15 bg-gradient-to-b from-[#1b1b1b] to-[#131313]'
              }`}
            >
              <div
                className={`relative h-full rounded-[14px] px-5 py-6 flex flex-col items-center text-center overflow-hidden ${
                  isTopOffer
                    ? 'bg-gradient-to-b from-[#241f0f] via-[#171510] to-[#111111]'
                    : ''
                }`}
              >
                {/* Discount Tag Notch Header */}
                <div className="w-full flex items-center justify-between mb-4">
                  <span
                    className={`inline-flex items-center gap-1 rounded-r-full -ml-5 pl-5 pr-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] ${
                      isTopOffer
                        ? 'bg-[#FFEB00] text-[#111111]'
                        : isRedAccent
                        ? 'bg-[#E30613] text-white'
                        : 'bg-white/10 text-[#FFD700]'
                    }`}
                  >
                    {isTopOffer && <Sparkles className="w-3 h-3" />}
                    {offer.badgeText}
                  </span>
                  <span className="text-2xl sm:text-3xl leading-none" aria-hidden="true">
                    {offer.emoji}
                  </span>
                </div>

                {/* Amount */}
                <div className="my-2 flex items-baseline justify-center gap-1.5">
                  <span
                    className={`font-impact tracking-tight leading-none ${
                      isTopOffer
                        ? 'text-5xl sm:text-6xl text-metallic-gold'
                        : isRedAccent
                        ? 'text-5xl text-[#FFEB00]'
                        : 'text-4xl sm:text-5xl text-[#FFEB00]'
                    }`}
                  >
                    ₹{offer.amount}
                  </span>
                  <span className="font-display font-extrabold text-xl text-white uppercase">
                    OFF
                  </span>
                </div>

                {/* Card Title */}
                <p
                  className={`mt-2 font-display font-bold text-lg sm:text-xl tracking-wide ${
                    isTopOffer ? 'text-[#FFEB00]' : 'text-white/95'
                  }`}
                >
                  {offer.cardTitle}
                </p>

                {/* Subtle Bottom Tagline */}
                <span className="mt-3 text-[11px] uppercase tracking-[0.15em] text-white/45">
                  Eligible Packs Only
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

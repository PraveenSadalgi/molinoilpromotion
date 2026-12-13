import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { MolinolLogo } from './components/MolinolLogo';
import { FloatingElements } from './components/FloatingElements';
import { OfferRevealStage } from './components/OfferRevealStage';
import { PromoTicker } from './components/PromoTicker';
import { OfferCardsSection } from './components/OfferCardsSection';
import { ProductShowcase } from './components/ProductShowcase';
import { VisitStoreSection } from './components/VisitStoreSection';
import { Footer } from './components/Footer';
import { MobileStickyCta } from './components/MobileStickyCta';

export function App() {
  const prefersReducedMotion = useReducedMotion();
  const [revealPhase, setRevealPhase] = useState<number>(0);

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#111111] text-white flex flex-col">
      {/* HERO & MINIMAL HEADER */}
      <section className="relative min-h-[100dvh] flex flex-col justify-between pt-4 pb-8 px-4 sm:px-6 overflow-hidden">
        {/* Subtle Ambient Dark-Gold & Red Backdrop Spotlights */}
        <div
          className="pointer-events-none absolute inset-0 z-0"
          aria-hidden="true"
        >
          <div
            className="absolute -top-28 left-1/2 -translate-x-1/2 w-[540px] h-[360px] rounded-full blur-[110px] transition-opacity duration-700"
            style={{
              background:
                revealPhase === 3
                  ? 'radial-gradient(circle, rgba(227,6,19,0.28) 0%, rgba(255,215,0,0.14) 60%, transparent 100%)'
                  : 'radial-gradient(circle, rgba(255,215,0,0.22) 0%, rgba(227,6,19,0.08) 65%, transparent 100%)',
            }}
          />
          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage:
                'radial-gradient(circle at 1px 1px, #FFD700 1px, transparent 0)',
              backgroundSize: '28px 28px',
            }}
          />
        </div>

        {/* Floating Promotional Elements */}
        <FloatingElements />

        {/* Minimal Brand Header (0–1s entrance) */}
        <motion.header
          initial={prefersReducedMotion ? false : { opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="relative z-10 max-w-4xl w-full mx-auto flex flex-col items-center gap-2.5 pt-1"
        >
          <MolinolLogo size="md" centered />

          {/* Small Animated Campaign Label */}
          <motion.div
            animate={
              prefersReducedMotion
                ? undefined
                : { scale: [1, 1.03, 1] }
            }
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#FFD700]/40 bg-[#FFD700]/10 px-3.5 py-1 text-[11px] sm:text-xs font-bold tracking-[0.16em] text-[#FFEB00] uppercase shadow-[0_0_20px_rgba(255,215,0,0.14)]"
          >
            <span>✨ EXCLUSIVE IN-STORE OFFERS ✨</span>
          </motion.div>
        </motion.header>

        {/* Main Hero Content & Central Animated Offer Reveal */}
        <main className="relative z-10 max-w-4xl w-full mx-auto my-auto pt-5 pb-2 flex flex-col items-center text-center">
          {/* Hero Heading (0–1s entrance) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease: 'easeOut' }}
            className="mb-5 sm:mb-7"
          >
            <h1 className="font-display font-black text-[2.75rem] sm:text-6xl md:text-7xl tracking-tight leading-[0.92] uppercase text-white">
              BIG SAVINGS.
              <br />
              <span className="text-[#FFEB00]">BIGGER SMILES.</span>
            </h1>
            <p className="mt-2.5 sm:mt-3 text-sm sm:text-lg text-white/80 font-medium max-w-md mx-auto">
              Your favourite lubricants. Exciting offers. Unbeatable value.
            </p>
          </motion.div>

          {/* Sequential Animated Offer Reveal */}
          <OfferRevealStage onPhaseChange={setRevealPhase} />
        </main>
      </section>

      {/* CONTINUOUS PROMOTIONAL TICKER */}
      <PromoTicker />

      {/* OFFER CARDS SECTION */}
      <OfferCardsSection />

      {/* COMPACT PRODUCT SHOWCASE */}
      <ProductShowcase />

      {/* VISIT OUR STORE CTA SECTION */}
      <VisitStoreSection />

      {/* MINIMAL FOOTER */}
      <Footer />

      {/* MOBILE STICKY BOTTOM CTA */}
      <MobileStickyCta />
    </div>
  );
}

export default App;

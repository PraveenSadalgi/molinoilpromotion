import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { MOLINOL_PRODUCTS, ProductItem } from '../config/storeConfig';

const ACCENT_RING: Record<ProductItem['accent'], string> = {
  gold: 'from-[#FFD700]/25 via-transparent to-transparent border-[#FFD700]/30',
  red: 'from-[#E30613]/25 via-transparent to-transparent border-[#E30613]/35',
  blue: 'from-sky-500/20 via-transparent to-transparent border-sky-400/25',
};

const ProductCard: React.FC<{ product: ProductItem }> = ({ product }) => (
  <div
    className={`group shrink-0 w-44 sm:w-52 rounded-2xl border bg-gradient-to-b ${ACCENT_RING[product.accent]} bg-[#171717] p-4 flex flex-col items-center text-center transition-transform duration-300 hover:-translate-y-1`}
  >
    <div className="relative w-full h-36 sm:h-40 flex items-center justify-center mb-3">
      {/* Subtle pedestal glow */}
      <div
        className="absolute bottom-1 w-24 h-4 rounded-full bg-[#FFD700]/15 blur-md"
        aria-hidden="true"
      />
      <img
        src={product.image}
        alt={product.name}
        loading="lazy"
        className="relative z-10 max-h-34 sm:max-h-38 w-auto object-contain drop-shadow-[0_10px_18px_rgba(0,0,0,0.7)] transition-transform duration-300 group-hover:scale-105"
      />
    </div>
    <h3 className="font-display font-extrabold text-base sm:text-lg tracking-wide text-white leading-tight">
      {product.name}
    </h3>
    <p className="mt-1 text-[11px] text-white/55 font-medium">
      {product.subtitle}
    </p>
  </div>
);

export const ProductShowcase: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative py-10 sm:py-14 border-t border-white/10 bg-gradient-to-b from-[#111111] to-[#0b0b0b] overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center mb-7 sm:mb-9">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
        >
          <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#FFEB00]">
            German Engineered Range
          </span>
          <h2 className="mt-1.5 font-display font-black text-3xl sm:text-4xl tracking-tight text-white uppercase">
            Premium Lubricants.{' '}
            <span className="text-[#FFD700]">Exceptional Value.</span>
          </h2>
        </motion.div>
      </div>

      {/* Horizontal Marquee Container with subtle edge fades */}
      <div className="relative w-full overflow-hidden">
        <div
          className="pointer-events-none absolute left-0 top-0 bottom-0 w-10 sm:w-24 bg-gradient-to-r from-[#111111] to-transparent z-20"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute right-0 top-0 bottom-0 w-10 sm:w-24 bg-gradient-to-l from-[#111111] to-transparent z-20"
          aria-hidden="true"
        />

        {prefersReducedMotion ? (
          <div className="flex flex-wrap justify-center gap-4 px-4 max-w-5xl mx-auto">
            {MOLINOL_PRODUCTS.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="animate-product-marquee flex gap-4 sm:gap-6 px-2">
            {[...MOLINOL_PRODUCTS, ...MOLINOL_PRODUCTS].map((product, idx) => (
              <ProductCard key={`${product.id}-${idx}`} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

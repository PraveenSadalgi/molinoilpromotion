import React from 'react';
import { MolinolLogo } from './MolinolLogo';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0b0b0b] border-t border-white/10 pt-10 pb-24 md:pb-10 px-4 sm:px-6 text-center">
      <div className="max-w-3xl mx-auto flex flex-col items-center">
        <MolinolLogo size="sm" centered />

        <p className="mt-4 font-display font-extrabold text-base sm:text-lg tracking-wide text-white">
          MOLINOL <span className="text-[#FFEB00] italic">makes it possible.</span>
        </p>

        <p className="mt-4 max-w-xl text-[11px] sm:text-xs text-white/50 italic leading-relaxed">
          *Offers are available on eligible products at participating stores.
          Discount amounts and availability are subject to applicable terms and
          conditions.
        </p>
      </div>
    </footer>
  );
};

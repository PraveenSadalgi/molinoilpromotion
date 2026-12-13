import React from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

interface RollingOfferAmountProps {
  phase: 1 | 2 | 3 | 4;
}

interface DigitSlotProps {
  digit: string;
  slotKeyPrefix: string;
  isGrandFinale: boolean;
  isRedStage: boolean;
  delay?: number;
}

const DigitSlot: React.FC<DigitSlotProps> = ({
  digit,
  slotKeyPrefix,
  isGrandFinale,
  isRedStage,
  delay = 0,
}) => {
  const prefersReducedMotion = useReducedMotion();

  const digitColorClass = isGrandFinale
    ? 'text-metallic-gold drop-shadow-[0_6px_28px_rgba(255,215,0,0.45)]'
    : isRedStage
    ? 'text-[#FFEB00] drop-shadow-[0_4px_22px_rgba(227,6,19,0.5)]'
    : 'text-[#FFEB00] drop-shadow-[0_4px_18px_rgba(255,235,0,0.3)]';

  return (
    <span className="relative inline-flex items-center justify-center overflow-hidden h-[1.12em] w-[0.56em] align-bottom">
      <AnimatePresence initial={true} mode="sync">
        <motion.span
          key={`${slotKeyPrefix}-${digit}`}
          initial={{ y: '-115%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          exit={{ y: '115%', opacity: 0 }}
          transition={
            prefersReducedMotion
              ? { duration: 0.38, ease: 'easeOut', delay }
              : {
                  y: {
                    type: 'spring',
                    stiffness: 210,
                    damping: 22,
                    mass: 0.9,
                    delay,
                  },
                  opacity: { duration: 0.24, delay },
                }
          }
          className={`absolute inset-0 flex items-center justify-center leading-none ${digitColorClass}`}
        >
          {digit}
        </motion.span>
      </AnimatePresence>
    </span>
  );
};

export const RollingOfferAmount: React.FC<RollingOfferAmountProps> = ({
  phase,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const isGrandFinale = phase === 4;
  const isRedStage = phase === 3;

  // Positional slots across stages:
  // Stage 1 (50):  Lead='5', Mid=null, Ones='0'
  // Stage 2 (100): Lead='1' (5 goes down, 1 from up), Mid='0' (expands & drops from up), Ones='0'
  // Stage 3 (150): Lead='1' (stays), Mid='5' (0 goes down, 5 from up), Ones='0'
  // Stage 4 (200): Lead='2' (1 goes down, 2 from up), Mid='0' (5 goes down, 0 from up), Ones='0'
  const leadDigit = phase === 1 ? '5' : phase === 4 ? '2' : '1';
  const midDigit = phase === 1 ? null : phase === 3 ? '5' : '0';
  const onesDigit = '0';

  const sizeClass = isGrandFinale
    ? 'text-[4.5rem] sm:text-[6.2rem]'
    : isRedStage
    ? 'text-[4rem] sm:text-[5.2rem]'
    : 'text-[3.75rem] sm:text-[4.75rem]';

  const rupeeColorClass = isGrandFinale
    ? 'text-metallic-gold drop-shadow-[0_6px_28px_rgba(255,215,0,0.45)]'
    : isRedStage
    ? 'text-[#FFEB00] drop-shadow-[0_4px_22px_rgba(227,6,19,0.5)]'
    : 'text-[#FFEB00] drop-shadow-[0_4px_18px_rgba(255,235,0,0.3)]';

  const amountLabel =
    phase === 1 ? '₹50' : phase === 2 ? '₹100' : phase === 3 ? '₹150' : '₹200';

  return (
    <motion.div
      animate={{
        scale: prefersReducedMotion
          ? 1
          : isGrandFinale
          ? 1.04
          : isRedStage
          ? 1.02
          : 1,
      }}
      transition={{ type: 'spring', stiffness: 240, damping: 20 }}
      className="flex items-baseline justify-center gap-2 sm:gap-3 leading-none"
    >
      <span
        aria-label={amountLabel}
        className={`font-impact tracking-tight tabular-nums inline-flex items-center leading-none transition-[font-size] duration-300 ${sizeClass}`}
      >
        <span className={`inline-block mr-0.5 leading-none ${rupeeColorClass}`}>
          ₹
        </span>

        {/* Slot 1: Leading digit (5 -> 1 -> 1 -> 2) */}
        <DigitSlot
          digit={leadDigit}
          slotKeyPrefix="lead"
          isGrandFinale={isGrandFinale}
          isRedStage={isRedStage}
        />

        {/* Slot 2: Middle digit (absent on 50; expands & drops '0' from up on 100 -> '5' on 150 -> '0' on 200) */}
        <AnimatePresence initial={false}>
          {midDigit !== null && (
            <motion.span
              key="mid-slot-wrapper"
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: '0.56em', opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{
                width: { type: 'spring', stiffness: 240, damping: 24 },
                opacity: { duration: 0.2 },
              }}
              className="inline-flex items-center justify-center overflow-hidden"
            >
              <DigitSlot
                digit={midDigit}
                slotKeyPrefix="mid"
                isGrandFinale={isGrandFinale}
                isRedStage={isRedStage}
                delay={phase === 2 ? 0.1 : phase === 4 ? 0.08 : 0}
              />
            </motion.span>
          )}
        </AnimatePresence>

        {/* Slot 3: Trailing '0' */}
        <DigitSlot
          digit={onesDigit}
          slotKeyPrefix="ones"
          isGrandFinale={isGrandFinale}
          isRedStage={isRedStage}
          delay={phase === 1 ? 0.08 : 0}
        />
      </span>

      <span
        className={`font-display font-black uppercase tracking-wider transition-all duration-300 ${
          isGrandFinale
            ? 'text-3xl sm:text-4xl text-white'
            : 'text-2xl sm:text-3xl text-white/95'
        }`}
      >
        OFF
      </span>
    </motion.div>
  );
};

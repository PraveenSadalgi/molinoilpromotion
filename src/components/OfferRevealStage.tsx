import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { FastForward, Sparkles } from 'lucide-react';
import { OFFER_STAGES } from '../config/storeConfig';
import { GiftBoxAnimation } from './GiftBoxAnimation';
import { RollingOfferAmount } from './RollingOfferAmount';

type RevealPhase = 0 | 1 | 2 | 3 | 4;

interface OfferRevealStageProps {
  onPhaseChange?: (phase: RevealPhase) => void;
}

const SPARKLE_POSITIONS = [
  { x: '-38%', y: '-22%', delay: 0 },
  { x: '38%', y: '-26%', delay: 0.15 },
  { x: '-44%', y: '18%', delay: 0.25 },
  { x: '44%', y: '14%', delay: 0.1 },
  { x: '-22%', y: '-42%', delay: 0.2 },
  { x: '24%', y: '-40%', delay: 0.3 },
];

export const OfferRevealStage: React.FC<OfferRevealStageProps> = ({
  onPhaseChange,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [phase, setPhase] = useState<RevealPhase>(0);
  const [isSettled, setIsSettled] = useState<boolean>(false);
  const [runId, setRunId] = useState<number>(0);

  const timersRef = useRef<number[]>([]);
  const confettiFiredRef = useRef<boolean>(false);

  const clearAllTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const triggerFinaleConfetti = useCallback(() => {
    if (prefersReducedMotion || confettiFiredRef.current) return;
    confettiFiredRef.current = true;

    const colors = ['#FFEB00', '#FFD700', '#E30613', '#FFFFFF'];

    // Center celebratory burst
    confetti({
      particleCount: 75,
      spread: 75,
      origin: { y: 0.52 },
      colors,
      disableForReducedMotion: true,
    });

    // Twin side cannons shortly after for festive depth
    const sideTimer = window.setTimeout(() => {
      confetti({
        particleCount: 35,
        angle: 60,
        spread: 55,
        origin: { x: 0.08, y: 0.62 },
        colors,
        disableForReducedMotion: true,
      });
      confetti({
        particleCount: 35,
        angle: 120,
        spread: 55,
        origin: { x: 0.92, y: 0.62 },
        colors,
        disableForReducedMotion: true,
      });
    }, 240);

    timersRef.current.push(sideTimer);
  }, [prefersReducedMotion]);

  useEffect(() => {
    onPhaseChange?.(phase);
  }, [phase, onPhaseChange]);

  useEffect(() => {
    clearAllTimers();
    confettiFiredRef.current = false;

    const isReplay = runId > 0;

    if (isReplay) {
      // On manual Replay, immediately start Stage 1 (₹50) so click feedback is instant
      setPhase(1);
      setIsSettled(false);

      const t2 = window.setTimeout(() => setPhase(2), 1400);
      const t3 = window.setTimeout(() => setPhase(3), 2800);
      const t4 = window.setTimeout(() => {
        setPhase(4);
        triggerFinaleConfetti();
      }, 4200);
      const t5 = window.setTimeout(() => setIsSettled(true), 5600);

      timersRef.current.push(t2, t3, t4, t5);
    } else {
      // Initial load sequence:
      // 0–1s: Intro headline & logo appear
      setPhase(0);
      setIsSettled(false);

      // 1.0s: Stage 1 (₹50)
      const t1 = window.setTimeout(() => setPhase(1), 1000);
      // 2.5s: Stage 2 (₹50 -> ₹100)
      const t2 = window.setTimeout(() => setPhase(2), 2500);
      // 4.0s: Stage 3 (₹100 -> ₹150)
      const t3 = window.setTimeout(() => setPhase(3), 4000);
      // 5.5s: Stage 4 Grand Reveal (₹150 -> ₹200)
      const t4 = window.setTimeout(() => {
        setPhase(4);
        triggerFinaleConfetti();
      }, 5500);
      // 7.0s: Keep final ₹200 visible with subtle floating animations
      const t5 = window.setTimeout(() => setIsSettled(true), 7000);

      timersRef.current.push(t1, t2, t3, t4, t5);
    }

    return () => {
      clearAllTimers();
    };
  }, [runId, clearAllTimers, triggerFinaleConfetti]);

  const handleSkip = () => {
    clearAllTimers();
    setPhase(4);
    setIsSettled(true);
    triggerFinaleConfetti();
  };

  const handleReplay = () => {
    setRunId((prev) => prev + 1);
  };

  const activeStage = phase > 0 ? OFFER_STAGES[phase - 1] : null;

  // Dynamic card glow & border intensity per stage
  const stageGlow =
    phase === 4
      ? 'shadow-[0_0_65px_rgba(255,215,0,0.35),0_0_120px_rgba(227,6,19,0.2)] border-[#FFD700]/80'
      : phase === 3
      ? 'shadow-[0_0_45px_rgba(227,6,19,0.35),0_0_60px_rgba(255,215,0,0.22)] border-[#E30613]/75'
      : phase === 2
      ? 'shadow-[0_0_38px_rgba(255,215,0,0.28)] border-[#FFD700]/65'
      : phase === 1
      ? 'shadow-[0_0_26px_rgba(255,235,0,0.18)] border-[#FFEB00]/45'
      : 'shadow-[0_0_20px_rgba(255,215,0,0.1)] border-white/15';

  return (
    <div className="relative w-full max-w-lg mx-auto z-10">
      {/* Main Central Reveal Card */}
      <motion.div
        layout
        className={`relative rounded-3xl border-2 bg-gradient-to-b from-[#1c1a16] via-[#141414] to-[#0d0d0d] px-5 py-6 sm:px-8 sm:py-8 overflow-hidden transition-shadow duration-500 ${stageGlow}`}
        animate={
          phase === 4 && !prefersReducedMotion
            ? { scale: [0.97, 1.02, 1] }
            : phase === 3 && !prefersReducedMotion
            ? { scale: [0.98, 1.015, 1] }
            : { scale: 1 }
        }
        transition={{ duration: 0.45, ease: 'easeOut' }}
      >
        {/* Animated Golden Background Aura */}
        <motion.div
          className="absolute -inset-12 pointer-events-none rounded-full opacity-40 blur-3xl"
          animate={
            phase === 4
              ? {
                  opacity: [0.35, 0.6, 0.4],
                  scale: [0.95, 1.12, 1],
                }
              : phase === 3
              ? { opacity: 0.42, scale: 1.02 }
              : phase >= 1
              ? { opacity: 0.25, scale: 0.95 }
              : { opacity: 0.12, scale: 0.85 }
          }
          transition={{
            duration: phase === 4 ? 3.2 : 0.7,
            repeat: phase === 4 && !prefersReducedMotion ? Infinity : 0,
            ease: 'easeInOut',
          }}
          style={{
            background:
              phase === 3
                ? 'radial-gradient(circle, rgba(227,6,19,0.5) 0%, rgba(255,215,0,0.35) 48%, transparent 72%)'
                : 'radial-gradient(circle, rgba(255,235,0,0.42) 0%, rgba(255,215,0,0.18) 50%, transparent 74%)',
          }}
        />

        {/* Stage-Specific Floating Accent Emojis & Sparkles inside card */}
        {!prefersReducedMotion && phase >= 1 && (
          <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
            {SPARKLE_POSITIONS.slice(0, phase >= 3 ? 6 : 3).map((sp, i) => (
              <motion.span
                key={`sp-${phase}-${i}`}
                className="absolute left-1/2 top-1/2 text-sm sm:text-base text-[#FFD700]"
                initial={{ opacity: 0, x: 0, y: 0, scale: 0.4 }}
                animate={{
                  opacity: [0, 1, 0],
                  x: sp.x,
                  y: sp.y,
                  scale: [0.4, 1.25, 0.7],
                }}
                transition={{
                  duration: 1.4,
                  delay: sp.delay,
                  repeat: phase === 4 ? Infinity : 0,
                  repeatDelay: 1.4,
                }}
                style={{ marginLeft: '-8px', marginTop: '-8px' }}
              >
                ✨
              </motion.span>
            ))}

            {/* Stage 2 Floating Heart-Eyes */}
            {phase === 2 && (
              <>
                <motion.span
                  className="absolute left-6 bottom-8 text-xl"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: [0, 0.9, 0], y: -36 }}
                  transition={{ duration: 1.3 }}
                >
                  😍
                </motion.span>
                <motion.span
                  className="absolute right-7 bottom-10 text-lg"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: [0, 0.9, 0], y: -40 }}
                  transition={{ duration: 1.3, delay: 0.2 }}
                >
                  😍
                </motion.span>
              </>
            )}

            {/* Stage 3 Energetic Fire Emojis */}
            {phase === 3 && (
              <>
                <motion.span
                  className="absolute left-5 top-10 text-2xl"
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: [0, 1, 0.7], scale: [0.6, 1.3, 1], y: [-2, -12, -2] }}
                  transition={{ duration: 1.1 }}
                >
                  🔥
                </motion.span>
                <motion.span
                  className="absolute right-5 top-12 text-2xl"
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: [0, 1, 0.7], scale: [0.6, 1.3, 1], y: [-2, -14, -2] }}
                  transition={{ duration: 1.1, delay: 0.15 }}
                >
                  🔥
                </motion.span>
              </>
            )}

            {/* Stage 4 Floating Celebration Emojis */}
            {phase === 4 && (
              <>
                <motion.span
                  className="absolute left-5 top-6 text-xl sm:text-2xl"
                  animate={{ y: [-4, 6, -4], rotate: [-8, 8, -8] }}
                  transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
                >
                  🥳
                </motion.span>
                <motion.span
                  className="absolute right-5 top-6 text-xl sm:text-2xl"
                  animate={{ y: [5, -5, 5], rotate: [8, -8, 8] }}
                  transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
                >
                  🎊
                </motion.span>
              </>
            )}
          </div>
        )}

        {/* Top Pill Badge */}
        <div className="relative z-10 flex justify-center mb-3">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white/8 border border-[#FFD700]/30 px-3.5 py-1 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-[#FFEB00]">
            <Sparkles className="w-3.5 h-3.5 text-[#FFD700]" />
            <span>
              {phase === 0
                ? 'Unlocking In-Store Offers'
                : phase === 4
                ? 'Grand Offer Showcase'
                : activeStage?.badgeText}
            </span>
          </div>
        </div>

        {/* Gift Box Visual (primed closed in stages 0-3, springs open in stage 4!) */}
        <div className="relative z-10 mb-1">
          <GiftBoxAnimation isOpen={phase === 4} />
        </div>

        {/* Central Offer Amount Display */}
        <div className="relative z-10 min-h-[140px] sm:min-h-[164px] flex flex-col items-center justify-center text-center">
          {phase === 0 ? (
            <motion.div
              key="intro"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.06 }}
              transition={{ duration: 0.35 }}
              className="flex flex-col items-center gap-2"
            >
              <span className="font-display text-4xl sm:text-5xl font-extrabold tracking-wide text-[#FFEB00]">
                GET READY!
              </span>
              <p className="text-sm sm:text-base text-white/75">
                Revealing exciting in-store lubricant offers...
              </p>
            </motion.div>
          ) : (
            <div className="flex flex-col items-center">
              {/* Stage Emoji Row */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={`emoji-${phase}`}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { opacity: 0, scale: 0.35, y: 12 }
                  }
                  animate={{
                    opacity: 1,
                    scale: [0.8, 1.22, 1],
                    y: phase === 4 && !prefersReducedMotion ? [0, -4, 0] : 0,
                  }}
                  exit={{ opacity: 0, scale: 0.6, y: -10 }}
                  transition={
                    phase === 4 && isSettled && !prefersReducedMotion
                      ? { duration: 2.8, repeat: Infinity, ease: 'easeInOut' }
                      : { duration: 0.42, ease: 'easeOut' }
                  }
                  className="text-3xl sm:text-4xl mb-1 flex items-center gap-2"
                >
                  {activeStage?.extraEmojis ? (
                    activeStage.extraEmojis.map((em, idx) => (
                      <span key={idx}>{em}</span>
                    ))
                  ) : (
                    <span>{activeStage?.emoji}</span>
                  )}
                </motion.div>
              </AnimatePresence>

              {/* Rolling Flip/Slot Offer Amount (50 -> 100 -> 150 -> 200) */}
              <RollingOfferAmount key={`run-${runId}`} phase={phase as 1 | 2 | 3 | 4} />

              {/* Stage Supporting Message */}
              <AnimatePresence mode="wait">
                <motion.p
                  key={`msg-${phase}`}
                  initial={
                    prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className={`mt-2 font-display font-bold tracking-wide ${
                    phase === 4
                      ? 'text-xl sm:text-2xl text-[#FFEB00]'
                      : 'text-lg sm:text-xl text-white/90'
                  }`}
                >
                  {activeStage?.headline}
                </motion.p>
              </AnimatePresence>

              {/* Final Promotional Headline on Stage 4 */}
              <AnimatePresence>
                {phase === 4 && (
                  <motion.div
                    initial={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : { opacity: 0, y: 10, scale: 0.94 }
                    }
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ delay: 0.2, duration: 0.4 }}
                    className="mt-3 w-full"
                  >
                    <div className="inline-block rounded-xl bg-[#E30613] px-4 py-1.5 sm:px-5 sm:py-2 shadow-[0_6px_22px_rgba(227,6,19,0.45)] border border-[#FFD700]/40">
                      <p className="font-display font-extrabold text-sm sm:text-base tracking-[0.14em] text-white uppercase">
                        EXCITING OFFERS UP TO ₹200 OFF
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
        </div>

        {/* 4-Stage Progress Indicator */}
        <div className="relative z-10 mt-6 pt-4 border-t border-white/10">
          <div className="grid grid-cols-4 gap-2">
            {OFFER_STAGES.map((stage) => {
              const isReached = phase >= stage.id;
              const isCurrent = phase === stage.id;
              return (
                <div
                  key={stage.id}
                  className="flex flex-col items-center gap-1.5"
                >
                  <div
                    className={`h-1.5 w-full rounded-full transition-all duration-300 ${
                      isCurrent
                        ? 'bg-[#FFEB00] shadow-[0_0_12px_rgba(255,235,0,0.85)]'
                        : isReached
                        ? 'bg-[#FFD700]/80'
                        : 'bg-white/15'
                    }`}
                  />
                  <span
                    className={`font-display text-xs sm:text-sm font-bold tracking-wide transition-colors duration-300 ${
                      isCurrent
                        ? 'text-[#FFEB00]'
                        : isReached
                        ? 'text-white/90'
                        : 'text-white/35'
                    }`}
                  >
                    ₹{stage.amount}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Controls: Skip while running, Replay Offers ↻ after completion */}
          <div className="mt-4 flex items-center justify-between gap-2 text-xs">
            <span className="text-white/50 text-[11px] sm:text-xs">
              *Promotional offer showcase on eligible products
            </span>

            {phase < 4 || !isSettled ? (
              <button
                type="button"
                onClick={handleSkip}
                className="inline-flex items-center gap-1 rounded-full bg-white/10 hover:bg-white/20 active:scale-95 px-3 py-1.5 text-white/80 hover:text-white font-medium transition cursor-pointer shrink-0"
              >
                <span>Skip</span>
                <FastForward className="w-3 h-3" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleReplay}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#FFD700]/15 hover:bg-[#FFD700]/25 border border-[#FFD700]/40 active:scale-95 px-3.5 py-1.5 text-[#FFEB00] font-semibold transition cursor-pointer shrink-0"
              >
                <span>Replay Offers ↻</span>
              </button>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

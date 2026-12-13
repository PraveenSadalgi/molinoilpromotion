import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface GiftBoxAnimationProps {
  isOpen: boolean;
}

export const GiftBoxAnimation: React.FC<GiftBoxAnimationProps> = ({ isOpen }) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="relative w-20 h-20 sm:w-24 sm:h-24 mx-auto flex items-center justify-center pointer-events-none select-none">
      {/* Golden burst rays behind box when open */}
      <motion.div
        initial={false}
        animate={
          isOpen
            ? { opacity: [0, 0.9, 0.65], scale: [0.5, 1.35, 1.15] }
            : { opacity: 0, scale: 0.4 }
        }
        transition={{ duration: prefersReducedMotion ? 0.1 : 0.7, ease: 'easeOut' }}
        className="absolute inset-0 rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(255,235,0,0.65) 0%, rgba(255,215,0,0.22) 45%, transparent 72%)',
        }}
      />

      {/* Sparkle rays */}
      {isOpen && !prefersReducedMotion && (
        <motion.svg
          viewBox="0 0 120 80"
          className="absolute -top-6 w-28 h-20 overflow-visible"
          initial={{ opacity: 0, y: 12, scale: 0.6 }}
          animate={{ opacity: [0, 1, 0.85], y: -2, scale: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          aria-hidden="true"
        >
          <line x1="60" y1="68" x2="26" y2="18" stroke="#FFEB00" strokeWidth="2.5" strokeLinecap="round" opacity="0.8" />
          <line x1="60" y1="68" x2="60" y2="6" stroke="#FFD700" strokeWidth="3" strokeLinecap="round" opacity="0.95" />
          <line x1="60" y1="68" x2="94" y2="18" stroke="#FFEB00" strokeWidth="2.5" strokeLinecap="round" opacity="0.8" />
          <circle cx="24" cy="14" r="3" fill="#FFD700" />
          <circle cx="60" cy="4" r="3.5" fill="#FFEB00" />
          <circle cx="96" cy="14" r="3" fill="#FFD700" />
        </motion.svg>
      )}

      {/* SVG Gift Box */}
      <svg
        viewBox="0 0 100 100"
        className="w-full h-full overflow-visible drop-shadow-[0_10px_22px_rgba(255,215,0,0.35)]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="boxBodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E30613" />
            <stop offset="100%" stopColor="#99040C" />
          </linearGradient>
          <linearGradient id="goldRibbonGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF29C" />
            <stop offset="50%" stopColor="#FFD700" />
            <stop offset="100%" stopColor="#D49B00" />
          </linearGradient>
        </defs>

        {/* Box Base */}
        <g>
          <rect x="18" y="42" width="64" height="46" rx="5" fill="url(#boxBodyGrad)" stroke="#FFD700" strokeWidth="1.5" />
          {/* Vertical Gold Ribbon */}
          <rect x="44" y="42" width="12" height="46" fill="url(#goldRibbonGrad)" />
          {/* Inner glow at top opening when lid lifts */}
          {isOpen && (
            <ellipse cx="50" cy="42" rx="28" ry="5" fill="#FFEB00" opacity="0.85" />
          )}
        </g>

        {/* Animated Lid + Bow */}
        <motion.g
          style={{ originX: '18px', originY: '42px' }}
          initial={false}
          animate={
            isOpen
              ? {
                  y: -15,
                  x: -4,
                  rotate: -18,
                }
              : {
                  y: 0,
                  x: 0,
                  rotate: 0,
                }
          }
          transition={
            prefersReducedMotion
              ? { duration: 0.1 }
              : { type: 'spring', stiffness: 220, damping: 14 }
          }
        >
          {/* Lid */}
          <rect x="14" y="30" width="72" height="14" rx="4" fill="#E30613" stroke="#FFD700" strokeWidth="1.5" />
          <rect x="44" y="30" width="12" height="14" fill="url(#goldRibbonGrad)" />
          {/* Bow Left */}
          <path
            d="M50 30 C36 12, 24 22, 34 30 Z"
            fill="url(#goldRibbonGrad)"
            stroke="#B68000"
            strokeWidth="1"
          />
          {/* Bow Right */}
          <path
            d="M50 30 C64 12, 76 22, 66 30 Z"
            fill="url(#goldRibbonGrad)"
            stroke="#B68000"
            strokeWidth="1"
          />
          {/* Bow Knot */}
          <circle cx="50" cy="29" r="5" fill="#FFEB00" stroke="#B68000" strokeWidth="1" />
        </motion.g>
      </svg>
    </div>
  );
};

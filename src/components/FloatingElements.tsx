import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface FloatingItem {
  id: string;
  symbol: string;
  x: string;
  y: string;
  size: string;
  duration: number;
  delay: number;
  rotate: number;
  isRupee?: boolean;
  hideOnSmallMobile?: boolean;
}

const FLOATING_ITEMS: FloatingItem[] = [
  { id: 'gift-1', symbol: '🎁', x: '6%', y: '14%', size: 'text-2xl sm:text-3xl', duration: 6.2, delay: 0.2, rotate: -10 },
  { id: 'sparkle-1', symbol: '✨', x: '14%', y: '34%', size: 'text-xl sm:text-2xl', duration: 5.0, delay: 0.8, rotate: 12 },
  { id: 'rupee-1', symbol: '₹', x: '9%', y: '66%', size: 'text-3xl sm:text-4xl', duration: 7.4, delay: 0.4, rotate: -8, isRupee: true },
  { id: 'tag-1', symbol: '🏷️', x: '16%', y: '82%', size: 'text-xl sm:text-2xl', duration: 6.8, delay: 1.2, rotate: 15, hideOnSmallMobile: true },
  { id: 'popper-1', symbol: '🎉', x: '84%', y: '16%', size: 'text-2xl sm:text-3xl', duration: 5.8, delay: 0.5, rotate: 12 },
  { id: 'fire-1', symbol: '🔥', x: '90%', y: '39%', size: 'text-xl sm:text-2xl', duration: 6.4, delay: 1.0, rotate: -10 },
  { id: 'party-1', symbol: '🥳', x: '85%', y: '64%', size: 'text-2xl sm:text-3xl', duration: 7.0, delay: 0.3, rotate: 8 },
  { id: 'money-1', symbol: '💰', x: '88%', y: '84%', size: 'text-xl sm:text-2xl', duration: 6.6, delay: 1.4, rotate: -12, hideOnSmallMobile: true },
  { id: 'rupee-2', symbol: '₹', x: '78%', y: '27%', size: 'text-2xl sm:text-3xl', duration: 7.8, delay: 0.7, rotate: 10, isRupee: true, hideOnSmallMobile: true },
  { id: 'sparkle-2', symbol: '✨', x: '23%', y: '18%', size: 'text-lg sm:text-xl', duration: 5.4, delay: 1.1, rotate: -15, hideOnSmallMobile: true },
];

export const FloatingElements: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0"
      aria-hidden="true"
    >
      {FLOATING_ITEMS.map((item) => (
        <motion.div
          key={item.id}
          style={{ left: item.x, top: item.y }}
          className={`absolute ${item.size} ${
            item.hideOnSmallMobile ? 'hidden sm:block' : 'block'
          } ${
            item.isRupee
              ? 'font-display font-black text-[#FFD700]/25 drop-shadow-[0_0_12px_rgba(255,215,0,0.25)]'
              : 'opacity-25 sm:opacity-35'
          }`}
          initial={{ y: 0, rotate: item.rotate }}
          animate={
            prefersReducedMotion
              ? { y: 0, rotate: item.rotate }
              : {
                  y: [-10, 12, -10],
                  x: [-4, 5, -4],
                  rotate: [item.rotate - 6, item.rotate + 6, item.rotate - 6],
                }
          }
          transition={{
            duration: item.duration,
            delay: item.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          {item.symbol}
        </motion.div>
      ))}
    </div>
  );
};

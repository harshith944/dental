import type { ReactNode } from 'react';
import { motion } from 'motion/react';

export const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

/**
 * Editorial scroll-reveal wrapper using GPU-composited transform & opacity only.
 * Uses amount: 'some' so tall sections on mobile never stall invisible.
 */
export function Reveal({ children, className = '', delay = 0, y = 20 }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.55, delay, ease: LUXURY_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface HeroItemProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

/**
 * Immediate above-the-fold staggered entrance for Hero elements.
 */
export function HeroReveal({ children, className = '', delay = 0, y = 18 }: HeroItemProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay, ease: LUXURY_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface HoverLiftProps {
  children: ReactNode;
  className?: string;
  lift?: number;
}

/**
 * Subtle tactile hover elevation for cards and visual showcase frames.
 */
export function HoverLift({ children, className = '', lift = -4 }: HoverLiftProps) {
  return (
    <motion.div
      whileHover={{ y: lift }}
      transition={{ duration: 0.25, ease: LUXURY_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

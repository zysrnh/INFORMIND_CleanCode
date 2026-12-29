'use client';

import { motion, useReducedMotion } from 'framer-motion';

const SPLIT_SPRING = { type: 'spring' as const, stiffness: 120, damping: 19, mass: 0.95 };
const SPLIT_DELAY_SEC = 0.14;

interface HeroWordmarkProps {
  orientation: 'horizontal' | 'vertical';
}

export function HeroWordmark({ orientation }: HeroWordmarkProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const isHorizontal = orientation === 'horizontal';

  const eduInitial = prefersReducedMotion
    ? false
    : isHorizontal
      ? { x: '26%', opacity: 0 }
      : { y: 24, opacity: 0 };
  const rigInitial = prefersReducedMotion
    ? false
    : isHorizontal
      ? { x: '-26%', opacity: 0 }
      : { y: -24, opacity: 0 };

  return (
    <h1
      aria-label="EduRig"
      className={`pointer-events-none absolute inset-0 z-[5] flex select-none uppercase leading-none font-bold tracking-[-0.06em] ${
        isHorizontal
          ? 'flex-row items-center justify-between px-4 xl:px-8 text-[clamp(96px,15vw,280px)]'
          : 'flex-col items-center justify-between py-2 text-[clamp(76px,22vw,136px)]'
      }`}
    >
      <motion.span
        aria-hidden="true"
        initial={eduInitial}
        animate={{ x: 0, y: 0, opacity: 1 }}
        transition={
          prefersReducedMotion ? { duration: 0 } : { ...SPLIT_SPRING, delay: SPLIT_DELAY_SEC }
        }
        className="text-ink"
      >
        EDU
      </motion.span>
      <motion.span
        aria-hidden="true"
        initial={rigInitial}
        animate={{ x: 0, y: 0, opacity: 1 }}
        transition={
          prefersReducedMotion ? { duration: 0 } : { ...SPLIT_SPRING, delay: SPLIT_DELAY_SEC }
        }
        className="text-pop-lilac [text-shadow:5px_5px_0_var(--ink)]"
      >
        RIG
      </motion.span>
    </h1>
  );
}

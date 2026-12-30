'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { useEffect, useMemo, useRef, useState } from 'react';
import { HERO_BOTTOM_SAFE, HERO_TOP_PAD, computeExplodedFit } from '@/engine/iso';

const SPLIT_SPRING = { type: 'spring' as const, stiffness: 120, damping: 19, mass: 0.95 };
const SPLIT_DELAY_SEC = 0.14;

interface HeroWordmarkProps {
  orientation: 'horizontal' | 'vertical';
}

export function HeroWordmark({ orientation }: HeroWordmarkProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const isHorizontal = orientation === 'horizontal';
  const hostRef = useRef<HTMLHeadingElement>(null);
  const [size, setSize] = useState({ width: 1200, height: 680 });

  useEffect(() => {
    if (!isHorizontal) return undefined;
    const el = hostRef.current;
    if (!el) return undefined;

    const update = (): void => {
      setSize({ width: el.clientWidth, height: el.clientHeight });
    };
    update();

    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => {
      observer.disconnect();
    };
  }, [isHorizontal]);

  const fit = useMemo(() => computeExplodedFit(size.width, size.height), [size]);
  const transition = prefersReducedMotion
    ? { duration: 0 }
    : { ...SPLIT_SPRING, delay: SPLIT_DELAY_SEC };

  if (!isHorizontal) {
    return (
      <h1
        aria-label="EduRig"
        style={{ fontSize: 'clamp(72px, 21vw, 118px)' }}
        className="pointer-events-none absolute inset-0 z-[5] flex flex-col items-center justify-between pt-10 pb-12 leading-none font-bold tracking-[-0.06em] uppercase select-none"
      >
        <motion.span
          aria-hidden="true"
          initial={prefersReducedMotion ? false : { y: 24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={transition}
          className="text-ink [text-shadow:4px_4px_0_var(--pop-lilac)]"
        >
          EDU
        </motion.span>
        <motion.span
          aria-hidden="true"
          initial={prefersReducedMotion ? false : { y: -24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={transition}
          className="text-pop-lilac [text-shadow:4px_4px_0_var(--ink)]"
        >
          RIG
        </motion.span>
      </h1>
    );
  }

  return (
    <h1
      ref={hostRef}
      aria-label="EduRig"
      style={{
        gridTemplateColumns: `1fr ${String(Math.round(fit.centerColWidth))}px 1fr`,
        fontSize: `clamp(80px, ${String(fit.fontSizePx)}px, 280px)`,
        paddingTop: HERO_TOP_PAD,
        paddingBottom: HERO_BOTTOM_SAFE,
      }}
      className="pointer-events-none absolute inset-0 z-[5] grid items-center px-4 leading-none font-bold tracking-[-0.06em] uppercase select-none"
    >
      <motion.span
        aria-hidden="true"
        initial={prefersReducedMotion ? false : { x: '26%', opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={transition}
        className="justify-self-end text-right text-ink [text-shadow:5px_5px_0_var(--pop-lilac)]"
      >
        EDU
      </motion.span>
      <span aria-hidden="true" />
      <motion.span
        aria-hidden="true"
        initial={prefersReducedMotion ? false : { x: '-26%', opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={transition}
        className="justify-self-start text-left text-pop-lilac [text-shadow:5px_5px_0_var(--ink)]"
      >
        RIG
      </motion.span>
    </h1>
  );
}

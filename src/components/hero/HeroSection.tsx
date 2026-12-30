'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { HERO_COPY } from '@/constants/landing';
import { EXPLODED_VIEWBOX } from '@/engine/iso';
import { useHeroAutoRotate } from '@/hooks/useHeroAutoRotate';
import { HeroBackdrop } from './HeroBackdrop';
import { HeroScene } from './HeroScene';

const SPLIT_SPRING = { type: 'spring' as const, stiffness: 120, damping: 19, mass: 0.95 };
const SPLIT_DELAY_SEC = 0.32;
const ENTRANCE_SETTLE_MS = 1150;

export function HeroSection() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const { angle, isRotating, rotateNext, pause, resume } = useHeroAutoRotate();
  const [hasEntered, setHasEntered] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setHasEntered(true);
    }, ENTRANCE_SETTLE_MS);
    return () => {
      window.clearTimeout(timer);
    };
  }, []);

  const handleRotateClick = (): void => {
    setHasEntered(true);
    rotateNext();
  };

  const titleTransition = prefersReducedMotion
    ? { duration: 0 }
    : { ...SPLIT_SPRING, delay: SPLIT_DELAY_SEC };

  return (
    <section
      id="beranda"
      aria-label="Beranda"
      className="relative grid h-full max-h-dvh grid-rows-[minmax(0,1fr)_auto] overflow-hidden bg-surface pt-8 pb-4 lg:pt-10 lg:pb-6"
    >
      <HeroBackdrop />

      {/* Visual (EDU | PC | RIG) */}
      <div className="relative z-10 flex min-h-0 flex-col items-center justify-center gap-3 px-4 py-1 lg:grid lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:items-center lg:gap-6 lg:px-8 lg:py-2">
        <h1 className="sr-only">EduRig</h1>

        <motion.span
          aria-hidden="true"
          initial={prefersReducedMotion ? false : { x: 24, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={titleTransition}
          style={{ fontSize: 'clamp(72px, 10.2vw, 180px)' }}
          className="leading-none font-bold tracking-[-0.06em] text-text uppercase select-none [text-shadow:var(--shadow-text)] lg:justify-self-center lg:text-center"
        >
          EDU
        </motion.span>

        <div
          onClick={handleRotateClick}
          onPointerEnter={pause}
          onPointerLeave={resume}
          title="Klik untuk memutar sisi PC"
          className="flex h-full min-h-0 max-h-full cursor-pointer items-center justify-center lg:max-w-[46vw]"
        >
          <HeroScene
            isExploded
            skipExplodeEntrance={hasEntered}
            angle={angle}
            isRotating={isRotating}
            viewBox={EXPLODED_VIEWBOX}
            className="h-full max-h-full w-auto max-w-[92vw] lg:max-w-[46vw]"
          />
        </div>

        <motion.span
          aria-hidden="true"
          initial={prefersReducedMotion ? false : { x: -24, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={titleTransition}
          style={{ fontSize: 'clamp(72px, 10.2vw, 180px)' }}
          className="leading-none font-bold tracking-[-0.06em] text-text-secondary uppercase select-none [text-shadow:var(--shadow-text)] lg:justify-self-center lg:text-center"
        >
          RIG
        </motion.span>
      </div>

      {/* Description */}
      <div className="relative z-20 flex justify-center px-4 pt-2 text-center">
        <p className="max-w-[640px] text-balance text-base leading-snug font-medium text-text-secondary lg:text-lg">
          {HERO_COPY.subtitle}
        </p>
      </div>
    </section>
  );
}

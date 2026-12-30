'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { useEffect, useState, type RefObject } from 'react';
import { HERO_COPY } from '@/constants/landing';
import { HERO_MOTION } from '@/constants/theme';
import { EXPLODED_VIEWBOX } from '@/engine/iso';
import { useHeroAutoRotate } from '@/hooks/useHeroAutoRotate';
import { HeroBackdrop } from './HeroBackdrop';
import { HeroScene } from './HeroScene';

const SPLIT_SPRING = { type: 'spring' as const, stiffness: 120, damping: 19, mass: 0.95 };
const SPLIT_DELAY_SEC = 0.32;
const ENTRANCE_SETTLE_MS = 1150;

interface HeroSectionProps {
  heroSlotRef?: RefObject<HTMLDivElement | null>;
  hideInlineScene?: boolean;
  isReceding?: boolean;
}

export function HeroSection({
  heroSlotRef,
  hideInlineScene = false,
  isReceding = false,
}: HeroSectionProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const { angle, isRotating, rotateNext, pause, resume } = useHeroAutoRotate(!hideInlineScene);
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
    : isReceding
      ? { duration: 0.26, ease: HERO_MOTION.smoothEase }
      : { ...SPLIT_SPRING, delay: SPLIT_DELAY_SEC };

  return (
    <section
      id="beranda"
      aria-label="Beranda"
      className="relative grid h-full max-h-dvh grid-rows-[minmax(0,1fr)_auto] overflow-hidden pt-8 pb-4 lg:pt-10 lg:pb-6"
    >
      <motion.div
        aria-hidden="true"
        animate={{ opacity: isReceding ? 0 : 1 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.28, ease: HERO_MOTION.smoothEase }}
        className="pointer-events-none absolute inset-0 z-0 bg-surface"
      >
        <HeroBackdrop />
      </motion.div>

      {/* Visual (EDU | PC | RIG) */}
      <div className="relative z-10 flex min-h-0 flex-col items-center justify-center gap-3 px-4 py-1 lg:grid lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:items-center lg:gap-6 lg:px-8 lg:py-2">
        <h1 className="sr-only">EduRig</h1>

        <motion.span
          aria-hidden="true"
          initial={prefersReducedMotion ? false : { x: 24, opacity: 0 }}
          animate={isReceding ? { x: -28, opacity: 0 } : { x: 0, opacity: 1 }}
          transition={titleTransition}
          style={{ fontSize: 'clamp(72px, 10.2vw, 180px)' }}
          className="leading-none font-bold tracking-[-0.06em] text-text uppercase select-none [text-shadow:var(--shadow-text)] lg:justify-self-center lg:text-center"
        >
          EDU
        </motion.span>

        {hideInlineScene ? (
          <div
            ref={heroSlotRef}
            aria-hidden="true"
            className="pointer-events-none flex h-full min-h-0 max-h-full items-center justify-center lg:max-w-[46vw]"
          >
            <svg
              viewBox={EXPLODED_VIEWBOX}
              className="invisible h-full max-h-full w-auto max-w-[92vw] lg:max-w-[46vw]"
            />
          </div>
        ) : (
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
        )}

        <motion.span
          aria-hidden="true"
          initial={prefersReducedMotion ? false : { x: -24, opacity: 0 }}
          animate={isReceding ? { x: 28, opacity: 0 } : { x: 0, opacity: 1 }}
          transition={titleTransition}
          style={{ fontSize: 'clamp(72px, 10.2vw, 180px)' }}
          className="leading-none font-bold tracking-[-0.06em] text-text-secondary uppercase select-none [text-shadow:var(--shadow-text)] lg:justify-self-center lg:text-center"
        >
          RIG
        </motion.span>
      </div>

      {/* Description */}
      <motion.div
        animate={isReceding ? { opacity: 0, y: 12 } : { opacity: 1, y: 0 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.28, ease: HERO_MOTION.smoothEase }}
        className="relative z-20 flex justify-center px-4 pt-2 text-center"
      >
        <p className="max-w-[640px] text-balance text-base leading-snug font-medium text-text-secondary lg:text-lg">
          {HERO_COPY.subtitle}
        </p>
      </motion.div>
    </section>
  );
}

'use client';

import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';
import { Button } from '@/components/ui/Button';
import { HERO_COPY } from '@/constants/landing';
import { EXPLODED_VIEWBOX } from '@/engine/iso';
import { HeroBackdrop } from './HeroBackdrop';
import { HeroScene } from './HeroScene';

const SPLIT_SPRING = { type: 'spring' as const, stiffness: 120, damping: 19, mass: 0.95 };
const SPLIT_DELAY_SEC = 0.32;

interface HeroSectionProps {
  header?: ReactNode;
  footer?: ReactNode;
}

export function HeroSection({ header, footer }: HeroSectionProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const titleTransition = prefersReducedMotion
    ? { duration: 0 }
    : { ...SPLIT_SPRING, delay: SPLIT_DELAY_SEC };

  return (
    <section
      id="beranda"
      aria-label="Beranda"
      className="relative grid h-full max-h-dvh grid-rows-[auto_minmax(0,1fr)_auto_auto] overflow-hidden bg-surface"
    >
      <HeroBackdrop />

      {/* Row 1: Header */}
      <div className="relative z-20">{header}</div>

      {/* Row 2: Visual (EDU | PC | RIG) */}
      <div className="relative z-10 flex min-h-0 flex-col items-center justify-center gap-3 px-4 py-2 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:gap-8 lg:px-8">
        <h1 className="sr-only">EduRig</h1>

        <motion.span
          aria-hidden="true"
          initial={prefersReducedMotion ? false : { x: 24, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={titleTransition}
          style={{ fontSize: 'clamp(64px, 10vw, 180px)' }}
          className="leading-none font-bold tracking-[-0.06em] text-ink uppercase select-none [text-shadow:5px_5px_0_var(--pop-lilac)] lg:justify-self-end lg:text-right"
        >
          EDU
        </motion.span>

        <div className="flex h-full min-h-0 max-h-full items-center justify-center lg:max-w-[42vw]">
          <HeroScene
            isExploded
            viewBox={EXPLODED_VIEWBOX}
            className="h-full max-h-full w-auto max-w-[88vw] lg:max-w-[42vw]"
          />
        </div>

        <motion.span
          aria-hidden="true"
          initial={prefersReducedMotion ? false : { x: -24, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={titleTransition}
          style={{ fontSize: 'clamp(64px, 10vw, 180px)' }}
          className="leading-none font-bold tracking-[-0.06em] text-pop-lilac uppercase select-none [text-shadow:5px_5px_0_var(--ink)] lg:justify-self-start lg:text-left"
        >
          RIG
        </motion.span>
      </div>

      {/* Row 3: Description + CTA */}
      <div className="relative z-20 flex flex-col items-center gap-2.5 px-4 pt-1 pb-2 text-center lg:gap-3 lg:pb-3">
        <p className="max-w-[640px] text-balance text-sm leading-snug font-medium text-ink lg:text-base">
          {HERO_COPY.subtitle}
        </p>
        <Button variant="lilac" href="/simulator" className="px-5 py-2 text-sm">
          {HERO_COPY.primaryCta}
        </Button>
      </div>

      {/* Row 4: Bottom Navbar */}
      <div className="relative z-20">{footer}</div>
    </section>
  );
}

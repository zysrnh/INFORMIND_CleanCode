'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useState } from 'react';
import { ISO_COLORS } from '@/constants/iso-palette';
import { LANDING_FEATURES } from '@/constants/landing';
import { HeroIllustration } from './iso/HeroIllustration';

const WIPE_TRANSITION = {
  duration: 0.42,
  ease: [0.22, 1, 0.36, 1] as const,
};

export function AboutSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const total = LANDING_FEATURES.length;
  const activeFeature = LANDING_FEATURES[activeIndex] ?? LANDING_FEATURES[0];

  const handleStep = (delta: number): void => {
    setActiveIndex((prev) => (prev + delta + total) % total);
  };

  if (!activeFeature) return null;

  return (
    <section
      id="about"
      className="landing-section border-b-2 border-ink bg-surface py-12 sm:py-16 lg:border-b-0 lg:py-8"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col justify-between gap-8 px-4 sm:px-6 lg:h-[calc(100dvh-7rem)] lg:px-8">
        <div className="grid flex-1 items-center gap-8 lg:grid-cols-12">
          <div className="self-start lg:col-span-4 lg:pt-6">
            <span className="font-mono text-xs font-bold tracking-widest text-accent">
              {activeFeature.code} / 0{String(total)}
            </span>

            <AnimatePresence mode="wait">
              <motion.h2
                key={activeFeature.code}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -12 }}
                transition={{ duration: 0.28 }}
                className="mt-3 text-3xl leading-[1.08] font-bold tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]"
              >
                {activeFeature.title}
              </motion.h2>
            </AnimatePresence>

            <div className="mt-6 flex items-center gap-2">
              {LANDING_FEATURES.map((feature, index) => {
                const isCurrent = index === activeIndex;
                return (
                  <button
                    key={feature.code}
                    type="button"
                    onClick={() => {
                      setActiveIndex(index);
                    }}
                    aria-label={`Lihat fitur ${feature.code}: ${feature.title}`}
                    className={`nb-focus min-h-[40px] min-w-[40px] cursor-pointer rounded-[8px] border-2 border-ink font-mono text-xs font-bold transition-colors ${
                      isCurrent
                        ? 'bg-ink text-bg shadow-[3px_3px_0_var(--ink)]'
                        : 'bg-bg text-ink hover:bg-accent-soft'
                    }`}
                  >
                    {feature.code}
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => {
                  handleStep(1);
                }}
                aria-label="Fitur berikutnya"
                className="nb-interactive nb-focus ml-1 min-h-[40px] cursor-pointer bg-surface px-3 font-mono text-xs font-bold text-ink"
              >
                Next →
              </button>
            </div>
          </div>

          <div className="relative flex items-center justify-center lg:col-span-5">
            <div className="relative aspect-square w-full max-w-[420px] overflow-hidden border border-ink/20 bg-bg">
              <svg
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full"
              >
                <defs>
                  <pattern id="editorial-grid" width="24" height="24" patternUnits="userSpaceOnUse">
                    <path
                      d="M 24 0 L 0 0 0 24"
                      fill="none"
                      stroke={ISO_COLORS.ink}
                      strokeWidth="0.6"
                      opacity="0.12"
                    />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#editorial-grid)" />
              </svg>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeFeature.code}
                  initial={
                    prefersReducedMotion
                      ? false
                      : { clipPath: 'inset(0% 0% 100% 0%)', opacity: 0.9 }
                  }
                  animate={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
                  exit={
                    prefersReducedMotion
                      ? undefined
                      : { clipPath: 'inset(100% 0% 0% 0%)', opacity: 0.9 }
                  }
                  transition={WIPE_TRANSITION}
                  className="relative z-10 flex h-full w-full items-center justify-center p-4"
                >
                  <HeroIllustration
                    activeCategory={activeFeature.focusCategory}
                    onSelectCategory={() => {
                      handleStep(1);
                    }}
                  />
                </motion.div>
              </AnimatePresence>

              {!prefersReducedMotion && (
                <motion.div
                  key={`scan-${activeFeature.code}`}
                  aria-hidden="true"
                  initial={{ top: '0%', opacity: 0.9 }}
                  animate={{ top: '100%', opacity: 0 }}
                  transition={WIPE_TRANSITION}
                  className="pointer-events-none absolute right-0 left-0 z-20 h-[2px] bg-ink"
                />
              )}
            </div>
          </div>

          <div className="self-end lg:col-span-3 lg:pb-6">
            <AnimatePresence mode="wait">
              <motion.p
                key={activeFeature.code}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.28 }}
                className="indent-8 text-sm leading-relaxed text-muted sm:text-base"
              >
                {activeFeature.description}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

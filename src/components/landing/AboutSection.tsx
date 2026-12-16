'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useState } from 'react';
import { LANDING_FEATURES, SECTION_COPY } from '@/constants/landing';
import { POP_ACCENT_STYLES } from '@/constants/theme';
import { HeroIllustration } from './iso/HeroIllustration';

const WIPE_TRANSITION = {
  duration: 0.4,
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

  const activeAccent = POP_ACCENT_STYLES[activeFeature.accent];

  return (
    <section
      id="about"
      className="landing-section border-b-2 border-ink bg-bg py-12 sm:py-16 lg:border-b-0 lg:py-6"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          {/* Left Narrative & Feature Switcher */}
          <div className="flex flex-col items-start lg:col-span-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="nb-pill bg-ink px-3 py-1 font-mono text-xs font-bold text-pop-yellow uppercase">
                {SECTION_COPY.about.eyebrow}
              </span>
              <span
                className={`nb-pill px-3 py-1 font-mono text-xs font-bold uppercase ${activeAccent.bg} ${activeAccent.text}`}
              >
                {activeFeature.code} / 0{String(total)} · {activeFeature.tag}
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.h2
                key={activeFeature.code}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="mt-4 text-3xl leading-[1.06] font-bold tracking-[-0.03em] text-ink sm:text-4xl"
              >
                {activeFeature.title}
              </motion.h2>
            </AnimatePresence>

            <div className="nb-card mt-5 w-full p-5">
              <AnimatePresence mode="wait">
                <motion.p
                  key={activeFeature.code}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="text-sm leading-relaxed text-muted sm:text-base"
                >
                  {activeFeature.description}
                </motion.p>
              </AnimatePresence>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2">
              {LANDING_FEATURES.map((feature, index) => {
                const isCurrent = index === activeIndex;
                const btnStyle = POP_ACCENT_STYLES[feature.accent];
                return (
                  <button
                    key={feature.code}
                    type="button"
                    onClick={() => {
                      setActiveIndex(index);
                    }}
                    aria-label={`Lihat fitur ${feature.code}: ${feature.title}`}
                    className={`nb-focus min-h-[42px] min-w-[44px] cursor-pointer rounded-[6px] border-2 border-ink font-mono text-xs font-bold transition-colors ${
                      isCurrent
                        ? `${btnStyle.bg} text-ink shadow-[3px_3px_0_var(--ink)]`
                        : 'bg-surface text-ink hover:bg-pop-yellow-soft'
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
                className="nb-interactive nb-focus ml-1 min-h-[42px] cursor-pointer bg-ink px-4 font-mono text-xs font-bold whitespace-nowrap text-pop-yellow"
              >
                {SECTION_COPY.about.nextLabel}
              </button>
            </div>
          </div>

          {/* Right Framed Isometric Preview Stage */}
          <div className="flex items-center justify-center lg:col-span-7">
            <div className="nb-card-lg w-full max-w-[540px] overflow-hidden">
              <div
                className={`flex items-center justify-between border-b-2 border-ink px-4 py-2.5 ${activeAccent.bg}`}
              >
                <span className="font-mono text-xs font-bold text-ink uppercase">
                  FOCUS · {activeFeature.focusCategory}
                </span>
                <span className="rounded-[4px] border-2 border-ink bg-surface px-2 py-0.5 font-mono text-[11px] font-bold text-ink">
                  {activeFeature.tag}
                </span>
              </div>

              <div className="bg-blueprint-grid relative aspect-[5/4] w-full overflow-hidden bg-surface">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeFeature.code}
                    initial={
                      prefersReducedMotion
                        ? false
                        : { clipPath: 'inset(0% 0% 100% 0%)', opacity: 0.92 }
                    }
                    animate={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
                    exit={
                      prefersReducedMotion
                        ? undefined
                        : { clipPath: 'inset(100% 0% 0% 0%)', opacity: 0.92 }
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
                    className="pointer-events-none absolute right-0 left-0 z-20 h-[3px] bg-ink"
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

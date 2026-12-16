'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useState } from 'react';
import { LANDING_FEATURES, SECTION_COPY } from '@/constants/landing';
import { HERO_MOTION, POP_ACCENT_STYLES } from '@/constants/theme';
import { HeroIllustration } from './iso/HeroIllustration';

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
    <section id="about" className="landing-section bg-soft-dots bg-surface py-12 sm:py-16 lg:py-4">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-7 lg:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          {/* Left Narrative & Feature Switcher */}
          <div className="flex flex-col items-start lg:col-span-5">
            <span
              className={`inline-flex rounded-full border-2 border-ink px-3 py-0.5 font-mono text-xs font-bold transition-colors duration-200 ${activeAccent.bg} ${activeAccent.text}`}
            >
              {activeFeature.code} / 0{String(total)}
            </span>

            <AnimatePresence mode="wait">
              <motion.h2
                key={activeFeature.code}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: HERO_MOTION.smoothEase }}
                className="mt-4 text-3xl leading-[1.08] font-bold tracking-[-0.03em] text-ink sm:text-4xl"
              >
                {activeFeature.title}
              </motion.h2>
            </AnimatePresence>

            <div className="nb-card mt-5 w-full bg-bg p-5">
              <AnimatePresence mode="wait">
                <motion.p
                  key={activeFeature.code}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: HERO_MOTION.smoothEase }}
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
                    className={`nb-focus min-h-[40px] min-w-[44px] cursor-pointer rounded-full border-2 border-ink font-mono text-xs font-bold transition-all duration-200 ${
                      isCurrent
                        ? `${btnStyle.bg} text-ink shadow-[2.5px_2.5px_0_var(--ink)]`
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
                className="nb-interactive nb-focus ml-1 min-h-[40px] cursor-pointer bg-pop-yellow px-4 text-xs font-bold whitespace-nowrap text-ink"
              >
                {SECTION_COPY.about.nextLabel}
              </button>
            </div>
          </div>

          {/* Right Framed Isometric Preview Stage */}
          <div className="flex items-center justify-center lg:col-span-7">
            <div className="nb-card-lg w-full max-w-[520px] overflow-hidden">
              <div
                className={`h-3.5 w-full border-b-2 border-ink transition-colors duration-300 ${activeAccent.bg}`}
              />

              <div className="bg-soft-dots relative aspect-[5/4] w-full overflow-hidden bg-bg">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeFeature.code}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 12, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -12, scale: 0.98 }}
                    transition={{ duration: 0.34, ease: HERO_MOTION.smoothEase }}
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
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

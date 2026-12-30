'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useState } from 'react';
import { LANDING_FEATURES, ROLE_SUMMARIES, SECTION_COPY } from '@/constants/landing';
import { HERO_MOTION } from '@/constants/theme';
import { HeroIllustration } from './iso/HeroIllustration';

export function AboutSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = Boolean(useReducedMotion());

  const total = LANDING_FEATURES.length;
  const activeFeature = LANDING_FEATURES[activeIndex] ?? LANDING_FEATURES[0];

  const handleStep = (delta: number): void => {
    setActiveIndex((prev) => (prev + delta + total) % total);
  };

  if (!activeFeature) return null;

  return (
    <section
      id="about"
      aria-label="Tentang EduRig"
      className="landing-section bg-soft-dots bg-surface py-6 sm:py-10 lg:py-4"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-5 px-4 sm:px-7 lg:gap-6 lg:px-8">
        {/* Top Intro from Proposal */}
        <div className="flex flex-col gap-1.5 border-b border-border pb-4 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
          <div className="max-w-2xl">
            <span className="font-mono text-[11px] font-bold tracking-wider text-accent uppercase">
              Tentang EduRig · STEM
            </span>
            <h2 className="mt-1 text-2xl leading-tight font-bold tracking-[-0.03em] text-text sm:text-3xl">
              Simulator Rakit PC Isometric 2.5D Tanpa Risiko Rusak
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-text-secondary sm:text-sm">
            Praktikum perangkat keras langsung di browser—bebas biaya komponen mahal, bebas risiko
            pin bengkok, dan tetap ringan tanpa beban grafis 3D berat.
          </p>
        </div>

        {/* Main 4-Feature Interactive Stepper + Isometric Diagram */}
        <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="flex flex-col items-start lg:col-span-5">
            <span className="inline-flex rounded-md border-2 border-border bg-surface-alt px-2.5 py-0.5 font-mono text-xs font-bold text-text">
              {activeFeature.code} / 0{String(total)}
            </span>

            <AnimatePresence mode="wait">
              <motion.h3
                key={activeFeature.code}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: HERO_MOTION.smoothEase }}
                className="mt-3 text-2xl leading-[1.1] font-bold tracking-[-0.03em] text-text sm:text-3xl"
              >
                {activeFeature.title}
              </motion.h3>
            </AnimatePresence>

            <div className="mt-3.5 w-full rounded-lg border-2 border-border bg-bg p-4 shadow-[var(--shadow-sm)]">
              <AnimatePresence mode="wait">
                <motion.p
                  key={activeFeature.code}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.24, ease: HERO_MOTION.smoothEase }}
                  className="text-sm leading-relaxed text-text-secondary"
                >
                  {activeFeature.description}
                </motion.p>
              </AnimatePresence>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2">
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
                    className={`nb-focus min-h-9 min-w-10 cursor-pointer rounded-md border-2 border-border font-mono text-xs font-bold transition-colors duration-200 ${
                      isCurrent
                        ? 'bg-accent text-on-accent shadow-[var(--shadow-sm)]'
                        : 'bg-surface text-text hover:bg-surface-alt'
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
                className="nb-focus ml-1 min-h-9 cursor-pointer rounded-md border-2 border-border bg-surface-alt px-3.5 text-xs font-bold whitespace-nowrap text-text shadow-[var(--shadow-sm)] transition-colors duration-200 hover:bg-accent hover:text-on-accent"
              >
                {SECTION_COPY.about.nextLabel}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-center lg:col-span-7">
            <div className="w-full max-w-[460px] overflow-hidden rounded-xl border-2 border-border bg-bg shadow-[var(--shadow-md)]">
              <div className="flex h-7 items-center justify-between border-b-2 border-border bg-surface-alt px-3">
                <span className="font-mono text-[10px] font-bold tracking-wider text-text-secondary uppercase">
                  EDURIG · 2.5D PREVIEW
                </span>
                <span className="font-mono text-[10px] font-bold text-accent">
                  {activeFeature.code}
                </span>
              </div>

              <div className="bg-soft-dots relative aspect-[16/11] w-full overflow-hidden bg-bg">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeFeature.code}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10, scale: 0.98 }}
                    transition={{ duration: 0.28, ease: HERO_MOTION.smoothEase }}
                    className="relative z-10 flex h-full w-full items-center justify-center p-3"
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

        {/* Bottom 3-Column Target Roles Summary */}
        <div className="grid gap-3 border-t border-border pt-4 sm:grid-cols-3">
          {ROLE_SUMMARIES.map((item, idx) => (
            <div key={item.role} className="rounded-lg border border-border bg-bg px-3.5 py-2.5">
              <div className="flex items-center gap-2">
                <span className="font-mono text-[11px] font-bold text-accent">
                  0{String(idx + 1)}
                </span>
                <span className="text-xs font-bold text-text">{item.role}</span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-text-secondary">{item.access}</p>
            </div>
          ))}
        </div>

        {/* Bottom 3-Column Target Roles Summary */}
        <div className="grid gap-3 border-t border-border pt-4 sm:grid-cols-3">
          {ROLE_SUMMARIES.map((item, idx) => (
            <div key={item.role} className="rounded-lg border border-border bg-bg px-3.5 py-2.5">
              <div className="flex items-center gap-2">
                <span className="font-mono text-[11px] font-bold text-accent">
                  0{String(idx + 1)}
                </span>
                <span className="text-xs font-bold text-text">{item.role}</span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-text-secondary">{item.access}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

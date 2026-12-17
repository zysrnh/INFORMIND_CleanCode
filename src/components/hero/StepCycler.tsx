'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { HERO_STEPS } from '@/constants/heroSteps';
import { HERO_MOTION, POP_ACCENT_STYLES } from '@/constants/theme';
import type { HeroPartId, HeroStep } from '@/types/iso';

interface StepCyclerProps {
  activeStep: HeroStep | undefined;
  onSelectPart: (partId: HeroPartId) => void;
}

export function StepCycler({ activeStep, onSelectPart }: StepCyclerProps) {
  const prefersReducedMotion = useReducedMotion();
  if (!activeStep) return null;

  const activeAccent = POP_ACCENT_STYLES[activeStep.accent];

  return (
    <div className="nb-card mt-5 w-full overflow-hidden lg:mt-4">
      <div className="flex items-center gap-2.5 border-b-2 border-ink bg-bg px-4 py-2">
        <span
          className={`inline-flex rounded-full border-2 border-ink px-2.5 py-0.5 font-mono text-[11px] font-bold transition-colors duration-200 ${activeAccent.bg} ${activeAccent.text}`}
        >
          {activeStep.code}
        </span>
        <span className="text-xs font-bold text-ink sm:text-sm">{activeStep.label}</span>
      </div>

      <div className="min-h-[54px] px-4 py-2.5">
        <AnimatePresence mode="wait">
          <motion.p
            key={activeStep.code}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.24, ease: HERO_MOTION.smoothEase }}
            className="text-xs leading-relaxed text-muted sm:text-sm"
          >
            {activeStep.instruction}
          </motion.p>
        </AnimatePresence>
      </div>

      <div
        className="flex flex-wrap items-center gap-1.5 border-t-2 border-ink bg-bg px-4 py-2"
        role="tablist"
        aria-label="Langkah rakit PC"
      >
        {HERO_STEPS.map((step) => {
          const isCurrent = step.partId === activeStep.partId;
          const stepAccent = POP_ACCENT_STYLES[step.accent];
          return (
            <button
              key={step.partId}
              type="button"
              role="tab"
              aria-selected={isCurrent}
              aria-label={`Langkah ${step.code}: ${step.label}`}
              onClick={() => {
                onSelectPart(step.partId);
              }}
              className={`nb-focus cursor-pointer rounded-full border-2 border-ink px-2.5 py-0.5 font-mono text-[11px] font-bold transition-all duration-200 ${
                isCurrent
                  ? `${stepAccent.bg} text-ink shadow-[2px_2px_0_var(--ink)]`
                  : 'bg-surface text-ink hover:bg-pop-yellow-soft'
              }`}
            >
              {step.shortLabel}
            </button>
          );
        })}
      </div>
    </div>
  );
}

'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { HERO_STEPS } from '@/constants/heroSteps';
import type { HeroPartId, HeroStep } from '@/types/iso';

interface StepCyclerProps {
  activeStep: HeroStep | undefined;
  onSelectPart: (partId: HeroPartId) => void;
}

export function StepCycler({ activeStep, onSelectPart }: StepCyclerProps) {
  const prefersReducedMotion = useReducedMotion();
  if (!activeStep) return null;

  return (
    <div className="mt-2.5 flex flex-col items-center">
      <div className="min-h-[44px] max-w-xl">
        <AnimatePresence mode="wait">
          <motion.p
            key={activeStep.code}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
            className="text-sm leading-relaxed text-muted sm:text-base"
          >
            <span className="font-mono font-bold text-ink">
              {activeStep.code} · {activeStep.label}:
            </span>{' '}
            {activeStep.instruction}
          </motion.p>
        </AnimatePresence>
      </div>

      <div
        className="mt-2.5 flex items-center gap-1.5"
        role="tablist"
        aria-label="Langkah rakit PC"
      >
        {HERO_STEPS.map((step) => {
          const isCurrent = step.partId === activeStep.partId;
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
              className={`nb-focus h-2.5 cursor-pointer rounded-full border border-ink transition-all ${
                isCurrent ? 'w-7 bg-accent' : 'w-2.5 bg-surface hover:bg-accent-soft'
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}

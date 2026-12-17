'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { HERO_STEPS } from '@/constants/heroSteps';
import { HERO_COPY, type SectionId } from '@/constants/landing';
import { HERO_MOTION, POP_ACCENT_STYLES } from '@/constants/theme';
import type { HeroPartId, HeroStep } from '@/types/iso';

interface HeroCopyProps {
  activeStep: HeroStep | undefined;
  onSelectPart: (partId: HeroPartId) => void;
  onNavigate: (id: SectionId) => void;
}

export function HeroCopy({ activeStep, onSelectPart, onNavigate }: HeroCopyProps) {
  const prefersReducedMotion = useReducedMotion();
  const activeAccent = activeStep ? POP_ACCENT_STYLES[activeStep.accent] : null;

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.42, ease: HERO_MOTION.smoothEase }}
      className="relative z-10 flex w-full flex-col items-start text-left"
    >
      <h1 className="text-[clamp(2.5rem,4.4vw,4.15rem)] leading-[0.98] font-bold tracking-[-0.04em] text-ink">
        <span className="block">{HERO_COPY.titleLine1}</span>
        <span className="block">{HERO_COPY.titleLine2}</span>
        <span className="block">{HERO_COPY.titleLine3}</span>
      </h1>

      <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted sm:text-base">
        {HERO_COPY.subtitle}
      </p>

      <div className="mt-6 flex flex-wrap items-center gap-4 sm:gap-5">
        <Button variant="lilac" href="/simulator">
          {HERO_COPY.primaryCta} ↗
        </Button>

        <button
          type="button"
          onClick={() => {
            onNavigate('alur');
          }}
          className="nb-focus cursor-pointer py-2 text-sm font-bold text-ink underline decoration-2 underline-offset-4 transition-colors hover:text-muted"
        >
          {HERO_COPY.secondaryCta}
        </button>
      </div>

      {/* Fixed-height hint slot prevents layout shift when inspecting components */}
      <div className="mt-6 min-h-[56px] w-full max-w-md" aria-live="polite">
        {activeStep && activeAccent ? (
          <div className="flex items-start gap-2.5 text-xs leading-relaxed text-muted sm:text-sm">
            <span
              className={`mt-0.5 shrink-0 rounded-full border-2 border-ink px-2 py-0.5 font-mono text-[11px] font-bold text-ink ${activeAccent.bg}`}
            >
              {activeStep.shortLabel}
            </span>
            <p className="line-clamp-2 text-ink/90">{activeStep.instruction}</p>
          </div>
        ) : (
          <p className="text-xs leading-relaxed text-muted sm:text-sm">{HERO_COPY.idleHint}</p>
        )}
      </div>

      {/* Compact 7-part selector ensures touch access on small viewports */}
      <div
        className="no-scrollbar mt-2 flex w-full gap-1.5 overflow-x-auto pb-1 lg:hidden"
        role="tablist"
        aria-label="Pilih komponen PC"
      >
        {HERO_STEPS.map((step) => {
          const isCurrent = activeStep?.partId === step.partId;
          const stepAccent = POP_ACCENT_STYLES[step.accent];
          return (
            <button
              key={step.partId}
              type="button"
              role="tab"
              aria-selected={isCurrent}
              onClick={() => {
                onSelectPart(step.partId);
              }}
              className={`nb-focus shrink-0 cursor-pointer rounded-full border-2 border-ink px-2.5 py-0.5 font-mono text-[11px] font-bold transition-colors ${
                isCurrent ? `${stepAccent.bg} text-ink` : 'bg-surface text-ink'
              }`}
            >
              {step.shortLabel}
            </button>
          );
        })}
      </div>
    </motion.div>
  );
}

'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { HERO_QUICK_PILLS } from '@/constants/heroSteps';
import { HERO_COPY, type SectionId } from '@/constants/landing';
import { HERO_MOTION, POP_ACCENT_STYLES } from '@/constants/theme';
import type { HeroPartId, HeroStep } from '@/types/iso';
import { StepCycler } from './StepCycler';

interface HeroCopyProps {
  activeStep: HeroStep | undefined;
  onSelectPart: (partId: HeroPartId) => void;
  onNavigate: (id: SectionId) => void;
}

export function HeroCopy({ activeStep, onSelectPart, onNavigate }: HeroCopyProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.42, ease: HERO_MOTION.smoothEase }}
      className="relative z-10 flex w-full flex-col items-start text-left"
    >
      <h1 className="text-[clamp(2.1rem,3.8vw,3.6rem)] leading-[1.04] font-bold tracking-[-0.035em] text-ink [overflow-wrap:anywhere]">
        <span className="block">{HERO_COPY.titleTop}</span>
        <span className="mt-2.5 flex flex-wrap items-center gap-2">
          {HERO_QUICK_PILLS.map((pill) => {
            const isSelected = activeStep?.partId === pill.partId;
            const style = POP_ACCENT_STYLES[pill.accent];
            return (
              <button
                key={pill.partId}
                type="button"
                onClick={() => {
                  onSelectPart(pill.partId);
                }}
                className={`nb-focus cursor-pointer rounded-full border-2 border-ink px-3.5 py-1 font-mono text-xs font-bold tracking-normal text-ink transition-all duration-200 hover:-translate-y-0.5 sm:text-sm ${
                  style.bg
                } ${isSelected ? 'shadow-[3px_3px_0_var(--ink)]' : 'opacity-85 hover:opacity-100'}`}
              >
                {pill.label}
              </button>
            );
          })}
        </span>
        <span className="mt-2.5 block">
          <span className="block">{HERO_COPY.titleBottomPrefix}</span>
          <span className="relative inline-block">
            <span className="relative z-10">{HERO_COPY.titleBottomAccent}</span>
            <span
              aria-hidden="true"
              className="absolute right-0 bottom-1 left-0 z-0 h-3 rounded-full bg-pop-yellow"
            />
          </span>
        </span>
      </h1>

      <p className="mt-3.5 max-w-md text-sm leading-relaxed text-muted sm:text-base">
        <strong className="font-bold text-ink">{HERO_COPY.subPrefix}</strong> —{' '}
        {HERO_COPY.subSuffix}.
      </p>

      <div className="mt-4 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
        <Button variant="lilac" href="/simulator" className="w-full sm:w-auto">
          {HERO_COPY.primaryCta} ↗
        </Button>

        <Button
          variant="secondary"
          className="w-full sm:w-auto"
          onClick={() => {
            onNavigate('alur');
          }}
        >
          {HERO_COPY.secondaryCta}
        </Button>
      </div>

      <StepCycler activeStep={activeStep} onSelectPart={onSelectPart} />
    </motion.div>
  );
}

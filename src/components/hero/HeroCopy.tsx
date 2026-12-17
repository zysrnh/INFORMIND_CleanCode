'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { getStep } from '@/constants/assembly';
import { useAssembly } from './AssemblyProvider';
import { HERO_COPY, type SectionId } from '@/constants/landing';
import { HERO_MOTION, POP_ACCENT_STYLES } from '@/constants/theme';
interface HeroCopyProps {
  onNavigate: (id: SectionId) => void;
}

export function HeroCopy({ onNavigate }: HeroCopyProps) {
  const { message, focus, act, closed, installed } = useAssembly();
  const activeStep = focus ? getStep(focus) : null;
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

      <div className="mt-5 min-h-[85px] w-full max-w-md text-xs leading-relaxed text-muted sm:text-sm">
        <div aria-live="polite" className="flex items-start gap-2">
          {activeStep && activeAccent && (
            <span
              className={`rounded-full border-2 border-ink px-2 font-mono text-[11px] font-bold text-ink ${activeAccent.bg}`}
            >
              {activeStep.shortLabel}
            </span>
          )}
          <span>{message || HERO_COPY.idleHint}</span>
        </div>
        <div className="mt-2 flex flex-wrap gap-4 font-semibold text-ink">
          <button
            type="button"
            className="nb-focus cursor-pointer underline underline-offset-4"
            onClick={() => {
              act('case');
            }}
          >
            {closed ? 'Buka panel' : 'Tutup panel'}
          </button>
          <button
            type="button"
            className="nb-focus cursor-pointer underline underline-offset-4"
            onClick={() => {
              act(installed.length ? 'clear' : 'fill');
            }}
          >
            {installed.length ? 'Bongkar semua' : 'Rakit lengkap'}
          </button>
        </div>
      </div>
    </motion.div>
  );
}

'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { HERO_COPY_TRANSITION_SEC } from '@/constants/animation';
import { Button } from '@/components/ui/Button';
import { WORKBENCH_TEXT as TEXT, getStep } from '@/constants/assembly';
import { useWorkbench } from '@/hooks/useWorkbench';
import { HERO_COPY, type SectionId } from '@/constants/landing';
import { HERO_MOTION, POP_ACCENT_STYLES } from '@/constants/theme';
interface HeroCopyProps {
  onNavigate: (id: SectionId) => void;
}

function AssemblyHint() {
  const { message, focus, act, closed, installed } = useWorkbench();
  const activeStep = focus ? getStep(focus) : null;
  const activeAccent = activeStep ? POP_ACCENT_STYLES[activeStep.accent] : null;
  const actions = [
    { action: 'case', label: closed ? TEXT.open : TEXT.close },
    {
      action: installed.length ? 'clear' : 'fill',
      label: installed.length ? TEXT.clear : TEXT.fill,
    },
  ] as const;
  return (
    <div className="assembly-hint mt-3 w-full max-w-md text-xs leading-relaxed text-muted lg:mt-5 lg:min-h-[85px] lg:text-sm">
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
      <div className="flex flex-wrap gap-4 font-semibold text-ink lg:mt-2">
        {actions.map(({ action, label }) => (
          <button
            key={action}
            type="button"
            className="nb-focus min-h-9 cursor-pointer underline underline-offset-4 lg:min-h-0"
            onClick={() => {
              act(action);
            }}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
function HeroHeading() {
  return (
    <>
      <h1 className="leading-[0.98] lg:text-[clamp(2.5rem,4.4vw,4.15rem)] lg:leading-[0.98] font-bold tracking-[-0.04em] text-ink">
        <span className="block">{HERO_COPY.titleLine1}</span>
        <span className="block">{HERO_COPY.titleLine2}</span>{' '}
        <span className="block">{HERO_COPY.titleLine3}</span>
      </h1>

      <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted lg:mt-5 lg:text-base">
        {HERO_COPY.subtitle}
      </p>
    </>
  );
}
export function HeroCopy({ onNavigate }: HeroCopyProps) {
  const prefersReducedMotion = useReducedMotion();
  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: HERO_COPY_TRANSITION_SEC, ease: HERO_MOTION.smoothEase }}
      className="hero-copy relative z-10 flex w-full flex-col items-start text-left"
    >
      <HeroHeading />
      <div className="hero-actions mt-3 flex flex-wrap items-center gap-3 lg:mt-6 lg:gap-5">
        <Button
          variant="lilac"
          href="/simulator"
          className="max-lg:px-4 max-lg:py-2 max-lg:text-sm"
        >
          {HERO_COPY.primaryCta}
        </Button>

        <button
          type="button"
          onClick={() => {
            onNavigate('alur');
          }}
          className="nb-focus min-h-11 cursor-pointer py-2 text-sm max-[360px]:text-xs lg:min-h-0 font-bold text-ink underline decoration-2 underline-offset-4 transition-colors hover:text-muted"
        >
          {HERO_COPY.secondaryCta}
        </button>
      </div>

      <AssemblyHint />
    </motion.div>
  );
}

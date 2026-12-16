'use client';

import { Button } from '@/components/ui/Button';
import { HERO_COPY, type SectionId } from '@/constants/landing';
import type { HeroPartId, HeroStep } from '@/types/iso';
import { StepCycler } from './StepCycler';

interface HeroCopyProps {
  activeStep: HeroStep | undefined;
  onSelectPart: (partId: HeroPartId) => void;
  onNavigate: (id: SectionId) => void;
}

export function HeroCopy({ activeStep, onSelectPart, onNavigate }: HeroCopyProps) {
  return (
    <div className="relative z-20 mx-auto flex max-w-2xl flex-col items-center rounded-[10px] bg-bg/95 px-4 py-2 text-center">
      <h1 className="text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.06] font-bold tracking-[-0.03em] text-ink">
        {HERO_COPY.title}
      </h1>

      <p className="mt-2.5 text-base font-bold text-ink sm:text-lg">
        {HERO_COPY.subPrefix} <span className="font-medium text-muted">{HERO_COPY.subSuffix}</span>
      </p>

      <StepCycler activeStep={activeStep} onSelectPart={onSelectPart} />

      <div className="mt-5 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
        <Button variant="primary" href="/simulator" className="w-full sm:w-auto">
          {HERO_COPY.primaryCta}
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
    </div>
  );
}

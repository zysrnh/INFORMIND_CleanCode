'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { HERO_QUICK_PILLS } from '@/constants/heroSteps';
import { HERO_COPY, type SectionId } from '@/constants/landing';
import { POP_ACCENT_STYLES } from '@/constants/theme';
import type { HeroPartId, HeroStep } from '@/types/iso';
import { StepCycler } from './StepCycler';

interface HeroCopyProps {
  activeStep: HeroStep | undefined;
  onSelectPart: (partId: HeroPartId) => void;
  onNavigate: (id: SectionId) => void;
}

export function HeroCopy({ activeStep, onSelectPart, onNavigate }: HeroCopyProps) {
  return (
    <div className="relative z-10 flex w-full flex-col items-start text-left">
      <span className="nb-pill inline-flex items-center gap-2 bg-pop-yellow px-3 py-1 font-mono text-xs font-bold tracking-wider text-ink uppercase">
        <span aria-hidden="true" className="h-2 w-2 rounded-full border border-ink bg-pop-orange" />
        {HERO_COPY.eyebrow}
      </span>

      <h1 className="mt-4 text-[clamp(2.35rem,4.6vw,4.15rem)] leading-[0.98] font-bold tracking-[-0.04em] text-ink uppercase [overflow-wrap:anywhere]">
        <span className="block">{HERO_COPY.titleTop}</span>
        <span className="mt-2 flex flex-wrap items-center gap-2">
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
                className={`nb-focus cursor-pointer rounded-[6px] border-2 border-ink px-2.5 py-1 font-mono text-xs font-bold tracking-normal text-ink transition-transform hover:-translate-y-0.5 sm:text-sm ${
                  style.bg
                } ${isSelected ? 'shadow-[3px_3px_0_var(--ink)]' : 'opacity-90'}`}
              >
                {pill.label}
              </button>
            );
          })}
        </span>
        <span className="mt-2 block">{HERO_COPY.titleBottom}</span>
      </h1>

      <p className="mt-4 max-w-lg text-sm leading-relaxed font-medium text-muted sm:text-base">
        <strong className="font-bold text-ink">{HERO_COPY.subPrefix}</strong> —{' '}
        {HERO_COPY.subSuffix}.
      </p>

      <div className="mt-5 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
        <Link
          href="/simulator"
          className="nb-interactive nb-focus inline-flex min-h-[46px] items-stretch overflow-hidden bg-ink text-sm font-bold whitespace-nowrap text-bg"
        >
          <span className="flex items-center px-5 py-2.5">{HERO_COPY.primaryCta}</span>
          <span
            aria-hidden="true"
            className="flex items-center border-l-2 border-ink bg-pop-blue px-3.5 text-base font-bold text-ink"
          >
            ↗
          </span>
        </Link>

        <Button
          variant="accent"
          className="w-full sm:w-auto"
          onClick={() => {
            onNavigate('alur');
          }}
        >
          {HERO_COPY.secondaryCta}
        </Button>
      </div>

      <StepCycler activeStep={activeStep} onSelectPart={onSelectPart} />
    </div>
  );
}

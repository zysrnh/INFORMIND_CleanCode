'use client';

import type { SectionId } from '@/constants/landing';
import { useStepCycle } from '@/hooks/useStepCycle';
import type { HeroPartId } from '@/types/iso';
import { HeroCopy } from './HeroCopy';
import { HeroScene } from './HeroScene';

interface HeroSectionProps {
  onNavigate: (id: SectionId) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const { activeStep, hoveredPart, selectPart, setHoveredPart } = useStepCycle();

  const handleClickPart = (partId: HeroPartId): void => {
    selectPart(partId);
  };

  return (
    <section
      id="beranda"
      className="landing-section relative overflow-hidden bg-surface py-6 sm:py-8 lg:overflow-hidden lg:py-0"
    >
      {/* Soft Curved Corner Color Blocks (Flat, Zero Gradients) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-2 -right-2 hidden h-[70%] w-[46%] rounded-bl-[56px] border-b-2 border-l-2 border-ink bg-pop-yellow lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-2 -left-2 hidden h-36 w-44 rounded-tr-[48px] border-t-2 border-r-2 border-ink bg-pop-blush lg:block"
      />

      {/* Minimal Flat Geometric Sparkles */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-6 left-[44%] hidden h-3.5 w-3.5 rotate-12 rounded-[3px] border-2 border-ink bg-pop-orange lg:block"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 left-[47%] hidden h-3 w-3 rotate-45 rounded-[2px] border-2 border-ink bg-pop-mint lg:block"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-8 px-4 sm:px-7 lg:grid-cols-12 lg:gap-6 lg:px-8">
        <div className="lg:col-span-5">
          <HeroCopy activeStep={activeStep} onSelectPart={selectPart} onNavigate={onNavigate} />
        </div>

        <div className="flex items-center justify-center lg:col-span-7 lg:-mt-2">
          <div className="w-full rounded-[22px] border-2 border-ink bg-bg/95 p-3 shadow-[4px_4px_0_var(--ink)] sm:p-4 lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none">
            <HeroScene
              activeStep={activeStep}
              hoveredPart={hoveredPart}
              onHoverPart={setHoveredPart}
              onClickPart={handleClickPart}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

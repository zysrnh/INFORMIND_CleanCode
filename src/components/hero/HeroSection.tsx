'use client';

import type { SectionId } from '@/constants/landing';
import { THEME_COLORS } from '@/constants/theme';
import { useStepCycle } from '@/hooks/useStepCycle';
import { HeroCopy } from './HeroCopy';
import { HeroScene } from './HeroScene';

interface HeroSectionProps {
  onNavigate: (id: SectionId) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const { activeStep, hoveredPart, selectPart, setHoveredPart } = useStepCycle();

  const handleClickPart = (): void => {
    onNavigate('alur');
  };

  return (
    <section
      id="beranda"
      className="landing-section relative overflow-hidden border-b-2 border-ink bg-bg py-8 sm:py-10 lg:border-b-0 lg:py-4"
    >
      <svg aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full">
        <defs>
          <pattern id="diorama-paper-grid" width="32" height="32" patternUnits="userSpaceOnUse">
            <path
              d="M 32 0 L 0 0 0 32"
              fill="none"
              stroke={THEME_COLORS.gridLine}
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#diorama-paper-grid)" />
      </svg>

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center px-4 pt-3 sm:px-6 lg:px-8">
        <HeroCopy activeStep={activeStep} onSelectPart={selectPart} onNavigate={onNavigate} />

        <div className="mt-1 flex w-full justify-center lg:-mt-10 lg:max-h-[470px]">
          <HeroScene
            activeStep={activeStep}
            hoveredPart={hoveredPart}
            onHoverPart={setHoveredPart}
            onClickPart={handleClickPart}
          />
        </div>
      </div>
    </section>
  );
}

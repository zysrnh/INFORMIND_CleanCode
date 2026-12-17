'use client';

import { useCallback, useState } from 'react';
import { HERO_STEPS } from '@/constants/heroSteps';
import type { SectionId } from '@/constants/landing';
import type { HeroPartId } from '@/types/iso';
import { HeroCopy } from './HeroCopy';
import { HeroScene } from './HeroScene';

const BERANDA_VIEWBOX = '248 90 650 455';

interface HeroSectionProps {
  onNavigate: (id: SectionId) => void;
  selectedPart?: HeroPartId | null;
  onSelectPart?: (partId: HeroPartId) => void;
  hideScene?: boolean;
}

export function HeroSection({
  onNavigate,
  selectedPart: controlledPart,
  onSelectPart: onControlledSelect,
  hideScene = false,
}: HeroSectionProps) {
  const [localPart, setLocalPart] = useState<HeroPartId | null>(null);
  const [hoveredPart, setHoveredPart] = useState<HeroPartId | null>(null);

  const selectedPart = controlledPart !== undefined ? controlledPart : localPart;
  const activeStep = selectedPart
    ? HERO_STEPS.find((step) => step.partId === selectedPart)
    : undefined;

  const handleSelectPart = useCallback(
    (partId: HeroPartId) => {
      if (onControlledSelect) {
        onControlledSelect(partId);
        return;
      }
      setLocalPart((prev) => (prev === partId ? null : partId));
    },
    [onControlledSelect],
  );

  return (
    <section
      id="beranda"
      className="landing-section relative overflow-hidden bg-surface py-6 sm:py-8 lg:overflow-hidden lg:py-0"
    >
      {/* Light-blue thin grid on the right 58% hero area */}
      <div
        aria-hidden="true"
        className="bg-hero-blue-grid pointer-events-none absolute top-0 right-0 bottom-0 z-0 hidden w-[58%] lg:block"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-[1180px] items-center gap-6 px-4 sm:px-7 lg:h-full lg:grid-cols-12 lg:gap-0 lg:px-10">
        <div className="lg:col-span-5 lg:pr-4">
          <HeroCopy
            activeStep={activeStep}
            onSelectPart={handleSelectPart}
            onNavigate={onNavigate}
          />
        </div>

        {!hideScene && (
          <div className="flex items-center justify-center lg:col-span-7 lg:-ml-10">
            <HeroScene
              activeStep={activeStep}
              hoveredPart={hoveredPart}
              onHoverPart={setHoveredPart}
              onClickPart={handleSelectPart}
              viewBox={BERANDA_VIEWBOX}
              showSpecPanels={false}
              showAllOnMobile
              className="w-full max-w-[740px] lg:max-h-[clamp(360px,64dvh,640px)] lg:max-w-none"
            />
          </div>
        )}
      </div>
    </section>
  );
}

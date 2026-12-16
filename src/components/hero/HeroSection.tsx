'use client';

import { HERO_COPY, type SectionId } from '@/constants/landing';
import { POP_ACCENT_STYLES } from '@/constants/theme';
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

  const activeAccentStyle = activeStep ? POP_ACCENT_STYLES[activeStep.accent] : null;

  return (
    <section
      id="beranda"
      className="landing-section relative overflow-hidden border-b-2 border-ink bg-bg lg:border-b-0 lg:p-0"
    >
      <div className="grid w-full lg:h-full lg:grid-cols-12 lg:divide-x-2 lg:divide-ink">
        {/* Left Editorial & Action Pane */}
        <div className="relative flex flex-col justify-center overflow-hidden bg-bg px-5 py-8 sm:px-8 lg:col-span-5 lg:px-9 lg:py-6">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 h-5 w-24 border-r-2 border-b-2 border-ink bg-pop-blue"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-5 bottom-6 left-4 hidden border-l-2 border-dashed border-ink/20 lg:block"
          />

          <HeroCopy activeStep={activeStep} onSelectPart={selectPart} onNavigate={onNavigate} />
        </div>

        {/* Right Vibrant Isometric Blueprint Stage */}
        <div className="bg-blueprint-grid relative flex flex-col justify-between overflow-hidden border-t-2 border-ink bg-surface px-4 py-6 sm:px-6 lg:col-span-7 lg:border-t-0 lg:px-7 lg:py-5">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-0 bottom-0 h-16 w-16 border-t-2 border-l-2 border-ink bg-pop-yellow"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 right-0 h-5 w-28 border-b-2 border-l-2 border-ink bg-pop-mint"
          />

          {/* Stage Telemetry Bar */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
            <span className="nb-pill inline-flex items-center bg-pop-lilac px-3 py-1 font-mono text-[11px] font-bold text-ink">
              {HERO_COPY.stageBadgeLeft}
            </span>

            {activeStep && activeAccentStyle && (
              <span
                className={`nb-pill inline-flex items-center gap-1.5 px-3 py-1 font-mono text-[11px] font-bold text-ink ${activeAccentStyle.bg}`}
              >
                <span>{activeStep.code}</span>
                <span>·</span>
                <span>{activeStep.shortLabel.toUpperCase()}</span>
                <span className="hidden sm:inline">· {activeStep.specTag}</span>
              </span>
            )}
          </div>

          {/* Interactive 2.5D PC Diorama */}
          <div className="relative z-10 my-auto flex w-full items-center justify-center py-2">
            <HeroScene
              activeStep={activeStep}
              hoveredPart={hoveredPart}
              onHoverPart={setHoveredPart}
              onClickPart={handleClickPart}
            />
          </div>

          {/* Bottom Stage Hint */}
          <div className="relative z-10 flex items-center justify-between gap-2 pr-16">
            <span className="rounded-[4px] border-2 border-ink bg-bg px-2.5 py-1 font-mono text-[11px] font-bold text-ink">
              {HERO_COPY.stageBadgeRight}
            </span>
            <span className="hidden font-mono text-[11px] font-semibold text-muted sm:inline">
              AM4 · AM5 · LGA1700 · DDR4/DDR5 · POST
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

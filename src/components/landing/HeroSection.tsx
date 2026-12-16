'use client';

import { Button } from '@/components/ui/Button';
import { HERO_COPY, type SectionId } from '@/constants/landing';
import { useActiveSlot } from '@/hooks/useActiveSlot';
import { HeroIllustration } from './iso/HeroIllustration';

interface HeroSectionProps {
  onNavigate: (id: SectionId) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const { activeCategory, activeSlot, selectCategory } = useActiveSlot('cpu');

  return (
    <section
      id="beranda"
      className="landing-section border-b-2 border-ink bg-bg py-8 sm:py-10 lg:border-b-0 lg:py-6"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center px-4 sm:px-6 lg:px-8">
        <div className="relative flex w-full items-center justify-center">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center overflow-hidden select-none"
          >
            <span className="text-[clamp(4.5rem,18vw,15rem)] leading-none font-bold tracking-[-0.06em] text-ink">
              {HERO_COPY.backdropBrand}
            </span>
          </div>

          <div className="relative z-10 w-full max-w-[560px] lg:max-w-[600px]">
            <HeroIllustration activeCategory={activeCategory} onSelectCategory={selectCategory} />
          </div>
        </div>

        <div className="mt-2 flex max-w-2xl flex-col items-center text-center">
          <h1 className="text-xl font-bold tracking-tight text-ink sm:text-2xl">
            {HERO_COPY.title}
          </h1>

          {activeSlot && (
            <p className="mt-1.5 text-sm leading-relaxed text-muted">
              <span className="font-mono font-semibold text-ink">
                0{String(activeSlot.stepOrder)}
              </span>{' '}
              — {activeSlot.instruction}
            </p>
          )}

          <div className="mt-6 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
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
      </div>
    </section>
  );
}

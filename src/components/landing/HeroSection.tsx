'use client';

import { Button } from '@/components/ui/Button';
import { ISO_COLORS } from '@/constants/iso-palette';
import { HERO_COPY, type SectionId } from '@/constants/landing';
import { useActiveSlot } from '@/hooks/useActiveSlot';
import { HeroCardFan } from './HeroCardFan';

interface HeroSectionProps {
  onNavigate: (id: SectionId) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const { activeCategory, activeSlot, selectCategory } = useActiveSlot('cpu');

  return (
    <section
      id="beranda"
      className="landing-section relative overflow-hidden border-b-2 border-ink bg-bg py-12 sm:py-16 lg:border-b-0 lg:py-8"
    >
      <svg aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full">
        <defs>
          <pattern id="hero-blueprint-grid" width="32" height="32" patternUnits="userSpaceOnUse">
            <path
              d="M 32 0 L 0 0 0 32"
              fill="none"
              stroke={ISO_COLORS.ink}
              strokeWidth="0.6"
              opacity="0.08"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hero-blueprint-grid)" />
      </svg>

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center px-4 text-center sm:px-6 lg:px-8">
        <div className="relative flex w-full items-center justify-center py-4 sm:py-6">
          <div className="relative z-0">
            <HeroCardFan activeCategory={activeCategory} onSelectCategory={selectCategory} />
          </div>

          <h1 className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center px-2 text-[clamp(2.4rem,6.5vw,4.75rem)] leading-none font-bold tracking-[-0.03em] text-ink drop-shadow-[0_2px_0_rgba(250,248,243,0.95)]">
            {HERO_COPY.title}
          </h1>
        </div>

        <p className="mt-5 text-base font-bold text-ink sm:text-lg">
          {HERO_COPY.subPrefix}{' '}
          <span className="font-medium text-muted">{HERO_COPY.subSuffix}</span>
        </p>

        <p className="mt-2.5 max-w-lg text-sm leading-relaxed text-muted sm:text-base">
          {activeSlot ? (
            <>
              <span className="font-mono font-semibold text-ink">
                0{String(activeSlot.stepOrder)} · {activeSlot.label}:
              </span>{' '}
              {activeSlot.instruction}
            </>
          ) : (
            HERO_COPY.description
          )}
        </p>

        <div className="mt-7 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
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
    </section>
  );
}

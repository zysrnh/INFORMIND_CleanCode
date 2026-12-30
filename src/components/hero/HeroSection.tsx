'use client';

import { Button } from '@/components/ui/Button';
import { HERO_COPY, type SectionId } from '@/constants/landing';
import { HeroBackdrop } from './HeroBackdrop';
import { HeroCopy } from './HeroCopy';
import { HeroWordmark } from './HeroWordmark';

interface HeroSectionProps {
  onNavigate: (id: SectionId) => void;
  showCopy?: boolean;
}

export function HeroSection({ onNavigate, showCopy = false }: HeroSectionProps) {
  return (
    <section
      id="beranda"
      className="landing-section relative overflow-hidden bg-surface pt-7 pb-3 sm:pt-9 sm:pb-5 lg:py-0"
    >
      <HeroBackdrop />

      <HeroWordmark orientation="horizontal" />

      {!showCopy && (
        <div className="pointer-events-none absolute inset-x-0 bottom-9 z-20 hidden flex-col items-center gap-2.5 px-4 text-center lg:flex">
          <p className="max-w-[420px] text-sm leading-snug font-medium text-ink">
            {HERO_COPY.subtitle}
          </p>
          <Button
            variant="lilac"
            href="/simulator"
            className="pointer-events-auto px-5 py-2 text-sm"
          >
            {HERO_COPY.primaryCta}
          </Button>
        </div>
      )}

      {showCopy && (
        <div className="relative z-10 mx-auto grid w-full max-w-[1180px] items-center gap-6 px-4 sm:px-7 lg:h-full lg:grid-cols-12 lg:gap-0 lg:px-10">
          <div className="lg:col-span-5 lg:pr-4">
            <HeroCopy onNavigate={onNavigate} />
          </div>
        </div>
      )}
    </section>
  );
}

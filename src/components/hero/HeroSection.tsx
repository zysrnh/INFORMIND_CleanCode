'use client';

import type { SectionId } from '@/constants/landing';
import { HeroCopy } from './HeroCopy';

interface HeroSectionProps {
  onNavigate: (id: SectionId) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  return (
    <section
      id="beranda"
      className="landing-section relative overflow-hidden bg-surface pt-7 pb-3 sm:pt-9 sm:pb-5 lg:py-0"
    >
      {/* Light-blue thin grid on the right 58% hero area */}
      <div
        aria-hidden="true"
        className="bg-hero-blue-grid pointer-events-none absolute top-0 right-0 bottom-0 z-0 hidden w-[58%] lg:block"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-[1180px] items-center gap-6 px-4 sm:px-7 lg:h-full lg:grid-cols-12 lg:gap-0 lg:px-10">
        <div className="lg:col-span-5 lg:pr-4">
          <HeroCopy onNavigate={onNavigate} />
        </div>
      </div>
    </section>
  );
}

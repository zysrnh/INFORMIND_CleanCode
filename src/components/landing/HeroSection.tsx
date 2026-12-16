'use client';

import { Button } from '@/components/ui/Button';
import { SlotTab } from '@/components/ui/SlotTab';
import { HERO_COPY, SLOT_SHORT_LABELS, type SectionId } from '@/constants/landing';
import { SLOT_DEFINITIONS } from '@/constants/slots';
import { useActiveSlot } from '@/hooks/useActiveSlot';
import { HeroIllustration } from './iso/HeroIllustration';

interface HeroSectionProps {
  onNavigate: (id: SectionId) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const { activeCategory, activeSlot, selectCategory, handleTabKeyDown } = useActiveSlot('cpu');

  return (
    <section
      id="beranda"
      className="landing-section border-b-2 border-ink bg-bg py-8 sm:py-10 lg:border-b-0 lg:py-6"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center px-4 sm:px-6 lg:px-8">
        <div
          role="tablist"
          aria-label="Pilih komponen PC"
          className="no-scrollbar flex max-w-full snap-x flex-nowrap gap-2 overflow-x-auto pb-1 sm:justify-center"
        >
          {SLOT_DEFINITIONS.map((slot, index) => (
            <SlotTab
              key={slot.category}
              stepNumber={slot.stepOrder}
              label={SLOT_SHORT_LABELS[slot.category] ?? slot.label}
              isActive={slot.category === activeCategory}
              onSelect={() => {
                selectCategory(slot.category);
              }}
              onKeyDown={(event) => {
                handleTabKeyDown(event, index);
              }}
            />
          ))}
        </div>

        <div className="relative mt-4 flex w-full items-center justify-center sm:mt-2">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center overflow-hidden select-none"
          >
            <span className="text-[clamp(4.5rem,18vw,14.5rem)] leading-none font-bold tracking-[-0.06em] text-ink">
              {HERO_COPY.backdropBrand}
            </span>
          </div>

          <div className="relative z-10 w-full max-w-[540px] lg:max-w-[560px]">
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
      </div>
    </section>
  );
}

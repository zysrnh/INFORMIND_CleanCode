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
      className="landing-section border-b-2 border-ink bg-bg py-12 sm:py-16 lg:border-b-0 lg:py-10"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="order-2 lg:order-1 lg:col-span-5">
          <h1 className="text-[clamp(2.5rem,5vw,4rem)] leading-[1.05] font-bold tracking-tight text-ink">
            {HERO_COPY.title}
          </h1>

          <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted">
            {HERO_COPY.description}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button
              variant="primary"
              className="w-full sm:w-auto"
              onClick={() => {
                onNavigate('alur');
              }}
            >
              {HERO_COPY.primaryCta}
            </Button>
            <Button
              variant="secondary"
              className="w-full sm:w-auto"
              onClick={() => {
                onNavigate('about');
              }}
            >
              {HERO_COPY.secondaryCta}
            </Button>
          </div>
        </div>

        <div className="order-1 lg:order-2 lg:col-span-7">
          <HeroIllustration activeCategory={activeCategory} onSelectCategory={selectCategory} />

          <div
            role="tablist"
            aria-label="Pilih komponen PC"
            className="no-scrollbar mt-4 flex snap-x flex-nowrap gap-2 overflow-x-auto pb-1 lg:justify-center"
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

          {activeSlot && (
            <p className="mt-3 text-sm leading-relaxed text-muted lg:text-center">
              <span className="font-mono font-semibold text-ink">
                0{String(activeSlot.stepOrder)}
              </span>{' '}
              — {activeSlot.instruction}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

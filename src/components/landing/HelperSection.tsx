'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useState } from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { LANDING_FAQS, SECTION_COPY, SLOT_ACCENT_BY_CATEGORY } from '@/constants/landing';
import { SLOT_DEFINITIONS } from '@/constants/slots';
import { HERO_MOTION, POP_ACCENT_STYLES } from '@/constants/theme';

export function HelperSection() {
  const [openFaqId, setOpenFaqId] = useState<string>(LANDING_FAQS[0]?.id ?? '');
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="helper" className="landing-section bg-surface py-12 sm:py-16 lg:py-2">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-7 lg:px-8">
        <SectionHeader
          title={SECTION_COPY.helper.title}
          description={SECTION_COPY.helper.description}
        />

        <div className="mt-6 grid gap-6 lg:mt-4 lg:grid-cols-12 lg:gap-5">
          <div className="lg:col-span-7">
            <h3 className="text-sm font-bold text-ink">{SECTION_COPY.helper.slotHeading}</h3>
            <ol className="mt-3 grid gap-3 sm:grid-cols-2 lg:mt-2.5 lg:gap-2.5">
              {SLOT_DEFINITIONS.map((slot) => {
                const accentKey = SLOT_ACCENT_BY_CATEGORY[slot.category];
                const accent = POP_ACCENT_STYLES[accentKey];
                return (
                  <li key={slot.category} className="nb-card bg-bg p-3.5 lg:p-3">
                    <span
                      className={`inline-flex rounded-full border-2 border-ink px-2.5 py-0.5 font-mono text-[11px] font-bold text-ink ${accent.bg}`}
                    >
                      0{String(slot.stepOrder)}
                    </span>
                    <p className="mt-2 text-sm font-bold text-ink">{slot.label}</p>
                    <p className="mt-1 text-xs leading-relaxed text-muted">{slot.instruction}</p>
                  </li>
                );
              })}
            </ol>
          </div>

          <div className="lg:col-span-5">
            <h3 className="text-sm font-bold text-ink">{SECTION_COPY.helper.faqHeading}</h3>
            <div className="mt-3 space-y-3">
              {LANDING_FAQS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div key={faq.id} className="nb-card overflow-hidden">
                    <button
                      type="button"
                      onClick={() => {
                        setOpenFaqId(isOpen ? '' : faq.id);
                      }}
                      aria-expanded={isOpen}
                      className={`nb-focus flex min-h-[48px] w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 text-left transition-colors duration-200 ${
                        isOpen ? 'bg-pop-yellow' : 'bg-surface hover:bg-bg'
                      }`}
                    >
                      <span className="text-sm font-bold text-ink">{faq.question}</span>
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-surface font-mono text-sm font-bold text-ink">
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={prefersReducedMotion ? undefined : { height: 0, opacity: 0 }}
                          transition={{ duration: 0.24, ease: HERO_MOTION.smoothEase }}
                          className="overflow-hidden border-t-2 border-ink bg-bg"
                        >
                          <div className="p-4 text-xs leading-relaxed text-muted sm:text-sm">
                            {faq.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

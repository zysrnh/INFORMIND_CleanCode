'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useState } from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { LANDING_FAQS, SECTION_COPY } from '@/constants/landing';
import { SLOT_DEFINITIONS } from '@/constants/slots';
import { HERO_MOTION } from '@/constants/theme';

export function HelperSection() {
  const [openFaqId, setOpenFaqId] = useState<string>(LANDING_FAQS[0]?.id ?? '');
  const prefersReducedMotion = Boolean(useReducedMotion());

  return (
    <section
      id="helper"
      aria-label="Bantuan EduRig"
      className="landing-section bg-soft-dots bg-surface py-8 sm:py-12 lg:py-4"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-7 lg:px-8">
        <SectionHeader
          title={SECTION_COPY.helper.title}
          description={SECTION_COPY.helper.description}
        />

        <div className="mt-5 grid gap-6 lg:mt-5 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-7">
            <h3 className="font-mono text-xs font-bold tracking-wider text-accent uppercase">
              {SECTION_COPY.helper.slotHeading}
            </h3>
            <ol className="mt-3 grid gap-3 sm:grid-cols-2 lg:gap-2.5">
              {SLOT_DEFINITIONS.map((slot) => (
                <li
                  key={slot.category}
                  className="rounded-lg border-2 border-border bg-bg p-3.5 shadow-[var(--shadow-sm)] lg:p-3"
                >
                  <span className="inline-flex rounded border border-border bg-surface-alt px-2 py-0.5 font-mono text-[11px] font-bold text-accent">
                    0{String(slot.stepOrder)}
                  </span>
                  <p className="mt-2 text-sm font-bold text-text">{slot.label}</p>
                  <p className="mt-1 text-xs leading-relaxed text-text-secondary">
                    {slot.instruction}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-5">
            <h3 className="font-mono text-xs font-bold tracking-wider text-accent uppercase">
              {SECTION_COPY.helper.faqHeading}
            </h3>
            <div className="mt-3 space-y-2.5">
              {LANDING_FAQS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="overflow-hidden rounded-lg border-2 border-border bg-bg shadow-[var(--shadow-sm)]"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setOpenFaqId(isOpen ? '' : faq.id);
                      }}
                      aria-expanded={isOpen}
                      className={`nb-focus flex min-h-11 w-full cursor-pointer items-center justify-between gap-3 px-4 py-2.5 text-left transition-colors duration-200 ${
                        isOpen ? 'bg-surface-alt' : 'bg-surface hover:bg-surface-alt/60'
                      }`}
                    >
                      <span className="text-sm font-bold text-text">{faq.question}</span>
                      <span
                        className={`flex size-6 shrink-0 items-center justify-center rounded border border-border font-mono text-sm font-bold ${
                          isOpen ? 'bg-accent text-on-accent' : 'bg-bg text-text'
                        }`}
                      >
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={prefersReducedMotion ? undefined : { height: 0, opacity: 0 }}
                          transition={{ duration: 0.22, ease: HERO_MOTION.smoothEase }}
                          className="overflow-hidden border-t border-border bg-bg"
                        >
                          <div className="px-4 py-3 text-xs leading-relaxed text-text-secondary sm:text-sm">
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

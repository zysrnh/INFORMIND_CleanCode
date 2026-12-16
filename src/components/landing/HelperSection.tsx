'use client';

import { useState } from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { LANDING_FAQS } from '@/constants/landing';
import { SLOT_DEFINITIONS } from '@/constants/slots';

export function HelperSection() {
  const [openFaqId, setOpenFaqId] = useState<string>(LANDING_FAQS[0]?.id ?? '');

  return (
    <section
      id="helper"
      className="landing-section border-b-2 border-ink bg-surface py-16 sm:py-20 lg:border-b-0 lg:py-12"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Kenali 6 Komponen Inti & Pertanyaan Umum"
          description="Panduan singkat urutan pemasangan komponen PC beserta jawaban atas pertanyaan yang paling sering diajukan."
        />

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h3 className="text-sm font-bold text-ink">Urutan Perakitan &amp; Fungsi Slot</h3>
            <ol className="mt-4 grid gap-4 sm:grid-cols-2">
              {SLOT_DEFINITIONS.map((slot) => (
                <li key={slot.category} className="rounded-[8px] border-2 border-ink bg-bg p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold text-accent">
                      0{String(slot.stepOrder)}
                    </span>
                    <span className="font-mono text-xs text-muted">L{String(slot.layer)}</span>
                  </div>
                  <p className="mt-1.5 text-base font-bold text-ink">{slot.label}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{slot.instruction}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-5">
            <h3 className="text-sm font-bold text-ink">Pertanyaan Umum</h3>
            <div className="mt-4 space-y-3">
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
                      className="nb-focus flex min-h-[44px] w-full cursor-pointer items-center justify-between gap-3 p-4 text-left"
                    >
                      <span className="text-sm font-bold text-ink">{faq.question}</span>
                      <span className="font-mono text-base font-bold text-ink">
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="border-t-2 border-ink bg-bg p-4 text-sm leading-relaxed text-muted">
                        {faq.answer}
                      </div>
                    )}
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

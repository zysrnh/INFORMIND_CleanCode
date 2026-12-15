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
      className="flex h-full w-full items-center overflow-y-auto bg-[#FFFFFF] py-6 md:overflow-hidden md:py-0"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Bantuan & Glosarium"
          title="Kenali 6 Komponen Inti & Pertanyaan Umum"
          description="Panduan cepat urutan pemasangan komponen PC beserta jawaban atas pertanyaan yang paling sering diajukan pengguna baru."
        />

        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h3 className="font-mono text-xs font-bold tracking-wider text-[#231B15] uppercase">
              Urutan Perakitan &amp; Fungsi Slot
            </h3>
            <ol className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
              {SLOT_DEFINITIONS.map((slot) => (
                <li
                  key={slot.category}
                  className="border-2 border-[#231B15] bg-[#FAF8F3] p-3 shadow-[3px_3px_0_#231B15]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-bold text-[#D95D24] uppercase">
                      Langkah {slot.stepOrder}
                    </span>
                    <span className="border border-[#231B15] bg-[#FFFFFF] px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase">
                      Layer {slot.layer}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-bold text-[#231B15]">{slot.label}</p>
                  <p className="mt-0.5 text-xs leading-snug text-[#5C534A]">{slot.instruction}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-5">
            <h3 className="font-mono text-xs font-bold tracking-wider text-[#231B15] uppercase">
              Pertanyaan Umum (FAQ)
            </h3>
            <div className="mt-2.5 space-y-2.5">
              {LANDING_FAQS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div key={faq.id} className="nb-card">
                    <button
                      type="button"
                      onClick={() => {
                        setOpenFaqId(isOpen ? '' : faq.id);
                      }}
                      aria-expanded={isOpen}
                      className="flex w-full cursor-pointer items-center justify-between gap-3 p-3.5 text-left"
                    >
                      <span className="text-xs font-bold text-[#231B15] sm:text-sm">
                        {faq.question}
                      </span>
                      <span className="shrink-0 border-2 border-[#231B15] bg-[#EFECE4] px-2 py-0.5 font-mono text-xs font-bold">
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="border-t-2 border-[#231B15] bg-[#FAF8F3] p-3.5 text-xs leading-relaxed text-[#5C534A]">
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

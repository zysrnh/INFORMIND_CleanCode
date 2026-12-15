'use client';

import { useState } from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { LANDING_FAQS } from '@/constants/landing';
import { SLOT_DEFINITIONS } from '@/constants/slots';

export function HelperSection() {
  const [openFaqId, setOpenFaqId] = useState<string>(LANDING_FAQS[0]?.id ?? '');

  return (
    <section id="helper" className="border-b-2 border-[#181B20] bg-[#FFFFFF] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Bantuan & Glosarium"
          title="Kenali 6 Komponen Inti & Pertanyaan Umum"
          description="Panduan cepat urutan pemasangan komponen PC beserta jawaban atas pertanyaan yang paling sering diajukan pengguna baru."
        />

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h3 className="font-mono text-xs font-bold tracking-wider text-[#181B20] uppercase">
              Urutan Perakitan &amp; Fungsi Slot
            </h3>
            <ol className="mt-3 grid gap-3 sm:grid-cols-2">
              {SLOT_DEFINITIONS.map((slot) => (
                <li
                  key={slot.category}
                  className="border-2 border-[#181B20] bg-[#F4F3EE] p-4 shadow-[3px_3px_0_#181B20]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold text-[#0F6E56] uppercase">
                      Langkah {slot.stepOrder}
                    </span>
                    <span className="border border-[#181B20] bg-[#FFFFFF] px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase">
                      Layer {slot.layer}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm font-bold text-[#181B20]">{slot.label}</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#4A525D]">{slot.instruction}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-5">
            <h3 className="font-mono text-xs font-bold tracking-wider text-[#181B20] uppercase">
              Pertanyaan Umum (FAQ)
            </h3>
            <div className="mt-3 space-y-3">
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
                      className="flex w-full items-center justify-between gap-3 p-4 text-left"
                    >
                      <span className="text-sm font-bold text-[#181B20]">{faq.question}</span>
                      <span className="shrink-0 border-2 border-[#181B20] bg-[#F4F3EE] px-2 py-0.5 font-mono text-xs font-bold">
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="border-t-2 border-[#181B20] bg-[#F4F3EE] p-4 text-xs leading-relaxed text-[#4A525D]">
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

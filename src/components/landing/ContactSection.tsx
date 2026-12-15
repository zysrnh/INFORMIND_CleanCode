'use client';

import { SectionHeader } from '@/components/ui/SectionHeader';
import { CONTACT_CHANNELS, LANDING_TAGLINE, type SlideId } from '@/constants/landing';

interface ContactSectionProps {
  onNavigate: (slide: SlideId) => void;
}

export function ContactSection({ onNavigate }: ContactSectionProps) {
  return (
    <section
      id="kontak"
      className="flex h-full w-full items-center overflow-y-auto bg-[#FAF8F3] py-6 md:overflow-hidden md:py-0"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Kontak & Informasi Proyek"
          title="Siap Mencoba Simulasi Perakitan PC?"
          description="Hubungi tim pengembang untuk masukan, kolaborasi pembelajaran sekolah/kampus, atau tinjau arsitektur kode proyek ini."
        />

        <div className="mt-7 grid gap-5 md:grid-cols-3">
          {CONTACT_CHANNELS.map((channel) => (
            <div key={channel.label} className="nb-card p-5">
              <p className="font-mono text-xs font-bold tracking-wider text-[#D95D24] uppercase">
                {channel.label}
              </p>
              <p className="mt-2 text-base font-bold break-all text-[#231B15]">{channel.value}</p>
              <p className="mt-2 text-xs leading-relaxed text-[#5C534A]">{channel.note}</p>
            </div>
          ))}
        </div>

        <div className="mt-7 flex flex-col items-start justify-between gap-4 border-2 border-[#231B15] bg-[#231B15] p-6 text-[#FAF8F3] shadow-[5px_5px_0_#D95D24] sm:flex-row sm:items-center">
          <div>
            <h3 className="text-lg font-bold">Lihat Pratinjau Kanvas 2.5D Sekarang</h3>
            <p className="mt-1 font-mono text-xs text-[#DDD5C5]">{LANDING_TAGLINE}</p>
          </div>
          <button
            type="button"
            onClick={() => {
              onNavigate('beranda');
            }}
            className="nb-btn shrink-0 cursor-pointer bg-[#D95D24] px-5 py-2.5 text-xs font-bold tracking-wide text-[#FAF8F3] uppercase"
          >
            ← Kembali ke Beranda
          </button>
        </div>
      </div>
    </section>
  );
}

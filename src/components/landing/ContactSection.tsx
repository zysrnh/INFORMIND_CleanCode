'use client';

import { Button } from '@/components/ui/Button';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { CONTACT_CHANNELS, type SectionId } from '@/constants/landing';

interface ContactSectionProps {
  onNavigate: (id: SectionId) => void;
}

export function ContactSection({ onNavigate }: ContactSectionProps) {
  return (
    <section id="kontak" className="landing-section bg-bg py-16 sm:py-20 lg:py-12">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Hubungi Tim Pengembang"
          description="Untuk masukan fitur, kolaborasi pembelajaran sekolah atau kampus, maupun tinjauan arsitektur kode proyek ini."
        />

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {CONTACT_CHANNELS.map((channel) => (
            <div key={channel.label} className="nb-card p-6">
              <p className="text-xs font-bold tracking-wide text-accent uppercase">
                {channel.label}
              </p>
              <p className="mt-2 text-base font-bold break-all text-ink">{channel.value}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{channel.note}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t-2 border-ink pt-8 sm:flex-row sm:items-center">
          <p className="text-sm text-muted">EduRig — Simulator Rakit PC Virtual Isometric 2.5D</p>
          <Button
            variant="secondary"
            className="w-full sm:w-auto"
            onClick={() => {
              onNavigate('beranda');
            }}
          >
            Kembali ke Beranda
          </Button>
        </div>
      </div>
    </section>
  );
}

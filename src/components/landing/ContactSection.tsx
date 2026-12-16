'use client';

import { Button } from '@/components/ui/Button';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { CONTACT_CHANNELS, SECTION_COPY, type SectionId } from '@/constants/landing';
import { POP_ACCENT_STYLES } from '@/constants/theme';

interface ContactSectionProps {
  onNavigate: (id: SectionId) => void;
}

export function ContactSection({ onNavigate }: ContactSectionProps) {
  return (
    <section id="kontak" className="landing-section bg-blueprint-grid bg-bg py-12 sm:py-16 lg:py-8">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={SECTION_COPY.contact.eyebrow}
          accent="lilac"
          title={SECTION_COPY.contact.title}
          description={SECTION_COPY.contact.description}
        />

        <div className="mt-7 grid gap-4 md:grid-cols-3">
          {CONTACT_CHANNELS.map((channel) => {
            const accent = POP_ACCENT_STYLES[channel.accent];
            return (
              <div key={channel.label} className="nb-card flex flex-col overflow-hidden">
                <div
                  className={`flex items-center justify-between border-b-2 border-ink px-4 py-2 ${accent.bg}`}
                >
                  <span className="text-xs font-bold tracking-wide text-ink uppercase">
                    {channel.label}
                  </span>
                  <span className="font-mono text-[11px] font-bold text-ink">{channel.code}</span>
                </div>
                <div className="flex-1 bg-surface p-5">
                  <p className="text-sm font-bold break-all text-ink sm:text-base">
                    {channel.value}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-muted sm:text-sm">
                    {channel.note}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bold Closing CTA Banner */}
        <div className="nb-card-lg mt-7 flex flex-col items-start justify-between gap-5 overflow-hidden bg-ink p-6 text-bg sm:flex-row sm:items-center">
          <div>
            <p className="font-mono text-xs font-bold tracking-wider text-pop-yellow uppercase">
              {SECTION_COPY.contact.footerTag}
            </p>
            <h3 className="mt-1.5 text-xl font-bold tracking-tight text-bg sm:text-2xl">
              {SECTION_COPY.contact.bannerTitle}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-bg/80 sm:text-sm">
              {SECTION_COPY.contact.bannerSubtitle}
            </p>
          </div>

          <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row">
            <Button variant="accent" href="/simulator" className="w-full sm:w-auto">
              {SECTION_COPY.contact.bannerCta} ↗
            </Button>
            <Button
              variant="secondary"
              className="w-full sm:w-auto"
              onClick={() => {
                onNavigate('beranda');
              }}
            >
              {SECTION_COPY.contact.backTopCta}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

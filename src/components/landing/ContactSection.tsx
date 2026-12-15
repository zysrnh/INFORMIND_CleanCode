import { SectionHeader } from '@/components/ui/SectionHeader';
import { CONTACT_CHANNELS } from '@/constants/landing';

export function ContactSection() {
  return (
    <section id="kontak" className="bg-[#F4F3EE] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Kontak & Informasi Proyek"
          title="Siap Mencoba Simulasi Perakitan PC?"
          description="Hubungi tim pengembang untuk masukan, kolaborasi pembelajaran sekolah/kampus, atau tinjau arsitektur kode proyek ini."
        />

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {CONTACT_CHANNELS.map((channel) => (
            <div key={channel.label} className="nb-card p-5">
              <p className="font-mono text-xs font-bold tracking-wider text-[#0F6E56] uppercase">
                {channel.label}
              </p>
              <p className="mt-2 text-base font-bold break-all text-[#181B20]">{channel.value}</p>
              <p className="mt-2 text-xs leading-relaxed text-[#4A525D]">{channel.note}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-2 border-[#181B20] bg-[#0F6E56] p-6 text-white shadow-[5px_5px_0_#181B20] sm:flex-row sm:items-center">
          <div>
            <h3 className="text-lg font-bold">Lihat Pratinjau Kanvas 2.5D Sekarang</h3>
            <p className="mt-1 text-sm text-[#E6F4EF]">
              Eksplorasi 6 slot komponen interaktif langsung dari beranda tanpa perlu registrasi.
            </p>
          </div>
          <a
            href="#preview-board"
            className="nb-btn shrink-0 bg-[#FFFFFF] px-5 py-2.5 text-xs font-bold tracking-wide text-[#181B20] uppercase"
          >
            Kembali ke Preview
          </a>
        </div>
      </div>
    </section>
  );
}

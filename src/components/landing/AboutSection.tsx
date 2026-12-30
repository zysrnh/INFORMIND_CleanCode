'use client';

interface PointItem {
  code?: string;
  title: string;
  detail: string;
}

const WHY_EDURIG: readonly PointItem[] = [
  {
    title: 'Bebas Biaya Hardware',
    detail: 'Praktikum berulang tanpa beli komponen asli yang mahal.',
  },
  {
    title: 'Tanpa Risiko Rusak',
    detail: 'Bebas takut pin CPU bengkok, salah slot RAM, atau salah daya.',
  },
  {
    title: 'Ringan di Browser',
    detail: 'Visual SVG 2.5D tajam tanpa butuh GPU 3D berat atau instalasi.',
  },
];

const CORE_CAPABILITIES: readonly PointItem[] = [
  {
    code: '01',
    title: 'Kanvas Isometric 2.5D',
    detail: 'Pasang komponen berlapis secara interaktif.',
  },
  {
    code: '02',
    title: 'Cek Kompatibilitas',
    detail: 'Validasi soket CPU (AM4/AM5/LGA1700) & tipe RAM (DDR4/DDR5).',
  },
  {
    code: '03',
    title: 'Estimasi Daya PSU',
    detail: 'Hitung otomatis total TDP terhadap kapasitas watt PSU.',
  },
  {
    code: '04',
    title: 'Simulasi POST & Misi',
    detail: 'Uji nyala, diagnosa error, dan skenario latihan terpandu.',
  },
];

const TARGET_USERS: readonly string[] = [
  'Pelajar SMK (TKJ / RPL)',
  'Mahasiswa & Pemula',
  'Guru / Instruktur',
];

export function AboutSection() {
  return (
    <section
      id="about"
      aria-label="Tentang EduRig"
      className="landing-section bg-soft-dots bg-surface py-6 sm:py-10 lg:py-4"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 sm:px-7 lg:gap-7 lg:px-8">
        {/* Header */}
        <div className="border-b border-border pb-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-3xl leading-tight font-bold tracking-[-0.03em] text-text sm:text-4xl">
              Tentang EduRig
            </h2>
            <span className="rounded-md border border-border bg-surface-alt px-3 py-1 font-mono text-xs font-bold text-accent">
              Pick Your Gear, Snap it Right, Check The Power, Watch It Light
            </span>
          </div>
          <p className="mt-2.5 max-w-3xl text-base leading-relaxed text-text-secondary">
            Simulator perakitan PC virtual Isometric 2.5D berbasis web untuk praktikum hardware STEM
            yang aman dan ringan.
          </p>
        </div>

        {/* Main 2-Column Content */}
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Why EduRig */}
          <div className="lg:col-span-5">
            <h3 className="font-mono text-xs font-bold tracking-wider text-accent uppercase">
              Kenapa EduRig?
            </h3>
            <ul className="mt-3 flex flex-col gap-3">
              {WHY_EDURIG.map((item) => (
                <li
                  key={item.title}
                  className="rounded-lg border-2 border-border bg-bg px-4 py-3 shadow-[var(--shadow-sm)]"
                >
                  <p className="text-base font-bold text-text">{item.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-text-secondary">{item.detail}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* Core Features */}
          <div className="lg:col-span-7">
            <h3 className="font-mono text-xs font-bold tracking-wider text-accent uppercase">
              Fitur Utama
            </h3>
            <ol className="mt-3 grid gap-3 sm:grid-cols-2">
              {CORE_CAPABILITIES.map((item) => (
                <li
                  key={item.code}
                  className="flex flex-col rounded-lg border-2 border-border bg-bg p-4 shadow-[var(--shadow-sm)]"
                >
                  <span className="font-mono text-xs font-bold text-accent">{item.code}</span>
                  <p className="mt-1.5 text-base font-bold text-text">{item.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-text-secondary">{item.detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Target Users Strip */}
        <div className="flex flex-wrap items-center gap-2.5 border-t border-border pt-4">
          <span className="font-mono text-xs font-bold tracking-wider text-text-muted uppercase">
            Target Pengguna:
          </span>
          {TARGET_USERS.map((user) => (
            <span
              key={user}
              className="rounded-md border border-border bg-surface-alt px-3 py-1 text-sm font-semibold text-text"
            >
              {user}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

import Link from 'next/link';
import { SLOT_DEFINITIONS } from '@/constants/slots';

export default function HomePage() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-14">
      <header className="border-b border-[#D6D3C9] pb-8">
        <p className="font-mono text-xs font-medium tracking-wider text-[#0F6E56] uppercase">
          EduRig · STEM PC Assembly Lab
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[#181B20]">
          Simulator Perakitan PC Isometric 2.5D
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#4A525D]">
          Fondasi proyek EduRig siap dikembangkan. Skema tipe perangkat keras, definisi slot
          mekanis, dan katalog komponen awal telah tersusun sesuai standar arsitektur Clean Code.
        </p>
        <Link
          href="/simulator"
          className="mt-6 inline-flex min-h-11 items-center rounded-md bg-[var(--brand-pcb)] px-5 text-sm font-medium text-white hover:bg-[var(--brand-pcb-strong)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-focus)]"
        >
          Mulai simulasi rakit PC
        </Link>
      </header>

      <section className="mt-8 rounded-lg border border-[#D6D3C9] bg-white p-6">
        <h2 className="text-base font-semibold text-[#181B20]">
          Tahapan Perakitan Terdaftar ({SLOT_DEFINITIONS.length} Slot)
        </h2>
        <ol className="mt-4 divide-y divide-[#D6D3C9]">
          {SLOT_DEFINITIONS.map((slot) => (
            <li key={slot.category} className="flex items-start justify-between gap-4 py-3">
              <div>
                <p className="text-sm font-medium text-[#181B20]">
                  {slot.stepOrder}. {slot.label}
                </p>
                <p className="mt-1 text-sm text-[#4A525D]">{slot.instruction}</p>
              </div>
              <span className="shrink-0 rounded border border-[#D6D3C9] bg-[#F4F3EE] px-2 py-0.5 font-mono text-xs text-[#181B20]">
                Layer {slot.layer}
              </span>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}

import { SectionHeader } from '@/components/ui/SectionHeader';
import { WORKFLOW_STEPS } from '@/constants/landing';

const ROLE_SUMMARIES: readonly { role: string; access: string; bgClass: string }[] = [
  {
    role: 'Tamu (Guest)',
    access: 'Akses Landing Page & Mode Preview 2.5D read-only tanpa simpan rakitan.',
    bgClass: 'bg-[#FFFFFF]',
  },
  {
    role: 'Siswa / Pengguna',
    access: 'Akses penuh Misi Belajar, Simulator 2.5D, Uji POST, dan Simpan Build.',
    bgClass: 'bg-[#EFECE4]',
  },
  {
    role: 'Admin / Instruktur',
    access: 'Kelola katalog komponen hardware dan skenario misi melalui dashboard terproteksi.',
    bgClass: 'bg-[#FCE8DF]',
  },
];

export function WorkflowSection() {
  return (
    <section
      id="alur"
      className="flex h-full w-full items-center overflow-y-auto bg-[#FAF8F3] py-6 md:overflow-hidden md:py-0"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Cara Kerja"
          title="Empat Langkah dari Pemilihan Komponen Hingga Uji POST"
          description="Alur terstruktur yang memandu pengguna memahami urutan perakitan komputer sekaligus memvalidasi setiap koneksi secara otomatis."
        />

        <ol className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {WORKFLOW_STEPS.map((item) => (
            <li key={item.step} className="nb-card flex flex-col p-4">
              <span className="inline-flex h-8 w-8 items-center justify-center border-2 border-[#231B15] bg-[#231B15] font-mono text-xs font-bold text-[#FAF8F3]">
                {item.step}
              </span>
              <h3 className="mt-3 text-sm font-bold text-[#231B15] sm:text-base">{item.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#5C534A]">{item.detail}</p>
            </li>
          ))}
        </ol>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {ROLE_SUMMARIES.map((item) => (
            <div
              key={item.role}
              className={`border-2 border-[#231B15] p-4 shadow-[3px_3px_0_#231B15] ${item.bgClass}`}
            >
              <p className="font-mono text-xs font-bold tracking-wider text-[#231B15] uppercase">
                Peran: {item.role}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#5C534A]">{item.access}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

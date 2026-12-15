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
    bgClass: 'bg-[#E6F4EF]',
  },
  {
    role: 'Admin / Instruktur',
    access: 'Kelola katalog komponen hardware dan skenario misi melalui dashboard terproteksi.',
    bgClass: 'bg-[#FEF3C7]',
  },
];

export function WorkflowSection() {
  return (
    <section id="alur" className="border-b-2 border-[#181B20] bg-[#F4F3EE] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Cara Kerja"
          title="Empat Langkah dari Pemilihan Komponen Hingga Uji POST"
          description="Alur terstruktur yang memandu pengguna memahami urutan perakitan komputer sekaligus memvalidasi setiap koneksi secara otomatis."
        />

        <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WORKFLOW_STEPS.map((item) => (
            <li key={item.step} className="nb-card flex flex-col p-5">
              <span className="inline-flex h-9 w-9 items-center justify-center border-2 border-[#181B20] bg-[#181B20] font-mono text-sm font-bold text-[#F4F3EE]">
                {item.step}
              </span>
              <h3 className="mt-4 text-base font-bold text-[#181B20]">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4A525D]">{item.detail}</p>
            </li>
          ))}
        </ol>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {ROLE_SUMMARIES.map((item) => (
            <div
              key={item.role}
              className={`border-2 border-[#181B20] p-4 shadow-[3px_3px_0_#181B20] ${item.bgClass}`}
            >
              <p className="font-mono text-xs font-bold tracking-wider text-[#181B20] uppercase">
                Peran: {item.role}
              </p>
              <p className="mt-1.5 text-sm text-[#4A525D]">{item.access}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

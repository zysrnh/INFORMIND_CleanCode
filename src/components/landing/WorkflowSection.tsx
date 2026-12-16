import { SectionHeader } from '@/components/ui/SectionHeader';
import { ROLE_SUMMARIES, WORKFLOW_STEPS } from '@/constants/landing';

export function WorkflowSection() {
  return (
    <section
      id="alur"
      className="landing-section border-b-2 border-ink bg-bg py-16 sm:py-20 lg:border-b-0 lg:py-12"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Empat Langkah dari Pemilihan Komponen Hingga Uji POST"
          description="Alur terstruktur yang memandu urutan perakitan komputer sekaligus memvalidasi setiap koneksi secara otomatis."
        />

        <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WORKFLOW_STEPS.map((item) => (
            <li key={item.step} className="nb-card p-5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-[8px] border-2 border-ink bg-ink font-mono text-xs font-bold text-bg">
                {item.step}
              </span>
              <h3 className="mt-4 text-base font-bold text-ink">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{item.detail}</p>
            </li>
          ))}
        </ol>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {ROLE_SUMMARIES.map((item) => (
            <div key={item.role} className="rounded-[8px] border-2 border-ink bg-surface p-5">
              <p className="text-sm font-bold text-ink">{item.role}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{item.access}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { SectionHeader } from '@/components/ui/SectionHeader';
import { ROLE_SUMMARIES, SECTION_COPY, WORKFLOW_STEPS } from '@/constants/landing';
import { POP_ACCENT_STYLES } from '@/constants/theme';

export function WorkflowSection() {
  return (
    <section
      id="alur"
      className="landing-section bg-blueprint-grid border-b-2 border-ink bg-bg py-12 sm:py-16 lg:border-b-0 lg:py-8"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={SECTION_COPY.workflow.eyebrow}
          accent="orange"
          title={SECTION_COPY.workflow.title}
          description={SECTION_COPY.workflow.description}
        />

        <ol className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {WORKFLOW_STEPS.map((item) => {
            const accent = POP_ACCENT_STYLES[item.accent];
            return (
              <li key={item.step} className="nb-card flex flex-col overflow-hidden">
                <div
                  className={`flex items-center justify-between border-b-2 border-ink px-4 py-2.5 ${accent.bg}`}
                >
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-[4px] border-2 border-ink bg-ink font-mono text-xs font-bold text-bg">
                    {item.step}
                  </span>
                  <span className="font-mono text-[11px] font-bold tracking-wider text-ink">
                    {item.badge}
                  </span>
                </div>
                <div className="flex-1 bg-surface p-4">
                  <h3 className="text-base font-bold text-ink">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.detail}</p>
                </div>
              </li>
            );
          })}
        </ol>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {ROLE_SUMMARIES.map((item) => {
            const accent = POP_ACCENT_STYLES[item.accent];
            return (
              <div key={item.role} className="nb-card flex flex-col gap-2 bg-surface p-4">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-bold text-ink">{item.role}</p>
                  <span
                    className={`rounded-[4px] border-2 border-ink px-2 py-0.5 font-mono text-[10px] font-bold text-ink ${accent.bg}`}
                  >
                    {item.tag}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-muted sm:text-sm">{item.access}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

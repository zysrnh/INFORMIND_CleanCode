import { SectionHeader } from '@/components/ui/SectionHeader';
import { ROLE_SUMMARIES, SECTION_COPY, WORKFLOW_STEPS } from '@/constants/landing';
import { POP_ACCENT_STYLES } from '@/constants/theme';

export function WorkflowSection() {
  return (
    <section id="alur" className="landing-section bg-soft-dots bg-surface py-12 sm:py-16 lg:py-2">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-7 lg:px-8">
        <SectionHeader
          title={SECTION_COPY.workflow.title}
          description={SECTION_COPY.workflow.description}
        />

        <ol className="mt-7 grid gap-4 sm:grid-cols-2 lg:mt-5 lg:grid-cols-4">
          {WORKFLOW_STEPS.map((item) => {
            const accent = POP_ACCENT_STYLES[item.accent];
            return (
              <li key={item.step} className="nb-card flex flex-col overflow-hidden">
                <div className={`border-b-2 border-ink px-4 py-2.5 ${accent.bg}`}>
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border-2 border-ink bg-surface font-mono text-xs font-bold text-ink">
                    {item.step}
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

        <div className="mt-5 grid gap-4 md:grid-cols-3 lg:mt-4">
          {ROLE_SUMMARIES.map((item) => {
            const accent = POP_ACCENT_STYLES[item.accent];
            return (
              <div key={item.role} className="nb-card overflow-hidden bg-bg">
                <div className={`h-2.5 w-full border-b-2 border-ink ${accent.bg}`} />
                <div className="p-4">
                  <p className="text-sm font-bold text-ink">{item.role}</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted sm:text-sm">
                    {item.access}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

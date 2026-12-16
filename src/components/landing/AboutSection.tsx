import { SectionHeader } from '@/components/ui/SectionHeader';
import { LANDING_FEATURES } from '@/constants/landing';

export function AboutSection() {
  return (
    <section
      id="about"
      className="landing-section border-b-2 border-ink bg-surface py-16 sm:py-20 lg:border-b-0 lg:py-12"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Media Praktik Hardware yang Aman, Ringan, dan Terarah"
          description="Dirancang untuk mengatasi keterbatasan unit PC praktik dan risiko kerusakan fisik bagi pemula—langsung dari browser."
        />

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {LANDING_FEATURES.map((feature) => (
            <article key={feature.code} className="nb-card p-6">
              <span className="font-mono text-xs font-bold text-accent">{feature.code}</span>
              <h3 className="mt-2 text-lg font-bold text-ink">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{feature.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

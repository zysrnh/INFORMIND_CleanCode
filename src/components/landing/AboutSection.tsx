import { SectionHeader } from '@/components/ui/SectionHeader';
import { LANDING_FEATURES } from '@/constants/landing';

export function AboutSection() {
  return (
    <section
      id="about"
      className="flex h-full w-full items-center overflow-y-auto bg-[#FFFFFF] py-6 md:overflow-hidden md:py-0"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Tentang EduRig"
          title="Media Praktik Hardware yang Aman, Ringan, dan Terarah"
          description="Dirancang untuk mengatasi keterbatasan unit PC praktik dan risiko kerusakan fisik bagi pemula—langsung dari browser tanpa instalasi tambahan."
        />

        <div className="mt-7 grid gap-4 sm:grid-cols-2">
          {LANDING_FEATURES.map((feature) => (
            <article key={feature.code} className="nb-card flex flex-col justify-between p-5">
              <div>
                <span
                  className={`inline-block border-2 border-[#231B15] px-2.5 py-0.5 font-mono text-xs font-bold uppercase ${feature.accentClass}`}
                >
                  {feature.code}
                </span>
                <h3 className="mt-3 text-base font-bold text-[#231B15] sm:text-lg">
                  {feature.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#5C534A] sm:text-sm">
                  {feature.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

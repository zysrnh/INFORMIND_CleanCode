import { SectionHeader } from '@/components/ui/SectionHeader';
import { LANDING_FEATURES } from '@/constants/landing';

export function AboutSection() {
  return (
    <section id="about" className="border-b-2 border-[#181B20] bg-[#FFFFFF] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Tentang EduRig"
          title="Media Praktik Hardware yang Aman, Ringan, dan Terarah"
          description="Dirancang untuk mengatasi keterbatasan unit PC praktik dan risiko kerusakan fisik bagi pemula—langsung dari browser tanpa instalasi tambahan."
        />

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {LANDING_FEATURES.map((feature) => (
            <article key={feature.code} className="nb-card flex flex-col justify-between p-6">
              <div>
                <span
                  className={`inline-block border-2 border-[#181B20] px-2.5 py-0.5 font-mono text-xs font-bold uppercase ${feature.accentClass}`}
                >
                  {feature.code}
                </span>
                <h3 className="mt-4 text-lg font-bold text-[#181B20]">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4A525D]">{feature.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

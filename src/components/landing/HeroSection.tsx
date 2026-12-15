import { HERO_METRICS, LANDING_TAGLINE } from '@/constants/landing';
import { HeroPreview } from './HeroPreview';

export function HeroSection() {
  return (
    <section id="beranda" className="border-b-2 border-[#181B20] bg-[#F4F3EE] py-14 sm:py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <span className="inline-block border-2 border-[#181B20] bg-[#D97706] px-3 py-1 font-mono text-xs font-bold tracking-wider text-[#181B20] uppercase shadow-[2px_2px_0_#181B20]">
            STEM · Simulator Rakit PC 2.5D
          </span>

          <h1 className="mt-5 text-3xl leading-tight font-bold tracking-tight text-[#181B20] sm:text-5xl">
            Belajar Rakit PC Secara Visual, Tanpa Takut Komponen Rusak.
          </h1>

          <p className="mt-4 font-mono text-xs font-semibold text-[#0F6E56] sm:text-sm">
            &ldquo;{LANDING_TAGLINE}&rdquo;
          </p>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-[#4A525D]">
            EduRig menghadirkan meja kerja isometrik 2.5D langsung di browser lengkap dengan
            validasi soket, pengecekan daya PSU, serta simulasi POST untuk pelajar SMK dan mahasiswa
            IT.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="#alur"
              className="nb-btn bg-[#0F6E56] px-5 py-3 text-sm font-bold tracking-wide text-white uppercase"
            >
              Pelajari Alur Sistem
            </a>
            <a
              href="#helper"
              className="nb-btn bg-[#FFFFFF] px-5 py-3 text-sm font-bold tracking-wide text-[#181B20] uppercase"
            >
              Panduan Komponen
            </a>
          </div>

          <dl className="mt-9 grid grid-cols-3 gap-3">
            {HERO_METRICS.map((metric) => (
              <div
                key={metric.label}
                className="border-2 border-[#181B20] bg-[#FFFFFF] p-3 shadow-[3px_3px_0_#181B20]"
              >
                <dt className="font-mono text-[11px] font-medium text-[#4A525D] uppercase">
                  {metric.label}
                </dt>
                <dd className="mt-1 text-sm font-bold text-[#181B20]">{metric.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="lg:col-span-6">
          <HeroPreview />
        </div>
      </div>
    </section>
  );
}

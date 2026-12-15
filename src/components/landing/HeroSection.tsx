'use client';

import Link from 'next/link';
import { HERO_METRICS, LANDING_TAGLINE, type SlideId } from '@/constants/landing';
import { HeroPreview } from './HeroPreview';

interface HeroSectionProps {
  onNavigate: (slide: SlideId) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  return (
    <section
      id="beranda"
      className="flex h-full w-full items-center overflow-y-auto bg-[#FAF8F3] py-6 md:overflow-hidden md:py-0"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <span className="inline-block border-2 border-[#231B15] bg-[#EFECE4] px-3 py-1 font-mono text-xs font-bold tracking-wider text-[#D95D24] uppercase shadow-[2px_2px_0_#231B15]">
            STEM · Simulator Rakit PC 2.5D
          </span>

          <h1 className="mt-4 text-3xl leading-[1.12] font-bold tracking-tight text-[#231B15] sm:text-5xl">
            Rakit PC Secara Visual, Tanpa Takut Komponen Rusak.
          </h1>

          <p className="mt-3 font-mono text-xs font-semibold text-[#3D6B58] sm:text-sm">
            &ldquo;{LANDING_TAGLINE}&rdquo;
          </p>

          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#5C534A] sm:text-base">
            Meja kerja isometrik 2.5D langsung di browser lengkap dengan validasi soket, pengecekan
            daya PSU, serta simulasi POST untuk pelajar SMK dan mahasiswa IT.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/simulator"
              className="nb-btn bg-[#D95D24] px-5 py-2.5 text-xs font-bold tracking-wide text-[#FAF8F3] uppercase sm:text-sm"
            >
              Coba Simulator →
            </Link>
            <button
              type="button"
              onClick={() => {
                onNavigate('alur');
              }}
              className="nb-btn cursor-pointer bg-[#231B15] px-5 py-2.5 text-xs font-bold tracking-wide text-[#FAF8F3] uppercase sm:text-sm"
            >
              Lihat Cara Kerja →
            </button>
            <button
              type="button"
              onClick={() => {
                onNavigate('about');
              }}
              className="nb-btn cursor-pointer bg-[#EFECE4] px-5 py-2.5 text-xs font-bold tracking-wide text-[#231B15] uppercase sm:text-sm"
            >
              Tentang EduRig
            </button>
          </div>

          <dl className="mt-7 grid grid-cols-3 gap-3">
            {HERO_METRICS.map((metric) => (
              <div
                key={metric.label}
                className="border-2 border-[#231B15] bg-[#FFFFFF] p-3 shadow-[3px_3px_0_#231B15]"
              >
                <dt className="font-mono text-[10px] font-semibold text-[#5C534A] uppercase">
                  {metric.label}
                </dt>
                <dd className="mt-1 text-xs font-bold text-[#231B15] sm:text-sm">{metric.value}</dd>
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

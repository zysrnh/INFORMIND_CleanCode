import { LANDING_TAGLINE, NAV_ITEMS } from '@/constants/landing';

export function Footer() {
  return (
    <footer className="border-t-2 border-[#181B20] bg-[#181B20] text-[#F4F3EE]">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center">
        <div>
          <p className="font-mono text-sm font-bold tracking-wider uppercase">
            EduRig · STEM PC Assembly Lab
          </p>
          <p className="mt-1 text-xs text-[#D6D3C9]">{LANDING_TAGLINE}</p>
        </div>

        <nav aria-label="Navigasi footer" className="flex flex-wrap gap-4">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs font-medium text-[#D6D3C9] hover:text-white hover:underline"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <p className="font-mono text-xs text-[#D6D3C9]">INFORMIND FEST VOL. II · 2026</p>
      </div>
    </footer>
  );
}

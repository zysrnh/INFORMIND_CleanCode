'use client';

import { useState } from 'react';
import { NAV_ITEMS, type SlideId } from '@/constants/landing';

interface NavbarProps {
  activeSlide: SlideId;
  onNavigate: (slide: SlideId) => void;
}

export function Navbar({ activeSlide, onNavigate }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleSelect = (slide: SlideId): void => {
    onNavigate(slide);
    setIsOpen(false);
  };

  return (
    <header className="shrink-0 border-b-2 border-[#231B15] bg-[#FAF8F3]">
      <div className="mx-auto grid max-w-7xl grid-cols-2 items-center px-4 py-3 sm:px-6 md:grid-cols-3">
        <nav aria-label="Navigasi utama" className="hidden items-center gap-5 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = item.id === activeSlide;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  handleSelect(item.id);
                }}
                className={`cursor-pointer text-xs font-bold tracking-wide uppercase transition-colors ${
                  isActive
                    ? 'text-[#D95D24] underline decoration-2 underline-offset-4'
                    : 'text-[#231B15] hover:text-[#D95D24]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center md:justify-center">
          <button
            type="button"
            onClick={() => {
              handleSelect('beranda');
            }}
            className="flex cursor-pointer items-center gap-2"
          >
            <span className="flex h-7 w-7 items-center justify-center border-2 border-[#231B15] bg-[#D95D24] font-mono text-xs font-bold text-[#FAF8F3] shadow-[2px_2px_0_#231B15]">
              ER
            </span>
            <span className="text-lg font-bold tracking-tight text-[#231B15]">edurig</span>
          </button>
        </div>

        <div className="hidden items-center justify-end gap-2.5 md:flex">
          <button
            type="button"
            onClick={() => {
              handleSelect('helper');
            }}
            className="nb-btn cursor-pointer bg-[#EFECE4] px-3 py-1.5 text-xs font-bold tracking-wide text-[#231B15] uppercase"
          >
            Glosarium
          </button>
          <button
            type="button"
            onClick={() => {
              handleSelect('alur');
            }}
            className="nb-btn cursor-pointer bg-[#231B15] px-3.5 py-1.5 text-xs font-bold tracking-wide text-[#FAF8F3] uppercase"
          >
            Mulai Belajar
          </button>
        </div>

        <div className="flex justify-end md:hidden">
          <button
            type="button"
            onClick={() => {
              setIsOpen((prev) => !prev);
            }}
            aria-expanded={isOpen}
            aria-label="Buka menu navigasi"
            className="nb-btn bg-[#FFFFFF] px-3 py-1.5 font-mono text-xs font-bold text-[#231B15] uppercase"
          >
            {isOpen ? 'Tutup' : 'Menu'}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="border-t-2 border-[#231B15] bg-[#FFFFFF] px-4 py-3 md:hidden">
          <nav aria-label="Navigasi seluler" className="flex flex-wrap gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = item.id === activeSlide;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    handleSelect(item.id);
                  }}
                  className={`border-2 border-[#231B15] px-3 py-1.5 text-xs font-bold uppercase ${
                    isActive ? 'bg-[#231B15] text-[#FAF8F3]' : 'bg-[#FAF8F3] text-[#231B15]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}

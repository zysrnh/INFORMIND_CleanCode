'use client';

import { useState } from 'react';
import { NAV_ITEMS } from '@/constants/landing';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b-2 border-[#181B20] bg-[#F4F3EE]">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <a href="#beranda" className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center border-2 border-[#181B20] bg-[#0F6E56] font-mono text-sm font-bold text-white shadow-[2px_2px_0_#181B20]">
            ER
          </span>
          <span className="text-lg font-bold tracking-tight text-[#181B20]">EduRig</span>
        </a>

        <nav aria-label="Navigasi utama" className="hidden items-center gap-6 md:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-[#181B20] underline-offset-4 hover:text-[#0F6E56] hover:underline"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href="#preview-board"
            className="nb-btn bg-[#FFFFFF] px-3.5 py-1.5 text-xs font-bold tracking-wide text-[#181B20] uppercase"
          >
            Preview 2.5D
          </a>
          <a
            href="#alur"
            className="nb-btn bg-[#0F6E56] px-3.5 py-1.5 text-xs font-bold tracking-wide text-white uppercase"
          >
            Mulai Belajar
          </a>
        </div>

        <button
          type="button"
          onClick={() => {
            setIsOpen((prev) => !prev);
          }}
          aria-expanded={isOpen}
          aria-label="Buka menu navigasi"
          className="nb-btn bg-[#FFFFFF] px-3 py-1.5 font-mono text-xs font-bold text-[#181B20] uppercase md:hidden"
        >
          {isOpen ? 'Tutup' : 'Menu'}
        </button>
      </div>

      {isOpen && (
        <div className="border-t-2 border-[#181B20] bg-[#FFFFFF] px-4 py-4 md:hidden">
          <nav aria-label="Navigasi seluler" className="flex flex-col gap-3">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => {
                  setIsOpen(false);
                }}
                className="border-b border-[#D6D3C9] pb-2 text-sm font-semibold text-[#181B20]"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#preview-board"
              onClick={() => {
                setIsOpen(false);
              }}
              className="nb-btn mt-1 bg-[#0F6E56] px-4 py-2 text-center text-xs font-bold tracking-wide text-white uppercase"
            >
              Coba Preview 2.5D
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

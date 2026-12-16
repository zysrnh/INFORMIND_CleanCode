'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { NAV_ITEMS, NAVBAR_COPY, type SectionId } from '@/constants/landing';
import { POP_ACCENT_STYLES } from '@/constants/theme';

interface NavbarProps {
  activeId: SectionId;
  onNavigate: (id: SectionId) => void;
}

interface MobileNavLinksProps {
  activeId: SectionId;
  onSelect: (id: SectionId) => void;
}

function MobileNavLinks({ activeId, onSelect }: MobileNavLinksProps) {
  return (
    <>
      {NAV_ITEMS.map((item) => {
        const isActive = item.id === activeId;
        const accentStyle = POP_ACCENT_STYLES[item.accent];
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              onSelect(item.id);
            }}
            className={`nb-focus flex min-h-[44px] w-full cursor-pointer items-center justify-between rounded-[6px] border-2 border-ink px-3 text-left text-sm font-bold text-ink transition-colors ${
              isActive ? accentStyle.bg : 'bg-bg hover:bg-surface'
            }`}
          >
            <span>{item.label}</span>
            <span className="font-mono text-xs">{item.code}</span>
          </button>
        );
      })}
    </>
  );
}

export function Navbar({ activeId, onNavigate }: NavbarProps) {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const handleSelect = (id: SectionId): void => {
    onNavigate(id);
    setIsDrawerOpen(false);
  };

  return (
    <header className="sticky top-0 z-30 h-14 shrink-0 border-b-2 border-ink bg-surface lg:static">
      <div className="flex h-full items-center justify-between">
        <div className="flex h-full items-center gap-3 px-4 sm:px-6">
          <button
            type="button"
            onClick={() => {
              handleSelect('beranda');
            }}
            className="nb-focus flex cursor-pointer items-center gap-2.5 rounded-[6px] py-1"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-[6px] border-2 border-ink bg-pop-yellow font-mono text-xs font-bold text-ink shadow-[2px_2px_0_var(--ink)]">
              ER
            </span>
            <span className="text-lg font-bold tracking-tight text-ink">{NAVBAR_COPY.brand}</span>
          </button>

          <span className="hidden rounded-[4px] border-2 border-ink bg-pop-mint px-2 py-0.5 font-mono text-[11px] font-bold text-ink sm:inline-flex">
            2.5D STEM
          </span>
        </div>

        <div className="hidden h-full items-stretch lg:flex">
          <button
            type="button"
            onClick={() => {
              handleSelect('helper');
            }}
            className="nb-focus flex cursor-pointer items-center border-l-2 border-ink bg-bg px-5 text-sm font-bold whitespace-nowrap text-ink transition-colors hover:bg-pop-yellow"
          >
            {NAVBAR_COPY.glossaryCta}
          </button>
          <Link
            href="/simulator"
            className="nb-focus flex items-center border-l-2 border-ink bg-ink px-6 font-mono text-xs font-bold whitespace-nowrap text-pop-blue transition-colors hover:bg-pop-blue hover:text-ink"
          >
            {NAVBAR_COPY.modeTag}
          </Link>
        </div>

        <div className="flex items-center gap-2 pr-4 sm:pr-6 lg:hidden">
          <Button variant="compactPrimary" href="/simulator" className="hidden sm:inline-flex">
            {NAVBAR_COPY.startCta}
          </Button>
          <button
            type="button"
            onClick={() => {
              setIsDrawerOpen((prev) => !prev);
            }}
            aria-expanded={isDrawerOpen}
            aria-label={isDrawerOpen ? NAVBAR_COPY.closeMenuLabel : NAVBAR_COPY.openMenuLabel}
            className="nb-interactive nb-focus flex min-h-[40px] min-w-[44px] cursor-pointer items-center justify-center bg-pop-yellow px-3 text-xs font-bold whitespace-nowrap text-ink"
          >
            {isDrawerOpen ? 'Tutup' : 'Menu'}
          </button>
        </div>
      </div>

      {isDrawerOpen && (
        <div className="border-b-2 border-ink bg-surface px-4 py-4 shadow-[0_4px_0_var(--ink)] lg:hidden">
          <nav aria-label="Navigasi seluler" className="flex flex-col gap-2">
            <MobileNavLinks activeId={activeId} onSelect={handleSelect} />
          </nav>

          <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
            <Button
              variant="secondary"
              className="w-full"
              onClick={() => {
                handleSelect('helper');
              }}
            >
              {NAVBAR_COPY.glossaryCta}
            </Button>
            <Button
              variant="accent"
              href="/simulator"
              className="w-full"
              onClick={() => {
                setIsDrawerOpen(false);
              }}
            >
              {NAVBAR_COPY.startCta}
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}

'use client';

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
            className={`nb-focus flex min-h-[44px] w-full cursor-pointer items-center rounded-full border-2 border-ink px-4 text-left text-sm font-bold text-ink transition-colors duration-200 ${
              isActive ? accentStyle.bg : 'bg-bg hover:bg-surface'
            }`}
          >
            {item.label}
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
    <header className="sticky top-0 z-30 shrink-0 border-b-2 border-ink/10 bg-bg/95 backdrop-blur-xs lg:static lg:border-b-0 lg:bg-transparent">
      <div className="flex h-16 items-center justify-between px-4 sm:px-7 lg:px-8">
        <button
          type="button"
          onClick={() => {
            handleSelect('beranda');
          }}
          className="nb-focus flex cursor-pointer items-center gap-2.5 rounded-full py-1"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border-2 border-ink bg-pop-yellow font-mono text-xs font-bold text-ink shadow-[2px_2px_0_var(--ink)]">
            ER
          </span>
          <span className="text-xl font-bold tracking-tight text-ink">{NAVBAR_COPY.brand}</span>
        </button>

        <div className="hidden items-center gap-3 lg:flex">
          <Button
            variant="compactSecondary"
            onClick={() => {
              handleSelect('helper');
            }}
          >
            {NAVBAR_COPY.glossaryCta}
          </Button>
          <Button variant="compactPrimary" href="/simulator">
            {NAVBAR_COPY.startCta} ↗
          </Button>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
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
            className="nb-interactive nb-focus flex min-h-[40px] min-w-[44px] cursor-pointer items-center justify-center bg-pop-yellow px-4 text-xs font-bold whitespace-nowrap text-ink"
          >
            {isDrawerOpen ? 'Tutup' : 'Menu'}
          </button>
        </div>
      </div>

      {isDrawerOpen && (
        <div className="border-t-2 border-ink bg-surface px-4 py-4 shadow-[0_4px_0_var(--ink)] lg:hidden">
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
              variant="lilac"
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

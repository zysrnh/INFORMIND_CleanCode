'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { NAV_ITEMS, NAVBAR_COPY, type SectionId } from '@/constants/landing';

interface NavbarProps {
  activeId: SectionId;
  onNavigate: (id: SectionId) => void;
}

interface NavLinksProps {
  activeId: SectionId;
  layout: 'desktop' | 'mobile';
  onSelect: (id: SectionId) => void;
}

const LINK_CLASSES = {
  desktop: {
    base: 'nb-focus cursor-pointer rounded-[4px] py-1 text-[15px] font-semibold text-ink transition-colors',
    active: 'underline decoration-accent decoration-[3px] underline-offset-8',
    inactive: 'hover:underline hover:decoration-ink hover:decoration-2 hover:underline-offset-8',
  },
  mobile: {
    base: 'nb-focus flex min-h-[44px] w-full cursor-pointer items-center rounded-[8px] px-2 text-left text-base font-semibold text-ink',
    active: 'underline decoration-accent decoration-[3px] underline-offset-4',
    inactive: '',
  },
} as const;

function NavLinks({ activeId, layout, onSelect }: NavLinksProps) {
  const styles = LINK_CLASSES[layout];

  return (
    <>
      {NAV_ITEMS.map((item) => {
        const isActive = item.id === activeId;
        const stateClass = isActive ? styles.active : styles.inactive;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              onSelect(item.id);
            }}
            className={`${styles.base} ${stateClass}`.trim()}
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
    <header className="sticky top-0 z-30 h-16 shrink-0 border-b-2 border-ink bg-bg">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => {
            handleSelect('beranda');
          }}
          className="nb-focus flex cursor-pointer items-center gap-2.5 rounded-[8px] py-1"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-[8px] border-2 border-ink bg-ink font-mono text-xs font-bold text-bg">
            ER
          </span>
          <span className="text-xl font-bold tracking-tight text-ink">{NAVBAR_COPY.brand}</span>
        </button>

        <nav aria-label="Navigasi utama" className="hidden items-center gap-7 md:flex">
          <NavLinks activeId={activeId} layout="desktop" onSelect={handleSelect} />
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Button
            variant="compactSecondary"
            onClick={() => {
              handleSelect('helper');
            }}
          >
            {NAVBAR_COPY.glossaryCta}
          </Button>
          <Button
            variant="compactPrimary"
            onClick={() => {
              handleSelect('alur');
            }}
          >
            {NAVBAR_COPY.startCta}
          </Button>
        </div>

        <button
          type="button"
          onClick={() => {
            setIsDrawerOpen((prev) => !prev);
          }}
          aria-expanded={isDrawerOpen}
          aria-label={isDrawerOpen ? NAVBAR_COPY.closeMenuLabel : NAVBAR_COPY.openMenuLabel}
          className="nb-interactive nb-focus flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center bg-surface px-3 text-sm font-semibold text-ink md:hidden"
        >
          {isDrawerOpen ? 'Tutup' : 'Menu'}
        </button>
      </div>

      {isDrawerOpen && (
        <div className="border-b-2 border-ink bg-surface px-4 py-5 shadow-[0_4px_0_var(--ink)] md:hidden">
          <nav aria-label="Navigasi seluler" className="flex flex-col gap-3">
            <NavLinks activeId={activeId} layout="mobile" onSelect={handleSelect} />
          </nav>

          <div className="mt-4 flex flex-col gap-3">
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
              variant="primary"
              className="w-full"
              onClick={() => {
                handleSelect('alur');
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

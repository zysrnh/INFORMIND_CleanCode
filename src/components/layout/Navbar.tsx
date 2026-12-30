'use client';

import type { ReactNode } from 'react';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { Button } from '@/components/ui/Button';
import { NAVBAR_COPY, type SectionId } from '@/constants/landing';

interface NavbarProps {
  children?: ReactNode;
  activeId: SectionId;
  onNavigate: (id: SectionId) => void;
}

export function Navbar({ activeId, onNavigate, children }: NavbarProps) {
  return (
    <header className="relative z-30 flex h-12 shrink-0 items-center justify-between px-3 sm:h-14 sm:px-6 lg:h-16 lg:px-8">
      <button
        type="button"
        onClick={() => {
          onNavigate('beranda');
        }}
        className="nb-focus flex min-h-11 cursor-pointer items-center rounded-full py-1"
        aria-label="Beranda EduRig"
      >
        <BrandLogo />
      </button>
      {children}
      <div className={activeId === 'alur' ? '' : 'lg:hidden'}>
        {activeId === 'beranda' ? (
          <button
            type="button"
            className="nb-focus min-h-11 cursor-pointer text-xs font-bold underline underline-offset-4"
            onClick={() => {
              onNavigate('helper');
            }}
          >
            {NAVBAR_COPY.glossaryCta}
          </button>
        ) : (
          <Button variant="compactPrimary" className="min-h-9 px-3 py-1 text-xs" href="/simulator">
            {NAVBAR_COPY.startCta} ↗
          </Button>
        )}
      </div>
    </header>
  );
}

'use client';

import type { ReactNode } from 'react';
import { usePreview } from '@/hooks/usePreview';
import { PREVIEW_TEXT } from '@/constants/assembly';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { Button } from '@/components/ui/Button';
import { NAVBAR_COPY, type SectionId } from '@/constants/landing';

function ControlsToggle() {
  const { expanded, toggle } = usePreview();
  return (
    <button
      type="button"
      aria-expanded={expanded}
      aria-controls="rig-controls"
      className="nb-focus inline-flex min-h-10 items-center gap-2 rounded-full border-2 border-border bg-surface px-3 text-xs font-bold text-text shadow-[var(--shadow-sm)] transition-colors hover:bg-surface-alt aria-expanded:bg-accent aria-expanded:text-on-accent lg:px-4 lg:text-sm cursor-pointer"
      onClick={toggle}
    >
      <svg
        aria-hidden="true"
        width="17"
        height="17"
        viewBox="0 0 20 20"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
      >
        {expanded ? (
          <path d="m4 4 12 12M16 4 4 16" />
        ) : (
          <>
            <path d="M2 6h3m5 0h8M2 14h8m5 0h3" />
            <circle cx="7.5" cy="6" r="2.4" />
            <circle cx="12.5" cy="14" r="2.4" />
          </>
        )}
      </svg>
      {expanded ? PREVIEW_TEXT.hideControls : PREVIEW_TEXT.controls}
    </button>
  );
}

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
        {activeId === 'alur' ? (
          <ControlsToggle />
        ) : activeId === 'beranda' ? (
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

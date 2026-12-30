'use client';

import type { ReactNode } from 'react';
import { usePreview } from '@/hooks/usePreview';
import { PREVIEW_TEXT } from '@/constants/assembly';
import { Button } from '@/components/ui/Button';
import { NAVBAR_COPY, type SectionId } from '@/constants/landing';

function ControlsToggle() {
  const { expanded, toggle } = usePreview();
  return (
    <button
      type="button"
      aria-expanded={expanded}
      aria-controls="rig-controls"
      className="nb-focus inline-flex min-h-10 items-center gap-2 rounded-full border-2 border-ink bg-surface px-3 text-xs font-bold shadow-[2px_2px_0_var(--ink)] transition-colors hover:bg-pop-blue-soft aria-expanded:bg-pop-blue lg:px-4 lg:text-sm cursor-pointer"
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
  const isHero = activeId === 'beranda';

  return (
    <header
      className={
        isHero
          ? 'pointer-events-none absolute inset-x-0 top-0 z-30 flex h-12 items-center justify-end px-3 sm:h-14 sm:px-6 lg:hidden'
          : 'relative z-30 flex h-12 shrink-0 items-center justify-between px-3 sm:h-14 sm:px-6 lg:h-16 lg:px-8'
      }
    >
      {!isHero && (
        <button
          type="button"
          onClick={() => {
            onNavigate('beranda');
          }}
          className="nb-focus flex min-h-11 cursor-pointer items-center gap-2 rounded-full py-1 lg:gap-2.5"
        >
          <span className="flex size-8 items-center justify-center rounded-xl border-2 border-ink bg-pop-lilac font-mono text-xs font-bold text-ink shadow-[2px_2px_0_var(--ink)] lg:size-9">
            ER
          </span>
          <span className="text-lg font-bold tracking-tight text-ink lg:text-xl">
            {NAVBAR_COPY.brand}
          </span>
        </button>
      )}
      {children}
      <div className={activeId === 'alur' ? '' : 'pointer-events-auto lg:hidden'}>
        {activeId === 'alur' ? (
          <ControlsToggle />
        ) : isHero ? (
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

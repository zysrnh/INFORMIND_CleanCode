'use client';

import type { SectionId } from '@/constants/landing';
import { DeckLinks } from './DeckLinks';
import { ThemeToggle } from './ThemeToggle';

interface DeckBottomRailProps {
  activeId: SectionId;
  onNavigate: (id: SectionId) => void;
}

export function DeckBottomRail({ activeId, onNavigate }: DeckBottomRailProps) {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 z-30 flex -translate-y-1/2 items-center justify-center px-3 lg:px-6">
      <nav
        aria-label="Navigasi deck utama"
        className="deck-rail pointer-events-auto flex items-center justify-between rounded-lg border-2 border-border bg-surface p-1 sm:gap-1 shadow-[var(--shadow-md)]"
      >
        <DeckLinks activeId={activeId} onNavigate={onNavigate} />
      </nav>
      <div className="deck-theme-control pointer-events-auto absolute right-3 rounded-full border-2 border-border bg-surface p-0.5 shadow-[var(--shadow-sm)] lg:right-6">
        <ThemeToggle />
      </div>
    </div>
  );
}

'use client';

import type { SectionId } from '@/constants/landing';
import { DeckLinks } from './DeckLinks';

interface DeckBottomRailProps {
  activeId: SectionId;
  onNavigate: (id: SectionId) => void;
}

export function DeckBottomRail({ activeId, onNavigate }: DeckBottomRailProps) {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 flex translate-y-1/2 items-center justify-center px-3 lg:px-6">
      <nav
        aria-label="Navigasi deck utama"
        className="deck-rail pointer-events-auto flex items-center justify-between rounded-lg border-2 border-ink bg-surface p-1 sm:gap-1 shadow-[3px_3px_0_var(--ink)]"
      >
        <DeckLinks activeId={activeId} onNavigate={onNavigate} />
      </nav>
    </div>
  );
}

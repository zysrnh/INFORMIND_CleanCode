'use client';

import type { SectionId } from '@/constants/landing';
import { DeckLinks } from './DeckLinks';

interface DeckBottomRailProps {
  activeId: SectionId;
  onNavigate: (id: SectionId) => void;
  floating?: boolean;
}

export function DeckBottomRail({ activeId, onNavigate, floating = false }: DeckBottomRailProps) {
  return (
    <div
      className={
        floating
          ? 'pointer-events-none absolute inset-x-0 bottom-0 z-30 flex items-center justify-center px-1.5 pt-1 pb-2.5 lg:px-6 lg:pb-4'
          : 'relative z-30 flex shrink-0 items-center justify-center px-1.5 pt-1 pb-2.5 lg:px-6 lg:pb-4'
      }
    >
      <nav
        aria-label="Navigasi deck utama"
        className="deck-rail pointer-events-auto flex items-center justify-between rounded-full border-2 border-ink bg-surface p-0.5 sm:gap-1 sm:p-1 shadow-[3px_3px_0_var(--ink)]"
      >
        <DeckLinks activeId={activeId} onNavigate={onNavigate} />
      </nav>
    </div>
  );
}

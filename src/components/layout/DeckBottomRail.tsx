'use client';

import Link from 'next/link';
import { NAV_ITEMS, NAVBAR_COPY, type SectionId } from '@/constants/landing';
import { POP_ACCENT_STYLES } from '@/constants/theme';

interface DeckBottomRailProps {
  activeId: SectionId;
  onNavigate: (id: SectionId) => void;
  onNext: () => void;
}

export function DeckBottomRail({ activeId, onNavigate, onNext }: DeckBottomRailProps) {
  return (
    <nav
      aria-label="Navigasi deck utama"
      className="hidden h-13 shrink-0 items-stretch divide-x-2 divide-ink border-t-2 border-ink bg-surface lg:flex"
    >
      {NAV_ITEMS.map((item) => {
        const isActive = item.id === activeId;
        const accentStyle = POP_ACCENT_STYLES[item.accent];
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              onNavigate(item.id);
            }}
            aria-current={isActive ? 'page' : undefined}
            className={`nb-focus flex flex-1 cursor-pointer items-center justify-center gap-2 px-3 text-sm font-bold whitespace-nowrap text-ink transition-colors ${
              isActive ? accentStyle.bg : 'bg-surface hover:bg-bg'
            }`}
          >
            <span className="font-mono text-[11px] opacity-70">{item.code}</span>
            <span>{item.label}</span>
          </button>
        );
      })}

      <button
        type="button"
        onClick={onNext}
        aria-label={NAVBAR_COPY.nextSlideLabel}
        className="nb-focus flex w-14 shrink-0 cursor-pointer items-center justify-center bg-pop-blue font-mono text-lg font-bold text-ink transition-colors hover:bg-pop-yellow"
      >
        →
      </button>

      <Link
        href="/simulator"
        className="nb-focus flex shrink-0 items-center justify-center gap-2 bg-ink px-7 text-sm font-bold whitespace-nowrap text-pop-yellow transition-colors hover:bg-pop-orange hover:text-ink"
      >
        <span>{NAVBAR_COPY.startCta}</span>
        <span aria-hidden="true">↗</span>
      </Link>
    </nav>
  );
}

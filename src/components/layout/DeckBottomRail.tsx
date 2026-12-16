'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { NAV_ITEMS, NAVBAR_COPY, type SectionId } from '@/constants/landing';
import { HERO_MOTION, POP_ACCENT_STYLES } from '@/constants/theme';

interface DeckBottomRailProps {
  activeId: SectionId;
  onNavigate: (id: SectionId) => void;
  onNext: () => void;
}

export function DeckBottomRail({ activeId, onNavigate, onNext }: DeckBottomRailProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="hidden shrink-0 items-center justify-center gap-3 px-6 pt-1 pb-4 lg:flex">
      <nav
        aria-label="Navigasi deck utama"
        className="flex items-center gap-1 rounded-full border-2 border-ink bg-surface p-1 shadow-[3px_3px_0_var(--ink)]"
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
              className="nb-focus relative cursor-pointer rounded-full px-4 py-1.5 text-sm font-bold whitespace-nowrap text-ink transition-colors duration-200 hover:bg-bg"
            >
              {isActive && (
                <motion.span
                  layoutId="deck-rail-active"
                  aria-hidden="true"
                  transition={prefersReducedMotion ? { duration: 0 } : HERO_MOTION.snapSpring}
                  className={`absolute inset-0 rounded-full border-2 border-ink ${accentStyle.bg}`}
                />
              )}
              <span className="relative z-10">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <button
        type="button"
        onClick={onNext}
        aria-label={NAVBAR_COPY.nextSlideLabel}
        className="nb-interactive nb-focus flex h-10 w-10 cursor-pointer items-center justify-center bg-pop-yellow font-mono text-base font-bold text-ink"
      >
        →
      </button>
    </div>
  );
}

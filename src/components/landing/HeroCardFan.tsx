'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { HERO_CARDS } from '@/constants/landing';
import type { HardwareCategory } from '@/types/hardware';

interface HeroCardFanProps {
  activeCategory: HardwareCategory;
  onSelectCategory: (category: HardwareCategory) => void;
}

const CARD_SPRING = {
  type: 'spring' as const,
  stiffness: 320,
  damping: 22,
};

export function HeroCardFan({ activeCategory, onSelectCategory }: HeroCardFanProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="flex items-center justify-center -space-x-3 sm:-space-x-2">
      {HERO_CARDS.map((card) => {
        const isActive = card.category === activeCategory;
        return (
          <motion.button
            key={card.category}
            type="button"
            onClick={() => {
              onSelectCategory(card.category);
            }}
            aria-label={`Pilih komponen ${card.label}`}
            aria-pressed={isActive}
            whileHover={prefersReducedMotion ? undefined : { y: -10, scale: 1.03 }}
            animate={prefersReducedMotion ? undefined : { y: isActive ? -6 : 0 }}
            transition={CARD_SPRING}
            className={`nb-focus relative flex h-36 w-28 cursor-pointer flex-col justify-between rounded-[14px] border-2 border-ink p-2.5 text-left shadow-[4px_4px_0_var(--ink)] sm:h-48 sm:w-36 sm:p-3.5 ${card.outerBgClass} ${card.rotateClass} ${
              isActive ? 'z-[5]' : 'z-0'
            }`}
          >
            <div className="flex items-center justify-between gap-1.5">
              <span className="flex h-4 w-4 items-center justify-center rounded-full border-[1.5px] border-ink bg-surface font-mono text-[8px] font-bold text-ink">
                {card.code}
              </span>
              <span className="h-2 flex-1 rounded-full border-[1.5px] border-ink bg-surface/80" />
            </div>

            <div
              className={`mt-2 flex flex-1 flex-col justify-end rounded-[8px] border-[1.5px] border-ink p-2 ${card.innerBgClass}`}
            >
              <span className="font-mono text-[10px] font-bold text-ink">{card.label}</span>
              <span className="font-mono text-[9px] text-ink/80">{card.spec}</span>
            </div>
          </motion.button>
        );
      })}
    </div>
  );
}

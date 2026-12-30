import { motion, useReducedMotion } from 'framer-motion';
import { NAV_ITEMS, type SectionId } from '@/constants/landing';
import { HERO_MOTION } from '@/constants/theme';

interface DeckLinksProps {
  activeId: SectionId;
  onNavigate: (id: SectionId) => void;
}
export function DeckLinks({ activeId, onNavigate }: DeckLinksProps) {
  const prefersReducedMotion = useReducedMotion();
  return NAV_ITEMS.map(({ id, label }) => {
    const isActive = id === activeId;
    return (
      <button
        key={id}
        type="button"
        onClick={() => {
          onNavigate(id);
        }}
        aria-current={isActive ? 'page' : undefined}
        className={
          'deck-link nb-focus relative cursor-pointer rounded-md font-bold whitespace-nowrap transition-colors duration-200 lg:px-4 lg:py-1.5 lg:text-sm ' +
          (isActive ? 'text-on-accent' : 'text-text-secondary hover:bg-surface-alt hover:text-text')
        }
      >
        {isActive && (
          <motion.span
            layoutId="deck-rail-active"
            aria-hidden="true"
            transition={prefersReducedMotion ? { duration: 0 } : HERO_MOTION.snapSpring}
            className="absolute inset-0 rounded-md border border-border bg-accent"
          />
        )}
        <span className="relative z-10">{label}</span>
      </button>
    );
  });
}

import { motion, useReducedMotion } from 'framer-motion';
import { NAV_ITEMS, type SectionId } from '@/constants/landing';
import { HERO_MOTION, POP_ACCENT_STYLES } from '@/constants/theme';

interface DeckLinksProps {
  activeId: SectionId;
  onNavigate: (id: SectionId) => void;
}
export function DeckLinks({ activeId, onNavigate }: DeckLinksProps) {
  const prefersReducedMotion = useReducedMotion();
  return NAV_ITEMS.map(({ id, label, accent }) => {
    const isActive = id === activeId;
    const color = POP_ACCENT_STYLES[accent].bg;
    return (
      <button
        key={id}
        type="button"
        onClick={() => {
          onNavigate(id);
        }}
        aria-current={isActive ? 'page' : undefined}
        className="deck-link nb-focus relative cursor-pointer rounded-full font-bold whitespace-nowrap text-ink transition-colors duration-200 hover:bg-bg lg:px-4 lg:py-1.5 lg:text-sm"
      >
        {isActive && (
          <motion.span
            layoutId="deck-rail-active"
            aria-hidden="true"
            transition={prefersReducedMotion ? { duration: 0 } : HERO_MOTION.snapSpring}
            className={'absolute inset-0 rounded-full border-2 border-ink ' + color}
          />
        )}
        <span className="relative z-10">{label}</span>
      </button>
    );
  });
}

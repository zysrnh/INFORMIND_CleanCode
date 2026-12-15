'use client';

import { useCallback, useMemo, useState, type KeyboardEvent } from 'react';
import { SLOT_DEFINITIONS, type SlotDefinition } from '@/constants/slots';
import type { HardwareCategory } from '@/types/hardware';

interface ActiveSlotController {
  activeCategory: HardwareCategory;
  activeSlot: SlotDefinition | undefined;
  selectCategory: (category: HardwareCategory) => void;
  handleTabKeyDown: (event: KeyboardEvent<HTMLButtonElement>, index: number) => void;
}

export function useActiveSlot(initial: HardwareCategory = 'cpu'): ActiveSlotController {
  const [activeCategory, setActiveCategory] = useState<HardwareCategory>(initial);

  const activeSlot = useMemo(
    () => SLOT_DEFINITIONS.find((slot) => slot.category === activeCategory) ?? SLOT_DEFINITIONS[0],
    [activeCategory],
  );

  const selectCategory = useCallback((category: HardwareCategory) => {
    setActiveCategory(category);
  }, []);

  const handleTabKeyDown = useCallback((event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const total = SLOT_DEFINITIONS.length;
    let nextIndex = index;

    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % total;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + total) % total;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = total - 1;
    } else {
      return;
    }

    event.preventDefault();
    const target = SLOT_DEFINITIONS[nextIndex];
    if (target) {
      setActiveCategory(target.category);
    }
  }, []);

  return {
    activeCategory,
    activeSlot,
    selectCategory,
    handleTabKeyDown,
  };
}

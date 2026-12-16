'use client';

import { useCallback, useMemo, useState } from 'react';
import { SLOT_DEFINITIONS, type SlotDefinition } from '@/constants/slots';
import type { HardwareCategory } from '@/types/hardware';

interface ActiveSlotController {
  activeCategory: HardwareCategory;
  activeSlot: SlotDefinition | undefined;
  selectCategory: (category: HardwareCategory) => void;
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

  return {
    activeCategory,
    activeSlot,
    selectCategory,
  };
}

'use client';

import { useReducedMotion } from 'framer-motion';
import { useCallback, useEffect, useState } from 'react';
import { HERO_STEPS } from '@/constants/heroSteps';
import { HERO_MOTION } from '@/constants/theme';
import type { HeroPartId, HeroStep } from '@/types/iso';

interface StepCycleState {
  activeIndex: number;
  activeStep: HeroStep | undefined;
  hoveredPart: HeroPartId | null;
  selectPart: (partId: HeroPartId) => void;
  setHoveredPart: (partId: HeroPartId | null) => void;
}

export function useStepCycle(): StepCycleState {
  const [activeIndex, setActiveIndex] = useState(1);
  const [hoveredPart, setHoveredPart] = useState<HeroPartId | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const total = HERO_STEPS.length;
  const activeStep = HERO_STEPS[activeIndex] ?? HERO_STEPS[0];

  useEffect(() => {
    if (prefersReducedMotion || hoveredPart !== null) return undefined;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, HERO_MOTION.cycleIntervalMs);

    return () => {
      window.clearInterval(timer);
    };
  }, [prefersReducedMotion, hoveredPart, total]);

  const selectPart = useCallback((partId: HeroPartId) => {
    const index = HERO_STEPS.findIndex((step) => step.partId === partId);
    if (index !== -1) {
      setActiveIndex(index);
    }
  }, []);

  return {
    activeIndex,
    activeStep,
    hoveredPart,
    selectPart,
    setHoveredPart,
  };
}

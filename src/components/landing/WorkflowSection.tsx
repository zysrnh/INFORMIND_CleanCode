'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { HeroScene } from '@/components/hero/HeroScene';
import { HERO_MOTION } from '@/constants/theme';
import { useStepCycle } from '@/hooks/useStepCycle';

interface WorkflowSectionProps {
  hideScene?: boolean;
}

export function WorkflowSection({ hideScene = false }: WorkflowSectionProps) {
  const { activeStep, hoveredPart, selectPart, setHoveredPart } = useStepCycle();
  const prefersReducedMotion = useReducedMotion();

  if (hideScene) {
    return (
      <section
        id="alur"
        aria-label="Cara Kerja"
        className="landing-section bg-soft-dots relative overflow-hidden bg-surface py-10 sm:py-14 lg:py-0"
      />
    );
  }

  return (
    <section
      id="alur"
      className="landing-section bg-soft-dots relative overflow-hidden bg-surface py-10 sm:py-14 lg:py-0"
    >
      <div className="mx-auto flex w-full max-w-7xl items-center justify-center px-4 sm:px-7 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { scale: 0.78, opacity: 0.6 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.45, ease: HERO_MOTION.smoothEase }}
          className="flex w-full items-center justify-center"
        >
          <HeroScene
            activeStep={activeStep}
            hoveredPart={hoveredPart}
            onHoverPart={setHoveredPart}
            onClickPart={selectPart}
            className="max-w-[1060px] lg:max-h-[calc(100dvh-11rem)]"
          />
        </motion.div>
      </div>
    </section>
  );
}

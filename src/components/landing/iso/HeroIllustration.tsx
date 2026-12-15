'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { HERO_COPY } from '@/constants/landing';
import { ISO_VIEWBOX } from '@/engine/isometric/iso-point';
import { RIG_RENDER_ORDER } from '@/engine/isometric/rig-geometry';
import type { HardwareCategory } from '@/types/hardware';
import { CpuLayer } from './CpuLayer';
import { GpuLayer } from './GpuLayer';
import { IsoFloor } from './IsoFloor';
import { MotherboardLayer } from './MotherboardLayer';
import { PsuLayer } from './PsuLayer';
import { RamLayer } from './RamLayer';
import { StorageLayer } from './StorageLayer';

interface HeroIllustrationProps {
  activeCategory: HardwareCategory;
  onSelectCategory: (category: HardwareCategory) => void;
}

const SPRING_TRANSITION = {
  type: 'spring' as const,
  stiffness: 300,
  damping: 24,
  mass: 0.8,
};

function renderRigLayer(category: HardwareCategory, isActive: boolean) {
  switch (category) {
    case 'motherboard':
      return <MotherboardLayer isActive={isActive} />;
    case 'storage':
      return <StorageLayer isActive={isActive} />;
    case 'cpu':
      return <CpuLayer isActive={isActive} />;
    case 'ram':
      return <RamLayer isActive={isActive} />;
    case 'gpu':
      return <GpuLayer isActive={isActive} />;
    case 'psu':
      return <PsuLayer isActive={isActive} />;
  }
}

export function HeroIllustration({ activeCategory, onSelectCategory }: HeroIllustrationProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <svg
      viewBox={ISO_VIEWBOX}
      role="img"
      aria-label={HERO_COPY.illustrationAriaLabel}
      className="h-auto w-full select-none"
    >
      <title>{HERO_COPY.illustrationTitle}</title>
      <IsoFloor activeCategory={activeCategory} />

      {RIG_RENDER_ORDER.map((category) => {
        const isActive = category === activeCategory;
        const liftY = isActive ? -8 : 0;

        return (
          <motion.g
            key={category}
            onClick={() => {
              onSelectCategory(category);
            }}
            initial={false}
            animate={{ y: liftY }}
            transition={prefersReducedMotion ? { duration: 0 } : SPRING_TRANSITION}
            className="cursor-pointer"
          >
            {renderRigLayer(category, isActive)}
          </motion.g>
        );
      })}
    </svg>
  );
}

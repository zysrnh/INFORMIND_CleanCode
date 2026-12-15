import { motion } from 'framer-motion';
import { DROP_IN_OFFSET_PX, FADE_IN_TRANSITION, SNAP_TRANSITION } from '@/constants/animation';
import { HARDWARE_VISUALS } from '@/constants/canvas';
import type { HardwareCategory } from '@/types/hardware';
import { PartShape } from './PartShape';

interface InstalledPartProps {
  category: HardwareCategory;
}

export function InstalledPart({ category }: InstalledPartProps) {
  return (
    <motion.g
      initial={{ y: -DROP_IN_OFFSET_PX, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ opacity: 0, transition: FADE_IN_TRANSITION }}
      transition={SNAP_TRANSITION}
    >
      <PartShape visual={HARDWARE_VISUALS[category]} />
    </motion.g>
  );
}

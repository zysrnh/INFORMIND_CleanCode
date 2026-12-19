import type { ReactNode } from 'react';
import { motion, type PanInfo } from 'framer-motion';
import {
  DRAG_INSTALL_THRESHOLD_PX,
  FADE_IN_TRANSITION,
  GHOST_HOVER_OFFSET_PX,
  PULSE_TRANSITION,
  SHAKE_KEYFRAMES_PX,
  SHAKE_TRANSITION,
} from '@/constants/animation';
import { HOVER_KEYFRAMES } from '@/constants/rig';
interface GhostPartProps {
  errorSequence: number | null;
  onInstall: () => void;
  children: ReactNode;
}
export function GhostPart({ errorSequence, onInstall, children }: GhostPartProps) {
  function handleDragEnd(_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) {
    if (info.offset.y > DRAG_INSTALL_THRESHOLD_PX) onInstall();
  }

  return (
    <motion.g
      initial={{ y: -GHOST_HOVER_OFFSET_PX, opacity: 0 }}
      animate={{ y: HOVER_KEYFRAMES, opacity: 1 }}
      transition={{ y: PULSE_TRANSITION, opacity: FADE_IN_TRANSITION }}
    >
      <motion.g
        key={errorSequence ?? 'idle'}
        animate={errorSequence === null ? undefined : { x: [...SHAKE_KEYFRAMES_PX] }}
        transition={SHAKE_TRANSITION}
      >
        <motion.g
          drag="y"
          dragSnapToOrigin
          dragConstraints={{ top: 0, bottom: GHOST_HOVER_OFFSET_PX }}
          onDragEnd={handleDragEnd}
          onTap={onInstall}
          className="cursor-grab active:cursor-grabbing"
        >
          {children}
        </motion.g>
      </motion.g>
    </motion.g>
  );
}

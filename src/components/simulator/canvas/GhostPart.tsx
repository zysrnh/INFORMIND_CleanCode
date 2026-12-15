import { motion, type PanInfo } from 'framer-motion';
import {
  DRAG_INSTALL_THRESHOLD_PX,
  FADE_IN_TRANSITION,
  GHOST_BOB_PX,
  GHOST_HOVER_OFFSET_PX,
  PULSE_TRANSITION,
  SHAKE_KEYFRAMES_PX,
  SHAKE_TRANSITION,
} from '@/constants/animation';
import { HARDWARE_VISUALS, ORIENTATION_MARKERS } from '@/constants/canvas';
import type { SlotDefinition } from '@/constants/slots';
import { RotatingMarker } from './IsoMarker';
import { PartShape } from './PartShape';

interface GhostPartProps {
  slot: SlotDefinition;
  rotationDeg: number;
  errorSequence: number | null;
  onInstall: () => void;
}

const HOVER_KEYFRAMES = [
  -GHOST_HOVER_OFFSET_PX,
  -GHOST_HOVER_OFFSET_PX - GHOST_BOB_PX,
  -GHOST_HOVER_OFFSET_PX,
];

/** The selected part hovering above its slot: tap it or drag it down to press it in. */
export function GhostPart({ slot, rotationDeg, errorSequence, onInstall }: GhostPartProps) {
  const marker = ORIENTATION_MARKERS[slot.category];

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
          <PartShape visual={HARDWARE_VISUALS[slot.category]} showMarkers={false} />
          {marker && <RotatingMarker marker={marker} rotationDeg={rotationDeg} />}
        </motion.g>
      </motion.g>
    </motion.g>
  );
}

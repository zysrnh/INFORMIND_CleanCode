import type { Transition } from 'framer-motion';

export const SNAP_TRANSITION: Transition = {
  type: 'spring',
  stiffness: 320,
  damping: 26,
};

export const FADE_IN_TRANSITION: Transition = {
  duration: 0.22,
  ease: 'easeOut',
};

export const DROP_IN_OFFSET_PX = 48;
export const GHOST_HOVER_OFFSET_PX = 40;
export const GHOST_BOB_PX = 6;
export const DRAG_INSTALL_THRESHOLD_PX = 24;
export const POST_STEP_DELAY_MS = 450;
export const SHAKE_KEYFRAMES_PX: readonly number[] = [0, -10, 10, -6, 6, 0];

export const SHAKE_TRANSITION: Transition = { duration: 0.4, ease: 'easeInOut' };

export const PULSE_TRANSITION: Transition = {
  duration: 1.4,
  repeat: Infinity,
  ease: 'easeInOut',
};

export const CABLE_DRAW_TRANSITION: Transition = { duration: 0.6, ease: 'easeOut' };

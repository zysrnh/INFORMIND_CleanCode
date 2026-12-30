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

export const AUTO_ASSEMBLE_INTERVAL_MS = 260;
export const PREVIEW_POST_STEP_MS = 220;
export const DRAG_THRESHOLD_PX = 5;
export const SCROLL_SMOOTHING = 0.1;
export const MS_PER_SECOND = 1000;
export const HERO_COPY_TRANSITION_SEC = 0.42;

export const PART_MOTION = {
  enterMs: 360,
  exitMs: 240,
  staggerMs: 28,
  enterEase: 'cubic-bezier(0.22, 1, 0.36, 1)',
  exitEase: 'cubic-bezier(0.4, 0, 0.2, 1)',
  lift: 44,
  cableLift: 12,
  wallSlide: 34,
};

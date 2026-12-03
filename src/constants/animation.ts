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

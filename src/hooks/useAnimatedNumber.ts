import { animate, useMotionValue, useReducedMotion, type MotionValue } from 'framer-motion';
import { useEffect } from 'react';
import { SNAP_TRANSITION } from '@/constants/animation';

/** Springs a motion value toward `target`; jumps instantly when the user prefers reduced motion. */
export function useAnimatedNumber(target: number): MotionValue<number> {
  const value = useMotionValue(target);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) {
      value.set(target);
      return undefined;
    }
    const controls = animate(value, target, SNAP_TRANSITION);
    return () => {
      controls.stop();
    };
  }, [value, target, shouldReduceMotion]);

  return value;
}

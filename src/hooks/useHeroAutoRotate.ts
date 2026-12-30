'use client';

import { animate, useMotionValue, useMotionValueEvent, useReducedMotion } from 'framer-motion';
import { useCallback, useEffect, useRef, useState } from 'react';
import { HERO_MOTION } from '@/constants/theme';

const ROTATE_STEP_DEG = 90;
const FULL_TURN_DEG = 360;
const ROTATE_DURATION_SEC = 0.9;
const AUTO_ROTATE_INTERVAL_MS = 4200;

function snapNormalized(deg: number): number {
  const snapped = Math.round(deg / ROTATE_STEP_DEG) * ROTATE_STEP_DEG;
  return ((snapped % FULL_TURN_DEG) + FULL_TURN_DEG) % FULL_TURN_DEG;
}

export interface HeroAutoRotate {
  angle: number;
  isRotating: boolean;
  rotateNext: () => void;
  pause: () => void;
  resume: () => void;
}

export function useHeroAutoRotate(): HeroAutoRotate {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const motionAngle = useMotionValue(0);
  const pausedRef = useRef(false);
  const [angle, setAngle] = useState(0);
  const [isRotating, setIsRotating] = useState(false);
  const [resetTick, setResetTick] = useState(0);

  useMotionValueEvent(motionAngle, 'change', setAngle);
  useMotionValueEvent(motionAngle, 'animationStart', () => {
    setIsRotating(true);
  });
  useMotionValueEvent(motionAngle, 'animationComplete', () => {
    setIsRotating(false);
  });
  useMotionValueEvent(motionAngle, 'animationCancel', () => {
    setIsRotating(false);
  });

  const stepToNext = useCallback(() => {
    const current = motionAngle.get();
    motionAngle.stop();
    const base = isRotating
      ? Math.ceil(current / ROTATE_STEP_DEG) * ROTATE_STEP_DEG
      : snapNormalized(current);
    if (!isRotating && current !== base) {
      motionAngle.set(base);
    }
    const target = base + ROTATE_STEP_DEG;
    if (prefersReducedMotion) {
      motionAngle.set(snapNormalized(target));
      return;
    }
    animate(motionAngle, target, {
      duration: ROTATE_DURATION_SEC,
      ease: HERO_MOTION.smoothEase,
    });
  }, [isRotating, motionAngle, prefersReducedMotion]);

  useEffect(() => {
    if (prefersReducedMotion) return undefined;
    const intervalId = window.setInterval(() => {
      if (!pausedRef.current && !document.hidden) {
        stepToNext();
      }
    }, AUTO_ROTATE_INTERVAL_MS);
    return () => {
      window.clearInterval(intervalId);
    };
  }, [prefersReducedMotion, resetTick, stepToNext]);

  useEffect(() => {
    const onVisibilityChange = (): void => {
      if (document.hidden) {
        motionAngle.stop();
        motionAngle.set(snapNormalized(motionAngle.get()));
      } else {
        setResetTick((prev) => prev + 1);
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', onVisibilityChange);
      motionAngle.stop();
    };
  }, [motionAngle]);

  const rotateNext = useCallback(() => {
    stepToNext();
    setResetTick((prev) => prev + 1);
  }, [stepToNext]);

  const pause = useCallback(() => {
    pausedRef.current = true;
  }, []);

  const resume = useCallback(() => {
    pausedRef.current = false;
  }, []);

  return { angle, isRotating, rotateNext, pause, resume };
}

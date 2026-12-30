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

export function shortestAngleDelta(fromDeg: number, toDeg = 0): number {
  const raw = (((toDeg - fromDeg) % FULL_TURN_DEG) + FULL_TURN_DEG * 1.5) % FULL_TURN_DEG;
  const delta = raw - FULL_TURN_DEG / 2;
  return Math.abs(delta + FULL_TURN_DEG / 2) < 0.001 ? FULL_TURN_DEG / 2 : delta;
}

export interface HeroAutoRotate {
  angle: number;
  isRotating: boolean;
  rotateNext: () => void;
  pause: () => void;
  resume: () => void;
  rotateToDefault: () => Promise<boolean>;
  snapToDefault: () => void;
  cancel: () => void;
}

export function useHeroAutoRotate(autoEnabled = true): HeroAutoRotate {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const motionAngle = useMotionValue(0);
  const pausedRef = useRef(false);
  const resetTokenRef = useRef(0);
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
    if (prefersReducedMotion || !autoEnabled) return undefined;
    const intervalId = window.setInterval(() => {
      if (!pausedRef.current && !document.hidden) {
        stepToNext();
      }
    }, AUTO_ROTATE_INTERVAL_MS);
    return () => {
      window.clearInterval(intervalId);
    };
  }, [autoEnabled, prefersReducedMotion, resetTick, stepToNext]);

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
    if (!autoEnabled) return;
    stepToNext();
    setResetTick((prev) => prev + 1);
  }, [autoEnabled, stepToNext]);

  const pause = useCallback(() => {
    pausedRef.current = true;
  }, []);

  const resume = useCallback(() => {
    pausedRef.current = false;
  }, []);

  const cancel = useCallback(() => {
    resetTokenRef.current += 1;
    motionAngle.stop();
  }, [motionAngle]);

  const snapToDefault = useCallback(() => {
    resetTokenRef.current += 1;
    pausedRef.current = false;
    motionAngle.stop();
    motionAngle.set(0);
    setResetTick((prev) => prev + 1);
  }, [motionAngle]);

  const rotateToDefault = useCallback(async (): Promise<boolean> => {
    const token = ++resetTokenRef.current;
    pausedRef.current = true;
    motionAngle.stop();
    const current = motionAngle.get();
    const delta = shortestAngleDelta(current, 0);
    if (prefersReducedMotion || Math.abs(delta) <= 0.5) {
      motionAngle.set(0);
      return token === resetTokenRef.current;
    }
    const target = current + delta;
    const duration = Math.min(0.48, Math.max(0.28, (Math.abs(delta) / 180) * 0.48));
    await animate(motionAngle, target, {
      duration,
      ease: HERO_MOTION.smoothEase,
    });
    if (token !== resetTokenRef.current) return false;
    motionAngle.set(0);
    return true;
  }, [motionAngle, prefersReducedMotion]);

  return {
    angle,
    isRotating,
    rotateNext,
    pause,
    resume,
    rotateToDefault,
    snapToDefault,
    cancel,
  };
}

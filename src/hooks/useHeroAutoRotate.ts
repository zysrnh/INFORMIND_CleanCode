'use client';

import { animate, useMotionValue, useMotionValueEvent, useReducedMotion } from 'framer-motion';
import { useCallback, useEffect, useRef, useState } from 'react';
import { HERO_MOTION } from '@/constants/theme';

const ROTATE_STEP_DEG = 90;
const ROTATE_DURATION_SEC = 0.9;
const AUTO_ROTATE_INTERVAL_MS = 4200;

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
  const targetRef = useRef(0);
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
    targetRef.current += ROTATE_STEP_DEG;
    motionAngle.stop();
    if (prefersReducedMotion) {
      motionAngle.set(targetRef.current);
      return;
    }
    animate(motionAngle, targetRef.current, {
      duration: ROTATE_DURATION_SEC,
      ease: HERO_MOTION.smoothEase,
    });
  }, [motionAngle, prefersReducedMotion]);

  useEffect(() => {
    if (prefersReducedMotion) return undefined;
    const intervalId = window.setInterval(() => {
      if (!pausedRef.current) {
        stepToNext();
      }
    }, AUTO_ROTATE_INTERVAL_MS);
    return () => {
      window.clearInterval(intervalId);
    };
  }, [prefersReducedMotion, resetTick, stepToNext]);

  useEffect(() => {
    return () => {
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

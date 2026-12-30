import {
  animate,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  type MotionValue,
} from 'framer-motion';
import { useCallback, useEffect, useRef, useState, createContext, useContext } from 'react';
import { ORBIT } from '@/constants/orbit';
import { HERO_MOTION } from '@/constants/theme';
import { alignedTopAngle, clampElevation } from '@/engine/iso';
import { useRigZoom } from './useRigZoom';
import type { Point2D } from '@/types/iso';
import { useOrbitPointer } from './useOrbitPointer';

export function useOrbitState() {
  const rotation = useMotionValue(0);
  const elevation = useMotionValue(ORBIT.elevation);
  const targetRef = useRef({ angle: 0, elevation: ORBIT.elevation });
  const reduced = useReducedMotion();
  const rotateTo = useCallback(
    (axis: MotionValue<number>, degrees: number) => {
      axis.stop();
      if (reduced) axis.set(degrees);
      else if (axis.get() !== degrees)
        animate(axis, degrees, {
          duration: ORBIT.turnDuration,
          ease: HERO_MOTION.smoothEase,
        });
    },
    [reduced],
  );

  const turn = useCallback(
    (direction: -1 | 0 | 1, home = ORBIT.elevation) => {
      const next = Math.round(targetRef.current.angle / ORBIT.step) + direction;
      const reset = Math.round(rotation.get() / ORBIT.fullTurn) * ORBIT.fullTurn;
      targetRef.current.angle = direction === 0 ? reset : next * ORBIT.step;
      rotateTo(rotation, targetRef.current.angle);
      if (direction === 0) {
        targetRef.current.elevation = home;
        rotateTo(elevation, home);
      }
    },
    [rotation, elevation, rotateTo],
  );

  const tilt = useCallback(
    (direction: -1 | 1) => {
      targetRef.current.elevation = clampElevation(
        targetRef.current.elevation + direction * ORBIT.elevationStep,
      );
      rotateTo(elevation, targetRef.current.elevation);
    },
    [elevation, rotateTo],
  );

  const topView = useCallback(() => {
    // The projection starts on a diagonal. At 45° the motherboard labels read upright.
    const angle =
      Math.round((rotation.get() - ORBIT.step) / ORBIT.fullTurn) * ORBIT.fullTurn + ORBIT.step;
    targetRef.current = { angle, elevation: ORBIT.maxElevation };
    rotateTo(rotation, angle);
    rotateTo(elevation, ORBIT.maxElevation);
  }, [rotation, elevation, rotateTo]);

  const snapHome = useCallback(
    (home = ORBIT.elevation) => {
      rotation.stop();
      elevation.stop();
      rotation.set(0);
      elevation.set(home);
      targetRef.current = { angle: 0, elevation: home };
    },
    [elevation, rotation],
  );

  return { rotation, elevation, targetRef, turn, tilt, topView, snapHome };
}

export const OrbitContext = createContext<ReturnType<typeof useOrbitState> | null>(null);

function useAxis(axis: MotionValue<number>) {
  const [value, setValue] = useState(() => axis.get());
  const [moving, setMoving] = useState(false);
  useMotionValueEvent(axis, 'change', setValue);
  useMotionValueEvent(axis, 'animationStart', () => {
    setMoving(true);
  });
  useMotionValueEvent(axis, 'animationComplete', () => {
    setMoving(false);
  });
  useMotionValueEvent(axis, 'animationCancel', () => {
    setMoving(false);
  });
  return { value, moving };
}

export function useOrbit(isEnabled: boolean, allowTilt = true, origin?: Point2D) {
  const orbit = useContext(OrbitContext);
  if (!orbit) throw new Error('OrbitContext is required');
  const { rotation, elevation, turn, tilt } = orbit;
  const horizontal = useAxis(rotation);
  const vertical = useAxis(elevation);
  const zoom = useRigZoom(isEnabled && allowTilt, origin);
  const { isDragging, handlers } = useOrbitPointer(orbit, allowTilt, zoom);
  const home = origin && isEnabled ? ORBIT.previewElevation : ORBIT.elevation;

  useEffect(() => {
    if (isEnabled && origin) turn(0, home);
    return () => {
      rotation.stop();
      elevation.stop();
    };
  }, [isEnabled, origin, home, rotation, elevation, turn]);

  return {
    handlers: isEnabled ? handlers : {},
    angle: horizontal.value,
    elevation: vertical.value,
    zoom,
    turn: (direction: -1 | 0 | 1) => {
      turn(direction, home);
      if (!direction) zoom.change(0);
    },
    tilt,
    isTop:
      vertical.value === ORBIT.maxElevation &&
      horizontal.value === alignedTopAngle(horizontal.value),
    topView: orbit.topView,
    isRotating: isDragging || horizontal.moving || vertical.moving,
  };
}

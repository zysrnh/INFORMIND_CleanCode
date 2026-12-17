import { animate, useMotionValue, useMotionValueEvent, useReducedMotion } from 'framer-motion';
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type PointerEvent,
} from 'react';
import { ORBIT } from '@/constants/orbit';
import { HERO_MOTION } from '@/constants/theme';

interface DragStart {
  pointerId: number;
  x: number;
  angle: number;
  degreesPerPixel: number;
}

export function useOrbit(enabled: boolean) {
  const rotation = useMotionValue(0);
  const [angle, setAngle] = useState(0);
  const [isDragging, setDragging] = useState(false);
  const start = useRef<DragStart | null>(null);
  const moved = useRef(false);
  const prefersReducedMotion = useReducedMotion();
  useMotionValueEvent(rotation, 'change', setAngle);

  const turn = useCallback(
    (direction: -1 | 0 | 1) => {
      const current = rotation.get();
      const target =
        direction === 0
          ? Math.round(current / ORBIT.fullTurn) * ORBIT.fullTurn
          : current + ORBIT.step * direction;
      rotation.stop();
      if (prefersReducedMotion) rotation.set(target);
      else
        animate(rotation, target, { duration: ORBIT.turnDuration, ease: HERO_MOTION.smoothEase });
    },
    [rotation, prefersReducedMotion],
  );

  useEffect(() => {
    if (!enabled) {
      start.current = null;
      moved.current = false;
      turn(0);
    }
    return () => {
      rotation.stop();
    };
  }, [enabled, rotation, turn]);

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button !== 0) return;
    setDragging(false);
    moved.current = false;
    rotation.stop();
    const width = Math.min(event.currentTarget.clientWidth, window.innerWidth);
    start.current = {
      pointerId: event.pointerId,
      x: event.clientX,
      angle: rotation.get(),
      degreesPerPixel: ORBIT.fullTurn / width,
    };
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    const origin = start.current;
    if (origin?.pointerId !== event.pointerId) return;
    const distance = event.clientX - origin.x;
    if (!moved.current && Math.abs(distance) < ORBIT.dragThreshold) return;
    if (!moved.current) {
      moved.current = true;
      setDragging(true);
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    rotation.set(origin.angle + distance * origin.degreesPerPixel);
  }

  function finish(event: PointerEvent<HTMLDivElement>) {
    if (start.current?.pointerId !== event.pointerId) return;
    start.current = null;
    setDragging(false);
  }

  function onClickCapture(event: MouseEvent<HTMLDivElement>) {
    if (moved.current && event.detail > 0) event.stopPropagation();
    moved.current = false;
  }

  const handlers = enabled
    ? {
        onPointerDown,
        onPointerMove,
        onPointerUp: finish,
        onPointerCancel: finish,
        onLostPointerCapture: (event: PointerEvent<HTMLDivElement>) => {
          if (event.currentTarget === event.target) finish(event);
        },
        onPointerLeave: finish,
        onClickCapture,
      }
    : {};
  return { handlers, angle, turn, isDragging: enabled && isDragging };
}

import { animate, useMotionValue, useReducedMotion, type MotionValue } from 'framer-motion';
import { useCallback, useEffect, useMemo, useRef } from 'react';
import { ZOOM } from '@/constants/orbit';
import { HERO_MOTION } from '@/constants/theme';
import type { Point2D } from '@/types/iso';

export interface Pinch extends Point2D {
  distance: number;
}

const CENTER = { x: 0.5, y: 0.5 };

function bound(scale: number) {
  return Math.min(ZOOM.max, Math.max(ZOOM.min, scale));
}

// Keep the point under the cursor or between the fingers stationary while scaling.
function offset(value: number, anchor: number, delta: number, ratio: number, limit: number) {
  const next = anchor + (value - anchor) * ratio + delta;
  return Math.max(-limit, Math.min(limit, next));
}

export function useRigZoom(enabled: boolean, origin: Point2D = CENTER) {
  const ref = useRef<HTMLDivElement>(null);
  const targetRef = useRef(1);
  const attach = useCallback((node: HTMLDivElement | null) => {
    ref.current = node;
  }, []);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const scale = useMotionValue(1);
  const reduced = useReducedMotion();

  const zoom = useMemo(() => {
    function move(axis: MotionValue<number>, to: number, smooth: boolean) {
      axis.stop();
      if (!smooth || reduced) axis.set(to);
      else animate(axis, to, { duration: ZOOM.duration, ease: HERO_MOTION.smoothEase });
    }
    function update(next: number, from?: Point2D, to = from, smooth = false) {
      const node = ref.current;
      if (!node) return;
      const box = node.getBoundingClientRect();
      if (!box.width || !box.height) return;
      // The desktop stage already scales the model. Convert screen pixels back to local units.
      const unitX = node.clientWidth / box.width;
      const unitY = node.clientHeight / box.height;
      const target = bound(next);
      targetRef.current = target;
      const ratio = target / scale.get();
      const excess = Math.max(0, target - 1) / 2;
      const cx = box.left + box.width * origin.x;
      const cy = box.top + box.height * origin.y;
      const dx = (to?.x ?? cx) - (from?.x ?? cx);
      const dy = (to?.y ?? cy) - (from?.y ?? cy);
      move(
        x,
        offset(
          x.get(),
          ((from?.x ?? cx) - cx) * unitX,
          dx * unitX,
          ratio,
          excess * node.clientWidth,
        ),
        smooth,
      );
      move(
        y,
        offset(
          y.get(),
          ((from?.y ?? cy) - cy) * unitY,
          dy * unitY,
          ratio,
          excess * node.clientHeight,
        ),
        smooth,
      );
      move(scale, target, smooth);
    }
    function change(direction: -1 | 0 | 1) {
      update(direction ? targetRef.current + direction * ZOOM.step : 1, undefined, undefined, true);
    }
    function wheel(event: WheelEvent) {
      if (!event.deltaY || event.ctrlKey || event.metaKey || !(event.target instanceof Element))
        return;
      if (!event.target.closest('svg > g')) return;
      event.preventDefault();
      event.stopPropagation();
      const pixels =
        event.deltaMode === WheelEvent.DOM_DELTA_PIXEL
          ? event.deltaY
          : Math.sign(event.deltaY) * ZOOM.notch;
      const delta = Math.min(ZOOM.notch, Math.max(-ZOOM.notch, pixels));
      update(scale.get() * Math.exp(-delta * ZOOM.sensitivity), {
        x: event.clientX,
        y: event.clientY,
      });
    }
    function pinch(from: Pinch, to: Pinch) {
      update((scale.get() * to.distance) / from.distance, from, to);
    }
    function pan(from: Point2D, to: Point2D) {
      update(scale.get(), from, to);
    }
    return { change, wheel, pinch, pan, scale };
  }, [origin, reduced, scale, x, y]);

  useEffect(() => {
    const node = ref.current;
    if (!enabled) {
      zoom.change(0);
      return;
    }
    node?.addEventListener('wheel', zoom.wheel, { passive: false });
    return () => node?.removeEventListener('wheel', zoom.wheel);
  }, [enabled, zoom]);

  return {
    ...zoom,
    attach,
    style: { x, y, scale, originX: origin.x, originY: origin.y },
  };
}

export type RigZoom = ReturnType<typeof useRigZoom>;

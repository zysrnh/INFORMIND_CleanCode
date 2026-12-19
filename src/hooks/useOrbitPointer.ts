import { useEffect, useRef, useState, type MouseEvent, type PointerEvent } from 'react';
import { ORBIT } from '@/constants/orbit';
import { alignedTopAngle, clampElevation } from '@/engine/iso';
import type { Point2D } from '@/types/iso';
import type { RigZoom } from './useRigZoom';
import type { useOrbitState } from './useOrbit';

interface OrbitDrag {
  pointerId: number;
  x: number;
  y: number;
  panning: boolean;
  yawSpeed: number;
  tiltSpeed: number;
}

type RigPointer = PointerEvent<HTMLDivElement>;

function pinchCenter(points: Map<number, Point2D>) {
  const [a, b] = points.values();
  if (!a || !b) return null;
  return {
    x: (a.x + b.x) / 2,
    y: (a.y + b.y) / 2,
    distance: Math.max(1, Math.hypot(a.x - b.x, a.y - b.y)),
  };
}

function position(event: RigPointer) {
  return { x: event.clientX, y: event.clientY };
}

export function useOrbitPointer(
  { rotation, elevation, targetRef }: ReturnType<typeof useOrbitState>,
  allowTilt: boolean,
  zoom: RigZoom,
) {
  const fingers = useRef(new Map<number, Point2D>());
  const start = useRef<OrbitDrag | null>(null);
  const moved = useRef(false);
  const frame = useRef<number | null>(null);
  const [isDragging, setDragging] = useState(false);

  function cancelFrame() {
    if (frame.current !== null) cancelAnimationFrame(frame.current);
    frame.current = null;
  }
  useEffect(() => cancelFrame, []);

  function paint() {
    frame.current = null;
    rotation.set(targetRef.current.angle);
    elevation.set(targetRef.current.elevation);
  }

  function onPointerDown(event: RigPointer) {
    if (allowTilt && event.pointerType === 'touch') {
      const points = fingers.current;
      if (event.isPrimary) points.clear();
      points.set(event.pointerId, position(event));
      if (points.size > 1) {
        start.current = null;
        moved.current = true;
        setDragging(true);
        for (const id of points.keys()) event.currentTarget.setPointerCapture(id);
        return;
      }
    }
    const panning = allowTilt && zoom.scale.get() > 1 && (event.shiftKey || event.button === 1);
    if (!event.isPrimary || (event.button !== 0 && !panning)) return;
    if (panning) event.preventDefault();
    rotation.stop();
    elevation.stop();
    targetRef.current = { angle: rotation.get(), elevation: elevation.get() };
    moved.current = false;
    const { clientWidth, clientHeight } = event.currentTarget;
    const speed = ORBIT.fullTurn / Math.min(clientWidth, window.innerWidth);
    start.current = {
      pointerId: event.pointerId,
      panning,
      x: event.clientX,
      y: event.clientY,
      yawSpeed: Math.min(ORBIT.maxYawSpeed, Math.max(ORBIT.minYawSpeed, speed)),
      tiltSpeed: allowTilt ? ORBIT.verticalTravel / Math.max(220, clientHeight) : 0,
    };
  }

  function onPointerMove(event: RigPointer) {
    const points = fingers.current;
    if (points.has(event.pointerId)) {
      const before = pinchCenter(points);
      points.set(event.pointerId, position(event));
      const after = pinchCenter(points);
      if (before && after) {
        zoom.pinch(before, after);
        return;
      }
    }
    const origin = start.current;
    if (origin?.pointerId !== event.pointerId) return;
    const dx = event.clientX - origin.x;
    const dy = event.clientY - origin.y;
    if (!moved.current) {
      if (Math.hypot(dx, allowTilt ? dy : 0) < ORBIT.dragThreshold) return;
      if (!allowTilt && event.pointerType === 'touch' && Math.abs(dy) > Math.abs(dx)) {
        start.current = null;
        return;
      }
      moved.current = true;
      setDragging(true);
      event.currentTarget.setPointerCapture(event.pointerId);
    }

    if (origin.panning) {
      zoom.pan(origin, position(event));
      Object.assign(origin, position(event));
      return;
    }
    // Incremental deltas let the user reverse immediately at either tilt limit.
    origin.x = event.clientX;
    origin.y = event.clientY;
    targetRef.current.angle += dx * origin.yawSpeed;
    targetRef.current.elevation = clampElevation(
      targetRef.current.elevation - dy * origin.tiltSpeed,
    );
    if (frame.current === null) frame.current = requestAnimationFrame(paint);
  }

  function handleEnd(event: RigPointer) {
    if (event.type === 'lostpointercapture' && event.target !== event.currentTarget) return;
    if (fingers.current.delete(event.pointerId) && !start.current) {
      if (!fingers.current.size) setDragging(false);
      return;
    }
    if (start.current?.pointerId !== event.pointerId) return;
    const { panning } = start.current;
    start.current = null;
    setDragging(false);
    if (!moved.current) return;
    cancelFrame();
    const target = targetRef.current;
    if (!panning && allowTilt && target.elevation >= ORBIT.maxElevation - ORBIT.topSnapTolerance) {
      target.elevation = ORBIT.maxElevation;
      const aligned = alignedTopAngle(target.angle);
      if (Math.abs(aligned - target.angle) <= ORBIT.topSnapTolerance) target.angle = aligned;
    }
    paint();
  }

  function onClickCapture(event: MouseEvent<HTMLDivElement>) {
    if (moved.current && event.detail > 0) event.stopPropagation();
    moved.current = false;
  }

  const handlers = {
    onPointerDown,
    onPointerMove,
    onPointerUp: handleEnd,
    onPointerCancel: handleEnd,
    onLostPointerCapture: handleEnd,
    onPointerLeave: handleEnd,
    onClickCapture,
  };
  return { isDragging, handlers };
}

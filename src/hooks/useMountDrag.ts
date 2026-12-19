import { useEffect, useRef, useState, type MouseEvent, type PointerEvent } from 'react';
import { DRAG_THRESHOLD_PX } from '@/constants/animation';
import { missingParent } from '@/engine/assembly';
import type { MountId, Point2D } from '@/types/iso';
import { useWorkbench } from './useWorkbench';

type ButtonPointer = PointerEvent<HTMLButtonElement>;
interface DragStart extends Point2D {
  pointerId: number;
}

function hitsMount(event: ButtonPointer, id: MountId) {
  const target = document.elementFromPoint(event.clientX, event.clientY);
  return target?.closest('[data-mount]')?.getAttribute('data-mount') === id;
}

function useDragPosition(id: MountId) {
  const { setDragging } = useWorkbench();
  const originRef = useRef<DragStart | null>(null);
  const hasMovedRef = useRef(false);
  const [position, setPosition] = useState<Point2D | null>(null);

  useEffect(
    () => () => {
      if (originRef.current && hasMovedRef.current) setDragging(null);
    },
    [setDragging],
  );

  function handlePointerMove(event: ButtonPointer) {
    const start = originRef.current;
    if (start?.pointerId !== event.pointerId) return;
    const { clientX: x, clientY: y } = event;
    if (!hasMovedRef.current && Math.hypot(x - start.x, y - start.y) < DRAG_THRESHOLD_PX) return;
    if (!hasMovedRef.current) setDragging(id);
    hasMovedRef.current = true;
    setPosition({ x, y });
  }

  function handleCancel(event: ButtonPointer) {
    if (originRef.current?.pointerId !== event.pointerId) return;
    originRef.current = null;
    if (!hasMovedRef.current) return;
    setDragging(null);
    setPosition(null);
  }
  return { originRef, hasMovedRef, position, handlePointerMove, handleCancel };
}

export function useMountDrag(id: MountId) {
  const { installed, closed, power, act, isAssembling } = useWorkbench();
  const { originRef, hasMovedRef, position, handlePointerMove, handleCancel } = useDragPosition(id);
  const canDrag = !installed.includes(id) && !closed && !power && !isAssembling;

  function handlePointerDown(event: ButtonPointer) {
    if (!event.isPrimary || event.button !== 0) return;
    hasMovedRef.current = false;
    if (!canDrag) return;
    originRef.current = { pointerId: event.pointerId, x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
  }
  function handlePointerUp(event: ButtonPointer) {
    if (originRef.current?.pointerId !== event.pointerId) return;
    handleCancel(event);
    if (!hasMovedRef.current || !canDrag) return;
    act(missingParent(id, installed) || hitsMount(event, id) ? id : { type: 'miss', id });
  }
  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    // Pointer capture fires a click after release, even outside the inventory.
    if (event.detail === 0 || !hasMovedRef.current) act(id);
  }
  const handlers = {
    onPointerDown: handlePointerDown,
    onPointerMove: handlePointerMove,
    onPointerUp: handlePointerUp,
    onPointerCancel: handleCancel,
    onLostPointerCapture: handleCancel,
    onClick: handleClick,
  };
  return { handlers, canDrag, position };
}

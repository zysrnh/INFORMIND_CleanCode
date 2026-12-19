import { useEffect } from 'react';

const SWIPE_DISTANCE = 52;
const EDGE_TOLERANCE = 2;

export function getScrollRegion(target: Element) {
  const panel = target.closest<HTMLElement>('.rig-controls > div, .preview-info');
  if (panel && panel.scrollHeight > panel.clientHeight + EDGE_TOLERANCE) return panel;
  const controls = target.closest<HTMLElement>('.mobile-assembly .rig-controls');
  if (controls && controls.clientHeight) return controls;
  return target.closest<HTMLElement>('.landing-section');
}

function getSwipeOrigin(event: TouchEvent) {
  const touch = event.touches[0];
  if (!touch || event.touches.length !== 1 || !(event.target instanceof Element)) return null;
  const section = getScrollRegion(event.target);
  if (!section || event.target.closest('[data-mount-drag], .mobile-assembly .mobile-rig-view'))
    return null;
  const { scrollTop, scrollHeight, clientHeight } = section;
  return {
    x: touch.clientX,
    y: touch.clientY,
    atStart: scrollTop <= EDGE_TOLERANCE,
    atEnd: scrollTop + clientHeight >= scrollHeight - EDGE_TOLERANCE,
  };
}

// Change slides only when a new vertical swipe starts at a scroll boundary.
export function useMobileSection(isDesktop: boolean, stepSlide: (direction: 1 | -1) => void) {
  useEffect(() => {
    if (isDesktop) return;
    let origin: ReturnType<typeof getSwipeOrigin> = null;
    function start(event: TouchEvent) {
      origin = getSwipeOrigin(event);
    }
    function cancel() {
      origin = null;
    }
    function end(event: TouchEvent) {
      const from = origin;
      cancel();
      const touch = event.changedTouches[0];
      if (!from || !touch || event.touches.length) return;
      const distance = from.y - touch.clientY;
      if (
        Math.abs(distance) < SWIPE_DISTANCE ||
        Math.abs(distance) <= Math.abs(touch.clientX - from.x)
      )
        return;
      if (distance > 0 && from.atEnd) stepSlide(1);
      if (distance < 0 && from.atStart) stepSlide(-1);
    }
    window.addEventListener('touchstart', start, { passive: true });
    window.addEventListener('touchend', end, { passive: true });
    window.addEventListener('touchcancel', cancel);
    return () => {
      window.removeEventListener('touchstart', start);
      window.removeEventListener('touchend', end);
      window.removeEventListener('touchcancel', cancel);
    };
  }, [isDesktop, stepSlide]);
}

import { useReducedMotion } from 'framer-motion';
import { useLayoutEffect, useMemo, useRef } from 'react';
import { PART_MOTION as MOTION } from '@/constants/animation';
import { physicalParts, type PhysicalPart } from '@/engine/wiring';
import { CABLE_ROUTES } from '@/constants/cabling';
import { useWorkbench } from './useWorkbench';

function animatePart(element: Element, id: PhysicalPart, index: number, leaving: boolean) {
  const lift = id in CABLE_ROUTES ? MOTION.cableLift : MOTION.lift;
  const raised = { opacity: 0, transform: 'translateY(-' + String(lift) + 'px)' };
  const seated = { opacity: 1, transform: 'translateY(0px)' };
  return element.animate(leaving ? [seated, raised] : [raised, seated], {
    duration: leaving ? MOTION.exitMs : MOTION.enterMs,
    delay: index * MOTION.staggerMs,
    easing: leaving ? MOTION.exitEase : MOTION.enterEase,
    fill: leaving ? 'forwards' : 'backwards',
  });
}

// Animate actual assembly changes, never a camera movement or SVG layer reorder.
export function useInstallMotion(isRotating: boolean) {
  const reduced = useReducedMotion();
  const { installed: parts, connected, leaving } = useWorkbench();
  const installed = useMemo(
    () => physicalParts({ installed: parts, connected }),
    [parts, connected],
  );
  const previous = useRef(installed);
  const previousRemoval = useRef(leaving);
  const scene = useRef<SVGSVGElement>(null);
  const animations = useRef(new Map<Element, Animation>());

  useLayoutEffect(() => {
    const root = scene.current;
    const active = animations.current;
    const added = installed.filter((id) => !previous.current.includes(id));
    const hasNewRemoval = leaving !== previousRemoval.current;
    previousRemoval.current = leaving;
    previous.current = installed;
    if (!root) return;
    for (const [element, motion] of active) {
      if (isRotating || reduced || !root.contains(element) || motion.playState === 'finished') {
        motion.cancel();
        active.delete(element);
      }
    }
    if (isRotating || reduced) return;
    const removing = leaving.length > 0;
    if (removing && !hasNewRemoval) return;
    const ids = removing ? leaving : added;
    ids.forEach((id, index) => {
      root.querySelectorAll('[data-install="' + id + '"]').forEach((element) => {
        active.get(element)?.cancel();
        active.set(element, animatePart(element, id, index, removing));
      });
    });
  }, [installed, leaving, isRotating, reduced]);

  return scene;
}

import { useReducedMotion } from 'framer-motion';
import { useLayoutEffect, useMemo, useRef } from 'react';
import { PART_MOTION as MOTION } from '@/constants/animation';
import { EXPLODED_OFFSETS } from '@/constants/assembly';
import { CABLE_ROUTES } from '@/constants/cabling';
import { physicalParts, type PhysicalPart } from '@/engine/wiring';
import type { Point2D } from '@/types/iso';
import { useWorkbench } from './useWorkbench';

type Projector = (x: number, y: number, z: number) => Point2D;

const WALL_PARTS = new Set<PhysicalPart>(['fans', 'rearfan', 'topfans']);

function getSlideOffset(id: PhysicalPart, project: Projector): Point2D {
  if (id in CABLE_ROUTES) {
    return { x: 0, y: -MOTION.cableLift };
  }
  if (WALL_PARTS.has(id) && id in EXPLODED_OFFSETS) {
    const cfg = EXPLODED_OFFSETS[id as keyof typeof EXPLODED_OFFSETS];
    const origin = project(0, 0, 0);
    const shifted = project(cfg.dx, cfg.dy, cfg.dz);
    const dx = shifted.x - origin.x;
    const dy = shifted.y - origin.y;
    const len = Math.hypot(dx, dy);
    if (len > 0.001) {
      return {
        x: (dx / len) * MOTION.wallSlide,
        y: (dy / len) * MOTION.wallSlide,
      };
    }
  }
  return { x: 0, y: -MOTION.lift };
}

function animatePart(
  element: Element,
  id: PhysicalPart,
  index: number,
  leaving: boolean,
  project: Projector,
) {
  const offset = getSlideOffset(id, project);
  const raised = {
    opacity: 0,
    transform: `translate3d(${offset.x.toFixed(1)}px, ${offset.y.toFixed(1)}px, 0px)`,
  };
  const seated = { opacity: 1, transform: 'translate3d(0px, 0px, 0px)' };
  return element.animate(leaving ? [seated, raised] : [raised, seated], {
    duration: leaving ? MOTION.exitMs : MOTION.enterMs,
    delay: index * MOTION.staggerMs,
    easing: leaving ? MOTION.exitEase : MOTION.enterEase,
    fill: leaving ? 'forwards' : 'backwards',
  });
}

// Animate actual assembly changes, never a camera movement or SVG layer reorder.
export function useInstallMotion(isRotating: boolean, project: Projector) {
  const reduced = useReducedMotion();
  const { installed: parts, connected, leaving } = useWorkbench();
  const installed = useMemo(
    () => physicalParts({ installed: parts, connected }),
    [parts, connected],
  );
  const previous = useRef(installed);
  const previousRemoval = useRef(leaving);
  const projectRef = useRef(project);
  const scene = useRef<SVGSVGElement>(null);
  const animations = useRef(new Map<Element, Animation>());

  useLayoutEffect(() => {
    projectRef.current = project;
  });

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
        active.set(element, animatePart(element, id, index, removing, projectRef.current));
      });
    });
  }, [installed, leaving, isRotating, reduced]);

  return scene;
}

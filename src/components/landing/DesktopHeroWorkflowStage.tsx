'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useLayoutEffect, useMemo, useRef, useState, type RefObject } from 'react';
import { HeroScene } from '@/components/hero/HeroScene';
import { EXPLODED_OFFSETS, getStep, type ExplodedPartId } from '@/constants/assembly';
import { ORBIT } from '@/constants/orbit';
import { HERO_MOTION } from '@/constants/theme';
import {
  DEFAULT_PROJECTION,
  EXPLODED_BOUNDS,
  PLATFORM_CENTER,
  computeExplodedFit,
  createProjection,
} from '@/engine/iso';
import { useExploreExplode } from '@/hooks/useExploreExplode';
import { useHeroAutoRotate } from '@/hooks/useHeroAutoRotate';
import { useHeroWorkflowTransition, type HeroStagePhase } from '@/hooks/useHeroWorkflowTransition';
import { useOrbit } from '@/hooks/useOrbit';
import { usePreview } from '@/hooks/usePreview';
import { ExplodePartCard } from './ExplodePartCard';

const SVG_W = 885;
const SVG_H = 495;
const ASM_CENTER_DX_RATIO = (PLATFORM_CENTER.x - 105) / SVG_W - 0.5;
const ASM_CENTER_DY_RATIO = (PLATFORM_CENTER.y - ORBIT.centerOffsetY - 55) / SVG_H - 0.5;
const VIEWBOX_CENTER_X = 105 + SVG_W / 2;
const VIEWBOX_CENTER_Y = 55 + SVG_H / 2;
const DEFAULT_NAVBAR_TOP_PX = 84;
const EXPLODE_SETTLE_MS = 1150;

const RIG_ORIGIN = { x: 0.5 + ASM_CENTER_DX_RATIO, y: 0.5 + ASM_CENTER_DY_RATIO };

interface BoxSize {
  width: number;
  height: number;
}

interface SlotMetrics {
  cx: number;
  cy: number;
  width: number;
  height: number;
}

interface StageGeometry {
  scale: number;
  baseSvgW: number;
  baseSvgH: number;
  berandaX: number;
  berandaY: number;
  berandaScale: number;
  alurX: number;
  alurY: number;
  previewX: number;
  previewY: number;
  previewScale: number;
  exploreExplodedX: number;
  exploreExplodedY: number;
  exploreExplodedScale: number;
  heightRatio: number;
}

interface DesktopHeroWorkflowStageProps {
  mode: 'beranda' | 'alur';
  isExploreExploded?: boolean;
  stageHostRef: RefObject<HTMLDivElement | null>;
  heroSlotRef: RefObject<HTMLDivElement | null>;
  mainRef: RefObject<HTMLElement | null>;
  prefersReducedMotion: boolean;
  onPhaseChange?: (phase: HeroStagePhase) => void;
}

function computeStageGeometry(
  stageSize: BoxSize,
  mainTopPx: number,
  slotMetrics: SlotMetrics | null,
): StageGeometry {
  const { width, height } = stageSize;
  const mainHeight = Math.max(240, height - mainTopPx);
  const mainOffsetY = mainTopPx / 2;

  const scale = Math.min(
    ORBIT.maxScale,
    (width - 2 * Math.min(222, width * 0.19)) / ORBIT.fitWidth,
    mainHeight / ORBIT.fitHeight,
  );
  const baseSvgW = SVG_W * scale;
  const baseSvgH = SVG_H * scale;
  const alurX = (VIEWBOX_CENTER_X - PLATFORM_CENTER.x) * scale;
  const alurBaseY = (VIEWBOX_CENTER_Y - PLATFORM_CENTER.y + ORBIT.centerOffsetY) * scale;
  const alurY = alurBaseY + mainOffsetY;

  const fallbackFit = computeExplodedFit(width, height);
  const fallbackScale = Math.min(fallbackFit.scale, (width * 0.46) / EXPLODED_BOUNDS.width);
  const heroSvgScale = slotMetrics
    ? Math.min(
        slotMetrics.width / EXPLODED_BOUNDS.width,
        slotMetrics.height / EXPLODED_BOUNDS.height,
      )
    : fallbackScale;
  const slotCx = slotMetrics ? slotMetrics.cx : width / 2;
  const slotCy = slotMetrics ? slotMetrics.cy : height / 2;
  const berandaScale = heroSvgScale / scale;
  const berandaX = slotCx - width / 2 + (VIEWBOX_CENTER_X - EXPLODED_BOUNDS.centerX) * heroSvgScale;
  const berandaY =
    slotCy - height / 2 + (VIEWBOX_CENTER_Y - EXPLODED_BOUNDS.centerY) * heroSvgScale;

  // Center the rig cleanly in exploration preview when side panels are hidden.
  const previewWidth = Math.min(width - 48, ORBIT.fitWidth * scale * ORBIT.previewScale);
  const previewScale = previewWidth / (ORBIT.fitWidth * scale);
  const previewX = alurX * previewScale;
  const previewY = alurBaseY * previewScale + mainOffsetY;
  const heightRatio = Math.max(1, (previewScale * scale * ORBIT.fitHeight) / mainHeight);

  // Fit the 4-level exploded view comfortably inside the exploration stage.
  const exploreFitScale = Math.min(
    (width - 64) / EXPLODED_BOUNDS.width,
    (mainHeight - 40) / EXPLODED_BOUNDS.height,
  );
  const exploreExplodedScale = exploreFitScale / scale;
  const exploreExplodedX = (VIEWBOX_CENTER_X - EXPLODED_BOUNDS.centerX) * exploreFitScale;
  const exploreExplodedY =
    (VIEWBOX_CENTER_Y - EXPLODED_BOUNDS.centerY) * exploreFitScale + mainOffsetY;

  return {
    scale,
    baseSvgW,
    baseSvgH,
    berandaX,
    berandaY,
    berandaScale,
    alurX,
    alurY,
    previewX,
    previewY,
    previewScale,
    exploreExplodedX,
    exploreExplodedY,
    exploreExplodedScale,
    heightRatio,
  };
}

function computePartFocusPose(
  partId: ExplodedPartId,
  angle: number,
  elevation: number,
  geo: StageGeometry,
  stageWidth: number,
  mainTopPx: number,
) {
  const { project, basis } = createProjection(angle, elevation);
  const cfg = EXPLODED_OFFSETS[partId];
  const origin = project(0, 0, 0);
  const shifted = project(cfg.dx, cfg.dy, cfg.dz);
  const { x, y, z } = getStep(partId).slotCenter;
  const start = project(x, y, z);
  const px = start.x + (shifted.x - origin.x);
  const py = start.y + (shifted.y - origin.y);

  const projectedHeight =
    ORBIT.chassisWidth * Math.SQRT2 * basis.y + ORBIT.chassisHeight * basis.height;
  const orbScale = Math.min(1, (ORBIT.fitHeight - 12) / projectedHeight);
  const lift = (ORBIT.centerOffsetY * basis.height) / DEFAULT_PROJECTION.basis.height;

  const svgX = PLATFORM_CENTER.x + (px - PLATFORM_CENTER.x) * orbScale;
  const svgY = PLATFORM_CENTER.y - ORBIT.centerOffsetY + (py + lift - PLATFORM_CENTER.y) * orbScale;

  const focusScale = Math.min(geo.exploreExplodedScale * 1.85, 1.9);
  const renderScale = focusScale * geo.scale;
  const leftOffset = -Math.min(145, stageWidth * 0.11);

  return {
    x: leftOffset + (VIEWBOX_CENTER_X - svgX) * renderScale,
    y: (VIEWBOX_CENTER_Y - svgY) * renderScale + mainTopPx / 2,
    scale: focusScale,
  };
}

export function DesktopHeroWorkflowStage({
  mode,
  isExploreExploded = false,
  stageHostRef,
  heroSlotRef,
  mainRef,
  prefersReducedMotion,
  onPhaseChange,
}: DesktopHeroWorkflowStageProps) {
  const [stageSize, setStageSize] = useState<BoxSize>({ width: 1476, height: 879 });
  const [mainTopPx, setMainTopPx] = useState(DEFAULT_NAVBAR_TOP_PX);
  const [slotMetrics, setSlotMetrics] = useState<SlotMetrics | null>(null);
  const rigRootRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const host = stageHostRef.current;
    if (!host) return undefined;

    const measure = (): void => {
      const hostRect = host.getBoundingClientRect();
      if (hostRect.width <= 0 || hostRect.height <= 0) return;
      setStageSize({ width: hostRect.width, height: hostRect.height });

      const mainEl = mainRef.current;
      if (mainEl) {
        const mainRect = mainEl.getBoundingClientRect();
        if (mainRect.height > 0) {
          setMainTopPx(Math.max(0, mainRect.top - hostRect.top));
        }
      }

      const slotEl = heroSlotRef.current;
      if (slotEl) {
        const slotRect = (slotEl.firstElementChild ?? slotEl).getBoundingClientRect();
        if (slotRect.width > 0 && slotRect.height > 0) {
          setSlotMetrics({
            cx: slotRect.left - hostRect.left + slotRect.width / 2,
            cy: slotRect.top - hostRect.top + slotRect.height / 2,
            width: slotRect.width,
            height: slotRect.height,
          });
        }
      }
    };

    measure();
    const rafId = window.requestAnimationFrame(measure);
    const observer = new ResizeObserver(measure);
    observer.observe(host);
    if (heroSlotRef.current) {
      observer.observe(heroSlotRef.current);
      if (heroSlotRef.current.firstElementChild) {
        observer.observe(heroSlotRef.current.firstElementChild);
      }
    }
    if (mainRef.current) observer.observe(mainRef.current);
    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [heroSlotRef, mainRef, mode, stageHostRef]);

  const geo = useMemo(
    () => computeStageGeometry(stageSize, mainTopPx, slotMetrics),
    [mainTopPx, slotMetrics, stageSize],
  );

  const { preview, selection, inspect } = usePreview();
  const [phaseForOrbit, setPhaseForOrbit] = useState<HeroStagePhase>(mode);
  const isOrbitInteractive = phaseForOrbit === 'alur';
  const isHeroIdle = phaseForOrbit === 'beranda';

  const heroRotate = useHeroAutoRotate(isHeroIdle);
  const orbit = useOrbit(isOrbitInteractive, true, RIG_ORIGIN);
  const { attach } = orbit.zoom;

  const explore = useExploreExplode({
    enabled: isExploreExploded,
    isAlurSettled: isOrbitInteractive,
    prefersReducedMotion,
    rigRootRef,
  });

  const focusedPart: ExplodedPartId | null =
    isOrbitInteractive &&
    explore.phase === 'exploded' &&
    selection.pinned &&
    selection.hovered &&
    selection.hovered in EXPLODED_OFFSETS
      ? (selection.hovered as ExplodedPartId)
      : null;

  useEffect(() => {
    if (!focusedPart) return undefined;
    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') inspect(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [focusedPart, inspect]);

  const berandaPose = useMemo(
    () => ({ x: geo.berandaX, y: geo.berandaY, scale: geo.berandaScale }),
    [geo.berandaScale, geo.berandaX, geo.berandaY],
  );
  const alurPose = useMemo(() => {
    if (focusedPart) {
      return computePartFocusPose(
        focusedPart,
        orbit.angle,
        orbit.elevation,
        geo,
        stageSize.width,
        mainTopPx,
      );
    }
    if (explore.useExplodedPose) {
      return {
        x: geo.exploreExplodedX,
        y: geo.exploreExplodedY,
        scale: geo.exploreExplodedScale,
      };
    }
    return preview
      ? { x: geo.previewX, y: geo.previewY, scale: geo.previewScale }
      : { x: geo.alurX, y: geo.alurY, scale: 1 };
  }, [
    explore.useExplodedPose,
    focusedPart,
    geo,
    mainTopPx,
    orbit.angle,
    orbit.elevation,
    preview,
    stageSize.width,
  ]);

  const targetHomeElev = preview ? ORBIT.previewElevation : ORBIT.elevation;
  const targetPreviewScale = preview ? geo.heightRatio : 1;

  const handlePhase = (nextPhase: HeroStagePhase): void => {
    setPhaseForOrbit(nextPhase);
    onPhaseChange?.(nextPhase);
  };

  const transition = useHeroWorkflowTransition({
    mode,
    berandaPose,
    alurPose,
    targetHomeElev,
    targetPreviewScale,
    prefersReducedMotion,
    rigRootRef,
    heroRotate,
    orbit,
    onPhaseChange: handlePhase,
  });

  const [enteredCycle, setEnteredCycle] = useState(-1);
  useEffect(() => {
    if (transition.phase !== 'beranda') return undefined;
    const cycle = transition.berandaCycle;
    const timer = window.setTimeout(() => {
      setEnteredCycle(cycle);
    }, EXPLODE_SETTLE_MS);
    return () => {
      window.clearTimeout(timer);
    };
  }, [transition.berandaCycle, transition.phase]);

  const hasEntered = enteredCycle === transition.berandaCycle;
  const stageClosing = transition.isClosing || explore.isClosing;
  const sceneExploded = transition.isExploded || explore.isExploded;
  const sceneSkipEntrance =
    transition.phase === 'alur' ? explore.hasEntered || explore.isClosing : hasEntered;

  return (
    <motion.div
      aria-hidden={false}
      exit={{ opacity: 0, transition: { duration: 0.24, ease: HERO_MOTION.smoothEase } }}
      data-stage-closing={stageClosing ? 'true' : undefined}
      className="pointer-events-none absolute inset-0 z-[15] overflow-hidden"
    >
      <div
        className={
          transition.phase === 'alur'
            ? 'rig-window pointer-events-auto absolute inset-x-0 bottom-0 touch-none cursor-grab active:cursor-grabbing'
            : 'absolute inset-0'
        }
        style={transition.phase === 'alur' ? { top: mainTopPx } : undefined}
        data-preview={transition.phase === 'alur' && preview}
        {...(isOrbitInteractive ? orbit.handlers : {})}
      >
        <motion.div
          ref={(node) => {
            rigRootRef.current = node;
            attach(node);
          }}
          style={{
            x: transition.rigX,
            y: transition.rigY,
            scale: transition.rigScale,
            position: 'absolute',
            left: '50%',
            top: '50%',
            width: geo.baseSvgW,
            height: geo.baseSvgH,
            marginLeft: -geo.baseSvgW / 2,
            marginTop:
              transition.phase === 'alur' ? -geo.baseSvgH / 2 - mainTopPx / 2 : -geo.baseSvgH / 2,
          }}
          onClick={() => {
            if (transition.phase === 'beranda') {
              setEnteredCycle(transition.berandaCycle);
              heroRotate.rotateNext();
            }
          }}
          onPointerEnter={() => {
            if (transition.phase === 'beranda') heroRotate.pause();
          }}
          onPointerLeave={() => {
            if (transition.phase === 'beranda') heroRotate.resume();
          }}
          title={transition.phase === 'beranda' ? 'Klik untuk memutar sisi PC' : undefined}
          className={
            isOrbitInteractive
              ? 'pointer-events-auto'
              : transition.phase === 'beranda'
                ? 'pointer-events-auto cursor-pointer'
                : 'pointer-events-none'
          }
        >
          <motion.div className="h-full w-full" style={orbit.zoom.style}>
            <HeroScene
              previewScale={
                transition.phase === 'alur' && explore.useExplodedPose
                  ? 1
                  : transition.activePreviewScale
              }
              isOrbitView
              isExploded={sceneExploded}
              isClosing={stageClosing}
              focusedPart={focusedPart}
              skipExplodeEntrance={sceneSkipEntrance}
              angle={transition.activeAngle}
              elevation={transition.activeElevation}
              isRotating={
                transition.phase === 'alur'
                  ? orbit.isRotating
                  : transition.phase === 'beranda'
                    ? heroRotate.isRotating
                    : false
              }
              className="h-full w-full"
            />
          </motion.div>
        </motion.div>
      </div>

      <AnimatePresence>
        {focusedPart && (
          <ExplodePartCard
            partId={focusedPart}
            prefersReducedMotion={prefersReducedMotion}
            onClose={() => {
              inspect(null);
            }}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}

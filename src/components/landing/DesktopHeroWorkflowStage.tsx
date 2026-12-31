'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useLayoutEffect, useMemo, useRef, useState, type RefObject } from 'react';
import { HeroScene } from '@/components/hero/HeroScene';
import { EXPLODED_OFFSETS, type ExplodedPartId } from '@/constants/assembly';
import { ORBIT } from '@/constants/orbit';
import { HERO_MOTION } from '@/constants/theme';
import { EXPLODED_BOUNDS, PLATFORM_CENTER, computeExplodedFit } from '@/engine/iso';
import { useExploreExplode } from '@/hooks/useExploreExplode';
import { useHeroAutoRotate } from '@/hooks/useHeroAutoRotate';
import {
  useHeroWorkflowTransition,
  type HeroStagePhase,
  type RigStageMode,
} from '@/hooks/useHeroWorkflowTransition';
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
  aboutX: number;
  aboutY: number;
  aboutScale: number;
  aboutExplodedX: number;
  aboutExplodedY: number;
  aboutExplodedScale: number;
  heightRatio: number;
}

interface DesktopHeroWorkflowStageProps {
  mode: RigStageMode;
  isExploreExploded?: boolean;
  aboutExploded?: boolean;
  aboutFocusParts?: readonly ExplodedPartId[];
  stageHostRef: RefObject<HTMLDivElement | null>;
  heroSlotRef: RefObject<HTMLDivElement | null>;
  aboutSlotRef: RefObject<HTMLDivElement | null>;
  mainRef: RefObject<HTMLElement | null>;
  prefersReducedMotion: boolean;
  onPhaseChange?: (phase: HeroStagePhase) => void;
}

function computeStageGeometry(
  stageSize: BoxSize,
  mainTopPx: number,
  slotMetrics: SlotMetrics | null,
  aboutSlotMetrics: SlotMetrics | null,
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

  // Fit the 4-level exploded view comfortably on the left, leaving room for right info text.
  const rightInfoGutter = Math.min(310, width * 0.24);
  const exploreFitScale = Math.min(
    (width - rightInfoGutter - 48) / EXPLODED_BOUNDS.width,
    (mainHeight - 40) / EXPLODED_BOUNDS.height,
  );
  const exploreExplodedScale = exploreFitScale / scale;
  const exploreExplodedX =
    -rightInfoGutter / 2 + (VIEWBOX_CENTER_X - EXPLODED_BOUNDS.centerX) * exploreFitScale;
  const exploreExplodedY =
    (VIEWBOX_CENTER_Y - EXPLODED_BOUNDS.centerY) * exploreFitScale + mainOffsetY;

  // Fit the assembled or exploded rig cleanly inside the right-hand .about-rig showcase slot.
  const aboutSvgScale = aboutSlotMetrics
    ? Math.min(
        (aboutSlotMetrics.width * 0.9) / ORBIT.fitWidth,
        (aboutSlotMetrics.height * 0.9) / ORBIT.fitHeight,
      )
    : scale * 0.64;
  const aboutScale = aboutSvgScale / scale;
  const aboutCx = aboutSlotMetrics ? aboutSlotMetrics.cx : width * 0.67;
  const aboutCy = aboutSlotMetrics ? aboutSlotMetrics.cy : height * 0.36;
  const aboutX = aboutCx - width / 2 + (VIEWBOX_CENTER_X - PLATFORM_CENTER.x) * aboutSvgScale;
  const aboutY =
    aboutCy -
    height / 2 +
    (VIEWBOX_CENTER_Y - PLATFORM_CENTER.y + ORBIT.centerOffsetY) * aboutSvgScale;

  const aboutExplodedSvgScale = aboutSlotMetrics
    ? Math.min(
        (aboutSlotMetrics.width * 1.06) / EXPLODED_BOUNDS.width,
        (aboutSlotMetrics.height * 1.06) / EXPLODED_BOUNDS.height,
      )
    : scale * 0.58;
  const aboutExplodedScale = aboutExplodedSvgScale / scale;
  const aboutExplodedX =
    aboutCx - width / 2 + (VIEWBOX_CENTER_X - EXPLODED_BOUNDS.centerX) * aboutExplodedSvgScale;
  const aboutExplodedY =
    aboutCy - height / 2 + (VIEWBOX_CENTER_Y - EXPLODED_BOUNDS.centerY) * aboutExplodedSvgScale;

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
    aboutX,
    aboutY,
    aboutScale,
    aboutExplodedX,
    aboutExplodedY,
    aboutExplodedScale,
    heightRatio,
  };
}

export function DesktopHeroWorkflowStage({
  mode,
  isExploreExploded = false,
  aboutExploded = true,
  aboutFocusParts,
  stageHostRef,
  heroSlotRef,
  aboutSlotRef,
  mainRef,
  prefersReducedMotion,
  onPhaseChange,
}: DesktopHeroWorkflowStageProps) {
  const [stageSize, setStageSize] = useState<BoxSize>({ width: 1476, height: 879 });
  const [mainTopPx, setMainTopPx] = useState(DEFAULT_NAVBAR_TOP_PX);
  const [slotMetrics, setSlotMetrics] = useState<SlotMetrics | null>(null);
  const [aboutSlotMetrics, setAboutSlotMetrics] = useState<SlotMetrics | null>(null);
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

      const aboutEl = aboutSlotRef.current;
      if (aboutEl) {
        const aboutRect = aboutEl.getBoundingClientRect();
        if (aboutRect.width > 0 && aboutRect.height > 0) {
          setAboutSlotMetrics({
            cx: aboutRect.left - hostRect.left + aboutRect.width / 2,
            cy: aboutRect.top - hostRect.top + aboutRect.height / 2,
            width: aboutRect.width,
            height: aboutRect.height,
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
    if (aboutSlotRef.current) observer.observe(aboutSlotRef.current);
    if (mainRef.current) observer.observe(mainRef.current);
    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [aboutSlotRef, heroSlotRef, mainRef, mode, stageHostRef]);

  const geo = useMemo(
    () => computeStageGeometry(stageSize, mainTopPx, slotMetrics, aboutSlotMetrics),
    [aboutSlotMetrics, mainTopPx, slotMetrics, stageSize],
  );

  const { preview, selection, inspect } = usePreview();
  const [phaseForOrbit, setPhaseForOrbit] = useState<HeroStagePhase>(mode);
  const isOrbitInteractive = phaseForOrbit === 'alur';
  const isHeroIdle = phaseForOrbit === 'beranda';

  const heroRotate = useHeroAutoRotate(isHeroIdle);
  const orbit = useOrbit(isOrbitInteractive, true, RIG_ORIGIN);
  const { attach } = orbit.zoom;

  const isAlurActive = mode === 'alur' && isOrbitInteractive;
  const isAboutActive = mode === 'about' && phaseForOrbit === 'about';
  const [aboutEnteredFromExploded, setAboutEnteredFromExploded] = useState(true);

  const explore = useExploreExplode({
    enabled: isExploreExploded,
    isAlurSettled: isAlurActive,
    prefersReducedMotion,
    rigRootRef,
  });

  const aboutExplode = useExploreExplode({
    enabled: aboutExploded,
    isAlurSettled: isAboutActive,
    snapOnSettle: true,
    skipEntranceOnSnap: aboutEnteredFromExploded,
    prefersReducedMotion,
    rigRootRef,
  });

  const focusedPart: ExplodedPartId | null =
    isOrbitInteractive &&
    explore.phase === 'exploded' &&
    selection.hovered &&
    selection.hovered in EXPLODED_OFFSETS
      ? (selection.hovered as ExplodedPartId)
      : null;

  useEffect(() => {
    if (!focusedPart || !selection.pinned) return undefined;
    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') inspect(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [focusedPart, inspect, selection.pinned]);

  const berandaPose = useMemo(
    () => ({ x: geo.berandaX, y: geo.berandaY, scale: geo.berandaScale }),
    [geo.berandaScale, geo.berandaX, geo.berandaY],
  );
  const useAboutExplodedPose = isAboutActive ? aboutExplode.useExplodedPose : aboutExploded;
  const aboutPose = useMemo(
    () =>
      useAboutExplodedPose
        ? { x: geo.aboutExplodedX, y: geo.aboutExplodedY, scale: geo.aboutExplodedScale }
        : { x: geo.aboutX, y: geo.aboutY, scale: geo.aboutScale },
    [
      geo.aboutExplodedScale,
      geo.aboutExplodedX,
      geo.aboutExplodedY,
      geo.aboutScale,
      geo.aboutX,
      geo.aboutY,
      useAboutExplodedPose,
    ],
  );
  const alurPose = useMemo(() => {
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
    geo.alurX,
    geo.alurY,
    geo.exploreExplodedScale,
    geo.exploreExplodedX,
    geo.exploreExplodedY,
    geo.previewScale,
    geo.previewX,
    geo.previewY,
    preview,
  ]);

  const targetHomeElev = preview ? ORBIT.previewElevation : ORBIT.elevation;
  const targetPreviewScale = preview ? geo.heightRatio : 1;

  const handlePhase = (nextPhase: HeroStagePhase): void => {
    setPhaseForOrbit(nextPhase);
    onPhaseChange?.(nextPhase);
  };

  const transition = useHeroWorkflowTransition({
    mode,
    isExploreExploded: explore.rawPhase === 'exploded',
    aboutWantsExploded: aboutExploded,
    isAboutExploded: aboutExplode.rawPhase === 'exploded',
    berandaPose,
    alurPose,
    aboutPose,
    targetHomeElev,
    targetPreviewScale,
    prefersReducedMotion,
    rigRootRef,
    heroRotate,
    orbit,
    onPhaseChange: handlePhase,
    onAboutArrivedExploded: setAboutEnteredFromExploded,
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

  const hasEntered =
    enteredCycle === transition.berandaCycle || transition.settledCycle === transition.berandaCycle;
  const isLeavingExplodedAlur =
    mode !== 'alur' && transition.phase === 'alur' && explore.rawPhase === 'exploded';
  const isLeavingExplodedAbout =
    mode !== 'about' && transition.phase === 'about' && aboutExplode.rawPhase === 'exploded';
  const isEnteringExplodedAbout =
    mode === 'about' &&
    transition.phase === 'about' &&
    aboutExploded &&
    transition.aboutArrivedExploded &&
    aboutExplode.rawPhase === 'assembled';
  const stageClosing = transition.isClosing || explore.isClosing || aboutExplode.isClosing;
  const sceneExploded =
    transition.isExploded ||
    explore.isExploded ||
    aboutExplode.isExploded ||
    isLeavingExplodedAlur ||
    isLeavingExplodedAbout ||
    isEnteringExplodedAbout;
  const sceneSkipEntrance =
    transition.phase === 'alur'
      ? explore.hasEntered || explore.isClosing || isLeavingExplodedAlur
      : transition.phase === 'about'
        ? aboutExplode.hasEntered ||
          aboutExplode.isClosing ||
          isLeavingExplodedAbout ||
          isEnteringExplodedAbout
        : transition.keepExplodedOnReturn || hasEntered;

  const isShowcaseMode =
    transition.phase === 'about' ||
    (mode === 'about' && (transition.phase === 'closing' || transition.phase === 'returning'));
  const activeFocusedParts: readonly ExplodedPartId[] | undefined =
    transition.phase === 'about'
      ? aboutExplode.isClosing || aboutExplode.phase === 'unplugging'
        ? undefined
        : aboutFocusParts
      : focusedPart
        ? [focusedPart]
        : undefined;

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
              isShowcase={isShowcaseMode}
              focusedParts={activeFocusedParts}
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
        {isOrbitInteractive && explore.phase === 'exploded' && (
          <ExplodePartCard
            partId={focusedPart}
            isPinned={selection.pinned}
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

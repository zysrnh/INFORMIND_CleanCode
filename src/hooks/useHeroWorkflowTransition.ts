'use client';

import { animate, useMotionValue, useMotionValueEvent, type MotionValue } from 'framer-motion';
import {
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type RefObject,
} from 'react';
import { ORBIT } from '@/constants/orbit';
import { HERO_MOTION } from '@/constants/theme';
import { shortestAngleDelta, type HeroAutoRotate } from './useHeroAutoRotate';
import { OrbitContext, type useOrbit } from './useOrbit';

export type HeroStagePhase = 'beranda' | 'rotating' | 'closing' | 'alur' | 'returning';

export interface RigStagePose {
  x: number;
  y: number;
  scale: number;
}

const CLOSE_PARTS_DURATION_MS = 540;
const GUIDE_FADE_DURATION_MS = 200;
const ACCESSORY_FADE_DELAY_MS = 320;
const ACCESSORY_FADE_DURATION_MS = 300;
const ZOOM_OVERLAP_DELAY_SEC = 0.29;
const ZOOM_GLIDE_DURATION_SEC = 0.56;
const RETURN_PROJ_DURATION_SEC = 0.24;
const RETURN_GLIDE_DURATION_SEC = 0.42;
const PART_CLOSE_EASE = 'cubic-bezier(0.32, 0, 0.2, 1)';

interface TransitionConfig {
  mode: 'beranda' | 'alur';
  isExploreExploded: boolean;
  berandaPose: RigStagePose;
  alurPose: RigStagePose;
  targetHomeElev: number;
  targetPreviewScale: number;
  prefersReducedMotion: boolean;
  rigRootRef: RefObject<HTMLDivElement | null>;
  heroRotate: HeroAutoRotate;
  orbit: ReturnType<typeof useOrbit>;
  onPhaseChange?: (phase: HeroStagePhase) => void;
}

export interface HeroWorkflowTransitionState {
  phase: HeroStagePhase;
  berandaCycle: number;
  settledCycle: number;
  isExploded: boolean;
  isClosing: boolean;
  keepExplodedOnReturn: boolean;
  activeAngle: number;
  activeElevation: number;
  activePreviewScale: number;
  fromBeranda: boolean;
  rigX: MotionValue<number>;
  rigY: MotionValue<number>;
  rigScale: MotionValue<number>;
}

function stopMotionGroup(values: readonly MotionValue<number>[]): void {
  values.forEach((mv) => {
    mv.stop();
  });
}

export function useHeroWorkflowTransition({
  mode,
  isExploreExploded,
  berandaPose,
  alurPose,
  targetHomeElev,
  targetPreviewScale,
  prefersReducedMotion,
  rigRootRef,
  heroRotate,
  orbit,
  onPhaseChange,
}: TransitionConfig): HeroWorkflowTransitionState {
  const orbitCtx = useContext(OrbitContext);
  const [phase, setPhase] = useState<HeroStagePhase>(mode);
  const [fromBeranda, setFromBeranda] = useState(false);
  const [berandaCycle, setBerandaCycle] = useState(0);
  const [settledCycle, setSettledCycle] = useState(-1);
  const [stayExplodedOnReturn, setStayExplodedOnReturn] = useState(false);

  const initialPose = mode === 'beranda' ? berandaPose : alurPose;
  const rigX = useMotionValue(initialPose.x);
  const rigY = useMotionValue(initialPose.y);
  const rigScale = useMotionValue(initialPose.scale);
  const elevMv = useMotionValue<number>(mode === 'beranda' ? ORBIT.elevation : targetHomeElev);
  const previewScaleMv = useMotionValue<number>(mode === 'beranda' ? 1 : targetPreviewScale);
  const returnAngleMv = useMotionValue(0);

  const [elevValue, setElevValue] = useState<number>(elevMv.get());
  const [previewScaleValue, setPreviewScaleValue] = useState<number>(previewScaleMv.get());
  const [returnAngleValue, setReturnAngleValue] = useState(0);

  useMotionValueEvent(elevMv, 'change', setElevValue);
  useMotionValueEvent(previewScaleMv, 'change', setPreviewScaleValue);
  useMotionValueEvent(returnAngleMv, 'change', setReturnAngleValue);

  const tokenRef = useRef(0);
  const prevModeRef = useRef(mode);
  const isReturnGlidingRef = useRef(false);
  const waapiRef = useRef<Animation[]>([]);
  const latestRef = useRef({
    berandaPose,
    alurPose,
    targetHomeElev,
    targetPreviewScale,
    orbit,
    phase,
    berandaCycle,
    isExploreExploded,
  });

  useLayoutEffect(() => {
    latestRef.current = {
      berandaPose,
      alurPose,
      targetHomeElev,
      targetPreviewScale,
      orbit,
      phase,
      berandaCycle,
      isExploreExploded,
    };
  });

  const cancelWaapi = useCallback(() => {
    waapiRef.current.forEach((anim) => {
      anim.cancel();
    });
    waapiRef.current = [];
  }, []);

  useEffect(() => {
    onPhaseChange?.(phase);
  }, [onPhaseChange, phase]);

  // Keep idle pose synchronized when container resizes or preview panel toggles.
  useLayoutEffect(() => {
    if (phase === 'beranda' || phase === 'rotating') {
      if (isReturnGlidingRef.current) return;
      rigX.set(berandaPose.x);
      rigY.set(berandaPose.y);
      rigScale.set(berandaPose.scale);
      return;
    }
    if (phase === 'alur') {
      if (prefersReducedMotion) {
        rigX.set(alurPose.x);
        rigY.set(alurPose.y);
        rigScale.set(alurPose.scale);
        return;
      }
      const controls = [
        animate(rigX, alurPose.x, { duration: 0.42, ease: HERO_MOTION.smoothEase }),
        animate(rigY, alurPose.y, { duration: 0.42, ease: HERO_MOTION.smoothEase }),
        animate(rigScale, alurPose.scale, { duration: 0.42, ease: HERO_MOTION.smoothEase }),
      ];
      return () => {
        controls.forEach((c) => {
          c.stop();
        });
      };
    }
    return undefined;
  }, [
    alurPose.scale,
    alurPose.x,
    alurPose.y,
    berandaPose.scale,
    berandaPose.x,
    berandaPose.y,
    phase,
    prefersReducedMotion,
    rigScale,
    rigX,
    rigY,
  ]);

  const syncOrbitHome = useCallback(
    (homeElev: number) => {
      orbitCtx?.snapHome(homeElev);
    },
    [orbitCtx],
  );

  // Run WAAPI component closing + overlapping Framer Motion zoom/glide as ONE timeline.
  useLayoutEffect(() => {
    if (phase !== 'closing') return undefined;
    const token = tokenRef.current;
    const root = rigRootRef.current;
    if (!root) return undefined;

    cancelWaapi();
    const {
      alurPose: targetPose,
      targetHomeElev: homeElev,
      targetPreviewScale: previewTarget,
    } = latestRef.current;

    const moving = Array.from(
      root.querySelectorAll<SVGElement>('.exploded-enter, .exploded-float, .exploded-lift'),
    );
    const guides = Array.from(
      root.querySelectorAll<SVGElement>(
        '.exploded-line, .exploded-dot, .exploded-label, .exploded-part > g > ellipse',
      ),
    );
    const accessories = Array.from(
      root.querySelectorAll<SVGElement>('[data-workflow-accessories]'),
    );

    // Batch-read all current transforms/opacities before starting GPU animations.
    const startTransforms = moving.map((el) => getComputedStyle(el).transform);
    const startOpacities = guides.map((el) => getComputedStyle(el).opacity);

    const waapiList: Animation[] = [];
    moving.forEach((el, index) => {
      waapiList.push(
        el.animate(
          [
            { transform: startTransforms[index] ?? 'none' },
            { transform: 'translate3d(0px, 0px, 0px)' },
          ],
          { duration: CLOSE_PARTS_DURATION_MS, easing: PART_CLOSE_EASE, fill: 'forwards' },
        ),
      );
    });
    guides.forEach((el, index) => {
      waapiList.push(
        el.animate([{ opacity: startOpacities[index] ?? '1' }, { opacity: 0 }], {
          duration: GUIDE_FADE_DURATION_MS,
          easing: 'ease-out',
          fill: 'forwards',
        }),
      );
    });
    accessories.forEach((el) => {
      waapiList.push(
        el.animate([{ opacity: 0 }, { opacity: 1 }], {
          delay: ACCESSORY_FADE_DELAY_MS,
          duration: ACCESSORY_FADE_DURATION_MS,
          easing: 'ease-out',
          fill: 'forwards',
        }),
      );
    });
    waapiRef.current = waapiList;

    const zoomTransition = {
      delay: ZOOM_OVERLAP_DELAY_SEC,
      duration: ZOOM_GLIDE_DURATION_SEC,
      ease: HERO_MOTION.smoothEase,
    };
    const motionControls = [
      animate(rigX, targetPose.x, zoomTransition),
      animate(rigY, targetPose.y, zoomTransition),
      animate(rigScale, targetPose.scale, zoomTransition),
      animate(elevMv, homeElev, zoomTransition),
      animate(previewScaleMv, previewTarget, zoomTransition),
    ];

    void Promise.all([
      ...waapiList.map((a) => a.finished.catch(() => undefined)),
      ...motionControls.map((c) => c.finished),
    ]).then(() => {
      if (tokenRef.current !== token) return;
      syncOrbitHome(homeElev);
      setPhase('alur');
    });

    return () => {
      motionControls.forEach((c) => {
        c.stop();
      });
    };
  }, [cancelWaapi, elevMv, phase, previewScaleMv, rigRootRef, rigScale, rigX, rigY, syncOrbitHome]);

  // Orchestrate mode switches ('beranda' <-> 'alur') with instant cancellation safety.
  useEffect(() => {
    const prevMode = prevModeRef.current;
    prevModeRef.current = mode;
    if (prevMode === mode) return undefined;

    const token = ++tokenRef.current;
    isReturnGlidingRef.current = false;
    cancelWaapi();
    heroRotate.cancel();
    stopMotionGroup([rigX, rigY, rigScale, elevMv, previewScaleMv, returnAngleMv]);

    if (mode === 'alur') {
      const runToAlur = async (): Promise<void> => {
        setStayExplodedOnReturn(false);
        const {
          berandaPose: heroPose,
          alurPose: workflowPose,
          targetHomeElev: homeElev,
          targetPreviewScale: previewTarget,
          phase: startPhase,
        } = latestRef.current;

        if (prefersReducedMotion) {
          heroRotate.snapToDefault();
          syncOrbitHome(homeElev);
          rigX.set(workflowPose.x);
          rigY.set(workflowPose.y);
          rigScale.set(workflowPose.scale);
          elevMv.set(homeElev);
          previewScaleMv.set(previewTarget);
          setFromBeranda(false);
          setPhase('alur');
          return;
        }

        setFromBeranda(true);
        if (startPhase === 'beranda' || startPhase === 'rotating') {
          rigX.set(heroPose.x);
          rigY.set(heroPose.y);
          rigScale.set(heroPose.scale);
          elevMv.set(ORBIT.elevation);
          previewScaleMv.set(1);
        }

        const needsRotate =
          (startPhase === 'beranda' || startPhase === 'rotating') &&
          Math.abs(shortestAngleDelta(heroRotate.angle, 0)) > 0.5;
        if (needsRotate) {
          setPhase('rotating');
          const rotated = await heroRotate.rotateToDefault();
          if (!rotated || tokenRef.current !== token) return;
        } else {
          heroRotate.snapToDefault();
        }

        if (tokenRef.current !== token) return;
        setPhase('closing');
      };

      void Promise.resolve().then(runToAlur);
      return undefined;
    }

    const runToBeranda = async (): Promise<void> => {
      const {
        berandaPose: heroPose,
        orbit: currentOrbit,
        phase: prevPhase,
        isExploreExploded: wasExploded,
      } = latestRef.current;
      setFromBeranda(false);
      setStayExplodedOnReturn(wasExploded);

      if (prefersReducedMotion) {
        currentOrbit.zoom.change(0);
        heroRotate.snapToDefault();
        rigX.set(heroPose.x);
        rigY.set(heroPose.y);
        rigScale.set(heroPose.scale);
        elevMv.set(ORBIT.elevation);
        previewScaleMv.set(1);
        if (!wasExploded) setBerandaCycle((prev) => prev + 1);
        setPhase('beranda');
        return;
      }

      const currentAngle = prevPhase === 'alur' ? currentOrbit.angle : heroRotate.angle;
      const currentElev = prevPhase === 'alur' ? currentOrbit.elevation : elevMv.get();
      const startPreviewScale = wasExploded
        ? 1
        : prevPhase === 'alur'
          ? latestRef.current.targetPreviewScale
          : previewScaleMv.get();
      const delta = shortestAngleDelta(currentAngle, 0);

      returnAngleMv.set(currentAngle);
      elevMv.set(currentElev);
      previewScaleMv.set(startPreviewScale);
      currentOrbit.zoom.change(0);
      setPhase('returning');

      if (!wasExploded) {
        const root = rigRootRef.current;
        if (root) {
          root.querySelectorAll<SVGElement>('[data-workflow-accessories]').forEach((el) => {
            waapiRef.current.push(
              el.animate(
                [
                  { opacity: 1, transform: 'translate3d(0px, 0px, 0px)' },
                  { opacity: 0, transform: 'translate3d(0px, -10px, 0px)' },
                ],
                {
                  duration: 160,
                  easing: 'ease-out',
                  fill: 'forwards',
                },
              ),
            );
          });
        }
      }

      const projTransition = {
        duration: RETURN_PROJ_DURATION_SEC,
        ease: HERO_MOTION.smoothEase,
      };
      const glideTransition = {
        duration: RETURN_GLIDE_DURATION_SEC,
        ease: HERO_MOTION.smoothEase,
      };

      const projControls = [
        animate(elevMv, ORBIT.elevation, projTransition),
        animate(previewScaleMv, 1, projTransition),
      ];
      if (Math.abs(delta) > 0.5) {
        projControls.push(animate(returnAngleMv, currentAngle + delta, projTransition));
      } else {
        returnAngleMv.set(0);
      }

      isReturnGlidingRef.current = true;
      const glideControls = [
        animate(rigX, heroPose.x, glideTransition),
        animate(rigY, heroPose.y, glideTransition),
        animate(rigScale, heroPose.scale, glideTransition),
      ];

      await Promise.all(projControls.map((c) => c.finished));
      if (tokenRef.current !== token) return;
      heroRotate.snapToDefault();
      if (wasExploded) {
        setSettledCycle(latestRef.current.berandaCycle);
      } else {
        setBerandaCycle((prev) => prev + 1);
      }
      setStayExplodedOnReturn(false);
      setPhase('beranda');

      await Promise.all(glideControls.map((c) => c.finished));
      if (tokenRef.current === token) {
        isReturnGlidingRef.current = false;
      }
    };

    void Promise.resolve().then(runToBeranda);
    return undefined;
  }, [
    cancelWaapi,
    elevMv,
    heroRotate,
    mode,
    prefersReducedMotion,
    previewScaleMv,
    returnAngleMv,
    rigRootRef,
    rigScale,
    rigX,
    rigY,
    syncOrbitHome,
  ]);

  useEffect(() => {
    return () => {
      cancelWaapi();
    };
  }, [cancelWaapi]);

  const keepExplodedOnReturn = phase === 'returning' && stayExplodedOnReturn;
  const isExploded =
    phase === 'beranda' || phase === 'rotating' || phase === 'closing' || keepExplodedOnReturn;
  const isClosing = phase === 'closing';
  const activeAngle =
    phase === 'alur' ? orbit.angle : phase === 'returning' ? returnAngleValue : heroRotate.angle;
  const activeElevation =
    phase === 'alur'
      ? orbit.elevation
      : phase === 'beranda' || phase === 'rotating'
        ? ORBIT.elevation
        : elevValue;
  const activePreviewScale =
    phase === 'alur'
      ? targetPreviewScale
      : phase === 'beranda' || phase === 'rotating'
        ? 1
        : previewScaleValue;

  return {
    phase,
    berandaCycle,
    settledCycle,
    isExploded,
    isClosing,
    keepExplodedOnReturn,
    activeAngle,
    activeElevation,
    activePreviewScale,
    fromBeranda,
    rigX,
    rigY,
    rigScale,
  };
}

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

export type RigStageMode = 'beranda' | 'alur' | 'about';
export type HeroStagePhase = 'beranda' | 'rotating' | 'closing' | 'alur' | 'about' | 'returning';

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
const CROSS_GLIDE_DURATION_SEC = 0.48;
const RETURN_PROJ_DURATION_SEC = 0.24;
const RETURN_GLIDE_DURATION_SEC = 0.42;
const PART_CLOSE_EASE = 'cubic-bezier(0.32, 0, 0.2, 1)';

interface TransitionConfig {
  mode: RigStageMode;
  isExploreExploded: boolean;
  aboutWantsExploded: boolean;
  isAboutExploded: boolean;
  berandaPose: RigStagePose;
  alurPose: RigStagePose;
  aboutPose: RigStagePose;
  targetHomeElev: number;
  targetPreviewScale: number;
  prefersReducedMotion: boolean;
  rigRootRef: RefObject<HTMLDivElement | null>;
  heroRotate: HeroAutoRotate;
  orbit: ReturnType<typeof useOrbit>;
  onPhaseChange?: (phase: HeroStagePhase) => void;
  onAboutArrivedExploded?: (arrivedExploded: boolean) => void;
}

export interface HeroWorkflowTransitionState {
  phase: HeroStagePhase;
  berandaCycle: number;
  settledCycle: number;
  isExploded: boolean;
  isClosing: boolean;
  keepExplodedOnReturn: boolean;
  aboutArrivedExploded: boolean;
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
  aboutWantsExploded,
  isAboutExploded,
  berandaPose,
  alurPose,
  aboutPose,
  targetHomeElev,
  targetPreviewScale,
  prefersReducedMotion,
  rigRootRef,
  heroRotate,
  orbit,
  onPhaseChange,
  onAboutArrivedExploded,
}: TransitionConfig): HeroWorkflowTransitionState {
  const orbitCtx = useContext(OrbitContext);
  const [phase, setPhase] = useState<HeroStagePhase>(mode);
  const [fromBeranda, setFromBeranda] = useState(false);
  const [berandaCycle, setBerandaCycle] = useState(0);
  const [settledCycle, setSettledCycle] = useState(-1);
  const [stayExplodedOnReturn, setStayExplodedOnReturn] = useState(false);
  const [aboutArrivedExploded, setAboutArrivedExploded] = useState(false);

  const initialPose = mode === 'beranda' ? berandaPose : mode === 'about' ? aboutPose : alurPose;
  const rigX = useMotionValue(initialPose.x);
  const rigY = useMotionValue(initialPose.y);
  const rigScale = useMotionValue(initialPose.scale);
  const elevMv = useMotionValue<number>(mode === 'alur' ? targetHomeElev : ORBIT.elevation);
  const previewScaleMv = useMotionValue<number>(mode === 'alur' ? targetPreviewScale : 1);
  const returnAngleMv = useMotionValue(0);

  const [elevValue, setElevValue] = useState<number>(elevMv.get());
  const [previewScaleValue, setPreviewScaleValue] = useState<number>(previewScaleMv.get());
  const [returnAngleValue, setReturnAngleValue] = useState(0);

  useMotionValueEvent(elevMv, 'change', setElevValue);
  useMotionValueEvent(previewScaleMv, 'change', setPreviewScaleValue);
  useMotionValueEvent(returnAngleMv, 'change', setReturnAngleValue);

  const tokenRef = useRef(0);
  const prevModeRef = useRef(mode);
  const closingTargetRef = useRef<'alur' | 'about'>(mode === 'about' ? 'about' : 'alur');
  const isReturnGlidingRef = useRef(false);
  const waapiRef = useRef<Animation[]>([]);
  const latestRef = useRef({
    berandaPose,
    alurPose,
    aboutPose,
    targetHomeElev,
    targetPreviewScale,
    orbit,
    phase,
    berandaCycle,
    isExploreExploded,
    aboutWantsExploded,
    isAboutExploded,
  });

  useLayoutEffect(() => {
    latestRef.current = {
      berandaPose,
      alurPose,
      aboutPose,
      targetHomeElev,
      targetPreviewScale,
      orbit,
      phase,
      berandaCycle,
      isExploreExploded,
      aboutWantsExploded,
      isAboutExploded,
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
      if (isReturnGlidingRef.current) return undefined;
      rigX.set(berandaPose.x);
      rigY.set(berandaPose.y);
      rigScale.set(berandaPose.scale);
      return undefined;
    }
    if (phase === 'about') {
      if (prefersReducedMotion) {
        rigX.set(aboutPose.x);
        rigY.set(aboutPose.y);
        rigScale.set(aboutPose.scale);
        return undefined;
      }
      const controls = [
        animate(rigX, aboutPose.x, { duration: 0.42, ease: HERO_MOTION.smoothEase }),
        animate(rigY, aboutPose.y, { duration: 0.42, ease: HERO_MOTION.smoothEase }),
        animate(rigScale, aboutPose.scale, { duration: 0.42, ease: HERO_MOTION.smoothEase }),
      ];
      return () => {
        controls.forEach((c) => {
          c.stop();
        });
      };
    }
    if (phase === 'alur') {
      if (prefersReducedMotion) {
        rigX.set(alurPose.x);
        rigY.set(alurPose.y);
        rigScale.set(alurPose.scale);
        return undefined;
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
    aboutPose.scale,
    aboutPose.x,
    aboutPose.y,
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
    const targetMode = closingTargetRef.current;
    const {
      alurPose: workflowPose,
      aboutPose: showcasePose,
      targetHomeElev: homeElev,
      targetPreviewScale: previewTarget,
    } = latestRef.current;
    const targetPose = targetMode === 'about' ? showcasePose : workflowPose;
    const targetElev = targetMode === 'about' ? ORBIT.elevation : homeElev;
    const targetScale = targetMode === 'about' ? 1 : previewTarget;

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
      animate(elevMv, targetElev, zoomTransition),
      animate(previewScaleMv, targetScale, zoomTransition),
    ];

    void Promise.all([
      ...waapiList.map((a) => a.finished.catch(() => undefined)),
      ...motionControls.map((c) => c.finished),
    ]).then(() => {
      if (tokenRef.current !== token) return;
      if (targetMode === 'alur') {
        syncOrbitHome(homeElev);
      }
      setPhase(targetMode);
    });

    return () => {
      motionControls.forEach((c) => {
        c.stop();
      });
    };
  }, [cancelWaapi, elevMv, phase, previewScaleMv, rigRootRef, rigScale, rigX, rigY, syncOrbitHome]);

  // Orchestrate mode switches ('beranda' <-> 'alur' <-> 'about') with instant cancellation safety.
  useEffect(() => {
    const prevMode = prevModeRef.current;
    prevModeRef.current = mode;
    if (prevMode === mode) return undefined;

    const token = ++tokenRef.current;
    isReturnGlidingRef.current = false;
    cancelWaapi();
    heroRotate.cancel();
    stopMotionGroup([rigX, rigY, rigScale, elevMv, previewScaleMv, returnAngleMv]);

    if (mode === 'alur' || mode === 'about') {
      const targetMode = mode;
      const runToTarget = async (): Promise<void> => {
        setStayExplodedOnReturn(false);
        const {
          berandaPose: heroPose,
          alurPose: workflowPose,
          aboutPose: showcasePose,
          targetHomeElev: homeElev,
          targetPreviewScale: previewTarget,
          orbit: currentOrbit,
          phase: startPhase,
          isExploreExploded: wasExploreExploded,
          aboutWantsExploded: wantAboutExploded,
          isAboutExploded: wasAboutExploded,
        } = latestRef.current;
        const targetPose = targetMode === 'about' ? showcasePose : workflowPose;
        const targetElev = targetMode === 'about' ? ORBIT.elevation : homeElev;
        const targetScale = targetMode === 'about' ? 1 : previewTarget;
        const targetWantsExploded = targetMode === 'about' && wantAboutExploded;
        const startIsExploded =
          startPhase === 'beranda' ||
          startPhase === 'rotating' ||
          (startPhase === 'alur' && wasExploreExploded) ||
          (startPhase === 'about' && wasAboutExploded);

        if (prefersReducedMotion) {
          currentOrbit.zoom.change(0);
          heroRotate.snapToDefault();
          if (targetMode === 'alur') syncOrbitHome(homeElev);
          rigX.set(targetPose.x);
          rigY.set(targetPose.y);
          rigScale.set(targetPose.scale);
          elevMv.set(targetElev);
          previewScaleMv.set(targetScale);
          setFromBeranda(false);
          setAboutArrivedExploded(targetWantsExploded && startIsExploded);
          onAboutArrivedExploded?.(targetWantsExploded && startIsExploded);
          setPhase(targetMode);
          return;
        }

        // Case 1: Target wants exploded (Tentang tabs 1-3) -> glide smoothly into .about-rig.
        if (targetWantsExploded) {
          setFromBeranda(startPhase === 'beranda' || startPhase === 'rotating');
          if (startPhase === 'beranda' || startPhase === 'rotating') {
            rigX.set(heroPose.x);
            rigY.set(heroPose.y);
            rigScale.set(heroPose.scale);
            elevMv.set(ORBIT.elevation);
            previewScaleMv.set(1);

            if (Math.abs(shortestAngleDelta(heroRotate.angle, 0)) > 0.5) {
              setPhase('rotating');
              const rotated = await heroRotate.rotateToDefault();
              if (!rotated || tokenRef.current !== token) return;
            } else {
              heroRotate.snapToDefault();
            }
            if (tokenRef.current !== token) return;
          }

          const currentAngle = startPhase === 'alur' ? currentOrbit.angle : 0;
          const currentElev = startPhase === 'alur' ? currentOrbit.elevation : ORBIT.elevation;
          const currentPreviewScale =
            startPhase === 'alur' && !wasExploreExploded ? previewTarget : 1;
          const delta = shortestAngleDelta(currentAngle, 0);

          setStayExplodedOnReturn(startIsExploded);
          setAboutArrivedExploded(startIsExploded);
          onAboutArrivedExploded?.(startIsExploded);
          returnAngleMv.set(currentAngle);
          elevMv.set(currentElev);
          previewScaleMv.set(currentPreviewScale);
          currentOrbit.zoom.change(0);
          setPhase('returning');

          if (!startIsExploded) {
            const root = rigRootRef.current;
            if (root) {
              root.querySelectorAll<SVGElement>('[data-workflow-accessories]').forEach((el) => {
                waapiRef.current.push(
                  el.animate(
                    [
                      { opacity: 1, transform: 'translate3d(0px, 0px, 0px)' },
                      { opacity: 0, transform: 'translate3d(0px, -10px, 0px)' },
                    ],
                    { duration: 160, easing: 'ease-out', fill: 'forwards' },
                  ),
                );
              });
            }
          }

          const glideTransition = {
            duration: CROSS_GLIDE_DURATION_SEC,
            ease: HERO_MOTION.smoothEase,
          };
          const controls = [
            animate(rigX, targetPose.x, glideTransition),
            animate(rigY, targetPose.y, glideTransition),
            animate(rigScale, targetPose.scale, glideTransition),
            animate(elevMv, ORBIT.elevation, glideTransition),
            animate(previewScaleMv, 1, glideTransition),
          ];
          if (Math.abs(delta) > 0.5) {
            controls.push(animate(returnAngleMv, currentAngle + delta, glideTransition));
          } else {
            returnAngleMv.set(0);
          }

          await Promise.all(controls.map((c) => c.finished));
          if (tokenRef.current !== token) return;
          heroRotate.snapToDefault();
          setStayExplodedOnReturn(false);
          setPhase('about');
          return;
        }

        // Case 2: Both start and target are assembled -> direct cross-glide without closing/exploding.
        if (!startIsExploded) {
          setFromBeranda(false);
          setAboutArrivedExploded(false);
          onAboutArrivedExploded?.(false);
          const currentAngle = startPhase === 'alur' ? currentOrbit.angle : 0;
          const currentElev = startPhase === 'alur' ? currentOrbit.elevation : ORBIT.elevation;
          const currentPreviewScale = startPhase === 'alur' ? previewTarget : 1;
          const delta = shortestAngleDelta(currentAngle, 0);

          returnAngleMv.set(currentAngle);
          elevMv.set(currentElev);
          previewScaleMv.set(currentPreviewScale);
          currentOrbit.zoom.change(0);
          setPhase('returning');

          const crossTransition = {
            duration: CROSS_GLIDE_DURATION_SEC,
            ease: HERO_MOTION.smoothEase,
          };
          const controls = [
            animate(rigX, targetPose.x, crossTransition),
            animate(rigY, targetPose.y, crossTransition),
            animate(rigScale, targetPose.scale, crossTransition),
            animate(elevMv, targetElev, crossTransition),
            animate(previewScaleMv, targetScale, crossTransition),
          ];
          if (Math.abs(delta) > 0.5) {
            controls.push(animate(returnAngleMv, currentAngle + delta, crossTransition));
          } else {
            returnAngleMv.set(0);
          }

          await Promise.all(controls.map((c) => c.finished));
          if (tokenRef.current !== token) return;
          heroRotate.snapToDefault();
          if (targetMode === 'alur') syncOrbitHome(homeElev);
          setPhase(targetMode);
          return;
        }

        // Case 3: Start is exploded (Beranda or Tentang-exploded) and target is assembled -> close + zoom/glide.
        closingTargetRef.current = targetMode;
        setAboutArrivedExploded(false);
        onAboutArrivedExploded?.(false);
        setFromBeranda(startPhase === 'beranda' || startPhase === 'rotating');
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

      void Promise.resolve().then(runToTarget);
      return undefined;
    }

    const runToBeranda = async (): Promise<void> => {
      const {
        berandaPose: heroPose,
        orbit: currentOrbit,
        phase: prevPhase,
        isExploreExploded: wasExploreExploded,
        isAboutExploded: wasAboutExploded,
      } = latestRef.current;
      const wasExploded =
        (prevPhase === 'alur' && wasExploreExploded) || (prevPhase === 'about' && wasAboutExploded);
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
    onAboutArrivedExploded,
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
    phase === 'alur'
      ? orbit.angle
      : phase === 'about'
        ? 0
        : phase === 'returning'
          ? returnAngleValue
          : heroRotate.angle;
  const activeElevation =
    phase === 'alur'
      ? orbit.elevation
      : phase === 'beranda' || phase === 'rotating' || phase === 'about'
        ? ORBIT.elevation
        : elevValue;
  const activePreviewScale =
    phase === 'alur'
      ? targetPreviewScale
      : phase === 'beranda' || phase === 'rotating' || phase === 'about'
        ? 1
        : previewScaleValue;

  return {
    phase,
    berandaCycle,
    settledCycle,
    isExploded,
    isClosing,
    keepExplodedOnReturn,
    aboutArrivedExploded,
    activeAngle,
    activeElevation,
    activePreviewScale,
    fromBeranda,
    rigX,
    rigY,
    rigScale,
  };
}

'use client';

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type RefObject } from 'react';

export type ExploreExplodePhase = 'assembled' | 'unplugging' | 'exploded' | 'closing';

const UNPLUG_DURATION_MS = 200;
const UNPLUG_STAGGER_MS = 65;
const UNPLUG_HANDOFF_MS = 210;
const CLOSE_DURATION_MS = 460;
const GUIDE_FADE_MS = 180;
const PLUGIN_START_MS = 260;
const PLUGIN_DURATION_MS = 240;
const PLUGIN_STAGGER_MS = 65;
const EXPLODE_SETTLE_MS = 1150;
const CLOSE_EASE = 'cubic-bezier(0.32, 0, 0.2, 1)';
const UNPLUG_EASE = 'cubic-bezier(0.4, 0, 0.2, 1)';
const PLUGIN_EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';

const UNPLUG_ORDER = ['high', 'board', 'floor'] as const;
const PLUGIN_ORDER = ['floor', 'board', 'high'] as const;

interface ExploreExplodeConfig {
  enabled: boolean;
  isAlurSettled: boolean;
  snapOnSettle?: boolean;
  skipEntranceOnSnap?: boolean;
  prefersReducedMotion: boolean;
  rigRootRef: RefObject<HTMLDivElement | null>;
}

export interface ExploreExplodeState {
  phase: ExploreExplodePhase;
  rawPhase: ExploreExplodePhase;
  isExploded: boolean;
  isClosing: boolean;
  hasEntered: boolean;
  useExplodedPose: boolean;
}

export function useExploreExplode({
  enabled,
  isAlurSettled,
  snapOnSettle = false,
  skipEntranceOnSnap = true,
  prefersReducedMotion,
  rigRootRef,
}: ExploreExplodeConfig): ExploreExplodeState {
  const [phase, setPhase] = useState<ExploreExplodePhase>(
    snapOnSettle && isAlurSettled && enabled ? 'exploded' : 'assembled',
  );
  const [enteredCycle, setEnteredCycle] = useState(
    snapOnSettle && isAlurSettled && enabled && skipEntranceOnSnap ? 0 : -1,
  );
  const [cycle, setCycle] = useState(0);

  const tokenRef = useRef(0);
  const cycleRef = useRef(0);
  const prevSettledRef = useRef(isAlurSettled);
  const prevEnabledRef = useRef(isAlurSettled && enabled);
  const waapiRef = useRef<Animation[]>([]);

  useLayoutEffect(() => {
    cycleRef.current = cycle;
  }, [cycle]);

  const cancelWaapi = useCallback(() => {
    waapiRef.current.forEach((anim) => {
      anim.cancel();
    });
    waapiRef.current = [];
  }, []);

  // Run GPU WAAPI unplug wave or closing + plug-in wave whenever phase enters those states.
  useLayoutEffect(() => {
    const root = rigRootRef.current;
    if (!root) return undefined;
    const token = tokenRef.current;

    if (phase === 'assembled') {
      cancelWaapi();
      return undefined;
    }

    if (phase === 'unplugging') {
      cancelWaapi();
      const anims: Animation[] = [];
      UNPLUG_ORDER.forEach((layer, idx) => {
        root.querySelectorAll<SVGElement>(`[data-cable-layer="${layer}"]`).forEach((el) => {
          anims.push(
            el.animate(
              [
                { opacity: 1, transform: 'translate3d(0px, 0px, 0px)' },
                { opacity: 0, transform: 'translate3d(0px, -14px, 0px)' },
              ],
              {
                delay: idx * UNPLUG_STAGGER_MS,
                duration: UNPLUG_DURATION_MS,
                easing: UNPLUG_EASE,
                fill: 'forwards',
              },
            ),
          );
        });
      });
      waapiRef.current = anims;

      const handoffTimer = window.setTimeout(() => {
        if (tokenRef.current !== token) return;
        cancelWaapi();
        setCycle((prev) => prev + 1);
        setPhase('exploded');
      }, UNPLUG_HANDOFF_MS);

      return () => {
        window.clearTimeout(handoffTimer);
      };
    }

    if (phase === 'closing') {
      cancelWaapi();
      const moving = Array.from(
        root.querySelectorAll<SVGElement>('.exploded-enter, .exploded-float, .exploded-lift'),
      );
      const guides = Array.from(
        root.querySelectorAll<SVGElement>(
          '.exploded-line, .exploded-dot, .exploded-label, .exploded-part > g > ellipse',
        ),
      );
      const startTransforms = moving.map((el) => getComputedStyle(el).transform);
      const startOpacities = guides.map((el) => getComputedStyle(el).opacity);

      const anims: Animation[] = [];
      moving.forEach((el, idx) => {
        anims.push(
          el.animate(
            [
              { transform: startTransforms[idx] ?? 'none' },
              { transform: 'translate3d(0px, 0px, 0px)' },
            ],
            { duration: CLOSE_DURATION_MS, easing: CLOSE_EASE, fill: 'forwards' },
          ),
        );
      });
      guides.forEach((el, idx) => {
        anims.push(
          el.animate([{ opacity: startOpacities[idx] ?? '1' }, { opacity: 0 }], {
            duration: GUIDE_FADE_MS,
            easing: 'ease-out',
            fill: 'forwards',
          }),
        );
      });
      PLUGIN_ORDER.forEach((layer, idx) => {
        root.querySelectorAll<SVGElement>(`[data-cable-layer="${layer}"]`).forEach((el) => {
          anims.push(
            el.animate(
              [
                { opacity: 0, transform: 'translate3d(0px, -14px, 0px)' },
                { opacity: 1, transform: 'translate3d(0px, 0px, 0px)' },
              ],
              {
                delay: PLUGIN_START_MS + idx * PLUGIN_STAGGER_MS,
                duration: PLUGIN_DURATION_MS,
                easing: PLUGIN_EASE,
                fill: 'forwards',
              },
            ),
          );
        });
      });
      root
        .querySelectorAll<SVGElement>('[data-workflow-accessories]:not([data-cable-layer])')
        .forEach((el) => {
          anims.push(
            el.animate([{ opacity: 0 }, { opacity: 1 }], {
              delay: PLUGIN_START_MS,
              duration: PLUGIN_DURATION_MS,
              easing: 'ease-out',
              fill: 'forwards',
            }),
          );
        });
      waapiRef.current = anims;

      void Promise.all(anims.map((a) => a.finished.catch(() => undefined))).then(() => {
        if (tokenRef.current !== token) return;
        setPhase('assembled');
      });
    }

    return undefined;
  }, [cancelWaapi, phase, rigRootRef]);

  // Settle exploded entrance so 360-degree orbiting never replays spring-out CSS animation.
  useEffect(() => {
    if (phase !== 'exploded') return undefined;
    const currentCycle = cycle;
    const timer = window.setTimeout(() => {
      setEnteredCycle(currentCycle);
    }, EXPLODE_SETTLE_MS);
    return () => {
      window.clearTimeout(timer);
    };
  }, [cycle, phase]);

  // Drive transitions when the Explode toggle changes or when entering/leaving the settled page.
  useEffect(() => {
    const wasSettled = prevSettledRef.current;
    prevSettledRef.current = isAlurSettled;

    const targetEnabled = isAlurSettled && enabled;
    const prev = prevEnabledRef.current;
    prevEnabledRef.current = targetEnabled;

    if (!isAlurSettled) {
      if (!wasSettled) return undefined;
      tokenRef.current += 1;
      cancelWaapi();
      const resetTimer = window.setTimeout(() => {
        setPhase('assembled');
      }, 0);
      return () => {
        window.clearTimeout(resetTimer);
      };
    }

    if (!wasSettled && snapOnSettle) {
      tokenRef.current += 1;
      cancelWaapi();
      const snapTimer = window.setTimeout(() => {
        if (targetEnabled) {
          if (skipEntranceOnSnap) {
            setEnteredCycle(cycleRef.current);
          } else {
            setCycle((c) => c + 1);
          }
          setPhase('exploded');
        } else {
          setPhase('assembled');
        }
      }, 0);
      return () => {
        window.clearTimeout(snapTimer);
      };
    }

    if (prev === targetEnabled) return undefined;

    tokenRef.current += 1;
    cancelWaapi();

    const timer = window.setTimeout(() => {
      if (prefersReducedMotion) {
        if (targetEnabled) setCycle((c) => c + 1);
        setPhase(targetEnabled ? 'exploded' : 'assembled');
        return;
      }
      setPhase(targetEnabled ? 'unplugging' : 'closing');
    }, 0);

    return () => {
      window.clearTimeout(timer);
    };
  }, [cancelWaapi, enabled, isAlurSettled, prefersReducedMotion, skipEntranceOnSnap, snapOnSettle]);

  useEffect(() => {
    return () => {
      cancelWaapi();
    };
  }, [cancelWaapi]);

  const activePhase = isAlurSettled ? phase : 'assembled';
  return {
    phase: activePhase,
    rawPhase: phase,
    isExploded: activePhase === 'exploded' || activePhase === 'closing',
    isClosing: activePhase === 'closing',
    hasEntered: activePhase === 'exploded' && enteredCycle === cycle,
    useExplodedPose: activePhase === 'exploded',
  };
}

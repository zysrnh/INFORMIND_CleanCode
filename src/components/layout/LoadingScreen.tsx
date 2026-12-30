'use client';

import { useEffect, useState } from 'react';
import { BrandCubePaths } from '@/components/ui/BrandLogo';

const SPLASH_HOLD_MS = 1650;
const SPLASH_FADE_MS = 360;

export function LoadingScreen() {
  const [phase, setPhase] = useState<'active' | 'fading' | 'done'>('active');

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const holdDelay = reduced ? 120 : SPLASH_HOLD_MS;
    const fadeDelay = reduced ? 140 : SPLASH_FADE_MS;

    let doneTimer: number | undefined;
    const fadeTimer = window.setTimeout(() => {
      setPhase('fading');
      doneTimer = window.setTimeout(() => {
        setPhase('done');
      }, fadeDelay);
    }, holdDelay);

    return () => {
      window.clearTimeout(fadeTimer);
      if (doneTimer !== undefined) window.clearTimeout(doneTimer);
    };
  }, []);

  if (phase === 'done') return null;

  return (
    <div
      role="status"
      aria-label="Memuat EduRig"
      data-phase={phase}
      className={
        'fixed inset-0 z-[100] flex items-center justify-center bg-bg transition-opacity duration-[360ms] ease-out ' +
        (phase === 'fading' ? 'pointer-events-none opacity-0' : 'opacity-100')
      }
    >
      <svg
        viewBox="-18 -18 156 156"
        shapeRendering="geometricPrecision"
        aria-hidden="true"
        className="size-44 sm:size-52"
      >
        <BrandCubePaths animated />
      </svg>
    </div>
  );
}

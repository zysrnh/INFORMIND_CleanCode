'use client';

import { useEffect, useState } from 'react';
import { BrandCubePaths } from '@/components/ui/BrandLogo';

const SPLASH_HOLD_MS = 1450;
const SPLASH_FADE_MS = 380;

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
        'fixed inset-0 z-[100] flex items-center justify-center bg-bg transition-opacity duration-[380ms] ease-out ' +
        (phase === 'fading' ? 'pointer-events-none opacity-0' : 'opacity-100')
      }
    >
      <svg
        viewBox="0 0 479 156"
        shapeRendering="geometricPrecision"
        aria-hidden="true"
        className="h-auto w-[min(78vw,340px)] sm:w-[min(60vw,400px)]"
      >
        <g transform="translate(20, 18)">
          <BrandCubePaths animated />
        </g>
        <g className="brand-wm-edu">
          <text
            x="166"
            y="106"
            style={{ fontFamily: 'var(--font-russo), var(--font-sans), sans-serif' }}
            fontWeight="400"
            fontSize="82"
            fill="var(--text)"
          >
            Edu
          </text>
        </g>
        <g className="brand-wm-rig">
          <text
            x="322.21"
            y="106"
            style={{ fontFamily: 'var(--font-russo), var(--font-sans), sans-serif' }}
            fontWeight="400"
            fontSize="82"
            fill="var(--accent)"
          >
            Rig
          </text>
        </g>
      </svg>
    </div>
  );
}

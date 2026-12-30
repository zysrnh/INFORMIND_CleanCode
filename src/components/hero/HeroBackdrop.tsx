'use client';

import { memo, useEffect, useRef } from 'react';

const PARALLAX_MAX_PX = 8;
const LERP_FACTOR = 0.1;
const SETTLE_EPSILON = 0.04;

function CornerPcbTraces() {
  return (
    <g
      fill="none"
      stroke="var(--rig-highlight)"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      opacity={0.14}
    >
      {/* Top-left corner traces */}
      <path d="M0 44 H76 L112 80 H188" />
      <path d="M0 68 H62 L106 112 H152" />
      <path d="M52 0 V30 L88 66 H214" />
      <circle cx={191} cy={80} r={3.2} />
      <circle cx={155} cy={112} r={3.2} />
      <circle cx={217} cy={66} r={3.2} />

      {/* Top-right corner traces */}
      <path d="M1400 44 H1324 L1288 80 H1212" />
      <path d="M1400 68 H1338 L1294 112 H1248" />
      <path d="M1348 0 V30 L1312 66 H1186" />
      <circle cx={1209} cy={80} r={3.2} />
      <circle cx={1245} cy={112} r={3.2} />
      <circle cx={1183} cy={66} r={3.2} />

      {/* Bottom-left corner traces */}
      <path d="M0 668 H82 L120 630 H196" />
      <path d="M0 644 H64 L106 602 H158" />
      <path d="M58 720 V688 L98 648 H222" />
      <circle cx={199} cy={630} r={3.2} />
      <circle cx={161} cy={602} r={3.2} />
      <circle cx={225} cy={648} r={3.2} />

      {/* Bottom-right corner traces */}
      <path d="M1400 668 H1318 L1280 630 H1204" />
      <path d="M1400 644 H1336 L1294 602 H1242" />
      <path d="M1342 720 V688 L1302 648 H1178" />
      <circle cx={1201} cy={630} r={3.2} />
      <circle cx={1239} cy={602} r={3.2} />
      <circle cx={1175} cy={648} r={3.2} />
    </g>
  );
}

export const HeroBackdrop = memo(function HeroBackdrop() {
  const traceRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (reduced || !finePointer) return undefined;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId = 0;

    const tick = (): void => {
      currentX += (targetX - currentX) * LERP_FACTOR;
      currentY += (targetY - currentY) * LERP_FACTOR;

      if (traceRef.current) {
        traceRef.current.style.transform = `translate3d(${(currentX * PARALLAX_MAX_PX).toFixed(2)}px, ${(currentY * PARALLAX_MAX_PX).toFixed(2)}px, 0)`;
      }

      if (
        Math.abs(targetX - currentX) > SETTLE_EPSILON ||
        Math.abs(targetY - currentY) > SETTLE_EPSILON
      ) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const onPointerMove = (event: PointerEvent): void => {
      if (event.pointerType !== 'mouse') return;
      targetX = (event.clientX / window.innerWidth - 0.5) * 2;
      targetY = (event.clientY / window.innerHeight - 0.5) * 2;
      if (!rafId) rafId = window.requestAnimationFrame(tick);
    };

    const onPointerLeave = (): void => {
      targetX = 0;
      targetY = 0;
      if (!rafId) rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onPointerLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      {/* Existing light-blue grid fading smoothly toward the edges */}
      <div className="bg-hero-blue-grid hero-grid-fade absolute inset-0" />

      {/* Soft lavender radial glow behind the PC */}
      <div className="hero-lavender-glow absolute inset-0" />

      {/* Subtle parallax layer: lavender corner PCB traces only */}
      <div ref={traceRef} className="absolute -inset-3 will-change-transform">
        <svg viewBox="0 0 1400 720" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
          <CornerPcbTraces />
        </svg>
      </div>
    </div>
  );
});

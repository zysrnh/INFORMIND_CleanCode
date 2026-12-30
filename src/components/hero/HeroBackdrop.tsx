'use client';

import { memo, useEffect, useRef } from 'react';

const FAR_MAX_PX = 5;
const NEAR_MAX_PX = 9;
const LERP_FACTOR = 0.1;
const SETTLE_EPSILON = 0.04;

function HardwareWireframes() {
  return (
    <g
      fill="none"
      stroke="var(--ink)"
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
      opacity={0.07}
    >
      {/* Top-left: CPU package CAD wireframe */}
      <g transform="translate(132 22) rotate(-7)">
        <rect x={0} y={0} width={118} height={118} rx={10} />
        <rect x={16} y={16} width={86} height={86} rx={6} />
        <rect x={36} y={36} width={46} height={46} rx={4} strokeDasharray="4 3" />
        <path d="M24 0v-9 M44 0v-9 M64 0v-9 M84 0v-9 M24 118v9 M44 118v9 M64 118v9 M84 118v9" />
        <path d="M0 28h-9 M0 48h-9 M0 68h-9 M0 88h-9 M118 28h9 M118 48h9 M118 68h9 M118 88h9" />
        <path d="M22 28l8-8" />
      </g>

      {/* Top-right: DDR5 RAM stick CAD wireframe */}
      <g transform="translate(1084 36) rotate(6)">
        <rect x={0} y={0} width={196} height={58} rx={5} />
        <path d="M0 44h88l5 7h10l5-7h88" />
        <rect x={16} y={12} width={28} height={22} rx={2} />
        <rect x={54} y={12} width={28} height={22} rx={2} />
        <rect x={114} y={12} width={28} height={22} rx={2} />
        <rect x={152} y={12} width={28} height={22} rx={2} />
        <path d="M12 52v6 M22 52v6 M32 52v6 M42 52v6 M52 52v6 M62 52v6 M72 52v6 M124 52v6 M134 52v6 M144 52v6 M154 52v6 M164 52v6 M174 52v6 M184 52v6" />
      </g>

      {/* Bottom-left: M.2 NVMe SSD CAD wireframe */}
      <g transform="translate(104 584) rotate(5)">
        <rect x={0} y={0} width={212} height={64} rx={5} />
        <circle cx={14} cy={32} r={6} />
        <rect x={34} y={12} width={34} height={40} rx={3} />
        <rect x={80} y={12} width={44} height={40} rx={3} />
        <rect x={136} y={12} width={44} height={40} rx={3} />
        <path d="M196 10h16 M196 20h16 M196 30h16 M196 42h16 M196 52h16" />
      </g>

      {/* Bottom-right: Cooling fan CAD wireframe */}
      <g transform="translate(1152 560) rotate(-6)">
        <rect x={0} y={0} width={118} height={118} rx={14} />
        <circle cx={59} cy={59} r={46} />
        <circle cx={59} cy={59} r={16} />
        <circle cx={14} cy={14} r={4.5} />
        <circle cx={104} cy={14} r={4.5} />
        <circle cx={14} cy={104} r={4.5} />
        <circle cx={104} cy={104} r={4.5} />
        <path d="M59 43c8-12 22-14 32-8 M75 59c12 8 14 22 8 32 M59 75c-8 12-22 14-32 8 M43 59c-12-8-14-22-8-32" />
      </g>
    </g>
  );
}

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

function BlueprintGuides() {
  return (
    <g fill="none" stroke="var(--ink)" strokeWidth={1.1} strokeLinecap="square" opacity={0.13}>
      {/* Corner registration brackets framing the PC platform */}
      <path d="M352 72 V54 H370" />
      <path d="M1048 72 V54 H1030" />
      <path d="M352 532 V550 H370" />
      <path d="M1048 532 V550 H1030" />

      {/* Top blueprint dimension line with end ticks and center reticle */}
      <path d="M388 44 H668 M732 44 H1012" strokeDasharray="4 4" />
      <path d="M388 38 V50 M1012 38 V50 M700 37 V51 M693 44 H707" />

      {/* Subtle side graduation ticks */}
      <path d="M336 144 H346 M340 160 H346 M340 176 H346 M336 192 H346" />
      <path d="M1054 144 H1064 M1054 160 H1060 M1054 176 H1060 M1054 192 H1064" />
      <path d="M336 456 H346 M340 472 H346 M340 488 H346 M336 504 H346" />
      <path d="M1054 456 H1064 M1054 472 H1060 M1054 488 H1060 M1054 504 H1064" />
    </g>
  );
}

export const HeroBackdrop = memo(function HeroBackdrop() {
  const farRef = useRef<HTMLDivElement>(null);
  const nearRef = useRef<HTMLDivElement>(null);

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

      if (farRef.current) {
        farRef.current.style.transform = `translate3d(${(currentX * FAR_MAX_PX).toFixed(2)}px, ${(currentY * FAR_MAX_PX).toFixed(2)}px, 0)`;
      }
      if (nearRef.current) {
        nearRef.current.style.transform = `translate3d(${(currentX * NEAR_MAX_PX).toFixed(2)}px, ${(currentY * NEAR_MAX_PX).toFixed(2)}px, 0)`;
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

      {/* Far parallax layer: large monochrome hardware CAD wireframes */}
      <div ref={farRef} className="absolute -inset-3 will-change-transform">
        <svg viewBox="0 0 1400 720" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
          <HardwareWireframes />
        </svg>
      </div>

      {/* Near parallax layer: lavender corner PCB traces & blueprint guides */}
      <div ref={nearRef} className="absolute -inset-3 will-change-transform">
        <svg viewBox="0 0 1400 720" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
          <CornerPcbTraces />
          <BlueprintGuides />
        </svg>
      </div>
    </div>
  );
});

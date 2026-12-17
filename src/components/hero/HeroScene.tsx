'use client';

import { motion, useReducedMotion } from 'framer-motion';
import type { KeyboardEvent, ReactNode } from 'react';
import { IsoDecor } from '@/components/iso/IsoDecor';
import { IsoPanel } from '@/components/iso/IsoPanel';
import { IsoPlatform } from '@/components/iso/IsoPlatform';
import { IsoShadow } from '@/components/iso/IsoShadow';
import { CoolerModel } from '@/components/iso/parts/CoolerModel';
import { CpuModel } from '@/components/iso/parts/CpuModel';
import { GpuModel } from '@/components/iso/parts/GpuModel';
import { MotherboardModel } from '@/components/iso/parts/MotherboardModel';
import { PsuModel } from '@/components/iso/parts/PsuModel';
import { RamModel } from '@/components/iso/parts/RamModel';
import { SsdModel } from '@/components/iso/parts/SsdModel';
import { HERO_PANEL_SPECS, HERO_STEPS } from '@/constants/heroSteps';
import { HERO_COPY } from '@/constants/landing';
import { HERO_MOTION, THEME_COLORS } from '@/constants/theme';
import { DIORAMA_VIEWBOX, project } from '@/engine/iso';
import type { HeroPartId, HeroStep } from '@/types/iso';

interface HeroSceneProps {
  activeStep: HeroStep | undefined;
  hoveredPart: HeroPartId | null;
  onHoverPart: (partId: HeroPartId | null) => void;
  onClickPart: (partId: HeroPartId) => void;
  className?: string;
  viewBox?: string;
  showSpecPanels?: boolean;
  showAllOnMobile?: boolean;
}

const RENDER_ORDER: readonly HeroPartId[] = [
  'motherboard',
  'ssd',
  'cpu',
  'cooler',
  'ram',
  'gpu',
  'psu',
];

function renderPartModel(partId: HeroPartId, isHighlighted: boolean): ReactNode {
  switch (partId) {
    case 'motherboard':
      return <MotherboardModel isHighlighted={isHighlighted} />;
    case 'ssd':
      return <SsdModel isHighlighted={isHighlighted} />;
    case 'cpu':
      return <CpuModel isHighlighted={isHighlighted} />;
    case 'cooler':
      return <CoolerModel isHighlighted={isHighlighted} />;
    case 'ram':
      return <RamModel isHighlighted={isHighlighted} />;
    case 'gpu':
      return <GpuModel isHighlighted={isHighlighted} />;
    case 'psu':
      return <PsuModel isHighlighted={isHighlighted} />;
  }
}

export function HeroScene({
  activeStep,
  hoveredPart,
  onHoverPart,
  onClickPart,
  className = 'max-w-[920px] lg:max-h-[clamp(360px,62dvh,620px)]',
  viewBox = DIORAMA_VIEWBOX,
  showSpecPanels = true,
  showAllOnMobile = false,
}: HeroSceneProps) {
  const prefersReducedMotion = useReducedMotion();
  const activePartId = activeStep?.partId ?? null;
  const hoveredStep = hoveredPart ? HERO_STEPS.find((s) => s.partId === hoveredPart) : undefined;
  const tooltipPt = hoveredStep
    ? project(hoveredStep.slotCenter.x, hoveredStep.slotCenter.y, hoveredStep.slotCenter.z + 2.6)
    : null;

  const handlePartKeyDown = (event: KeyboardEvent<SVGGElement>, partId: HeroPartId): void => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    onClickPart(partId);
  };

  return (
    <svg
      viewBox={viewBox}
      role="img"
      aria-label={HERO_COPY.illustrationAriaLabel}
      className={`h-auto w-full select-none ${className}`}
    >
      <title>{HERO_COPY.illustrationTitle}</title>
      <defs>
        <filter id="part-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow
            dx="0"
            dy="0"
            stdDeviation="5"
            floodColor={THEME_COLORS.orange}
            floodOpacity="0.55"
          />
        </filter>
      </defs>

      {/* Stepped Pop-Tech Isometric Platforms */}
      <motion.g
        initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.45 }}
      >
        <IsoPlatform
          position={{ x: -4.2, y: 0.4, z: -0.35 }}
          size={{ w: 3.6, d: 5.4, h: 0.7 }}
          tone="yellow"
        />
        <IsoPlatform
          position={{ x: 9.2, y: -1.4, z: -0.35 }}
          size={{ w: 3.6, d: 4.8, h: 0.7 }}
          tone="lilac"
        />
        <IsoPlatform
          position={{ x: -0.8, y: -0.8, z: -0.6 }}
          size={{ w: 13.6, d: 8.8, h: 0.65 }}
          tone="white"
        />
        <IsoShadow center={{ x: 4.2, y: 3.6, z: 0.06 }} rx={185} ry={88} opacity={0.12} />
        <IsoDecor />
      </motion.g>

      {/* Active Slot Drop-Guide Line */}
      {activeStep &&
        activePartId !== 'motherboard' &&
        (() => {
          const bottom = project(
            activeStep.slotCenter.x,
            activeStep.slotCenter.y,
            activeStep.slotCenter.z,
          );
          const top = { x: bottom.x, y: bottom.y + HERO_MOTION.explodedLiftPx };
          return (
            <line
              x1={top.x}
              y1={top.y}
              x2={bottom.x}
              y2={bottom.y}
              stroke={THEME_COLORS.orange}
              strokeWidth={2.5}
              strokeDasharray="4 4"
            />
          );
        })()}

      {/* 7 Interactive Hardware Models */}
      {RENDER_ORDER.map((partId, idx) => {
        const step = HERO_STEPS.find((s) => s.partId === partId);
        if (!step) return null;

        const isActive = partId === activePartId;
        const isHovered = partId === hoveredPart;
        const isHighlighted = isActive || isHovered;
        const isCoolerYielding = partId === 'cooler' && activePartId === 'cpu';
        const liftTarget = isCoolerYielding
          ? HERO_MOTION.explodedLiftPx * 2.2
          : isActive && partId !== 'motherboard'
            ? HERO_MOTION.explodedLiftPx
            : isHovered
              ? HERO_MOTION.hoverLiftPx
              : 0;
        const idleY =
          prefersReducedMotion ||
          isActive ||
          isHovered ||
          isCoolerYielding ||
          partId === 'motherboard'
            ? liftTarget
            : [0, -step.floatAmp, 0];
        const mobileClass =
          showAllOnMobile || step.mobileVisible || partId === 'motherboard'
            ? ''
            : 'hidden md:inline';

        return (
          <motion.g
            key={partId}
            tabIndex={0}
            role="button"
            aria-label={`Pilih ${step.label}`}
            aria-pressed={isActive}
            className={`nb-focus cursor-pointer ${mobileClass}`.trim()}
            filter={isActive && partId !== 'motherboard' ? 'url(#part-glow)' : undefined}
            initial={prefersReducedMotion ? false : { opacity: 0, y: -32 }}
            animate={{ opacity: isCoolerYielding ? 0.22 : 1, y: idleY }}
            transition={
              Array.isArray(idleY)
                ? {
                    opacity: { duration: 0.3, delay: idx * HERO_MOTION.entranceStaggerSec },
                    y: { duration: step.floatDuration, repeat: Infinity, ease: 'easeInOut' },
                  }
                : { ...HERO_MOTION.snapSpring, delay: 0 }
            }
            onMouseEnter={() => {
              onHoverPart(partId);
            }}
            onMouseLeave={() => {
              onHoverPart(null);
            }}
            onClick={() => {
              onClickPart(partId);
            }}
            onKeyDown={(event) => {
              handlePartKeyDown(event, partId);
            }}
          >
            {renderPartModel(partId, isHighlighted)}
          </motion.g>
        );
      })}

      {/* Floating Spec Panels */}
      <motion.g
        initial={false}
        animate={{ opacity: showSpecPanels ? 1 : 0 }}
        transition={{
          duration: prefersReducedMotion ? 0.12 : showSpecPanels ? 0.18 : 0.16,
          delay: prefersReducedMotion ? 0 : showSpecPanels ? 0.34 : 0,
          ease: 'easeOut',
        }}
        style={{ pointerEvents: showSpecPanels ? 'auto' : 'none' }}
        className="hidden sm:inline"
      >
        <IsoPanel
          x={120}
          y={115}
          skewDeg={10}
          header={HERO_PANEL_SPECS.left.header}
          lines={HERO_PANEL_SPECS.left.lines}
          accentColor={THEME_COLORS.orange}
        />
        <IsoPanel
          x={780}
          y={125}
          skewDeg={-10}
          header={HERO_PANEL_SPECS.right.header}
          lines={HERO_PANEL_SPECS.right.lines}
          accentColor={THEME_COLORS.cobalt}
        />
      </motion.g>

      {/* Hover Tooltip */}
      {hoveredStep && tooltipPt && (
        <g
          pointerEvents="none"
          transform={`translate(${tooltipPt.x.toFixed(1)}, ${tooltipPt.y.toFixed(1)})`}
        >
          <rect
            x={-40}
            y={-26}
            width={80}
            height={26}
            rx={6}
            fill={THEME_COLORS.ink}
            stroke={THEME_COLORS.yellow}
            strokeWidth={1.5}
          />
          <text
            x={0}
            y={-9}
            textAnchor="middle"
            fill={THEME_COLORS.yellow}
            fontSize={11}
            fontWeight={700}
            fontFamily="var(--font-mono), monospace"
          >
            {hoveredStep.shortLabel}
          </text>
        </g>
      )}
    </svg>
  );
}

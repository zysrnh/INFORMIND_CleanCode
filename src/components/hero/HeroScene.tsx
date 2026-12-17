'use client';
import { useId, useMemo } from 'react';
import { AssemblyBase } from '@/components/iso/AssemblyBase';
import { ProjectionContext } from '@/components/iso/ProjectionContext';
import { HERO_STEPS } from '@/constants/heroSteps';
import { HERO_COPY } from '@/constants/landing';
import { HERO_MOTION, THEME_COLORS } from '@/constants/theme';
import { DIORAMA_VIEWBOX, createProjection } from '@/engine/iso';
import type { HeroPartId, HeroStep } from '@/types/iso';
import { HeroHardware } from './HeroHardware';

interface HeroSceneProps {
  activeStep: HeroStep | undefined;
  hoveredPart: HeroPartId | null;
  onHoverPart: (partId: HeroPartId | null) => void;
  onClickPart: (partId: HeroPartId) => void;
  className?: string;
  viewBox?: string;
  angle?: number;
  isOrbitView?: boolean;
  isDragging?: boolean;
}

export function HeroScene({
  activeStep,
  hoveredPart,
  onHoverPart,
  onClickPart,
  className = 'max-w-[920px] lg:max-h-[clamp(360px,62dvh,620px)]',
  viewBox = DIORAMA_VIEWBOX,
  angle = 0,
  isOrbitView = false,
  isDragging = false,
}: HeroSceneProps) {
  const glowId = useId();
  const projection = useMemo(() => createProjection(angle), [angle]);
  const { project } = projection;
  const activePartId = activeStep?.partId ?? null;
  const hoveredStep =
    hoveredPart && !isDragging ? HERO_STEPS.find((s) => s.partId === hoveredPart) : undefined;
  const tooltipPt = hoveredStep
    ? project(hoveredStep.slotCenter.x, hoveredStep.slotCenter.y, hoveredStep.slotCenter.z + 2.6)
    : null;

  return (
    <ProjectionContext.Provider value={projection}>
      <svg
        viewBox={viewBox}
        role="group"
        aria-label={HERO_COPY.illustrationAriaLabel}
        className={`h-auto w-full select-none ${className}`}
      >
        <title>{HERO_COPY.illustrationTitle}</title>
        <defs>
          <filter id={glowId} x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow
              dx="0"
              dy="0"
              stdDeviation="5"
              floodColor={THEME_COLORS.orange}
              floodOpacity="0.55"
            />
          </filter>
        </defs>

        <AssemblyBase isOrbitView={isOrbitView} />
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

        <HeroHardware
          activePartId={activePartId}
          hoveredPart={hoveredPart}
          onHoverPart={onHoverPart}
          onClickPart={onClickPart}
          isDragging={isDragging}
          glowId={glowId}
        />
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
    </ProjectionContext.Provider>
  );
}

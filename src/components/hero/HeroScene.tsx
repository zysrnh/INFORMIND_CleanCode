'use client';
import { useMemo, useState } from 'react';
import { AssemblyBase } from '@/components/iso/AssemblyBase';
import { ProjectionContext } from '@/components/iso/ProjectionContext';
import { getStep } from '@/constants/assembly';
import { HERO_COPY } from '@/constants/landing';
import { THEME_COLORS } from '@/constants/theme';
import { PLATFORM_CENTER, DIORAMA_VIEWBOX, createProjection } from '@/engine/iso';
import { ORBIT } from '@/constants/orbit';
import type { HeroPartId } from '@/types/iso';
import { HeroHardware } from './HeroHardware';
import { useAssembly } from './AssemblyProvider';

// Keep the name above the selected surface and within the rotating viewport.
const TOOLTIP_TOP = PLATFORM_CENTER.y - ORBIT.centerOffsetY - ORBIT.fitHeight / 2 + 39;
const TOOLTIP_EDGE = ORBIT.fitWidth / 2 - 88;
function tooltipTransform(x: number, y: number, orbit: boolean) {
  const px = orbit
    ? Math.max(PLATFORM_CENTER.x - TOOLTIP_EDGE, Math.min(PLATFORM_CENTER.x + TOOLTIP_EDGE, x))
    : x;
  const py = orbit ? Math.max(TOOLTIP_TOP, y) : y;
  return 'translate(' + px.toFixed(1) + ' ' + py.toFixed(1) + ')';
}

interface HeroSceneProps {
  className?: string;
  viewBox?: string;
  angle?: number;
  isOrbitView?: boolean;
  isDragging?: boolean;
}
export function HeroScene({
  className = '',
  viewBox = DIORAMA_VIEWBOX,
  angle = 0,
  isOrbitView = false,
  isDragging = false,
}: HeroSceneProps) {
  const projection = useMemo(() => createProjection(angle), [angle]);
  const [hovered, hover] = useState<HeroPartId | null>(null);
  const { dragging, closed, installed } = useAssembly();
  const step = hovered && !isDragging && !closed && !dragging ? getStep(hovered) : null;
  const slot = step?.slotCenter;
  const tip = slot ? projection.project(slot.x, slot.y, slot.z + 2.55) : null;
  const mounted = hovered && hovered !== 'case' && installed.includes(hovered);
  return (
    <ProjectionContext.Provider value={projection}>
      <svg
        viewBox={viewBox}
        role="group"
        aria-label={HERO_COPY.illustrationAriaLabel}
        className={'h-auto w-full overflow-visible select-none ' + className}
      >
        <title>{HERO_COPY.illustrationTitle}</title>
        <AssemblyBase isOrbitView={isOrbitView} />
        <HeroHardware hover={hover} hovered={isDragging ? null : hovered} rotating={isDragging} />
        {step && tip && (
          <g pointerEvents="none" transform={tooltipTransform(tip.x, tip.y, isOrbitView)}>
            <g key={step.partId} className="pc-tooltip-in">
              <rect
                x="-83"
                y="-36"
                width="166"
                height="36"
                rx="7"
                fill={THEME_COLORS.ink}
                stroke={THEME_COLORS.yellow}
                strokeWidth="1.5"
              />
              <text y="-21" fill="white" textAnchor="middle" fontSize={11} fontWeight="bold">
                {step.model}
              </text>
              <text y="-7" fill={THEME_COLORS.yellow} textAnchor="middle" fontSize={9}>
                {mounted ? 'Klik untuk melepas' : 'Klik untuk memasang'}
              </text>
            </g>
          </g>
        )}
      </svg>
    </ProjectionContext.Provider>
  );
}

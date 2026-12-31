'use client';
import { usePreview } from '@/hooks/usePreview';
import { useMemo } from 'react';
import { AssemblyBase } from '@/components/iso/AssemblyBase';
import { useProjection, ProjectionProvider } from '@/components/iso/ProjectionContext';
import { WORKBENCH_TEXT as TEXT, getStep, type ExplodedPartId } from '@/constants/assembly';
import { HERO_COPY } from '@/constants/landing';
import { PLATFORM_CENTER, DIORAMA_VIEWBOX, createProjection, orbitTransform } from '@/engine/iso';
import { ORBIT } from '@/constants/orbit';
import type { CableId } from '@/types/cabling';
import { CABLE_ROUTES } from '@/constants/cabling';
import type { HeroPartId } from '@/types/iso';
import { HeroHardware } from './HeroHardware';
import { useInstallMotion } from '@/hooks/useInstallMotion';
import { useWorkbench } from '@/hooks/useWorkbench';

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

interface HoveredPart {
  hovered: HeroPartId | null;
  activeCable?: CableId;
}
interface PartTooltipProps extends HoveredPart {
  isOrbitView: boolean;
}
function PartTooltip({ hovered, activeCable, isOrbitView }: PartTooltipProps) {
  const { dragging, closed, installed, connected } = useWorkbench();
  const { project } = useProjection();
  if (!hovered || dragging || closed) return null;
  const step = getStep(hovered);
  const route = activeCable ? CABLE_ROUTES[activeCable] : null;
  const { x, y, z } = step.slotCenter;
  const [tipX, tipY, tipZ] = route?.end ?? [x, y, z];
  const tip = project(tipX, tipY, tipZ + ORBIT.tooltipOffset);
  const isMounted = activeCable
    ? connected.includes(activeCable)
    : hovered !== 'case' && installed.includes(hovered);
  return (
    <g pointerEvents="none" transform={tooltipTransform(tip.x, tip.y, isOrbitView)}>
      <g key={step.partId} className="pc-tooltip-in">
        <rect
          x="-83"
          y="-36"
          width="166"
          height="36"
          rx="7"
          fill="var(--surface)"
          stroke="var(--accent)"
          strokeWidth="1.5"
        />
        <text y="-21" fill="var(--text)" textAnchor="middle" fontSize={11} fontWeight="bold">
          {route?.label ?? step.model}
        </text>
        <text y="-7" fill="var(--text-secondary)" textAnchor="middle" fontSize={9}>
          {isMounted ? TEXT.removeHint : TEXT.installHint}
        </text>
      </g>
    </g>
  );
}

interface HeroSceneProps {
  className?: string;
  viewBox?: string;
  angle?: number;
  elevation?: number;
  isOrbitView?: boolean;
  isExploded?: boolean;
  isClosing?: boolean;
  isShowcase?: boolean;
  focusedParts?: readonly ExplodedPartId[];
  skipExplodeEntrance?: boolean;
  previewScale?: number;
  isRotating?: boolean;
}
export function HeroScene({
  className = '',
  viewBox = DIORAMA_VIEWBOX,
  angle = 0,
  elevation = ORBIT.elevation,
  isOrbitView = false,
  isExploded = false,
  isClosing = false,
  isShowcase = false,
  focusedParts,
  skipExplodeEntrance = false,
  previewScale = 1,
  isRotating = false,
}: HeroSceneProps) {
  const projection = useMemo(() => createProjection(angle, elevation), [angle, elevation]);
  const { preview, selection, inspect } = usePreview();
  const sceneRef = useInstallMotion(isRotating);
  const visiblePart = isRotating
    ? { hovered: null }
    : { hovered: selection.hovered, activeCable: selection.activeCable };
  return (
    <svg
      ref={sceneRef}
      onPointerDownCapture={() => {
        inspect(null);
      }}
      viewBox={viewBox}
      role="group"
      aria-label={HERO_COPY.illustrationAriaLabel}
      className={(className || 'h-auto w-full') + ' overflow-visible select-none'}
    >
      <title>{HERO_COPY.illustrationTitle}</title>
      <AssemblyBase isOrbitView={isOrbitView || isExploded} />
      <ProjectionProvider value={projection}>
        <g data-rig-projection="" transform={orbitTransform(elevation, previewScale)}>
          <HeroHardware
            {...visiblePart}
            isRotating={isRotating}
            isExploded={isExploded}
            isClosing={isClosing}
            isShowcase={isShowcase}
            focusedParts={focusedParts}
            skipExplodeEntrance={skipExplodeEntrance}
          />
          {!preview && !isExploded && !isShowcase && (
            <PartTooltip {...visiblePart} isOrbitView={isOrbitView} />
          )}
        </g>
      </ProjectionProvider>
    </svg>
  );
}

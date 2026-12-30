'use client';

import { memo, type CSSProperties, type ReactNode } from 'react';
import { useProjection } from '@/components/iso/ProjectionContext';
import type { ExplodedConfig } from '@/constants/assembly';

interface ExplodedPartProps {
  config: ExplodedConfig;
  slotCenter: { x: number; y: number; z: number };
  anchorOffsetZ?: number;
  enabled: boolean;
  isFocused?: boolean;
  children: ReactNode;
}

interface ExplodedCssVars extends CSSProperties {
  '--exp-tx': string;
  '--exp-ty': string;
  '--exp-delay': string;
  '--exp-wave-delay': string;
  '--exp-float-amp': string;
  '--exp-float-dur': string;
}

export const ExplodedPart = memo(function ExplodedPart({
  config,
  slotCenter,
  anchorOffsetZ = 0,
  enabled,
  isFocused = false,
  children,
}: ExplodedPartProps) {
  const { project } = useProjection();
  if (!enabled) return <>{children}</>;

  const origin = project(0, 0, 0);
  const shifted = project(config.dx, config.dy, config.dz);
  const tx = shifted.x - origin.x;
  const ty = shifted.y - origin.y;
  const start = project(slotCenter.x, slotCenter.y, slotCenter.z);
  const anchor =
    anchorOffsetZ !== 0 ? project(slotCenter.x, slotCenter.y, slotCenter.z + anchorOffsetZ) : start;
  const endX = start.x + tx;
  const endY = start.y + ty;
  const shadowOpacity = Math.max(0.06, 0.2 - (config.level - 1) * 0.045);

  const vars: ExplodedCssVars = {
    '--exp-tx': `${tx.toFixed(1)}px`,
    '--exp-ty': `${ty.toFixed(1)}px`,
    '--exp-delay': `${String(config.delay)}s`,
    '--exp-wave-delay': `${String(config.waveDelay)}s`,
    '--exp-float-amp': `${String(-config.floatAmp)}px`,
    '--exp-float-dur': `${String(config.floatDuration)}s`,
  };

  return (
    <g className="exploded-part" data-focused={isFocused ? 'true' : undefined} style={vars}>
      <g pointerEvents="none">
        <ellipse
          cx={anchor.x}
          cy={anchor.y}
          rx={config.shadowRx}
          ry={config.shadowRy}
          fill="var(--text)"
          opacity={shadowOpacity}
        />
        <line
          className="exploded-line"
          x1={anchor.x}
          y1={anchor.y}
          x2={endX}
          y2={endY - 4}
          stroke="var(--accent)"
          strokeWidth={1.5}
          strokeDasharray="4 4"
        />
        <circle
          className="exploded-dot"
          cx={anchor.x}
          cy={anchor.y}
          r={2.6}
          fill="var(--accent)"
          stroke="var(--text)"
          strokeWidth={1.2}
        />
        <circle
          className="exploded-dot exploded-enter"
          cx={start.x}
          cy={start.y}
          r={2.6}
          fill="var(--accent)"
          stroke="var(--text)"
          strokeWidth={1.2}
        />
      </g>

      <g className="exploded-enter">
        <g className="exploded-float">
          <g className="exploded-lift cursor-pointer">{children}</g>
        </g>
      </g>

      <g
        className="exploded-label"
        pointerEvents="none"
        transform={`translate(${endX.toFixed(1)} ${(endY - 32).toFixed(1)})`}
      >
        <rect
          x={-48}
          y={-22}
          width={96}
          height={22}
          rx={11}
          fill="var(--surface)"
          stroke="var(--accent)"
          strokeWidth={1.6}
        />
        <text
          x={0}
          y={-7.5}
          textAnchor="middle"
          fill="var(--text)"
          fontSize={10.5}
          fontWeight={700}
          fontFamily="var(--font-mono), monospace"
        >
          {config.shortLabel}
        </text>
      </g>
    </g>
  );
});

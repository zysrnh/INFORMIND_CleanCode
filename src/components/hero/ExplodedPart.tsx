'use client';

import { memo, type CSSProperties, type ReactNode } from 'react';
import { useProjection } from '@/components/iso/ProjectionContext';
import type { ExplodedConfig } from '@/constants/assembly';
import { THEME_COLORS } from '@/constants/theme';

interface ExplodedPartProps {
  config: ExplodedConfig;
  slotCenter: { x: number; y: number; z: number };
  enabled: boolean;
  children: ReactNode;
}

interface ExplodedCssVars extends CSSProperties {
  '--exp-tx': string;
  '--exp-ty': string;
  '--exp-delay': string;
  '--exp-float-amp': string;
  '--exp-float-dur': string;
}

export const ExplodedPart = memo(function ExplodedPart({
  config,
  slotCenter,
  enabled,
  children,
}: ExplodedPartProps) {
  const { project } = useProjection();
  if (!enabled) return <>{children}</>;

  const origin = project(0, 0, 0);
  const shifted = project(config.dx, config.dy, config.dz);
  const tx = shifted.x - origin.x;
  const ty = shifted.y - origin.y;
  const start = project(slotCenter.x, slotCenter.y, slotCenter.z);
  const endX = start.x + tx;
  const endY = start.y + ty;
  const shadowOpacity = Math.max(0.06, 0.22 - (config.level - 1) * 0.05);

  const vars: ExplodedCssVars = {
    '--exp-tx': `${tx.toFixed(1)}px`,
    '--exp-ty': `${ty.toFixed(1)}px`,
    '--exp-delay': `${String(config.delay)}s`,
    '--exp-float-amp': `${String(-config.floatAmp)}px`,
    '--exp-float-dur': `${String(config.floatDuration)}s`,
  };

  return (
    <g className="exploded-part" style={vars}>
      <g pointerEvents="none">
        <ellipse
          cx={start.x}
          cy={start.y}
          rx={config.shadowRx}
          ry={config.shadowRy}
          fill={THEME_COLORS.ink}
          opacity={shadowOpacity}
        />
        <line
          className="exploded-line"
          x1={start.x}
          y1={start.y}
          x2={endX}
          y2={endY - 4}
          stroke={THEME_COLORS.lilac}
          strokeWidth={1.5}
          strokeDasharray="4 4"
        />
        <circle
          className="exploded-dot"
          cx={start.x}
          cy={start.y}
          r={2.6}
          fill={THEME_COLORS.lilac}
          stroke={THEME_COLORS.ink}
          strokeWidth={1.2}
        />
        <circle
          className="exploded-dot exploded-enter"
          cx={start.x}
          cy={start.y}
          r={2.6}
          fill={THEME_COLORS.lilac}
          stroke={THEME_COLORS.ink}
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
          fill={THEME_COLORS.ink}
          stroke={THEME_COLORS.lilac}
          strokeWidth={1.6}
        />
        <text
          x={0}
          y={-7.5}
          textAnchor="middle"
          fill={THEME_COLORS.white}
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

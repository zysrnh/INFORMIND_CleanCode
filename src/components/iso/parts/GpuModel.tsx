'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { IsoBox } from '@/components/iso/IsoBox';
import { HERO_MOTION, ISO_STROKE, THEME_COLORS } from '@/constants/theme';
import { useProjection } from '@/components/iso/ProjectionContext';

interface GpuModelProps {
  isHighlighted: boolean;
}

const FAN_XS: readonly number[] = [2.25, 4.75];
const BLADE_ANGLES = [0, 60, 120, 180, 240, 300];

export function GpuModel({ isHighlighted }: GpuModelProps) {
  const { isoCircle, isoQuad, project, frontY } = useProjection();
  const prefersReducedMotion = useReducedMotion();
  const topZ = 1.42;
  const nearEdge = frontY >= 0 ? 6.35 : 4.85;
  const fanY = 5.6;

  return (
    <g>
      <IsoBox
        position={{ x: 0.8, y: 4.85, z: 0.52 }}
        size={{ w: 5.7, d: 1.5, h: 0.88 }}
        tone="cobalt"
        highlighted={isHighlighted}
      />

      {/* 8-Pin Power Connector */}
      <IsoBox
        position={{ x: 5.55, y: 4.92, z: 1.4 }}
        size={{ w: 0.55, d: 0.35, h: 0.18 }}
        tone="ink"
        strokeWidth={1.1}
      />

      {/* Backplate Accent Strip */}
      <polygon
        points={isoQuad(
          { x: 1.1, y: nearEdge, z: 0.72 },
          { x: 5.9, y: nearEdge, z: 0.72 },
          { x: 5.9, y: nearEdge, z: 0.96 },
          { x: 1.1, y: nearEdge, z: 0.96 },
        )}
        fill={THEME_COLORS.orange}
        stroke={THEME_COLORS.ink}
        strokeWidth={1.2}
      />

      {/* Dual Spinning Fans */}
      {FAN_XS.map((fx) => {
        const center = project(fx, fanY, topZ);
        return (
          <g key={fx}>
            <polygon
              points={isoCircle(fx, fanY, topZ, 0.58, 20)}
              fill={THEME_COLORS.yellow}
              stroke={THEME_COLORS.ink}
              strokeWidth={ISO_STROKE.thin}
            />
            <g transform={`translate(${String(center.x)} ${String(center.y)}) scale(1 0.57735)`}>
              <motion.g
                animate={prefersReducedMotion ? undefined : { rotate: 360 }}
                transition={{
                  duration: HERO_MOTION.fanSpinDurationSec,
                  repeat: Infinity,
                  ease: 'linear',
                }}
                style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
              >
                {BLADE_ANGLES.map((angle) => (
                  <path
                    key={angle}
                    transform={`rotate(${String(angle)})`}
                    d="M0 0 Q-4 -11 6 -17 Q12 -11 3 0 Z"
                    fill={THEME_COLORS.ink}
                  />
                ))}
              </motion.g>
            </g>
            <polygon points={isoCircle(fx, fanY, topZ + 0.01, 0.16, 12)} fill={THEME_COLORS.ink} />
          </g>
        );
      })}
    </g>
  );
}

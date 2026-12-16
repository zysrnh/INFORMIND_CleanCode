'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { IsoBox } from '@/components/iso/IsoBox';
import { HERO_MOTION, ISO_STROKE, THEME_COLORS } from '@/constants/theme';
import { isoCircle, isoQuad, project } from '@/engine/iso';

interface GpuModelProps {
  isHighlighted: boolean;
}

const FAN_XS: readonly number[] = [2.25, 4.75];
const BLADE_ANGLES: readonly number[] = [0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2];

export function GpuModel({ isHighlighted }: GpuModelProps) {
  const prefersReducedMotion = useReducedMotion();
  const topZ = 1.42;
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
          { x: 1.1, y: 6.35, z: 0.72 },
          { x: 5.9, y: 6.35, z: 0.72 },
          { x: 5.9, y: 6.35, z: 0.96 },
          { x: 1.1, y: 6.35, z: 0.96 },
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
            <motion.g
              animate={prefersReducedMotion ? undefined : { rotate: 360 }}
              transition={{
                duration: HERO_MOTION.fanSpinDurationSec,
                repeat: Infinity,
                ease: 'linear',
              }}
              style={{ transformOrigin: `${center.x.toFixed(1)}px ${center.y.toFixed(1)}px` }}
            >
              {BLADE_ANGLES.map((angle, idx) => {
                const tip = project(
                  fx + Math.cos(angle) * 0.48,
                  fanY + Math.sin(angle) * 0.48,
                  topZ,
                );
                return (
                  <line
                    key={idx}
                    x1={center.x}
                    y1={center.y}
                    x2={tip.x}
                    y2={tip.y}
                    stroke={THEME_COLORS.ink}
                    strokeWidth={1.8}
                  />
                );
              })}
            </motion.g>
            <polygon points={isoCircle(fx, fanY, topZ + 0.01, 0.16, 12)} fill={THEME_COLORS.ink} />
          </g>
        );
      })}
    </g>
  );
}

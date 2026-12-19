import { ISO_COLORS } from '@/constants/iso-palette';
import { buildIsoCirclePath, buildIsoQuad, isoPoint } from '@/engine/isometric/iso-point';
import { GPU_BOX } from '@/engine/isometric/rig-geometry';
import { IsoBox } from './IsoBox';

interface GpuLayerProps {
  isActive: boolean;
}

const FAN_OFFSETS: readonly number[] = [1.85, 4.35];
const VENT_OFFSETS: readonly number[] = [0.6, 1.15, 1.7, 2.25, 2.8];

export function GpuLayer({ isActive }: GpuLayerProps) {
  const { x, y, z, d, h } = GPU_BOX;
  const topZ = z + h + 0.01;
  const fanCy = y + d / 2;

  return (
    <g>
      <IsoBox geometry={GPU_BOX} tone={isActive ? 'accent' : 'cream'} />

      {FAN_OFFSETS.map((offset, index) => {
        const cx = x + offset;
        const center = isoPoint(cx, fanCy, topZ + 0.01);
        const bladeAngles = [0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2];

        return (
          <g key={index}>
            <polygon
              points={buildIsoCirclePath([cx, fanCy, topZ], 0.62, 20)}
              fill={isActive ? ISO_COLORS.accentSoft : ISO_COLORS.creamLeft}
              stroke={ISO_COLORS.ink}
              strokeWidth={1.3}
            />
            {bladeAngles.map((angle, bladeIdx) => {
              const tip = isoPoint(
                cx + Math.cos(angle) * 0.54,
                fanCy + Math.sin(angle) * 0.54,
                topZ + 0.01,
              );
              return (
                <line
                  key={bladeIdx}
                  x1={center.x}
                  y1={center.y}
                  x2={tip.x}
                  y2={tip.y}
                  stroke={ISO_COLORS.ink}
                  strokeWidth={1.2}
                />
              );
            })}
            <polygon
              points={buildIsoCirclePath([cx, fanCy, topZ + 0.02], 0.18, 12)}
              fill={ISO_COLORS.ink}
            />
          </g>
        );
      })}

      {VENT_OFFSETS.map((offset, index) => {
        const vent = buildIsoQuad([
          [x + offset, y + d, z + 0.25],
          [x + offset + 0.3, y + d, z + 0.25],
          [x + offset + 0.3, y + d, z + 0.62],
          [x + offset, y + d, z + 0.62],
        ]);
        return (
          <polygon
            key={index}
            points={vent.points}
            fill={ISO_COLORS.ink}
            opacity={isActive ? 0.78 : 0.65}
          />
        );
      })}
    </g>
  );
}

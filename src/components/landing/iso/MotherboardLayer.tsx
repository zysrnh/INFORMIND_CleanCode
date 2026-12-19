import { ISO_COLORS } from '@/constants/iso-palette';
import { buildIsoCirclePath, isoPoint } from '@/engine/isometric/iso-point';
import { CPU_SOCKET_BOX, MOTHERBOARD_BOX } from '@/engine/isometric/rig-geometry';
import { IsoBox } from './IsoBox';

interface MotherboardLayerProps {
  isActive: boolean;
}

const SCREW_COORDS: readonly (readonly [number, number])[] = [
  [0.45, 0.45],
  [8.05, 0.45],
  [0.45, 6.75],
  [8.05, 6.75],
];

const TRACE_SEGMENTS: readonly (readonly [readonly [number, number], readonly [number, number]])[] =
  [
    [
      [4.9, 2.3],
      [5.6, 2.3],
    ],
    [
      [4.9, 2.8],
      [5.6, 2.8],
    ],
    [
      [4.9, 3.3],
      [5.6, 3.3],
    ],
    [
      [3.4, 4.1],
      [3.4, 4.8],
    ],
    [
      [3.9, 4.1],
      [3.9, 4.8],
    ],
    [
      [7.4, 1.2],
      [7.4, 5.4],
    ],
  ];

export function MotherboardLayer({ isActive }: MotherboardLayerProps) {
  const topZ = MOTHERBOARD_BOX.z + MOTHERBOARD_BOX.h;

  return (
    <g>
      <IsoBox geometry={MOTHERBOARD_BOX} tone={isActive ? 'accent' : 'cream'} />
      <IsoBox geometry={CPU_SOCKET_BOX} tone="soft" strokeWidth={1.3} />

      {TRACE_SEGMENTS.map(([start, end], index) => {
        const a = isoPoint(start[0], start[1], topZ + 0.01);
        const b = isoPoint(end[0], end[1], topZ + 0.01);
        return (
          <line
            key={index}
            x1={a.x}
            y1={a.y}
            x2={b.x}
            y2={b.y}
            stroke={isActive ? ISO_COLORS.bg : ISO_COLORS.muted}
            strokeWidth={1.1}
            strokeLinecap="round"
          />
        );
      })}

      {SCREW_COORDS.map(([sx, sy], index) => (
        <polygon
          key={index}
          points={buildIsoCirclePath([sx, sy, topZ + 0.01], 0.16, 12)}
          fill={ISO_COLORS.creamLeft}
          stroke={ISO_COLORS.ink}
          strokeWidth={1.2}
        />
      ))}
    </g>
  );
}

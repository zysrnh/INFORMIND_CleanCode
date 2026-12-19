import { ISO_COLORS } from '@/constants/iso-palette';
import { buildIsoCirclePath, isoPoint } from '@/engine/isometric/iso-point';
import { PSU_BOX } from '@/engine/isometric/rig-geometry';
import { IsoBox } from './IsoBox';

interface PsuLayerProps {
  isActive: boolean;
}

const GRILL_OFFSETS: readonly number[] = [0.55, 0.95, 1.35, 1.75, 2.15, 2.5];

export function PsuLayer({ isActive }: PsuLayerProps) {
  const { x, y, z, w, d, h } = PSU_BOX;
  const topZ = z + h + 0.01;
  const cableStart = isoPoint(x, y + 1.2, z + 0.65);
  const cableCtrl = isoPoint(x - 0.55, y + 0.9, z + 0.95);
  const cableEnd = isoPoint(x - 0.72, y + 1.35, 0.35);

  return (
    <g>
      <path
        d={`M ${cableStart.x.toFixed(1)} ${cableStart.y.toFixed(1)} Q ${cableCtrl.x.toFixed(1)} ${cableCtrl.y.toFixed(1)} ${cableEnd.x.toFixed(1)} ${cableEnd.y.toFixed(1)}`}
        fill="none"
        stroke={ISO_COLORS.ink}
        strokeWidth={3.2}
        strokeLinecap="round"
      />
      <IsoBox geometry={PSU_BOX} tone={isActive ? 'accent' : 'cream'} />
      <polygon
        points={buildIsoCirclePath([x + w / 2, y + d / 2, topZ], 0.85, 20)}
        fill={isActive ? ISO_COLORS.accentSoft : ISO_COLORS.creamLeft}
        stroke={ISO_COLORS.ink}
        strokeWidth={1.3}
      />
      {GRILL_OFFSETS.map((offset, index) => {
        const a = isoPoint(x + 0.45, y + offset, topZ + 0.01);
        const b = isoPoint(x + w - 0.45, y + offset, topZ + 0.01);
        return (
          <line
            key={index}
            x1={a.x}
            y1={a.y}
            x2={b.x}
            y2={b.y}
            stroke={ISO_COLORS.ink}
            strokeWidth={1.1}
          />
        );
      })}
    </g>
  );
}

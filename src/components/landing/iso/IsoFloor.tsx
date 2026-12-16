import { ISO_COLORS } from '@/constants/iso-palette';
import { buildIsoFaces, formatPoints, isoPoint } from '@/engine/isometric/iso-point';
import { COMPONENT_FOOTPRINTS, FLOOR_GEOMETRY } from '@/engine/isometric/rig-geometry';
import type { HardwareCategory } from '@/types/hardware';
import { IsoBox } from './IsoBox';

interface IsoFloorProps {
  activeCategory: HardwareCategory;
}

export function IsoFloor({ activeCategory }: IsoFloorProps) {
  const { x, y, w, d } = FLOOR_GEOMETRY;
  const edgeOutline = formatPoints([
    isoPoint(x - 0.25, y - 0.25, 0),
    isoPoint(x + w + 0.25, y - 0.25, 0),
    isoPoint(x + w + 0.25, y + d + 0.25, 0),
    isoPoint(x - 0.25, y + d + 0.25, 0),
  ]);

  const activeShadow = buildIsoFaces(COMPONENT_FOOTPRINTS[activeCategory]).footprint;

  return (
    <g>
      <polygon
        points={edgeOutline}
        fill="none"
        stroke={ISO_COLORS.muted}
        strokeWidth={1}
        strokeDasharray="4 4"
        opacity={0.55}
      />
      <IsoBox geometry={FLOOR_GEOMETRY} tone="cream" strokeWidth={1.6} />
      <polygon points={activeShadow} fill={ISO_COLORS.ink} opacity={0.18} />
    </g>
  );
}

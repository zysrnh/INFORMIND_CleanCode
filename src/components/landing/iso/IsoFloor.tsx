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
        stroke="#6B625B"
        strokeWidth={1}
        strokeDasharray="4 4"
        opacity={0.55}
      />
      <IsoBox geometry={FLOOR_GEOMETRY} tone="soft" strokeWidth={1.3} />
      <polygon points={activeShadow} fill="#1F1A17" opacity={0.14} />
    </g>
  );
}

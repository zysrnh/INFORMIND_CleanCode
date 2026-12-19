import { ISO_COLORS } from '@/constants/iso-palette';
import { buildIsoCirclePath, buildIsoQuad } from '@/engine/isometric/iso-point';
import { STORAGE_BOX } from '@/engine/isometric/rig-geometry';
import { IsoBox } from './IsoBox';

interface StorageLayerProps {
  isActive: boolean;
}

export function StorageLayer({ isActive }: StorageLayerProps) {
  const { x, y, z, w, d, h } = STORAGE_BOX;
  const topZ = z + h + 0.01;

  const accentStripe = buildIsoQuad([
    [x + 0.35, y + 0.14, topZ],
    [x + 1.35, y + 0.14, topZ],
    [x + 1.35, y + d - 0.14, topZ],
    [x + 0.35, y + d - 0.14, topZ],
  ]);

  return (
    <g>
      <IsoBox geometry={STORAGE_BOX} tone={isActive ? 'accent' : 'cream'} />
      <polygon
        points={accentStripe.points}
        fill={isActive ? ISO_COLORS.accentSoft : ISO_COLORS.accent}
        stroke={ISO_COLORS.ink}
        strokeWidth={1.1}
      />
      <polygon
        points={buildIsoCirclePath([x + w - 0.28, y + d / 2, topZ + 0.01], 0.12, 12)}
        fill={ISO_COLORS.creamLeft}
        stroke={ISO_COLORS.ink}
        strokeWidth={1.1}
      />
    </g>
  );
}

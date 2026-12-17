import { IsoBox } from '@/components/iso/IsoBox';
import { THEME_COLORS } from '@/constants/theme';
import { useProjection } from '@/components/iso/ProjectionContext';

interface SsdModelProps {
  isHighlighted: boolean;
}

export function SsdModel({ isHighlighted }: SsdModelProps) {
  const { isoCircle, isoQuad } = useProjection();
  const x = 1.05;
  const y = 1.25;
  const z = 0.42;
  const topZ = z + 0.16;

  return (
    <g>
      <IsoBox
        position={{ x, y, z }}
        size={{ w: 1.65, d: 0.58, h: 0.15 }}
        tone="ink"
        highlighted={isHighlighted}
      />
      <polygon
        points={isoQuad(
          { x: x + 0.25, y: y + 0.1, z: topZ },
          { x: x + 1.15, y: y + 0.1, z: topZ },
          { x: x + 1.15, y: y + 0.48, z: topZ },
          { x: x + 0.25, y: y + 0.48, z: topZ },
        )}
        fill={THEME_COLORS.orange}
        stroke={THEME_COLORS.ink}
        strokeWidth={1}
      />
      <polygon
        points={isoCircle(x + 1.48, y + 0.29, topZ + 0.01, 0.1, 10)}
        fill={THEME_COLORS.gold}
        stroke={THEME_COLORS.ink}
        strokeWidth={0.9}
      />
    </g>
  );
}

import { IsoBox } from '@/components/iso/IsoBox';
import { THEME_COLORS } from '@/constants/theme';
import { useProjection } from '@/components/iso/ProjectionContext';

interface RamModelProps {
  isHighlighted: boolean;
}

const STICK_XS: readonly number[] = [5.95, 6.75];
const CHIP_YS: readonly number[] = [1.25, 1.95, 2.65, 3.35];

export function RamModel({ isHighlighted }: RamModelProps) {
  const { isoQuad, frontX } = useProjection();
  return (
    <g>
      {(frontX >= 0 ? STICK_XS : [...STICK_XS].reverse()).map((sx) => {
        const side = frontX >= 0 ? sx + 0.24 : sx;
        const goldPins = isoQuad(
          { x: side, y: 1.0, z: 0.54 },
          { x: side, y: 4.05, z: 0.54 },
          { x: side, y: 4.05, z: 0.72 },
          { x: side, y: 1.0, z: 0.72 },
        );

        return (
          <g key={sx}>
            <IsoBox
              position={{ x: sx, y: 0.92, z: 0.52 }}
              size={{ w: 0.24, d: 3.2, h: 1.25 }}
              tone="lilac"
              highlighted={isHighlighted}
            />
            <polygon
              points={goldPins}
              fill={THEME_COLORS.gold}
              stroke={THEME_COLORS.ink}
              strokeWidth={1}
            />
            {CHIP_YS.map((cy) => (
              <polygon
                key={cy}
                points={isoQuad(
                  { x: side, y: cy, z: 0.88 },
                  { x: side, y: cy + 0.44, z: 0.88 },
                  { x: side, y: cy + 0.44, z: 1.48 },
                  { x: side, y: cy, z: 1.48 },
                )}
                fill={THEME_COLORS.ink}
              />
            ))}
          </g>
        );
      })}
    </g>
  );
}

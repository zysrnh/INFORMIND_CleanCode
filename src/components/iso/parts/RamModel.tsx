import { IsoBox } from '@/components/iso/IsoBox';
import { THEME_COLORS } from '@/constants/theme';
import { isoQuad } from '@/engine/iso';

interface RamModelProps {
  isHighlighted: boolean;
}

const STICK_XS: readonly number[] = [5.95, 6.75];
const CHIP_YS: readonly number[] = [1.25, 1.95, 2.65, 3.35];

export function RamModel({ isHighlighted }: RamModelProps) {
  return (
    <g>
      {STICK_XS.map((sx) => {
        const goldPins = isoQuad(
          { x: sx + 0.24, y: 1.0, z: 0.54 },
          { x: sx + 0.24, y: 4.05, z: 0.54 },
          { x: sx + 0.24, y: 4.05, z: 0.72 },
          { x: sx + 0.24, y: 1.0, z: 0.72 },
        );

        return (
          <g key={sx}>
            <IsoBox
              position={{ x: sx, y: 0.92, z: 0.52 }}
              size={{ w: 0.24, d: 3.2, h: 1.25 }}
              tone="teal"
              highlighted={isHighlighted}
            />
            <polygon
              points={goldPins}
              fill={THEME_COLORS.gold}
              stroke={THEME_COLORS.ink}
              strokeWidth={0.9}
            />
            {CHIP_YS.map((cy) => (
              <polygon
                key={cy}
                points={isoQuad(
                  { x: sx + 0.24, y: cy, z: 0.88 },
                  { x: sx + 0.24, y: cy + 0.44, z: 0.88 },
                  { x: sx + 0.24, y: cy + 0.44, z: 1.48 },
                  { x: sx + 0.24, y: cy, z: 1.48 },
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

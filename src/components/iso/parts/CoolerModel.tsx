import { IsoBox } from '@/components/iso/IsoBox';
import { ISO_STROKE, THEME_COLORS } from '@/constants/theme';
import { useProjection } from '@/components/iso/ProjectionContext';

interface CoolerModelProps {
  isHighlighted: boolean;
}

const FIN_ZS: readonly number[] = [1.18, 1.38, 1.58, 1.78, 1.98];
const HEATPIPE_OFFSETS: readonly (readonly [number, number])[] = [
  [3.15, 2.3],
  [3.6, 2.3],
  [4.05, 2.3],
  [3.15, 3.1],
  [3.6, 3.1],
  [4.05, 3.1],
];

export function CoolerModel({ isHighlighted }: CoolerModelProps) {
  const { isoCircle } = useProjection();
  return (
    <g>
      <IsoBox
        position={{ x: 2.85, y: 1.95, z: 0.92 }}
        size={{ w: 1.5, d: 1.5, h: 0.24 }}
        tone="tan"
        strokeWidth={ISO_STROKE.thin}
      />
      {FIN_ZS.map((fz) => (
        <IsoBox
          key={fz}
          position={{ x: 2.75, y: 1.85, z: fz }}
          size={{ w: 1.7, d: 1.7, h: 0.14 }}
          tone="white"
          strokeWidth={1.3}
          highlighted={isHighlighted && fz === 1.98}
        />
      ))}
      {HEATPIPE_OFFSETS.map(([px, py], index) => (
        <polygon
          key={index}
          points={isoCircle(px, py, 2.13, 0.11, 10)}
          fill={THEME_COLORS.orange}
          stroke={THEME_COLORS.ink}
          strokeWidth={1}
        />
      ))}
    </g>
  );
}

import { IsoBox } from '@/components/iso/IsoBox';
import { IsoPipe } from '@/components/iso/IsoPipe';
import { ISO_STROKE, THEME_COLORS } from '@/constants/theme';
import { useProjection } from '@/components/iso/ProjectionContext';

interface PsuModelProps {
  isHighlighted: boolean;
}

const GRILL_YS: readonly number[] = [2.45, 2.85, 3.25, 3.65, 4.05, 4.45];

export function PsuModel({ isHighlighted }: PsuModelProps) {
  const { isoCircle, project, frontX } = useProjection();
  const x = 9.3;
  const y = 2.0;
  const w = 2.55;
  const d = 2.85;
  const topZ = 1.95;

  return (
    <g>
      <IsoPipe
        start={{ x, y: y + 1.0, z: 0.7 }}
        control={{ x: 8.6, y: 2.3, z: 1.55 }}
        end={{ x: 8.15, y: 2.8, z: 0.45 }}
        color={THEME_COLORS.orange}
        thickness={5.5}
      />
      <IsoPipe
        start={{ x, y: y + 2.2, z: 0.75 }}
        control={{ x: 7.9, y: 5.1, z: 1.75 }}
        end={{ x: 6.1, y: 5.1, z: 1.48 }}
        color={THEME_COLORS.cobalt}
        thickness={5}
      />

      <IsoBox
        position={{ x, y, z: 0.05 }}
        size={{ w, d, h: 1.9 }}
        tone="yellow"
        highlighted={isHighlighted}
      />

      {frontX >= 0 &&
        GRILL_YS.map((gy) => {
          const start = project(x + w, gy, 0.58);
          const end = project(x + w, gy, 1.4);
          return (
            <line
              key={gy}
              x1={start.x}
              y1={start.y}
              x2={end.x}
              y2={end.y}
              stroke={THEME_COLORS.ink}
              strokeLinecap="round"
              strokeWidth={3}
            />
          );
        })}
      <polygon
        points={isoCircle(x + w / 2, y + d / 2, topZ + 0.01, 0.88, 20)}
        fill={THEME_COLORS.white}
        stroke={THEME_COLORS.ink}
        strokeWidth={ISO_STROKE.thin}
      />

      {GRILL_YS.map((gy) => {
        const a = project(x + 0.42, gy, topZ + 0.02);
        const b = project(x + w - 0.42, gy, topZ + 0.02);
        return (
          <line
            key={gy}
            x1={a.x}
            y1={a.y}
            x2={b.x}
            y2={b.y}
            stroke={THEME_COLORS.ink}
            strokeWidth={1.5}
          />
        );
      })}
    </g>
  );
}

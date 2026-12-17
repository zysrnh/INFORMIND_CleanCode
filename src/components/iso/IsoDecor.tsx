import { ISO_SHADES, ISO_STROKE, THEME_COLORS } from '@/constants/theme';
import { formatPts } from '@/engine/iso';
import { useProjection } from '@/components/iso/ProjectionContext';
import type { IsoToneName, Vec3 } from '@/types/iso';
import { IsoBox } from './IsoBox';
import { IsoShadow } from './IsoShadow';

interface PyramidProps {
  pos: Vec3;
  base: number;
  height: number;
  tone: IsoToneName;
}

function IsoPyramid({ pos, base, height, tone }: PyramidProps) {
  const { project } = useProjection();
  const apex = project(pos.x + base / 2, pos.y + base / 2, pos.z + height);
  const p1 = project(pos.x, pos.y + base, pos.z);
  const p2 = project(pos.x + base, pos.y + base, pos.z);
  const p3 = project(pos.x + base, pos.y, pos.z);
  const shade = ISO_SHADES[tone];

  return (
    <g stroke={THEME_COLORS.ink} strokeWidth={ISO_STROKE.thin} strokeLinejoin="round">
      <polygon points={formatPts([apex, p1, p2])} fill={shade.top} />
      <polygon points={formatPts([apex, p2, p3])} fill={shade.right} />
    </g>
  );
}

interface SphereProps {
  pos: Vec3;
  radius: number;
  color: string;
}

function IsoSphere({ pos, radius, color }: SphereProps) {
  const { project } = useProjection();
  const pt = project(pos.x, pos.y, pos.z);
  return (
    <g>
      <IsoShadow
        center={{ x: pos.x, y: pos.y, z: pos.z - 0.35 }}
        rx={radius * 0.9}
        ry={radius * 0.45}
      />
      <circle
        cx={pt.x}
        cy={pt.y}
        r={radius}
        fill={color}
        stroke={THEME_COLORS.ink}
        strokeWidth={ISO_STROKE.thin}
      />
      <circle
        cx={pt.x - radius * 0.3}
        cy={pt.y - radius * 0.3}
        r={radius * 0.25}
        fill={THEME_COLORS.white}
      />
    </g>
  );
}

const STAIR_STEPS: readonly number[] = [0, 1, 2];

export function IsoDecor() {
  return (
    <g className="hidden sm:inline">
      {STAIR_STEPS.map((step) => (
        <IsoBox
          key={step}
          position={{ x: -3.2 + step * 0.55, y: 4.9, z: -0.4 + step * 0.2 }}
          size={{ w: 0.55, d: 1.5, h: 0.2 + step * 0.12 }}
          tone={step === 2 ? 'orange' : step === 1 ? 'yellow' : 'cobalt'}
          strokeWidth={ISO_STROKE.thin}
        />
      ))}

      <IsoPyramid pos={{ x: -3.9, y: 1.2, z: 0.35 }} base={0.9} height={1.55} tone="orange" />
      <IsoPyramid pos={{ x: 11.4, y: -0.8, z: 0.35 }} base={0.9} height={1.6} tone="mint" />
      <IsoPyramid pos={{ x: 9.8, y: 6.4, z: -0.1 }} base={0.75} height={1.25} tone="cobalt" />

      <IsoSphere pos={{ x: -2.4, y: 3.1, z: 0.75 }} radius={10} color={THEME_COLORS.cobalt} />
      <IsoSphere pos={{ x: 10.6, y: 0.8, z: 0.75 }} radius={9} color={THEME_COLORS.orange} />
      <IsoSphere pos={{ x: -1.1, y: 7.4, z: 0.25 }} radius={8} color={THEME_COLORS.mint} />
    </g>
  );
}

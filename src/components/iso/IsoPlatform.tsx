import { ISO_STROKE, THEME_COLORS } from '@/constants/theme';
import { useProjection } from '@/components/iso/ProjectionContext';
import type { IsoToneName, Size3, Vec3 } from '@/types/iso';
import { IsoBox } from './IsoBox';

interface IsoPlatformProps {
  position: Vec3;
  size: Size3;
  tone?: IsoToneName;
  gridStep?: number;
}

export function IsoPlatform({ position, size, tone = 'paper', gridStep = 1 }: IsoPlatformProps) {
  const { project } = useProjection();
  const topZ = position.z + size.h;
  const xCount = Math.floor(size.w / gridStep);
  const yCount = Math.floor(size.d / gridStep);

  return (
    <g>
      <IsoBox position={position} size={size} tone={tone} strokeWidth={ISO_STROKE.width} />
      <g stroke={THEME_COLORS.ink} strokeWidth={0.75} opacity={0.14}>
        {Array.from({ length: xCount - 1 }, (_, i) => {
          const gx = position.x + (i + 1) * gridStep;
          const a = project(gx, position.y, topZ);
          const b = project(gx, position.y + size.d, topZ);
          return <line key={`x-${String(i)}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} />;
        })}
        {Array.from({ length: yCount - 1 }, (_, i) => {
          const gy = position.y + (i + 1) * gridStep;
          const a = project(position.x, gy, topZ);
          const b = project(position.x + size.w, gy, topZ);
          return <line key={`y-${String(i)}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} />;
        })}
      </g>
    </g>
  );
}

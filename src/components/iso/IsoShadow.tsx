import { THEME_COLORS } from '@/constants/theme';
import { useProjection } from '@/components/iso/ProjectionContext';
import type { Vec3 } from '@/types/iso';

interface IsoShadowProps {
  center: Vec3;
  rx: number;
  ry: number;
  opacity?: number;
}

export function IsoShadow({ center, rx, ry, opacity = 0.14 }: IsoShadowProps) {
  const { project } = useProjection();
  const pt = project(center.x, center.y, center.z);
  return <ellipse cx={pt.x} cy={pt.y} rx={rx} ry={ry} fill={THEME_COLORS.ink} opacity={opacity} />;
}

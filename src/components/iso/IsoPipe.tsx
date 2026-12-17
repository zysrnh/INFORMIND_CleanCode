import { THEME_COLORS } from '@/constants/theme';
import { useProjection } from '@/components/iso/ProjectionContext';
import type { Vec3 } from '@/types/iso';

interface IsoPipeProps {
  start: Vec3;
  control: Vec3;
  end: Vec3;
  color?: string;
  thickness?: number;
}

export function IsoPipe({
  start,
  control,
  end,
  color = THEME_COLORS.orange,
  thickness = 6,
}: IsoPipeProps) {
  const { project } = useProjection();
  const s = project(start.x, start.y, start.z);
  const c = project(control.x, control.y, control.z);
  const e = project(end.x, end.y, end.z);
  const d = `M ${s.x.toFixed(1)} ${s.y.toFixed(1)} Q ${c.x.toFixed(1)} ${c.y.toFixed(1)} ${e.x.toFixed(1)} ${e.y.toFixed(1)}`;

  return (
    <g fill="none" strokeLinecap="round">
      <path d={d} stroke={THEME_COLORS.ink} strokeWidth={thickness + 4} />
      <path d={d} stroke={color} strokeWidth={thickness} />
    </g>
  );
}

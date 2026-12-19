import {
  CABLE_ROUTES,
  SLEEVE_COLORS as COLORS,
  PLUG_SCALE,
  PLUG_HEIGHT,
  COMB_GAP,
} from '@/constants/cabling';
import { buildCablePath } from '@/engine/isometric/cable-path';
import type { CableId, RoutePoint } from '@/types/cabling';
import { IsoBox } from './IsoBox';
import { useProjection } from './ProjectionContext';

interface IsoPipeProps {
  id: CableId;
  isHighlighted?: boolean;
}
interface CablePlugProps {
  point: RoutePoint;
  width: number;
  color: string;
}

function CablePlug({ point, width, color }: CablePlugProps) {
  const [x, y, z] = point;
  const size = width * PLUG_SCALE;
  const { project } = useProjection();
  const top = project(x, y, z);
  return (
    <g>
      <IsoBox
        position={{ x: x - size / 2, y: y - size / 2, z: z - PLUG_HEIGHT }}
        size={{ w: size, d: size, h: PLUG_HEIGHT }}
        tone="graphite"
        strokeWidth={1}
      />
      <circle
        cx={top.x}
        cy={top.y}
        r={width * 0.39}
        fill={color}
        stroke={COLORS.outline}
        strokeWidth={1.3}
      />
    </g>
  );
}

interface SleeveProps {
  path: string;
  width: number;
  color: string;
}
function Sleeve({ path, width, color }: SleeveProps) {
  const hasComb = width >= 6;
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={path} stroke={COLORS.outline} strokeWidth={width + 2.6} />
      <path d={path} stroke={COLORS.ridge} strokeWidth={width} />
      <path d={path} stroke={COLORS.jacket} strokeWidth={width * 0.8} />
      <path d={path} stroke={color} strokeWidth={width * 0.62} />
      {hasComb && (
        <>
          <path d={path} stroke={COLORS.outline} strokeWidth={width * 0.16} />
          <g strokeLinecap="butt" strokeDasharray={'3 ' + String(COMB_GAP)} strokeDashoffset="-16">
            <path d={path} strokeWidth={width + 2.8} stroke={COLORS.outline} />
            <path d={path} strokeWidth={width} stroke={COLORS.plug} />
          </g>
        </>
      )}
    </g>
  );
}

export function IsoPipe({ id, isHighlighted = false }: IsoPipeProps) {
  const { project } = useProjection();
  const route = CABLE_ROUTES[id];
  const { start, end, width, label } = route;
  const path = buildCablePath(route, project);
  const color = route.color;
  return (
    <g aria-label={label}>
      {isHighlighted && (
        <path
          d={path}
          fill="none"
          stroke={color}
          strokeWidth={width + 6}
          strokeLinecap="round"
          opacity={0.65}
        />
      )}
      <path
        d={path}
        fill="none"
        stroke="transparent"
        strokeWidth={width + 8}
        strokeLinecap="round"
      />
      <CablePlug point={start} color={color} width={width} />
      <Sleeve path={path} color={color} width={width} />
      <CablePlug point={end} color={color} width={width} />
    </g>
  );
}

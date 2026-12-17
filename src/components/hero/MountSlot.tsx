import { useProjection } from '@/components/iso/ProjectionContext';
import { getStep } from '@/constants/assembly';
import { THEME_COLORS } from '@/constants/theme';
import type { MountId, Size3, Vec3 } from '@/types/iso';

const BOUNDS: Partial<Record<MountId, [Vec3, Size3]>> = {
  motherboard: [
    { x: 0.2, y: 0.2, z: 0.08 },
    { w: 8, d: 7.56, h: 0.01 },
  ],
  cpu: [
    { x: 2.75, y: 1.85, z: 0.48 },
    { w: 1.7, d: 1.7, h: 0.01 },
  ],
  ram: [
    { x: 5.7, y: 0.9, z: 0.5 },
    { w: 1.42, d: 3.25, h: 0.01 },
  ],
  gpu: [
    { x: 0.6, y: 4.82, z: 0.44 },
    { w: 5.7, d: 1.94, h: 0.01 },
  ],
  ssd: [
    { x: 1.44, y: 6.87, z: 0.43 },
    { w: 3.23, d: 0.77, h: 0.01 },
  ],
  psu: [
    { x: 8.75, y: 1.1, z: 0.1 },
    { w: 2.9, d: 2.6, h: 0.01 },
  ],
  hdd: [
    { x: 8.76, y: 4.82, z: 0.12 },
    { w: 2.71, d: 1.71, h: 0.01 },
  ],
};

export function MountSlot({ id, active }: { id: MountId; active: boolean }) {
  const { boxFaces, project } = useProjection();
  const { slotCenter } = getStep(id);
  const bounds = BOUNDS[id];
  const pt = project(slotCenter.x, slotCenter.y, bounds?.[0].z ?? slotCenter.z);
  const color = active ? THEME_COLORS.mint : THEME_COLORS.yellow;
  return (
    <>
      {bounds && (
        <polygon
          points={boxFaces(...bounds).top}
          stroke={active ? '#0D8F73' : '#242A3A'}
          strokeDasharray="6 4"
          fill={color}
          fillOpacity={active ? 0.56 : 0.28}
          strokeWidth={1.8}
        />
      )}
      <g transform={'translate(' + [pt.x, pt.y].join(' ') + ')'}>
        <circle r={active ? 16 : 12} fill={color} stroke="#141925" strokeWidth={2} />
        <path d="M-5 0H5 M0 -5V5" stroke="#111723" strokeWidth="2.8" strokeLinecap="round" />
      </g>
    </>
  );
}

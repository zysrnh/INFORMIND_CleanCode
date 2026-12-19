import { useProjection } from '@/components/iso/ProjectionContext';
import { getStep } from '@/constants/assembly';
import { DECK_COLORS } from '@/constants/theme';
import { MOUNT_BOUNDS, DRIVE_MARKER_HEIGHT } from '@/constants/mount-bounds';
import type { MountId, Point2D } from '@/types/iso';

interface MountSlotProps {
  id: MountId;
  active: boolean;
}
export function MountSlot({ id, active }: MountSlotProps) {
  const { boxFaces, project } = useProjection();
  const { slotCenter } = getStep(id);
  const bounds = MOUNT_BOUNDS[id];
  // Lift the markers off the floor so the rail does not block placement.
  const height =
    id === 'psu' || id === 'hdd' ? DRIVE_MARKER_HEIGHT : (bounds?.[0].z ?? slotCenter.z);
  const point = project(slotCenter.x, slotCenter.y, height);
  const color = active ? DECK_COLORS.mint : DECK_COLORS.lilac;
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
      <SlotMarker point={point} active={active} />
    </>
  );
}

export function SlotMarker({ point, active }: { point: Point2D; active: boolean }) {
  const color = active ? DECK_COLORS.mint : DECK_COLORS.lilac;
  return (
    <g transform={'translate(' + [point.x, point.y].join(' ') + ')'}>
      <circle r={active ? 16 : 12} fill={color} stroke="#141925" strokeWidth={2} />
      <path d="M-5 0H5 M0 -5V5" stroke="#111723" strokeWidth="2.8" strokeLinecap="round" />
    </g>
  );
}

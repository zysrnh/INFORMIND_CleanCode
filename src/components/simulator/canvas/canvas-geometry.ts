import {
  CABLE_SAG,
  CONNECTOR_Z,
  PALETTES,
  PSU_CABLE_ORIGIN,
  SLOT_HIT_PADDING,
  TARGET_LIFT_Z,
} from '@/constants/canvas';
import type { PowerConnectorDefinition, SlotDefinition } from '@/constants/slots';
import { getBoxFaces, projectPoint, toPathData } from '@/lib/isometric';
import type { BoardPoint, IsoBoxSpec, LatchSpec } from '@/types/canvas';
import { DEGREES_TO_RADIANS } from '@/lib/isometric';

export type FlatArea = Pick<IsoBoxSpec, 'x' | 'y' | 'width' | 'depth' | 'z'>;

/** Points of a flat (zero-height) rectangle on the board plane. */
export function getFlatAreaPoints(area: FlatArea): string {
  return getBoxFaces({ ...area, height: 0, palette: PALETTES.caseFloor }).top;
}

export function getSlotArea(slot: SlotDefinition, padding: number = SLOT_HIT_PADDING): FlatArea {
  return {
    x: slot.x - padding,
    y: slot.y - padding,
    width: slot.width + padding * 2,
    depth: slot.height + padding * 2,
    z: slot.baseZ + TARGET_LIFT_Z,
  };
}

export function getConnectorArea(connector: PowerConnectorDefinition, size: number): FlatArea {
  const half = size / 2;
  return {
    x: connector.x - half,
    y: connector.y - half,
    width: size,
    depth: size,
    z: CONNECTOR_Z + TARGET_LIFT_Z,
  };
}

/** Latch swings in the plane of its direction and the z axis, so an opening lever lifts up. */
export function getLatchPath({ pivot, direction, length, z }: LatchSpec, deg: number): string {
  const radians = deg * DEGREES_TO_RADIANS;
  const reach = length * Math.cos(radians);
  const end: BoardPoint = [pivot[0] + direction[0] * reach, pivot[1] + direction[1] * reach];
  return toPathData([projectPoint(pivot, z), projectPoint(end, z + length * Math.sin(radians))]);
}

export function getCablePath(target: BoardPoint, targetZ: number): string {
  const [startX, startY] = projectPoint(PSU_CABLE_ORIGIN.point, PSU_CABLE_ORIGIN.z);
  const [endX, endY] = projectPoint(target, targetZ);
  const controlX = (startX + endX) / 2 + CABLE_SAG.x;
  const controlY = (startY + endY) / 2 + CABLE_SAG.y;
  const format = (value: number) => value.toFixed(1);
  return `M${format(startX)} ${format(startY)} Q${format(controlX)} ${format(controlY)} ${format(endX)} ${format(endY)}`;
}

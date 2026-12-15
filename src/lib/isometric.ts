import { ISO_PROJECTION } from '@/constants/canvas';
import type { BoardPoint, IsoBoxSpec, ScreenPoint } from '@/types/canvas';

export const DEGREES_TO_RADIANS = Math.PI / 180;

export function projectPoint(point: BoardPoint, z: number): ScreenPoint {
  const [x, y] = point;
  const { scaleX, scaleY, originX, originY } = ISO_PROJECTION;
  return [scaleX * (x - y) + originX, scaleY * (x + y) + originY - z];
}

const formatPoint = ([x, y]: ScreenPoint): string => `${x.toFixed(1)},${y.toFixed(1)}`;

/** Value for an SVG `points` attribute. */
export function toPointList(points: readonly ScreenPoint[]): string {
  return points.map(formatPoint).join(' ');
}

/** Closed SVG path, usable as an animatable `d` value. */
export function toPathData(points: readonly ScreenPoint[]): string {
  return `M${points.map(formatPoint).join(' L')} Z`;
}

export function rotatePoint(point: BoardPoint, center: BoardPoint, deg: number): BoardPoint {
  const angle = deg * DEGREES_TO_RADIANS;
  const dx = point[0] - center[0];
  const dy = point[1] - center[1];
  return [
    center[0] + dx * Math.cos(angle) - dy * Math.sin(angle),
    center[1] + dx * Math.sin(angle) + dy * Math.cos(angle),
  ];
}

export interface BoxFaces {
  top: string;
  left: string;
  right: string;
}

/** Faces at max-y (left) and max-x (right) are the ones facing the viewer. */
export function getBoxFaces({ x, y, width, depth, z, height }: IsoBoxSpec): BoxFaces {
  const topZ = z + height;
  const corner = (cx: number, cy: number, cz: number) => projectPoint([cx, cy], cz);
  return {
    top: toPointList([
      corner(x, y, topZ),
      corner(x + width, y, topZ),
      corner(x + width, y + depth, topZ),
      corner(x, y + depth, topZ),
    ]),
    left: toPointList([
      corner(x, y + depth, z),
      corner(x + width, y + depth, z),
      corner(x + width, y + depth, topZ),
      corner(x, y + depth, topZ),
    ]),
    right: toPointList([
      corner(x + width, y, z),
      corner(x + width, y + depth, z),
      corner(x + width, y + depth, topZ),
      corner(x + width, y, topZ),
    ]),
  };
}

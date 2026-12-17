import type { BoxFaces, Point2D, Size3, Vec3 } from '@/types/iso';

export const DIORAMA_VIEWBOX = '105 55 885 495';

const COS_30 = Math.cos(Math.PI / 6);
const SIN_30 = 0.5;
const SCALE = 29;
const ORIGIN_X = 520;
const ORIGIN_Y = 215;

export function project(x: number, y: number, z = 0): Point2D {
  return {
    x: ORIGIN_X + (x - y) * COS_30 * SCALE,
    y: ORIGIN_Y + (x + y) * SIN_30 * SCALE - z * SCALE,
  };
}

export function formatPts(points: readonly Point2D[]): string {
  return points.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
}

export function boxFaces(pos: Vec3, size: Size3): BoxFaces {
  const { x, y, z } = pos;
  const { w, d, h } = size;

  const top = [
    project(x, y, z + h),
    project(x + w, y, z + h),
    project(x + w, y + d, z + h),
    project(x, y + d, z + h),
  ];
  const left = [
    project(x, y + d, z + h),
    project(x + w, y + d, z + h),
    project(x + w, y + d, z),
    project(x, y + d, z),
  ];
  const right = [
    project(x + w, y, z + h),
    project(x + w, y + d, z + h),
    project(x + w, y + d, z),
    project(x + w, y, z),
  ];

  return {
    top: formatPts(top),
    left: formatPts(left),
    right: formatPts(right),
  };
}

export function isoCircle(
  cx: number,
  cy: number,
  z: number,
  radius: number,
  segments = 20,
): string {
  const points: Point2D[] = [];
  for (let i = 0; i < segments; i += 1) {
    const angle = (i / segments) * Math.PI * 2;
    points.push(project(cx + Math.cos(angle) * radius, cy + Math.sin(angle) * radius, z));
  }
  return formatPts(points);
}

export function isoQuad(a: Vec3, b: Vec3, c: Vec3, d: Vec3): string {
  return formatPts([
    project(a.x, a.y, a.z),
    project(b.x, b.y, b.z),
    project(c.x, c.y, c.z),
    project(d.x, d.y, d.z),
  ]);
}

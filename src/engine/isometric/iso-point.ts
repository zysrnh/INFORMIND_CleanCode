export interface IsoPoint2D {
  x: number;
  y: number;
}

export interface IsoBoxGeometry {
  x: number;
  y: number;
  z: number;
  w: number;
  d: number;
  h: number;
}

export interface IsoBoxFaces {
  top: string;
  left: string;
  right: string;
  footprint: string;
}

export interface IsoQuad {
  points: string;
}

export const ISO_VIEWBOX = '0 0 640 410';

const COS_30 = Math.cos(Math.PI / 6);
const SIN_30 = 0.5;
const UNIT = 24;
const ORIGIN_X = 285;
const ORIGIN_Y = 92;

export function isoPoint(x: number, y: number, z = 0): IsoPoint2D {
  return {
    x: ORIGIN_X + (x - y) * COS_30 * UNIT,
    y: ORIGIN_Y + (x + y) * SIN_30 * UNIT - z * UNIT,
  };
}

export function formatPoints(points: readonly IsoPoint2D[]): string {
  return points.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
}

export function buildIsoFaces(box: IsoBoxGeometry): IsoBoxFaces {
  const { x, y, z, w, d, h } = box;
  const top = [
    isoPoint(x, y, z + h),
    isoPoint(x + w, y, z + h),
    isoPoint(x + w, y + d, z + h),
    isoPoint(x, y + d, z + h),
  ];
  const left = [
    isoPoint(x, y + d, z + h),
    isoPoint(x + w, y + d, z + h),
    isoPoint(x + w, y + d, z),
    isoPoint(x, y + d, z),
  ];
  const right = [
    isoPoint(x + w, y, z + h),
    isoPoint(x + w, y + d, z + h),
    isoPoint(x + w, y + d, z),
    isoPoint(x + w, y, z),
  ];
  const footprint = [
    isoPoint(x, y, 0),
    isoPoint(x + w, y, 0),
    isoPoint(x + w, y + d, 0),
    isoPoint(x, y + d, 0),
  ];

  return {
    top: formatPoints(top),
    left: formatPoints(left),
    right: formatPoints(right),
    footprint: formatPoints(footprint),
  };
}

export function buildIsoCirclePath(
  cx: number,
  cy: number,
  z: number,
  radius: number,
  segments = 24,
): string {
  const pts: IsoPoint2D[] = [];
  for (let i = 0; i < segments; i += 1) {
    const angle = (i / segments) * Math.PI * 2;
    pts.push(isoPoint(cx + Math.cos(angle) * radius, cy + Math.sin(angle) * radius, z));
  }
  return formatPoints(pts);
}

export function buildIsoQuad(
  p1: readonly [number, number, number],
  p2: readonly [number, number, number],
  p3: readonly [number, number, number],
  p4: readonly [number, number, number],
): IsoQuad {
  return {
    points: formatPoints([
      isoPoint(p1[0], p1[1], p1[2]),
      isoPoint(p2[0], p2[1], p2[2]),
      isoPoint(p3[0], p3[1], p3[2]),
      isoPoint(p4[0], p4[1], p4[2]),
    ]),
  };
}

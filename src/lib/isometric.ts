export interface IsoPoint {
  x: number;
  y: number;
}

export interface IsoBoxSpec {
  x: number;
  y: number;
  z: number;
  w: number;
  d: number;
  h: number;
  color: string;
}

export interface ProjectedFaces {
  top: string;
  left: string;
  right: string;
  topFill: string;
  leftFill: string;
  rightFill: string;
}

const TILE_W = 42;
const TILE_H = 21;
const UNIT_Z = 20;
const ORIGIN_X = 210;
const ORIGIN_Y = 95;

export function projectIso(x: number, y: number, z: number): IsoPoint {
  return {
    x: ORIGIN_X + (x - y) * (TILE_W / 2),
    y: ORIGIN_Y + (x + y) * (TILE_H / 2) - z * UNIT_Z,
  };
}

function toPolygonPoints(points: readonly IsoPoint[]): string {
  return points.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
}

function shadeHex(hex: string, factor: number): string {
  const num = parseInt(hex.slice(1), 16);
  const channel = (shift: number): number =>
    Math.min(255, Math.round(((num >> shift) & 255) * factor));
  return `rgb(${String(channel(16))}, ${String(channel(8))}, ${String(channel(0))})`;
}

export function buildIsoBoxFaces(box: IsoBoxSpec): ProjectedFaces {
  const { x, y, z, w, d, h, color } = box;
  const top = [
    projectIso(x, y, z + h),
    projectIso(x + w, y, z + h),
    projectIso(x + w, y + d, z + h),
    projectIso(x, y + d, z + h),
  ];
  const left = [
    projectIso(x, y + d, z + h),
    projectIso(x + w, y + d, z + h),
    projectIso(x + w, y + d, z),
    projectIso(x, y + d, z),
  ];
  const right = [
    projectIso(x + w, y, z + h),
    projectIso(x + w, y + d, z + h),
    projectIso(x + w, y + d, z),
    projectIso(x + w, y, z),
  ];

  return {
    top: toPolygonPoints(top),
    left: toPolygonPoints(left),
    right: toPolygonPoints(right),
    topFill: color,
    leftFill: shadeHex(color, 0.8),
    rightFill: shadeHex(color, 0.62),
  };
}

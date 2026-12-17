import { ORBIT } from '@/constants/orbit';
import type { BoxFaces, Point2D, Size3, Vec3 } from '@/types/iso';

export const DIORAMA_VIEWBOX = '105 55 885 495';
const COS_30 = Math.cos(Math.PI / 6);
const SCALE = 29;
// Screen radii of a unit disk stay constant throughout the horizontal orbit.
export const UNIT_DISK = { x: SCALE * COS_30 * Math.SQRT2, y: SCALE / Math.SQRT2 };
const ORIGIN_X = 520;
const ORIGIN_Y = 215;

// Orbit around the centre of the white base. Zero degrees matches the landing illustration.
const PIVOT_X = 6;
const PIVOT_Y = 3.6;
export const PLATFORM_CENTER = {
  x: ORIGIN_X + (PIVOT_X - PIVOT_Y) * COS_30 * SCALE,
  y: ORIGIN_Y + ((PIVOT_X + PIVOT_Y) * SCALE) / 2,
};

export const ORBIT_VIEWBOX = [
  PLATFORM_CENTER.x - ORBIT.fitWidth / 2,
  PLATFORM_CENTER.y - ORBIT.centerOffsetY - ORBIT.fitHeight / 2,
  ORBIT.fitWidth,
  ORBIT.fitHeight,
].join(' ');

export function formatPts(points: Point2D[]): string {
  return points.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
}

type ProjectPoint = (x: number, y: number, z?: number) => Point2D;

function createProjector(frontX: number, frontY: number): ProjectPoint {
  return (x, y, z = 0) => {
    const dx = x - PIVOT_X;
    const dy = y - PIVOT_Y;
    return {
      x: PLATFORM_CENTER.x + (dx * frontY - dy * frontX) * COS_30 * SCALE,
      y: PLATFORM_CENTER.y + ((dx * frontX + dy * frontY) / 2 - z) * SCALE,
    };
  };
}

function buildFaces(project: ProjectPoint, xIsNear: boolean, yIsNear: boolean) {
  return ({ x, y, z }: Vec3, { w, d, h }: Size3): BoxFaces => {
    const nearX = xIsNear ? x + w : x;
    const nearY = yIsNear ? y + d : y;
    const farX = xIsNear ? x : x + w;
    const farY = yIsNear ? y : y + d;
    const upper = z + h;
    const front = project(nearX, nearY, upper);
    const bottom = project(nearX, nearY, z);
    const alongX = project(farX, nearY, upper);
    const alongY = project(nearX, farY, upper);
    const xEdge = formatPts([alongX, front, bottom, project(farX, nearY, z)]);
    const yEdge = formatPts([alongY, front, bottom, project(nearX, farY, z)]);
    return {
      top: formatPts([front, alongX, project(farX, farY, upper), alongY]),
      left: xIsNear === yIsNear ? xEdge : yEdge,
      right: xIsNear === yIsNear ? yEdge : xEdge,
    };
  };
}

function createCircle(project: ProjectPoint) {
  return (cx: number, cy: number, z: number, radius: number, segments = 20): string => {
    const points = Array.from({ length: segments }, (_, index) => {
      const angle = (index / segments) * Math.PI * 2;
      return project(cx + Math.cos(angle) * radius, cy + Math.sin(angle) * radius, z);
    });
    return formatPts(points);
  };
}

export function createProjection(degrees: number) {
  const radians = ((degrees % 360) * Math.PI) / 180;
  const frontX = Math.cos(radians) - Math.sin(radians);
  const frontY = Math.cos(radians) + Math.sin(radians);
  const project = createProjector(frontX, frontY);
  return {
    project,
    frontX,
    frontY,
    boxFaces: buildFaces(project, frontX >= 0, frontY >= 0),
    isoCircle: createCircle(project),
    isoQuad: (a: Vec3, b: Vec3, c: Vec3, d: Vec3) =>
      formatPts([a, b, c, d].map(({ x, y, z }) => project(x, y, z))),
  };
}

export const DEFAULT_PROJECTION = createProjection(0);

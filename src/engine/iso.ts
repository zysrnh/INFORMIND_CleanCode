import { ORBIT } from '@/constants/orbit';
import type { BoxFaces, Point2D, Size3, Vec3 } from '@/types/iso';

export const DIORAMA_VIEWBOX = '105 55 885 495';
export function clampElevation(degrees: number) {
  return Math.min(ORBIT.maxElevation, Math.max(ORBIT.minElevation, degrees));
}

export function alignedTopAngle(angle: number) {
  const quarter = ORBIT.fullTurn / 4;
  return Math.round((angle - ORBIT.step) / quarter) * quarter + ORBIT.step;
}

function cameraBasis(tilt: number) {
  if (tilt >= ORBIT.maxElevation) return { x: ORBIT.gridUnit, y: ORBIT.gridUnit, height: 0 };
  const elevation = (clampElevation(tilt) * Math.PI) / 180;
  return {
    x: ORBIT.gridUnit,
    y: ORBIT.gridUnit * Math.sin(elevation),
    height: ORBIT.gridUnit * Math.cos(elevation),
  };
}

// The centre stays fixed while the chassis orbits around its vertical axis.
const PIVOT = 5.4;
export const PLATFORM_CENTER = { x: 580, y: 335 };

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

function createProjector(
  frontX: number,
  frontY: number,
  basis: ReturnType<typeof cameraBasis>,
): ProjectPoint {
  return (x, y, z = 0) => {
    const dx = x - PIVOT;
    const dy = y - PIVOT;
    return {
      x: PLATFORM_CENTER.x + ((dx * frontY - dy * frontX) * basis.x) / Math.SQRT2,
      y:
        PLATFORM_CENTER.y + ((dx * frontX + dy * frontY) * basis.y) / Math.SQRT2 - z * basis.height,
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
  return ({ x: cx, y: cy, z }: Vec3, radius: number, segments = 20): string => {
    const points = Array.from({ length: segments }, (_, index) => {
      const angle = (index / segments) * Math.PI * 2;
      return project(cx + Math.cos(angle) * radius, cy + Math.sin(angle) * radius, z);
    });
    return formatPts(points);
  };
}

// Fit the longest diagonal at this elevation so horizontal drags never change zoom.
export function orbitTransform(tilt: number, previewScale = 1) {
  const basis = cameraBasis(tilt);
  const projectedHeight =
    ORBIT.chassisWidth * Math.SQRT2 * basis.y + ORBIT.chassisHeight * basis.height;
  const scale = Math.min(1, (ORBIT.fitHeight - 12) / (projectedHeight * previewScale));
  const lift = (ORBIT.centerOffsetY * basis.height) / cameraBasis(ORBIT.elevation).height;
  const { x, y } = PLATFORM_CENTER;
  return (
    'translate(' +
    [x, y - ORBIT.centerOffsetY].join(' ') +
    ') scale(' +
    String(scale) +
    ') translate(' +
    [-x, lift - y].join(' ') +
    ')'
  );
}

export function createProjection(degrees: number, tilt = ORBIT.elevation) {
  const radians = ((degrees % ORBIT.fullTurn) * Math.PI) / 180;
  const axis = radians - Math.PI / 4;
  // An edge-on face has no visible surface. Remove trigonometric roundoff.
  const frontX = Math.abs(Math.sin(axis)) < 1e-10 ? 0 : -Math.SQRT2 * Math.sin(axis);
  const frontY = Math.abs(Math.cos(axis)) < 1e-10 ? 0 : Math.SQRT2 * Math.cos(axis);
  const basis = cameraBasis(tilt);
  const project = createProjector(frontX, frontY, basis);
  return {
    project,
    basis,
    frontX,
    frontY,
    boxFaces: buildFaces(project, frontX >= 0, frontY >= 0),
    isoCircle: createCircle(project),
  };
}

export const DEFAULT_PROJECTION = createProjection(0);

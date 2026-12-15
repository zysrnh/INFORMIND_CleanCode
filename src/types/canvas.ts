import type { HardwareCategory } from './hardware';

/** Point on the flat motherboard plane (board units, before isometric projection). */
export type BoardPoint = readonly [x: number, y: number];

/** Point in SVG viewBox space after isometric projection. */
export type ScreenPoint = readonly [x: number, y: number];

export interface IsoPalette {
  top: string;
  left: string;
  right: string;
}

export interface IsoBoxSpec {
  x: number;
  y: number;
  width: number;
  depth: number;
  z: number;
  height: number;
  palette: IsoPalette;
}

export interface IsoMarkerSpec {
  points: readonly BoardPoint[];
  center: BoardPoint;
  z: number;
  color: string;
}

export interface HardwareVisual {
  boxes: readonly IsoBoxSpec[];
  markers: readonly IsoMarkerSpec[];
}

export interface LatchSpec {
  category: HardwareCategory;
  pivot: BoardPoint;
  direction: BoardPoint;
  length: number;
  z: number;
  closedDeg: number;
  openDeg: number;
}

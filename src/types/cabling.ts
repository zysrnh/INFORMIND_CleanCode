import type { PowerConnectorId } from './build';
import type { MountId } from './iso';

export type CableId =
  | PowerConnectorId
  | 'sata_power'
  | 'sata_data'
  | 'cooler_pwm'
  | 'front_fans'
  | 'roof_pwm'
  | 'front_panel'
  | 'rear_pwm';
export type RoutePoint = readonly [x: number, y: number, z: number];
export interface CableRoute {
  label: string;
  purpose: string;
  color: string;
  width: number;
  requires: readonly MountId[];
  start: RoutePoint;
  behindTray?: { entry: RoutePoint; exit: RoutePoint; guide: RoutePoint };
  bends: readonly RoutePoint[];
  end: RoutePoint;
}

export type WiringLayer = 'floor' | 'board' | 'high';

import type { HardwareCategory } from '@/types/hardware';
import type { IsoBoxGeometry } from './iso-point';

export const FLOOR_GEOMETRY: IsoBoxGeometry = {
  x: -0.7,
  y: -0.7,
  z: -0.22,
  w: 13.0,
  d: 8.6,
  h: 0.22,
};

export const MOTHERBOARD_BOX: IsoBoxGeometry = {
  x: 0,
  y: 0,
  z: 0,
  w: 8.5,
  d: 7.2,
  h: 0.3,
};

export const CPU_SOCKET_BOX: IsoBoxGeometry = {
  x: 2.6,
  y: 1.75,
  z: 0.3,
  w: 2.3,
  d: 2.3,
  h: 0.1,
};

export const CPU_BOX: IsoBoxGeometry = {
  x: 2.85,
  y: 2.0,
  z: 0.4,
  w: 1.8,
  d: 1.8,
  h: 0.32,
};

export const RAM_STICKS: readonly IsoBoxGeometry[] = [
  { x: 5.75, y: 0.9, z: 0.34, w: 0.36, d: 3.45, h: 1.4 },
  { x: 6.45, y: 0.9, z: 0.34, w: 0.36, d: 3.45, h: 1.4 },
];

export const STORAGE_BOX: IsoBoxGeometry = {
  x: 0.65,
  y: 0.75,
  z: 0.32,
  w: 2.25,
  d: 0.78,
  h: 0.16,
};

export const GPU_BOX: IsoBoxGeometry = {
  x: 0.65,
  y: 4.95,
  z: 0.42,
  w: 6.1,
  d: 1.65,
  h: 0.95,
};

export const PSU_BOX: IsoBoxGeometry = {
  x: 9.15,
  y: 2.1,
  z: 0,
  w: 2.55,
  d: 2.95,
  h: 1.9,
};

export const COMPONENT_FOOTPRINTS: Readonly<Record<HardwareCategory, IsoBoxGeometry>> = {
  motherboard: MOTHERBOARD_BOX,
  cpu: CPU_BOX,
  ram: { x: 5.75, y: 0.9, z: 0, w: 1.06, d: 3.45, h: 0.1 },
  storage: STORAGE_BOX,
  gpu: GPU_BOX,
  psu: PSU_BOX,
};

export const RIG_RENDER_ORDER: readonly HardwareCategory[] = [
  'motherboard',
  'storage',
  'cpu',
  'ram',
  'gpu',
  'psu',
];

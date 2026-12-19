import type { MountId, Size3, Vec3 } from '@/types/iso';
export const DRIVE_MARKER_HEIGHT = 1.12;
export const MOUNT_BOUNDS: Partial<Record<MountId, [Vec3, Size3]>> = {
  motherboard: [
    { x: 0.2, y: 0.2, z: 0.08 },
    { w: 8, d: 8, h: 0.01 },
  ],
  cpu: [
    { x: 2.75, y: 1.85, z: 0.48 },
    { w: 1.7, d: 1.7, h: 0.01 },
  ],
  ram: [
    { x: 5.7, y: 0.9, z: 0.5 },
    { w: 1.42, d: 3.25, h: 0.01 },
  ],
  gpu: [
    { x: 1.01, y: 5.12, z: 0.44 },
    { w: 4.35, d: 0.38, h: 0.01 },
  ],
  ssd: [
    { x: 1.44, y: 6.87, z: 0.43 },
    { w: 3.23, d: 0.77, h: 0.01 },
  ],
  psu: [
    { x: -0.25, y: 8.36, z: 0.1 },
    { w: 3.38, d: 3.03, h: 0.01 },
  ],
  hdd: [
    { x: 7.32, y: 8.96, z: 0.12 },
    { w: 3.13, d: 2.09, h: 0.01 },
  ],
};

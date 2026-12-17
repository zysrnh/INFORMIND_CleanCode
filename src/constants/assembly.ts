import type { MountId, HeroPartId } from '@/types/iso';
import { HERO_STEPS } from './heroSteps';

// Parents precede children so a single pass can detach dependent hardware.
export const MOUNT_ORDER: readonly MountId[] = [
  'motherboard',
  'cpu',
  'paste',
  'cooler',
  'ram',
  'ssd',
  'psu',
  'hdd',
  'gpu',
  'fans',
  'topfans',
  'cables',
];

export const REQUIRES: Record<MountId, readonly MountId[]> = {
  motherboard: [],
  cpu: ['motherboard'],
  paste: ['cpu'],
  cooler: ['paste'],
  ram: ['motherboard'],
  ssd: ['motherboard'],
  gpu: ['motherboard'],
  psu: [],
  hdd: [],
  fans: [],
  topfans: [],
  cables: ['psu', 'motherboard', 'gpu'],
};

export const START_REQUIRED: readonly MountId[] = [
  'motherboard',
  'cpu',
  'paste',
  'cooler',
  'ram',
  'psu',
  'gpu',
  'cables',
];
export const ASSEMBLY_DRAG = 'application/x-edurig-part';

export function getStep(id: HeroPartId) {
  const found = HERO_STEPS.find((step) => step.partId === id);
  if (!found) throw new Error('Missing hardware description for ' + id);
  return found;
}

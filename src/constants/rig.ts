import type { HardwareCategory } from '@/types/hardware';
import type { MountId } from '@/types/iso';
import { GHOST_HOVER_OFFSET_PX, GHOST_BOB_PX } from './animation';
import { THEME_COLORS } from './theme';

export const RIG_LAYERS: readonly (HardwareCategory | 'cables')[] = [
  'motherboard',
  'cpu',
  'ram',
  'gpu',
  'storage',
  'psu',
  'cables',
];
export const SLOT_BADGE_HEIGHT = 2.3;
export const CONNECTOR_MARKER_HEIGHT = 0.35;
export const POST_BADGES = {
  passed: { label: 'POST · PASS', color: THEME_COLORS.mint },
  failed: { label: 'POST · FAIL', color: THEME_COLORS.orange },
  running: { label: 'POST · RUN', color: THEME_COLORS.yellow },
};
export const SIMULATOR_VIEWBOX = '250 6 660 575';
export const HOVER_KEYFRAMES = [
  -GHOST_HOVER_OFFSET_PX,
  -GHOST_HOVER_OFFSET_PX - GHOST_BOB_PX,
  -GHOST_HOVER_OFFSET_PX,
];

export const CATEGORY_TO_MOUNT: Record<HardwareCategory, Exclude<MountId, 'cables'>> = {
  motherboard: 'motherboard',
  cpu: 'cpu',
  ram: 'ram',
  storage: 'ssd',
  gpu: 'gpu',
  psu: 'psu',
};

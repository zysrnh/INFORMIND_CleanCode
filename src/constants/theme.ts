import type { IsoToneName } from '@/types/iso';

export interface ShadeSet {
  top: string;
  left: string;
  right: string;
}

export const THEME_COLORS = {
  ink: '#1F1A17',
  paper: '#F9F7F2',
  gridLine: '#EDE9E0',
  white: '#FFFFFF',
  muted: '#6B625B',
  orange: '#E0875B',
  orangeTint: '#F5DCCB',
  teal: '#5E9C85',
  tealTint: '#D6E8E0',
  tealDark: '#366556',
  tan: '#D4B88A',
  tanTint: '#EFE6D3',
  gold: '#D9A738',
} as const;

export const ISO_STROKE = {
  width: 2.2,
  thin: 1.4,
  highlight: '#E0875B',
  ink: THEME_COLORS.ink,
} as const;

export const HERO_MOTION = {
  cycleIntervalMs: 4000,
  entranceStaggerSec: 0.08,
  explodedLiftPx: -26,
  hoverLiftPx: -8,
  snapSpring: { type: 'spring' as const, stiffness: 320, damping: 24, mass: 0.7 },
  fanSpinDurationSec: 5.5,
} as const;

function shadeHex(hex: string, factor: number): string {
  const num = parseInt(hex.slice(1), 16);
  const channel = (shift: number): number =>
    Math.min(255, Math.max(0, Math.round(((num >> shift) & 255) * factor)));
  return `rgb(${String(channel(16))}, ${String(channel(8))}, ${String(channel(0))})`;
}

function createShadeSet(
  baseHex: string,
  topFactor = 1.08,
  leftFactor = 0.9,
  rightFactor = 0.74,
): ShadeSet {
  return {
    top: shadeHex(baseHex, topFactor),
    left: shadeHex(baseHex, leftFactor),
    right: shadeHex(baseHex, rightFactor),
  };
}

export const ISO_SHADES: Readonly<Record<IsoToneName, ShadeSet>> = {
  paper: createShadeSet(THEME_COLORS.paper, 1.02, 0.94, 0.85),
  white: createShadeSet(THEME_COLORS.white, 1.0, 0.95, 0.88),
  orange: createShadeSet(THEME_COLORS.orange, 1.08, 0.92, 0.76),
  teal: createShadeSet(THEME_COLORS.teal, 1.1, 0.9, 0.72),
  tealDark: createShadeSet(THEME_COLORS.tealDark, 1.12, 0.88, 0.7),
  tan: createShadeSet(THEME_COLORS.tan, 1.08, 0.92, 0.78),
  ink: createShadeSet('#3D3530', 1.12, 0.85, 0.62),
};

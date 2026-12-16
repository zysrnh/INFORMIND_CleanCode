import type { IsoToneName, PopAccentKey } from '@/types/iso';

export interface ShadeSet {
  top: string;
  left: string;
  right: string;
}

export const THEME_COLORS = {
  ink: '#141210',
  paper: '#FAF7F0',
  gridLine: '#D6E4FF',
  white: '#FFFFFF',
  muted: '#524B45',
  orange: '#FF6B2B',
  orangeTint: '#FFE2D4',
  teal: '#2EE09A',
  tealTint: '#CFF9E6',
  tealDark: '#1D6B56',
  tan: '#F4C95D',
  tanTint: '#FFF4B8',
  gold: '#FFC833',
  cobalt: '#4B8BFF',
  cobaltTint: '#DBE8FF',
  yellow: '#FFE14D',
  yellowTint: '#FFF4B8',
  lilac: '#C7A6FF',
  lilacTint: '#EEE4FF',
  mint: '#2EE09A',
  mintTint: '#CFF9E6',
} as const;

export const POP_ACCENT_STYLES: Readonly<
  Record<PopAccentKey, { bg: string; softBg: string; text: string }>
> = {
  blue: { bg: 'bg-pop-blue', softBg: 'bg-pop-blue-soft', text: 'text-ink' },
  yellow: { bg: 'bg-pop-yellow', softBg: 'bg-pop-yellow-soft', text: 'text-ink' },
  orange: { bg: 'bg-pop-orange', softBg: 'bg-pop-orange-soft', text: 'text-ink' },
  mint: { bg: 'bg-pop-mint', softBg: 'bg-pop-mint-soft', text: 'text-ink' },
  lilac: { bg: 'bg-pop-lilac', softBg: 'bg-pop-lilac-soft', text: 'text-ink' },
};

export const ISO_STROKE = {
  width: 2.3,
  thin: 1.5,
  highlight: '#FF6B2B',
  ink: THEME_COLORS.ink,
} as const;

export const HERO_MOTION = {
  cycleIntervalMs: 4200,
  entranceStaggerSec: 0.07,
  explodedLiftPx: -28,
  hoverLiftPx: -10,
  snapSpring: { type: 'spring' as const, stiffness: 340, damping: 24, mass: 0.7 },
  fanSpinDurationSec: 4.8,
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
  leftFactor = 0.88,
  rightFactor = 0.72,
): ShadeSet {
  return {
    top: shadeHex(baseHex, topFactor),
    left: shadeHex(baseHex, leftFactor),
    right: shadeHex(baseHex, rightFactor),
  };
}

export const ISO_SHADES: Readonly<Record<IsoToneName, ShadeSet>> = {
  paper: createShadeSet(THEME_COLORS.paper, 1.02, 0.94, 0.85),
  white: createShadeSet(THEME_COLORS.white, 1.0, 0.94, 0.86),
  orange: createShadeSet(THEME_COLORS.orange, 1.06, 0.9, 0.74),
  teal: createShadeSet(THEME_COLORS.teal, 1.06, 0.88, 0.72),
  tealDark: createShadeSet(THEME_COLORS.tealDark, 1.15, 0.88, 0.68),
  tan: createShadeSet(THEME_COLORS.tan, 1.06, 0.9, 0.76),
  ink: createShadeSet('#322C28', 1.15, 0.82, 0.56),
  cobalt: createShadeSet(THEME_COLORS.cobalt, 1.08, 0.88, 0.72),
  yellow: createShadeSet(THEME_COLORS.yellow, 1.04, 0.9, 0.76),
  lilac: createShadeSet(THEME_COLORS.lilac, 1.06, 0.88, 0.74),
  mint: createShadeSet(THEME_COLORS.mint, 1.06, 0.88, 0.72),
};

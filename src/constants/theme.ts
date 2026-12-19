import type { IsoToneName, PopAccentKey } from '@/types/iso';

export interface ShadeSet {
  top: string;
  left: string;
  right: string;
}

export const THEME_COLORS = {
  ink: '#1C1917',
  paper: '#FDF9F3',
  gridLine: '#EDE5D8',
  white: '#FFFFFF',
  muted: '#5F5852',
  orange: '#FF7A6B',
  orangeTint: '#FFE3DF',
  teal: '#4FD1B5',
  tealTint: '#D6F7EF',
  tealDark: '#287A68',
  tan: '#F4CF6D',
  tanTint: '#FFF6C9',
  gold: '#FFD24C',
  cobalt: '#7BB8FF',
  cobaltTint: '#E3F0FF',
  yellow: '#FFE566',
  yellowTint: '#FFF6C9',
  lilac: '#A68BFF',
  lilacTint: '#EDE6FF',
  mint: '#4FD1B5',
  mintTint: '#D6F7EF',
  blush: '#FFD6D6',
} as const;

// SVG ornaments share the same scoped CSS colors as the landing page controls.
export const DECK_COLORS = {
  ink: 'var(--ink)',
  paper: 'var(--paper)',
  white: 'var(--surface)',
  blue: 'var(--pop-blue)',
  lilac: 'var(--pop-lilac)',
  silver: 'var(--pop-blue-soft)',
  mint: 'var(--pop-mint)',
  gold: 'var(--pop-yellow)',
  rose: 'var(--pop-orange)',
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
  width: 2.1,
  thin: 1.4,
  highlight: 'var(--rig-highlight, #FF7A6B)',
  ink: THEME_COLORS.ink,
} as const;

export const HERO_MOTION = {
  cycleIntervalMs: 4600,
  entranceStaggerSec: 0.06,
  explodedLiftPx: -24,
  hoverLiftPx: -8,
  snapSpring: { type: 'spring' as const, stiffness: 200, damping: 26, mass: 0.9 },
  smoothEase: [0.22, 1, 0.36, 1] as const,
  fanSpinDurationSec: 5.2,
} as const;

function shadeHex(hex: string, factor: number): string {
  const num = parseInt(hex.slice(1), 16);
  const channel = (shift: number): number =>
    Math.min(255, Math.max(0, Math.round(((num >> shift) & 255) * factor)));
  return `rgb(${String(channel(16))}, ${String(channel(8))}, ${String(channel(0))})`;
}

function createShadeSet(
  baseHex: string,
  { top, left, right }: { top: number; left: number; right: number },
): ShadeSet {
  return {
    top: shadeHex(baseHex, top),
    left: shadeHex(baseHex, left),
    right: shadeHex(baseHex, right),
  };
}

export const ISO_SHADES: Readonly<Record<IsoToneName, ShadeSet>> = {
  steel: { top: '#F2F5FB', left: '#B8C4D5', right: '#8996A9' },
  slate: { top: '#57647B', left: '#3A455E', right: '#222B3E' },
  graphite: { top: '#363F52', left: '#212638', right: '#151A28' },
  pcb: { top: '#303748', left: '#1E263A', right: '#151B2C' },
  paper: createShadeSet(THEME_COLORS.paper, { top: 1.02, left: 0.94, right: 0.86 }),
  white: createShadeSet(THEME_COLORS.white, { top: 1.0, left: 0.95, right: 0.88 }),
  orange: createShadeSet(THEME_COLORS.orange, { top: 1.06, left: 0.91, right: 0.78 }),
  teal: createShadeSet(THEME_COLORS.teal, { top: 1.05, left: 0.9, right: 0.76 }),
  tealDark: createShadeSet(THEME_COLORS.tealDark, { top: 1.14, left: 0.9, right: 0.72 }),
  tan: createShadeSet(THEME_COLORS.tan, { top: 1.05, left: 0.91, right: 0.78 }),
  ink: createShadeSet('#3A3430', { top: 1.12, left: 0.84, right: 0.62 }),
  cobalt: createShadeSet(THEME_COLORS.cobalt, { top: 1.06, left: 0.9, right: 0.76 }),
  yellow: createShadeSet(THEME_COLORS.yellow, { top: 1.04, left: 0.91, right: 0.78 }),
  lilac: createShadeSet(THEME_COLORS.lilac, { top: 1.06, left: 0.9, right: 0.76 }),
  mint: createShadeSet(THEME_COLORS.mint, { top: 1.05, left: 0.9, right: 0.76 }),
};

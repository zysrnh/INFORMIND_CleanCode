'use client';

import { motion } from 'framer-motion';
import { THEME_COLORS } from '@/constants/theme';
import { assertNever } from '@/lib/assert-never';

export type HardwareOrnamentKind = 'cpu' | 'ram' | 'fan' | 'ssd';

interface HardwareOrnamentProps {
  kind: HardwareOrnamentKind;
  prefersReducedMotion: boolean;
}

const CPU_PIN_OFFSETS = [20, 30, 40, 50, 60] as const;
const RAM_CHIP_X = [16, 40, 64, 88] as const;
const RAM_PIN_X = [14, 24, 34, 44, 56, 68, 78, 88, 98] as const;
const FAN_BLADE_ANGLES = [0, 60, 120, 180, 240, 300] as const;
const FAN_MOUNT_HOLES: readonly [number, number][] = [
  [14, 14],
  [74, 14],
  [14, 74],
  [74, 74],
];
const SSD_PIN_Y = [14, 20, 26, 32] as const;

function CpuOrnament() {
  return (
    <svg viewBox="0 0 88 88" className="h-full w-full overflow-visible">
      <rect x="13" y="13" width="66" height="66" rx="8" fill={THEME_COLORS.ink} />
      <rect
        x="10"
        y="10"
        width="66"
        height="66"
        rx="8"
        fill={THEME_COLORS.yellow}
        stroke={THEME_COLORS.ink}
        strokeWidth="2"
      />
      {CPU_PIN_OFFSETS.map((pos) => (
        <g key={pos} stroke={THEME_COLORS.ink} strokeWidth="2" strokeLinecap="round">
          <line x1={pos + 3} y1="4" x2={pos + 3} y2="10" />
          <line x1={pos + 3} y1="76" x2={pos + 3} y2="82" />
          <line x1="4" y1={pos + 3} x2="10" y2={pos + 3} />
          <line x1="76" y1={pos + 3} x2="82" y2={pos + 3} />
        </g>
      ))}
      <rect
        x="21"
        y="21"
        width="44"
        height="44"
        rx="5"
        fill={THEME_COLORS.orange}
        stroke={THEME_COLORS.ink}
        strokeWidth="2"
      />
      <rect
        x="28"
        y="28"
        width="30"
        height="22"
        rx="3"
        fill={THEME_COLORS.paper}
        stroke={THEME_COLORS.ink}
        strokeWidth="1.5"
      />
      <path d="M33 36 H53 M33 42 H47" stroke={THEME_COLORS.ink} strokeWidth="1.6" />
      <polygon points="24,55 31,62 24,62" fill={THEME_COLORS.yellow} />
    </svg>
  );
}

function RamOrnament() {
  return (
    <svg viewBox="0 0 132 54" className="h-full w-full overflow-visible">
      <rect x="9" y="10" width="118" height="32" rx="5" fill={THEME_COLORS.ink} />
      <rect
        x="6"
        y="7"
        width="118"
        height="32"
        rx="5"
        fill={THEME_COLORS.lilac}
        stroke={THEME_COLORS.ink}
        strokeWidth="2"
      />
      <rect
        x="12"
        y="12"
        width="106"
        height="6"
        rx="2"
        fill={THEME_COLORS.yellow}
        stroke={THEME_COLORS.ink}
        strokeWidth="1.5"
      />
      {RAM_CHIP_X.map((x) => (
        <rect
          key={x}
          x={x}
          y="22"
          width="18"
          height="12"
          rx="2"
          fill={THEME_COLORS.ink}
          stroke={THEME_COLORS.paper}
          strokeWidth="1"
        />
      ))}
      {RAM_PIN_X.map((x) => (
        <rect
          key={x}
          x={x}
          y="39"
          width="6"
          height="7"
          rx="1"
          fill={THEME_COLORS.yellow}
          stroke={THEME_COLORS.ink}
          strokeWidth="1.5"
        />
      ))}
    </svg>
  );
}

function CoolingFanOrnament({ prefersReducedMotion }: { prefersReducedMotion: boolean }) {
  return (
    <svg viewBox="0 0 92 92" className="h-full w-full overflow-visible">
      <rect x="7" y="7" width="80" height="80" rx="14" fill={THEME_COLORS.ink} />
      <rect
        x="4"
        y="4"
        width="80"
        height="80"
        rx="14"
        fill={THEME_COLORS.blush}
        stroke={THEME_COLORS.ink}
        strokeWidth="2"
      />
      <circle
        cx="44"
        cy="44"
        r="28"
        fill={THEME_COLORS.paper}
        stroke={THEME_COLORS.ink}
        strokeWidth="2"
      />
      {FAN_MOUNT_HOLES.map(([cx, cy]) => (
        <circle
          key={`${String(cx)}-${String(cy)}`}
          cx={cx}
          cy={cy}
          r="3.2"
          fill={THEME_COLORS.white}
          stroke={THEME_COLORS.ink}
          strokeWidth="1.6"
        />
      ))}
      <g transform="translate(44 44)">
        <motion.g
          style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
          animate={prefersReducedMotion ? undefined : { rotate: 360 }}
          transition={
            prefersReducedMotion ? undefined : { duration: 14, repeat: Infinity, ease: 'linear' }
          }
        >
          {FAN_BLADE_ANGLES.map((angle) => (
            <path
              key={angle}
              d="M0 0 C2 -13, 11 -20, 18 -17 C14 -8, 7 -2, 0 0 Z"
              fill={THEME_COLORS.orange}
              stroke={THEME_COLORS.ink}
              strokeWidth="1.6"
              transform={`rotate(${String(angle)})`}
            />
          ))}
        </motion.g>
      </g>
      <circle
        cx="44"
        cy="44"
        r="8.5"
        fill={THEME_COLORS.yellow}
        stroke={THEME_COLORS.ink}
        strokeWidth="2"
      />
      <circle cx="44" cy="44" r="2.5" fill={THEME_COLORS.ink} />
    </svg>
  );
}

function SsdOrnament() {
  return (
    <svg viewBox="0 0 124 50" className="h-full w-full overflow-visible">
      <rect x="14" y="9" width="104" height="32" rx="4" fill={THEME_COLORS.ink} />
      <path
        d="M11 6 H109 A4 4 0 0 1 113 10 V17 A5 5 0 0 0 113 27 V34 A4 4 0 0 1 109 38 H11 Z"
        fill={THEME_COLORS.mint}
        stroke={THEME_COLORS.ink}
        strokeWidth="2"
      />
      {SSD_PIN_Y.map((y) => (
        <rect
          key={y}
          x="4"
          y={y}
          width="7"
          height="3.5"
          rx="1"
          fill={THEME_COLORS.yellow}
          stroke={THEME_COLORS.ink}
          strokeWidth="1.4"
        />
      ))}
      <rect
        x="20"
        y="13"
        width="20"
        height="18"
        rx="2"
        fill={THEME_COLORS.ink}
        stroke={THEME_COLORS.paper}
        strokeWidth="1"
      />
      <rect
        x="46"
        y="12"
        width="54"
        height="20"
        rx="3"
        fill={THEME_COLORS.paper}
        stroke={THEME_COLORS.ink}
        strokeWidth="1.6"
      />
      <rect x="52" y="17" width="22" height="4" rx="1" fill={THEME_COLORS.cobalt} />
      <rect x="52" y="24" width="34" height="3" rx="1" fill={THEME_COLORS.ink} />
    </svg>
  );
}

export function HardwareOrnament({ kind, prefersReducedMotion }: HardwareOrnamentProps) {
  switch (kind) {
    case 'cpu':
      return <CpuOrnament />;
    case 'ram':
      return <RamOrnament />;
    case 'fan':
      return <CoolingFanOrnament prefersReducedMotion={prefersReducedMotion} />;
    case 'ssd':
      return <SsdOrnament />;
    default:
      return assertNever(kind);
  }
}

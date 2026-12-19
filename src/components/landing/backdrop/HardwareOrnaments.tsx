import { Fan } from '@/components/iso/Fan';
import { CpuLid } from '@/components/iso/parts/CpuModel';
import { RamHeatSpreader } from '@/components/iso/parts/RamModel';
import { NvmeLabel } from '@/components/iso/parts/SsdModel';
import { DECK_COLORS } from '@/constants/theme';

const FRAME = 'h-full w-full overflow-visible';
const SCREWS = [
  [14, 14],
  [210, 14],
  [14, 210],
  [210, 210],
] as const;

function Processor() {
  return (
    <svg viewBox="-9 -9 188 188" className={FRAME}>
      <rect
        x="-5"
        y="-5"
        width="180"
        height="180"
        rx="10"
        fill="#21776e"
        stroke={DECK_COLORS.ink}
        strokeWidth="6"
      />
      <path
        d="M29 8H75M95 8H142 M29 162H75M95 162H142 M8 32V74M8 97V139 M162 32V74M162 97V139"
        stroke={DECK_COLORS.gold}
        strokeWidth="8"
        strokeDasharray="5 5"
      />
      <CpuLid />
    </svg>
  );
}

function Memory() {
  return (
    <svg viewBox="-4 -7 328 132" className={FRAME}>
      <path
        d="M0 10L12 0H300L320 20V112H0Z"
        fill="#293451"
        stroke={DECK_COLORS.ink}
        strokeWidth="5"
      />
      <path d="M14 1H124L145 15H307" fill="none" stroke={DECK_COLORS.lilac} strokeWidth="9" />
      <RamHeatSpreader />
      <path d="M159 109V122" stroke={DECK_COLORS.ink} strokeWidth="7" />
    </svg>
  );
}

function CaseFan() {
  return (
    <svg viewBox="-3 -3 230 230" className={FRAME}>
      <rect
        width="224"
        height="224"
        rx="18"
        fill="#3a4663"
        stroke={DECK_COLORS.ink}
        strokeWidth="5"
      />
      {SCREWS.map(([x, y]) => (
        <circle
          key={x * 224 + y}
          cx={x}
          cy={y}
          r="7"
          fill="#131b30"
          stroke="#a5b2ce"
          strokeWidth="3"
        />
      ))}
      <Fan x={112} y={112} radius={106} rgb spinning />
    </svg>
  );
}

function Drive() {
  return (
    <svg viewBox="-4 -4 330 86" className={FRAME}>
      <rect
        width="322"
        height="78"
        rx="6"
        fill="#244e78"
        stroke={DECK_COLORS.ink}
        strokeWidth="6"
      />
      <NvmeLabel />
    </svg>
  );
}

const PARTS = { cpu: Processor, ram: Memory, fan: CaseFan, ssd: Drive };
export type HardwareOrnamentKind = keyof typeof PARTS;

export function HardwareOrnament({ kind }: { kind: HardwareOrnamentKind }) {
  const Part = PARTS[kind];
  return <Part />;
}

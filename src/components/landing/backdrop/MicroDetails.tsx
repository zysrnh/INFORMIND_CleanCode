import { THEME_COLORS } from '@/constants/theme';
import { assertNever } from '@/lib/assert-never';

export type MicroDetailKind = 'screw' | 'capacitor' | 'microchip' | 'resistor' | 'sata' | 'cable';

interface MicroDetailProps {
  kind: MicroDetailKind;
}

const CHIP_PINS = [9, 14, 19] as const;

function ScrewSvg() {
  return (
    <svg viewBox="0 0 28 28" className="h-full w-full overflow-visible">
      <circle cx="15" cy="15" r="9" fill={THEME_COLORS.ink} />
      <circle
        cx="13"
        cy="13"
        r="9"
        fill={THEME_COLORS.paper}
        stroke={THEME_COLORS.ink}
        strokeWidth="2"
      />
      <path
        d="M9 13 H17 M13 9 V17"
        stroke={THEME_COLORS.ink}
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CapacitorSvg() {
  return (
    <svg viewBox="0 0 28 32" className="h-full w-full overflow-visible">
      <line x1="11" y1="22" x2="11" y2="29" stroke={THEME_COLORS.ink} strokeWidth="2" />
      <line x1="17" y1="22" x2="17" y2="29" stroke={THEME_COLORS.ink} strokeWidth="2" />
      <rect
        x="7"
        y="7"
        width="14"
        height="16"
        rx="4"
        fill={THEME_COLORS.cobalt}
        stroke={THEME_COLORS.ink}
        strokeWidth="2"
      />
      <rect
        x="7"
        y="7"
        width="14"
        height="5"
        rx="2.5"
        fill={THEME_COLORS.paper}
        stroke={THEME_COLORS.ink}
        strokeWidth="1.6"
      />
    </svg>
  );
}

function MicrochipSvg() {
  return (
    <svg viewBox="0 0 28 28" className="h-full w-full overflow-visible">
      {CHIP_PINS.map((pos) => (
        <g key={pos} stroke={THEME_COLORS.ink} strokeWidth="1.8" strokeLinecap="round">
          <line x1={pos} y1="3" x2={pos} y2="6" />
          <line x1={pos} y1="22" x2={pos} y2="25" />
          <line x1="3" y1={pos} x2="6" y2={pos} />
          <line x1="22" y1={pos} x2="25" y2={pos} />
        </g>
      ))}
      <rect
        x="6"
        y="6"
        width="16"
        height="16"
        rx="3"
        fill={THEME_COLORS.ink}
        stroke={THEME_COLORS.ink}
        strokeWidth="1.5"
      />
      <circle cx="10.5" cy="10.5" r="1.8" fill={THEME_COLORS.yellow} />
    </svg>
  );
}

function ResistorSvg() {
  return (
    <svg viewBox="0 0 34 18" className="h-full w-full overflow-visible">
      <line x1="2" y1="9" x2="32" y2="9" stroke={THEME_COLORS.ink} strokeWidth="2" />
      <rect
        x="8"
        y="4"
        width="18"
        height="10"
        rx="4"
        fill={THEME_COLORS.paper}
        stroke={THEME_COLORS.ink}
        strokeWidth="2"
      />
      <rect x="12" y="5" width="2.5" height="8" fill={THEME_COLORS.orange} />
      <rect x="17" y="5" width="2.5" height="8" fill={THEME_COLORS.cobalt} />
      <rect x="21.5" y="5" width="2" height="8" fill={THEME_COLORS.yellow} />
    </svg>
  );
}

function SataSvg() {
  return (
    <svg viewBox="0 0 32 22" className="h-full w-full overflow-visible">
      <rect x="5" y="6" width="24" height="12" rx="3" fill={THEME_COLORS.ink} />
      <rect
        x="3"
        y="4"
        width="24"
        height="12"
        rx="3"
        fill={THEME_COLORS.orange}
        stroke={THEME_COLORS.ink}
        strokeWidth="2"
      />
      <path d="M8 10 H19 V12" stroke={THEME_COLORS.yellow} strokeWidth="2.2" fill="none" />
    </svg>
  );
}

function CableSvg() {
  return (
    <svg viewBox="0 0 36 28" className="h-full w-full overflow-visible">
      <path
        d="M4 22 C12 22, 14 8, 25 8"
        fill="none"
        stroke={THEME_COLORS.ink}
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path
        d="M4 22 C12 22, 14 8, 25 8"
        fill="none"
        stroke={THEME_COLORS.yellow}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <rect
        x="24"
        y="4"
        width="8"
        height="8"
        rx="2"
        fill={THEME_COLORS.lilac}
        stroke={THEME_COLORS.ink}
        strokeWidth="1.8"
      />
    </svg>
  );
}

export function MicroDetail({ kind }: MicroDetailProps) {
  switch (kind) {
    case 'screw':
      return <ScrewSvg />;
    case 'capacitor':
      return <CapacitorSvg />;
    case 'microchip':
      return <MicrochipSvg />;
    case 'resistor':
      return <ResistorSvg />;
    case 'sata':
      return <SataSvg />;
    case 'cable':
      return <CableSvg />;
    default:
      return assertNever(kind);
  }
}

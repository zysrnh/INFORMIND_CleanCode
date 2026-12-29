import type { CSSProperties } from 'react';
import { HardwareOrnament, type HardwareOrnamentKind } from './backdrop/HardwareOrnaments';
import { MicroDetail, type MicroDetailKind } from './backdrop/MicroDetails';
import { PcbTraces } from './backdrop/PcbTraces';

interface Placement<T> {
  id: string;
  kind: T;
  baseRotate: number;
  floatY: number;
  durationSec: number;
}

interface MicroPlacement extends Placement<MicroDetailKind> {
  className: string;
}

interface FloatCssVars extends CSSProperties {
  '--base-rot': string;
  '--float-y': string;
  '--float-dur': string;
}

function buildFloatStyle(baseRotate: number, floatY: number, durationSec: number): FloatCssVars {
  return {
    '--base-rot': `${String(baseRotate)}deg`,
    '--float-y': `${String(floatY)}px`,
    '--float-dur': `${String(durationSec)}s`,
  };
}

const PRIMARY_ORNAMENTS: readonly Placement<HardwareOrnamentKind>[] = [
  { id: 'corner-cpu', kind: 'cpu', baseRotate: -14, floatY: -4, durationSec: 11 },
  { id: 'corner-ram', kind: 'ram', baseRotate: 5, floatY: 4, durationSec: 13 },
  { id: 'corner-fan', kind: 'fan', baseRotate: -8, floatY: -3, durationSec: 15 },
  { id: 'corner-ssd', kind: 'ssd', baseRotate: -5, floatY: 3.5, durationSec: 12 },
];

const MICRO_DETAILS: readonly MicroPlacement[] = [
  {
    id: 'micro-screw-top',
    kind: 'screw',
    className: 'top-2 left-[24%] hidden h-6 w-6 xl:block',
    baseRotate: 18,
    floatY: -3,
    durationSec: 9,
  },
  {
    id: 'micro-resistor-top',
    kind: 'resistor',
    className: 'top-2.5 right-[26%] hidden h-4 w-8 xl:block',
    baseRotate: -10,
    floatY: 3,
    durationSec: 10,
  },
  {
    id: 'micro-cap-left',
    kind: 'capacitor',
    className: 'top-[42%] left-2.5 hidden h-7 w-6 xl:block',
    baseRotate: -8,
    floatY: -4,
    durationSec: 12,
  },
  {
    id: 'micro-chip-right',
    kind: 'microchip',
    className: 'top-[46%] right-2.5 hidden h-7 w-7 xl:block',
    baseRotate: 14,
    floatY: 4,
    durationSec: 11,
  },
  {
    id: 'micro-sata-bottom',
    kind: 'sata',
    className: 'bottom-2 left-[28%] hidden h-5 w-8 xl:block',
    baseRotate: 6,
    floatY: -3,
    durationSec: 14,
  },
  {
    id: 'micro-cable-bottom',
    kind: 'cable',
    className: 'right-[27%] bottom-1.5 hidden h-7 w-8 xl:block',
    baseRotate: -6,
    floatY: 3,
    durationSec: 16,
  },
];

export function DeckBackdrop({ showOnMobile = false }: { showOnMobile?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={
        'board-backdrop pointer-events-none absolute inset-0 overflow-hidden ' +
        (showOnMobile ? 'deck-ornaments' : 'hidden lg:block')
      }
    >
      <PcbTraces />

      {PRIMARY_ORNAMENTS.map((item) => (
        <div
          key={item.id}
          className="deck-part deck-float absolute"
          data-ornament={item.kind}
          style={buildFloatStyle(item.baseRotate, item.floatY, item.durationSec)}
        >
          <HardwareOrnament kind={item.kind} />
        </div>
      ))}

      {MICRO_DETAILS.map((item) => (
        <div
          key={item.id}
          className={`deck-float absolute ${item.className}`}
          style={buildFloatStyle(item.baseRotate, item.floatY, item.durationSec)}
        >
          <MicroDetail kind={item.kind} />
        </div>
      ))}
    </div>
  );
}

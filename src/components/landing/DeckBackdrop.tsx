'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { HardwareOrnament, type HardwareOrnamentKind } from './backdrop/HardwareOrnaments';
import { MicroDetail, type MicroDetailKind } from './backdrop/MicroDetails';
import { PcbTraces } from './backdrop/PcbTraces';

interface PrimaryPlacement {
  id: string;
  kind: HardwareOrnamentKind;
  className: string;
  baseRotate: number;
  floatY: number;
  durationSec: number;
}

interface MicroPlacement {
  id: string;
  kind: MicroDetailKind;
  className: string;
  baseRotate: number;
  floatY: number;
  durationSec: number;
}

const PRIMARY_ORNAMENTS: readonly PrimaryPlacement[] = [
  {
    id: 'corner-cpu',
    kind: 'cpu',
    className: 'top-2 left-2 h-24 w-24 xl:top-3 xl:left-4 xl:h-28 xl:w-28',
    baseRotate: -14,
    floatY: -4,
    durationSec: 11,
  },
  {
    id: 'corner-ram',
    kind: 'ram',
    className: 'top-3 -right-2 h-14 w-32 xl:top-4 xl:right-2 xl:h-16 xl:w-36',
    baseRotate: 12,
    floatY: 4,
    durationSec: 13,
  },
  {
    id: 'corner-fan',
    kind: 'fan',
    className: '-bottom-6 -left-6 h-28 w-28 xl:-bottom-5 xl:-left-4 xl:h-32 xl:w-32',
    baseRotate: -8,
    floatY: -3,
    durationSec: 15,
  },
  {
    id: 'corner-ssd',
    kind: 'ssd',
    className: 'right-2 bottom-2 h-13 w-32 xl:right-4 xl:bottom-3 xl:h-14 xl:w-36',
    baseRotate: -16,
    floatY: 3.5,
    durationSec: 12,
  },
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

export function DeckBackdrop() {
  const prefersReducedMotion = Boolean(useReducedMotion());

  return (
    <div
      aria-hidden="true"
      className="bg-soft-dots pointer-events-none absolute inset-0 hidden overflow-hidden lg:block"
    >
      <PcbTraces />

      {PRIMARY_ORNAMENTS.map((item) => (
        <motion.div
          key={item.id}
          className={`absolute ${item.className}`}
          initial={{ rotate: item.baseRotate, y: 0 }}
          animate={
            prefersReducedMotion
              ? { rotate: item.baseRotate, y: 0 }
              : {
                  y: [0, item.floatY, 0],
                  rotate: [item.baseRotate, item.baseRotate + 2, item.baseRotate],
                }
          }
          transition={
            prefersReducedMotion
              ? undefined
              : { duration: item.durationSec, repeat: Infinity, ease: 'easeInOut' }
          }
        >
          <HardwareOrnament kind={item.kind} prefersReducedMotion={prefersReducedMotion} />
        </motion.div>
      ))}

      {MICRO_DETAILS.map((item) => (
        <motion.div
          key={item.id}
          className={`absolute ${item.className}`}
          initial={{ rotate: item.baseRotate, y: 0 }}
          animate={prefersReducedMotion ? { y: 0 } : { y: [0, item.floatY, 0] }}
          transition={
            prefersReducedMotion
              ? undefined
              : { duration: item.durationSec, repeat: Infinity, ease: 'easeInOut' }
          }
        >
          <MicroDetail kind={item.kind} />
        </motion.div>
      ))}
    </div>
  );
}

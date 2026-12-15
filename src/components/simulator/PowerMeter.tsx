'use client';

import { motion } from 'framer-motion';
import { SNAP_TRANSITION } from '@/constants/animation';
import { SIMULATOR_TEXT } from '@/constants/simulator-text';
import type { PowerDraw } from '@/types/build';

interface PowerMeterProps {
  power: PowerDraw;
}

const FULL_PERCENT = 100;

function getLoadPercent({ totalWatt, psuWatt }: PowerDraw): number {
  if (psuWatt === null || psuWatt === 0) return 0;
  return Math.min(FULL_PERCENT, Math.round((totalWatt / psuWatt) * FULL_PERCENT));
}

export function PowerMeter({ power }: PowerMeterProps) {
  const isOverloaded = power.psuWatt !== null && !power.isSufficient;

  return (
    <section className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4">
      <div className="flex items-baseline justify-between gap-2 text-sm">
        <h2 className="font-medium text-[var(--text-primary)]">{SIMULATOR_TEXT.powerTitle}</h2>
        <span className="font-mono text-xs text-[var(--text-secondary)]">
          {String(power.totalWatt)} W · {SIMULATOR_TEXT.powerRecommended}{' '}
          {String(power.recommendedPsuWatt)} W
        </span>
      </div>
      <div className="mt-2 h-2 overflow-hidden rounded-full bg-[var(--border-hairline)]">
        <motion.div
          className="h-full rounded-full"
          initial={false}
          animate={{
            width: `${String(getLoadPercent(power))}%`,
            backgroundColor: isOverloaded ? 'var(--status-error)' : 'var(--brand-pcb)',
          }}
          transition={SNAP_TRANSITION}
        />
      </div>
      <p className="mt-1 text-xs text-[var(--text-secondary)]">
        {power.psuWatt === null ? SIMULATOR_TEXT.powerNoPsu : `PSU ${String(power.psuWatt)} W`}
      </p>
    </section>
  );
}

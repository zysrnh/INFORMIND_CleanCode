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
    <section className="overflow-hidden rounded-2xl border-2 border-ink bg-surface shadow-[4px_4px_0_var(--ink)]">
      <div
        className={`flex items-baseline justify-between gap-2 border-b-2 border-ink px-3.5 py-2 text-ink ${
          isOverloaded ? 'bg-pop-orange' : 'bg-pop-mint'
        }`}
      >
        <h2 className="text-sm font-bold">{SIMULATOR_TEXT.powerTitle}</h2>
        <span className="font-mono text-xs font-bold">{String(power.totalWatt)} W</span>
      </div>
      <div className="p-3.5">
        <div className="flex items-center justify-between text-xs font-semibold text-muted">
          <span>
            {power.psuWatt === null ? SIMULATOR_TEXT.powerNoPsu : `PSU ${String(power.psuWatt)} W`}
          </span>
          <span className="font-mono">
            {SIMULATOR_TEXT.powerRecommended} {String(power.recommendedPsuWatt)} W
          </span>
        </div>
        <div className="mt-2 h-3 overflow-hidden rounded-full border-[1.5px] border-ink bg-bg">
          <motion.div
            className="h-full rounded-full"
            initial={false}
            animate={{
              width: `${String(getLoadPercent(power))}%`,
              backgroundColor: isOverloaded ? 'var(--pop-orange)' : 'var(--pop-mint)',
            }}
            transition={SNAP_TRANSITION}
          />
        </div>
      </div>
    </section>
  );
}

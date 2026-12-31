'use client';

import { motion } from 'framer-motion';
import { HERO_MOTION } from '@/constants/theme';

export const WIPE_DURATION_SEC = 0.52;

interface ScanlineStrip {
  id: string;
  offsetPx: number;
  widthClass: string;
  colorClass: string;
  delayRatio: number;
}

const SCANLINE_STRIPS: readonly ScanlineStrip[] = [
  {
    id: 'strip-1',
    offsetPx: 6,
    widthClass: 'w-[2px]',
    colorClass: 'bg-ink/85',
    delayRatio: 0.015,
  },
  {
    id: 'strip-2',
    offsetPx: 14,
    widthClass: 'w-[3px]',
    colorClass: 'bg-pop-orange/80',
    delayRatio: 0.03,
  },
  {
    id: 'strip-3',
    offsetPx: 22,
    widthClass: 'w-[2px]',
    colorClass: 'bg-ink/60',
    delayRatio: 0.045,
  },
  {
    id: 'strip-4',
    offsetPx: 32,
    widthClass: 'w-[1.5px]',
    colorClass: 'bg-pop-yellow/90',
    delayRatio: 0.06,
  },
  {
    id: 'strip-5',
    offsetPx: 42,
    widthClass: 'w-[1px]',
    colorClass: 'bg-ink/40',
    delayRatio: 0.075,
  },
];

interface DeckWipeOverlayProps {
  slideKey: string;
  direction: 1 | -1;
}

export function DeckWipeOverlay({ slideKey, direction }: DeckWipeOverlayProps) {
  // Direction 1 sweeps left-to-right to match the incoming slide's horizontal clip-path reveal.
  const startX = direction === 1 ? '0%' : '100%';
  const endX = direction === 1 ? '100%' : '0%';
  const trailSign = direction === 1 ? -1 : 1;

  return (
    <div
      key={slideKey}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-40 overflow-hidden"
    >
      <motion.div
        initial={{ left: startX, opacity: 1 }}
        animate={{ left: endX, opacity: [1, 1, 1, 0] }}
        transition={{
          left: { duration: WIPE_DURATION_SEC, ease: HERO_MOTION.smoothEase },
          opacity: { duration: WIPE_DURATION_SEC, times: [0, 0.75, 0.9, 1] },
        }}
        className="absolute top-0 bottom-0 w-[1.5px] bg-ink"
      />

      {SCANLINE_STRIPS.map((strip) => (
        <motion.div
          key={strip.id}
          initial={{ left: startX, x: strip.offsetPx * trailSign, opacity: 0 }}
          animate={{
            left: endX,
            x: strip.offsetPx * trailSign,
            opacity: [0, 0.95, 0.85, 0],
          }}
          transition={{
            left: {
              duration: WIPE_DURATION_SEC,
              delay: strip.delayRatio,
              ease: HERO_MOTION.smoothEase,
            },
            opacity: {
              duration: WIPE_DURATION_SEC,
              delay: strip.delayRatio,
              times: [0, 0.2, 0.75, 1],
            },
          }}
          className={`absolute top-0 bottom-0 ${strip.widthClass} ${strip.colorClass}`}
        />
      ))}
    </div>
  );
}

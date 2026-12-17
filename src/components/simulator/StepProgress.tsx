'use client';

import { motion } from 'framer-motion';
import { SNAP_TRANSITION } from '@/constants/animation';
import type { AssemblyStep } from '@/engine/assembly/assembly-steps';
import { getStepKey, getStepTitle } from './step-text';

interface StepProgressProps {
  steps: readonly AssemblyStep[];
  currentIndex: number;
}

function getSegmentColor(index: number, currentIndex: number): string {
  if (index < currentIndex) return 'var(--pop-mint)';
  if (index === currentIndex) return 'var(--pop-lilac)';
  return 'transparent';
}

// Decorative: the step counter in StepPanel carries the same information for screen readers.
export function StepProgress({ steps, currentIndex }: StepProgressProps) {
  return (
    <ol className="flex gap-1.5" aria-hidden="true">
      {steps.map((step, index) => (
        <li
          key={getStepKey(step)}
          title={getStepTitle(step)}
          className="h-2.5 flex-1 overflow-hidden rounded-full border-[1.5px] border-ink bg-bg"
        >
          <motion.span
            className="block h-full origin-left"
            initial={false}
            animate={{
              scaleX: index <= currentIndex ? 1 : 0,
              backgroundColor: getSegmentColor(index, currentIndex),
            }}
            transition={SNAP_TRANSITION}
          />
        </li>
      ))}
    </ol>
  );
}

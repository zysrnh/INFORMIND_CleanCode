import { motion, useTransform } from 'framer-motion';
import { CANVAS_COLORS, LATCH_STROKE_WIDTH } from '@/constants/canvas';
import { useAnimatedNumber } from '@/hooks/useAnimatedNumber';
import type { LatchSpec } from '@/types/canvas';
import { getLatchPath } from './canvas-geometry';

interface SlotLatchProps {
  latch: LatchSpec;
  isOpen: boolean;
}

export function SlotLatch({ latch, isOpen }: SlotLatchProps) {
  const angle = useAnimatedNumber(isOpen ? latch.openDeg : latch.closedDeg);
  const pathData = useTransform(angle, (deg: number) => getLatchPath(latch, deg));

  return (
    <motion.path
      d={pathData}
      fill="none"
      stroke={isOpen ? CANVAS_COLORS.latchOpen : CANVAS_COLORS.latchClosed}
      strokeWidth={LATCH_STROKE_WIDTH}
      strokeLinecap="round"
    />
  );
}

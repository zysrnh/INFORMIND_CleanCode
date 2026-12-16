import { motion } from 'framer-motion';
import { FADE_IN_TRANSITION, PULSE_TRANSITION } from '@/constants/animation';
import { POST_LED, POST_LED_COLORS, PULSE_OPACITY_KEYFRAMES } from '@/constants/canvas';
import { projectPoint } from '@/lib/board-projection';

export type PostStatus = 'idle' | 'running' | 'passed' | 'failed';

interface PostLedProps {
  status: PostStatus;
}

export function PostLed({ status }: PostLedProps) {
  if (status === 'idle') return null;
  const [cx, cy] = projectPoint(POST_LED.point, POST_LED.z);
  const isRunning = status === 'running';

  return (
    <motion.circle
      cx={cx}
      cy={cy}
      r={POST_LED.radius}
      fill={POST_LED_COLORS[status]}
      animate={{ opacity: isRunning ? PULSE_OPACITY_KEYFRAMES : 1 }}
      transition={isRunning ? PULSE_TRANSITION : FADE_IN_TRANSITION}
    />
  );
}

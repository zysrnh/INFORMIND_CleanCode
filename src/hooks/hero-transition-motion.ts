import { animate, type AnimationPlaybackControls, type MotionValue } from 'framer-motion';
import { HERO_MOTION } from '@/constants/theme';
import type { RigStagePose } from './useHeroWorkflowTransition';

export interface StageMotionValues {
  rigX: MotionValue<number>;
  rigY: MotionValue<number>;
  rigScale: MotionValue<number>;
  elevMv: MotionValue<number>;
  previewScaleMv: MotionValue<number>;
  returnAngleMv: MotionValue<number>;
}

export interface GlideToTargetParams {
  values: StageMotionValues;
  targetPose: RigStagePose;
  targetElev: number;
  targetPreviewScale: number;
  currentAngle: number;
  angleDelta: number;
  duration: number;
}

export function stopMotionGroup(values: readonly MotionValue<number>[]): void {
  values.forEach((mv) => {
    mv.stop();
  });
}

export function fadeOutWorkflowAccessories(root: HTMLDivElement | null): Animation[] {
  if (!root) return [];
  const anims: Animation[] = [];
  root.querySelectorAll<SVGElement>('[data-workflow-accessories]').forEach((el) => {
    anims.push(
      el.animate(
        [
          { opacity: 1, transform: 'translate3d(0px, 0px, 0px)' },
          { opacity: 0, transform: 'translate3d(0px, -10px, 0px)' },
        ],
        { duration: 160, easing: 'ease-out', fill: 'forwards' },
      ),
    );
  });
  return anims;
}

export function animateStageGlide({
  values,
  targetPose,
  targetElev,
  targetPreviewScale,
  currentAngle,
  angleDelta,
  duration,
}: GlideToTargetParams): AnimationPlaybackControls[] {
  const transition = { duration, ease: HERO_MOTION.smoothEase };
  const controls = [
    animate(values.rigX, targetPose.x, transition),
    animate(values.rigY, targetPose.y, transition),
    animate(values.rigScale, targetPose.scale, transition),
    animate(values.elevMv, targetElev, transition),
    animate(values.previewScaleMv, targetPreviewScale, transition),
  ];

  if (Math.abs(angleDelta) > 0.5) {
    controls.push(animate(values.returnAngleMv, currentAngle + angleDelta, transition));
  } else {
    values.returnAngleMv.set(0);
  }

  return controls;
}

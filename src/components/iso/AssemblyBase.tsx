import { motion, useReducedMotion } from 'framer-motion';
import { IsoDecor } from './IsoDecor';
import { IsoPlatform } from './IsoPlatform';
import { THEME_COLORS } from '@/constants/theme';
import { useProjection } from './ProjectionContext';

export function AssemblyBase({ isOrbitView }: { isOrbitView: boolean }) {
  const { isoQuad } = useProjection();
  const prefersReducedMotion = useReducedMotion();
  const decorTransition = {
    duration: prefersReducedMotion ? 0 : 0.15,
    delay: isOrbitView || prefersReducedMotion ? 0 : 0.32,
  };
  const decorTarget = { opacity: isOrbitView ? 0 : 1 };
  return (
    <motion.g
      initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.45 }}
    >
      <motion.g
        initial={false}
        animate={decorTarget}
        transition={decorTransition}
        pointerEvents="none"
      >
        <IsoPlatform
          position={{ x: -4.2, y: 0.4, z: -0.35 }}
          size={{ w: 3.6, d: 5.4, h: 0.7 }}
          tone="yellow"
        />
        <IsoPlatform
          position={{ x: 9.2, y: -1.4, z: -0.35 }}
          size={{ w: 3.6, d: 4.8, h: 0.7 }}
          tone="lilac"
        />
      </motion.g>
      <IsoPlatform
        position={{ x: -0.8, y: -0.8, z: -0.6 }}
        size={{ w: 13.6, d: 8.8, h: 0.65 }}
        tone="white"
      />
      <polygon
        points={isoQuad(
          { x: 0.1, y: 0.1, z: 0.06 },
          { x: 8.55, y: 0.1, z: 0.06 },
          { x: 8.55, y: 7.35, z: 0.06 },
          { x: 0.1, y: 7.35, z: 0.06 },
        )}
        fill={THEME_COLORS.ink}
        opacity={0.12}
      />

      <motion.g
        initial={false}
        animate={decorTarget}
        transition={decorTransition}
        pointerEvents="none"
      >
        <IsoDecor />
      </motion.g>
    </motion.g>
  );
}

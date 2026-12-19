import { memo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { IsoDecor } from './IsoDecor';
import { IsoPlatform } from './IsoPlatform';

export const AssemblyBase = memo(function AssemblyBase({ isOrbitView }: { isOrbitView: boolean }) {
  const reduced = useReducedMotion();
  return (
    <motion.g
      initial={false}
      animate={{ opacity: isOrbitView ? 0 : 1 }}
      transition={{ duration: reduced ? 0 : 0.15 }}
      aria-hidden={isOrbitView}
      pointerEvents={isOrbitView ? 'none' : 'auto'}
    >
      <g transform="translate(-54 -52)">
        <IsoPlatform
          position={{ x: -4.2, y: 0.4, z: -0.35 }}
          size={{ w: 3.6, d: 5.4, h: 0.7 }}
          tone="steel"
        />
        {!isOrbitView && <IsoDecor />}
      </g>
    </motion.g>
  );
});

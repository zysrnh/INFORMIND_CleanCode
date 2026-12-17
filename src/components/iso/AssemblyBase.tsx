import { motion, useReducedMotion } from 'framer-motion';
import { IsoDecor } from './IsoDecor';
import { IsoPlatform } from './IsoPlatform';

export function AssemblyBase({ isOrbitView }: { isOrbitView: boolean }) {
  const reduced = useReducedMotion();
  return (
    <motion.g
      initial={false}
      animate={{ opacity: isOrbitView ? 0 : 1 }}
      transition={{ duration: reduced ? 0 : 0.15 }}
      aria-hidden={isOrbitView}
      pointerEvents={isOrbitView ? 'none' : 'auto'}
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
      {!isOrbitView && <IsoDecor />}
    </motion.g>
  );
}

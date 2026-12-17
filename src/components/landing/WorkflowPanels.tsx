import { motion, useReducedMotion } from 'framer-motion';
import { IsoPanel } from '@/components/iso/IsoPanel';
import { HERO_PANEL_SPECS } from '@/constants/heroSteps';
import { THEME_COLORS } from '@/constants/theme';

const PANELS = [
  { spec: HERO_PANEL_SPECS.left, color: THEME_COLORS.orange, tilt: 7 },
  { spec: HERO_PANEL_SPECS.right, color: THEME_COLORS.cobalt, tilt: -7 },
];

export function WorkflowPanels() {
  const reduced = useReducedMotion();
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={reduced ? { duration: 0 } : { duration: 0.18, delay: 0.34 }}
      className="pointer-events-none absolute inset-x-0 top-5 hidden justify-between px-7 lg:flex"
    >
      {PANELS.map(({ spec, color, tilt }) => (
        <svg
          key={spec.header}
          viewBox="-3 -26 200 146"
          className="w-[16%] max-w-[208px]"
          role="img"
          aria-label={[spec.header, ...spec.lines].join(', ')}
        >
          <IsoPanel
            x={0}
            y={0}
            skewDeg={tilt}
            header={spec.header}
            lines={spec.lines}
            accentColor={color}
          />
        </svg>
      ))}
    </motion.div>
  );
}

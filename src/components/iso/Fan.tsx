import { memo, useId } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { HERO_MOTION, THEME_COLORS } from '@/constants/theme';

import { useAssembly } from '@/components/hero/AssemblyProvider';

interface FanProps {
  x: number;
  y: number;
  radius: number;
  label?: string;
  accent?: string;
  rgb?: boolean;
  spinning?: boolean;
}

const BLADES = Array.from({ length: 9 }, (_, index) => index * 40);
const SPIN = { rotate: 360 };
const LOOP = {
  duration: HERO_MOTION.fanSpinDurationSec,
  repeat: Infinity,
  ease: 'linear',
} as const;

function Rotor({ spinning, rgb }: { spinning: boolean; rgb: boolean }) {
  const reduced = useReducedMotion();
  const { power } = useAssembly();
  return (
    <motion.g
      key={power ? 'powered' : 'stationary'}
      animate={spinning && power && !reduced ? SPIN : undefined}
      transition={LOOP}
      style={{ transformOrigin: '0px 0px' }}
    >
      {BLADES.map((angle) => (
        <g key={angle} transform={'rotate(' + String(angle) + ')'}>
          <path
            d="M-17 -17 Q-47 -46 -19 -82 Q2 -92 34 -78 Q0 -63 10 -17 Z"
            fill={rgb ? '#ffffff' : '#536078'}
            fillOpacity={rgb ? 0.42 : 1}
            stroke="#171D2B"
            strokeWidth="2"
          />
          <path
            d="M-17 -17 Q-40 -42 -20 -78 Q-27 -47 6 -24 L5 -14Z"
            fill={rgb ? '#FFFFFF' : '#374259'}
            opacity={rgb ? 0.4 : 1}
          />
        </g>
      ))}
    </motion.g>
  );
}

export const Fan = memo(function Fan({
  x,
  y,
  radius,
  label,
  accent = '#8591A8',
  rgb = false,
  spinning = false,
}: FanProps) {
  const id = useId();
  const { power } = useAssembly();
  return (
    <g transform={'translate(' + [x, y].join(' ') + ') scale(' + String(radius / 100) + ')'}>
      {rgb && (
        <linearGradient id={id} stopOpacity={power ? 1 : 0.54} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#75FFCC" />
          <stop offset=".3" stopColor="#65D9FF" />
          <stop offset=".55" stopColor="#A081FF" />
          <stop offset=".8" stopColor="#FF74B7" />
          <stop offset="1" stopColor="#FFE570" />
        </linearGradient>
      )}
      <circle r="100" fill="#121724" stroke="#0C101A" strokeWidth="5" />
      <circle
        r="91"
        fill={rgb ? 'url(#' + id + ')' : '#121724'}
        stroke={rgb && power ? THEME_COLORS.mint : accent}
        strokeWidth={rgb && power ? 8 : 3}
      />
      <Rotor spinning={spinning} rgb={rgb} />
      <circle r="30" fill="#1A2030" stroke={accent} strokeWidth="5" />
      {label ? (
        <text
          y="5"
          fontSize="16"
          letterSpacing="-0.5"
          textAnchor="middle"
          fill={THEME_COLORS.white}
          fontWeight="900"
        >
          {label}
        </text>
      ) : (
        <circle r="11" fill={accent} />
      )}
    </g>
  );
});

import { ISO_STROKE, THEME_COLORS } from '@/constants/theme';

interface IsoPanelProps {
  x: number;
  y: number;
  skewDeg: number;
  header: string;
  lines: readonly string[];
  accentColor: string;
}

export function IsoPanel({ x, y, skewDeg, header, lines, accentColor }: IsoPanelProps) {
  return (
    <g transform={`translate(${String(x)}, ${String(y)}) skewY(${String(skewDeg)})`}>
      <rect x={4} y={4} width={188} height={88} rx={12} fill={THEME_COLORS.ink} />
      <rect
        x={0}
        y={0}
        width={188}
        height={88}
        rx={12}
        fill={THEME_COLORS.white}
        stroke={THEME_COLORS.ink}
        strokeWidth={ISO_STROKE.width}
      />
      <rect
        x={0}
        y={0}
        width={188}
        height={28}
        rx={10}
        fill={accentColor}
        stroke={THEME_COLORS.ink}
        strokeWidth={ISO_STROKE.width}
      />
      <text
        x={13}
        y={18.5}
        fill={THEME_COLORS.ink}
        fontSize={11}
        fontWeight={700}
        fontFamily="var(--font-mono), monospace"
      >
        {header}
      </text>
      {lines.map((line, index) => (
        <text
          key={line}
          x={13}
          y={50 + index * 19}
          fill={index === 0 ? THEME_COLORS.ink : THEME_COLORS.muted}
          fontSize={index === 0 ? 11.5 : 10.5}
          fontWeight={index === 0 ? 700 : 600}
          fontFamily="var(--font-mono), monospace"
        >
          {line}
        </text>
      ))}
    </g>
  );
}

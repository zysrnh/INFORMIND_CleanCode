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
      <rect x={4} y={4} width={174} height={80} rx={12} fill={THEME_COLORS.ink} />
      <rect
        x={0}
        y={0}
        width={174}
        height={80}
        rx={12}
        fill={THEME_COLORS.white}
        stroke={THEME_COLORS.ink}
        strokeWidth={ISO_STROKE.width}
      />
      <rect
        x={0}
        y={0}
        width={174}
        height={26}
        rx={10}
        fill={accentColor}
        stroke={THEME_COLORS.ink}
        strokeWidth={ISO_STROKE.width}
      />
      <text
        x={12}
        y={17}
        fill={THEME_COLORS.ink}
        fontSize={10}
        fontWeight={700}
        fontFamily="var(--font-mono), monospace"
      >
        {header}
      </text>
      {lines.map((line, index) => (
        <text
          key={line}
          x={12}
          y={46 + index * 18}
          fill={index === 0 ? THEME_COLORS.ink : THEME_COLORS.muted}
          fontSize={index === 0 ? 10.5 : 9.5}
          fontWeight={index === 0 ? 700 : 600}
          fontFamily="var(--font-mono), monospace"
        >
          {line}
        </text>
      ))}
    </g>
  );
}

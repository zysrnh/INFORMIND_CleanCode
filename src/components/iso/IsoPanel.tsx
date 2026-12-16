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
      <rect x={5} y={5} width={166} height={74} rx={8} fill={THEME_COLORS.ink} />
      <rect
        x={0}
        y={0}
        width={166}
        height={74}
        rx={8}
        fill={THEME_COLORS.white}
        stroke={THEME_COLORS.ink}
        strokeWidth={ISO_STROKE.width}
      />
      <rect
        x={0}
        y={0}
        width={166}
        height={22}
        rx={6}
        fill={accentColor}
        stroke={THEME_COLORS.ink}
        strokeWidth={ISO_STROKE.width}
      />
      <text
        x={10}
        y={15}
        fill={THEME_COLORS.ink}
        fontSize={9.5}
        fontWeight={700}
        fontFamily="var(--font-mono), monospace"
      >
        {header}
      </text>
      {lines.map((line, index) => (
        <text
          key={line}
          x={10}
          y={41 + index * 17}
          fill={index === 0 ? THEME_COLORS.ink : THEME_COLORS.muted}
          fontSize={index === 0 ? 10.5 : 9.5}
          fontWeight={index === 0 ? 700 : 500}
          fontFamily="var(--font-mono), monospace"
        >
          {line}
        </text>
      ))}
    </g>
  );
}

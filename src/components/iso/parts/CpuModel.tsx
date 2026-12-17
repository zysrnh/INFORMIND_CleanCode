import { IsoBox } from '@/components/iso/IsoBox';
import { ISO_STROKE, THEME_COLORS } from '@/constants/theme';
import { formatPts } from '@/engine/iso';
import { useProjection } from '@/components/iso/ProjectionContext';

interface CpuModelProps {
  isHighlighted: boolean;
}

const PIN_TICKS: readonly number[] = [0.25, 0.55, 0.85, 1.15, 1.45];

export function CpuModel({ isHighlighted }: CpuModelProps) {
  const { project, frontY } = useProjection();
  const x = 2.75;
  const y = 1.85;
  const z = 0.54;
  const w = 1.7;
  const d = 1.7;
  const h = 0.28;
  const topZ = z + h + 0.01;

  const ihs = formatPts([
    project(x + 0.2, y + 0.2, topZ),
    project(x + w - 0.2, y + 0.2, topZ),
    project(x + w - 0.2, y + d - 0.2, topZ),
    project(x + 0.38, y + d - 0.2, topZ),
    project(x + 0.2, y + d - 0.38, topZ),
  ]);

  const pinOne = formatPts([
    project(x + 0.08, y + d - 0.08, topZ + 0.01),
    project(x + 0.38, y + d - 0.08, topZ + 0.01),
    project(x + 0.08, y + d - 0.38, topZ + 0.01),
  ]);

  const center = project(x + w / 2, y + d / 2, topZ + 0.02);

  return (
    <g>
      <IsoBox position={{ x, y, z }} size={{ w, d, h }} tone="orange" highlighted={isHighlighted} />
      <polygon
        points={ihs}
        fill={THEME_COLORS.orangeTint}
        stroke={THEME_COLORS.ink}
        strokeWidth={ISO_STROKE.thin}
        strokeLinejoin="round"
      />
      <polygon
        points={pinOne}
        fill={THEME_COLORS.gold}
        stroke={THEME_COLORS.ink}
        strokeWidth={0.9}
      />

      {PIN_TICKS.map((offset) => {
        const a = project(x + offset, frontY >= 0 ? y + d : y, z + 0.05);
        const b = project(x + offset, frontY >= 0 ? y + d : y, z + 0.14);
        return (
          <line
            key={offset}
            x1={a.x}
            y1={a.y}
            x2={b.x}
            y2={b.y}
            stroke={THEME_COLORS.gold}
            strokeWidth={1.1}
          />
        );
      })}

      <text
        x={center.x}
        y={center.y + 3}
        textAnchor="middle"
        fill={THEME_COLORS.ink}
        fontSize={9}
        fontWeight={700}
        fontFamily="var(--font-mono), monospace"
      >
        CPU
      </text>
    </g>
  );
}

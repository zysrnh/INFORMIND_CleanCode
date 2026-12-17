import { IsoBox } from '@/components/iso/IsoBox';
import { ISO_STROKE, THEME_COLORS } from '@/constants/theme';
import { useProjection } from '@/components/iso/ProjectionContext';

interface MotherboardModelProps {
  isHighlighted: boolean;
}

const RAM_SLOT_XS: readonly number[] = [5.55, 5.95, 6.35, 6.75];
const TRACE_LINES: readonly (readonly [readonly [number, number], readonly [number, number]])[] = [
  [
    [4.65, 2.2],
    [5.45, 2.2],
  ],
  [
    [4.65, 2.75],
    [5.45, 2.75],
  ],
  [
    [4.65, 3.3],
    [5.45, 3.3],
  ],
  [
    [3.4, 3.8],
    [3.4, 4.9],
  ],
  [
    [3.95, 3.8],
    [3.95, 4.9],
  ],
];
const MOUNT_HOLES: readonly (readonly [number, number])[] = [
  [0.45, 0.45],
  [7.75, 0.45],
  [0.45, 6.55],
  [7.75, 6.55],
];

export function MotherboardModel({ isHighlighted }: MotherboardModelProps) {
  const { isoCircle, project } = useProjection();
  const topZ = 0.4;
  const leverA = project(2.5, 3.7, topZ + 0.14);
  const leverB = project(2.15, 3.9, topZ + 0.55);

  return (
    <g>
      <IsoBox
        position={{ x: 0.2, y: 0.2, z: 0.05 }}
        size={{ w: 8.0, d: 6.8, h: 0.35 }}
        tone="tealDark"
        highlighted={isHighlighted}
      />

      <BoardHeatsinks foreground={false} />

      {/* CPU Socket + open lever */}
      <IsoBox
        position={{ x: 2.55, y: 1.65, z: topZ }}
        size={{ w: 2.1, d: 2.1, h: 0.12 }}
        tone="paper"
        strokeWidth={ISO_STROKE.thin}
      />
      <line
        x1={leverA.x}
        y1={leverA.y}
        x2={leverB.x}
        y2={leverB.y}
        stroke={THEME_COLORS.gold}
        strokeWidth={2.4}
        strokeLinecap="round"
      />

      {/* 4 RAM Slots */}
      {RAM_SLOT_XS.map((rx) => (
        <IsoBox
          key={rx}
          position={{ x: rx, y: 0.9, z: topZ }}
          size={{ w: 0.22, d: 3.3, h: 0.12 }}
          tone="ink"
          strokeWidth={1.1}
        />
      ))}

      {/* PCIe x16 Slot */}
      <IsoBox
        position={{ x: 1.0, y: 5.15, z: topZ }}
        size={{ w: 4.8, d: 0.34, h: 0.14 }}
        tone="ink"
        strokeWidth={1.1}
      />

      {/* Circuit Traces */}
      {TRACE_LINES.map(([a, b], index) => {
        const p1 = project(a[0], a[1], topZ + 0.02);
        const p2 = project(b[0], b[1], topZ + 0.02);
        return (
          <line
            key={index}
            x1={p1.x}
            y1={p1.y}
            x2={p2.x}
            y2={p2.y}
            stroke={THEME_COLORS.tealTint}
            strokeWidth={1.1}
            opacity={0.75}
          />
        );
      })}

      {/* Standoff Holes */}
      {MOUNT_HOLES.map(([hx, hy], index) => (
        <polygon
          key={index}
          points={isoCircle(hx, hy, topZ + 0.02, 0.15, 10)}
          fill={THEME_COLORS.gold}
          stroke={THEME_COLORS.ink}
          strokeWidth={1}
        />
      ))}
    </g>
  );
}

// Edge-mounted heatsinks move in front of the SSD when viewed from behind.
export function BoardHeatsinks({ foreground }: { foreground: boolean }) {
  const { frontX, frontY } = useProjection();
  const topZ = 0.4;
  return (
    <g pointerEvents={foreground ? 'none' : undefined}>
      {frontX < 0 === foreground && (
        <IsoBox
          position={{ x: 0.35, y: 0.55, z: topZ }}
          size={{ w: 0.65, d: 2.8, h: 0.75 }}
          tone="paper"
          strokeWidth={ISO_STROKE.thin}
        />
      )}
      {frontY < 0 === foreground && (
        <IsoBox
          position={{ x: 2.3, y: 0.45, z: topZ }}
          size={{ w: 2.4, d: 0.65, h: 0.52 }}
          tone="tan"
          strokeWidth={ISO_STROKE.thin}
        />
      )}
    </g>
  );
}

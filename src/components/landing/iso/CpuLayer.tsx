import { formatPoints, isoPoint } from '@/engine/isometric/iso-point';
import { CPU_BOX } from '@/engine/isometric/rig-geometry';
import { IsoBox } from './IsoBox';

interface CpuLayerProps {
  isActive: boolean;
}

export function CpuLayer({ isActive }: CpuLayerProps) {
  const { x, y, z, w, d, h } = CPU_BOX;
  const topZ = z + h + 0.01;

  const innerCap = formatPoints([
    isoPoint(x + 0.25, y + 0.25, topZ),
    isoPoint(x + w - 0.25, y + 0.25, topZ),
    isoPoint(x + w - 0.25, y + d - 0.25, topZ),
    isoPoint(x + 0.45, y + d - 0.25, topZ),
    isoPoint(x + 0.25, y + d - 0.45, topZ),
  ]);

  const pinOneMarker = formatPoints([
    isoPoint(x + 0.12, y + d - 0.12, topZ + 0.01),
    isoPoint(x + 0.42, y + d - 0.12, topZ + 0.01),
    isoPoint(x + 0.12, y + d - 0.42, topZ + 0.01),
  ]);

  const center = isoPoint(x + w / 2, y + d / 2, topZ + 0.02);

  return (
    <g>
      <IsoBox geometry={CPU_BOX} tone={isActive ? 'accent' : 'cream'} />
      <polygon
        points={innerCap}
        fill={isActive ? '#F6D9C8' : '#EDE6DA'}
        stroke="#1F1A17"
        strokeWidth={1.2}
        strokeLinejoin="round"
      />
      <polygon points={pinOneMarker} fill="#D95A24" stroke="#1F1A17" strokeWidth={0.8} />
      <text
        x={center.x}
        y={center.y + 3}
        textAnchor="middle"
        fill="#1F1A17"
        fontSize={8.5}
        fontWeight={700}
        fontFamily="var(--font-mono), monospace"
      >
        CPU
      </text>
    </g>
  );
}

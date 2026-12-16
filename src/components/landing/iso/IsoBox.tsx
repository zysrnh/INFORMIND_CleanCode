import { ISO_COLORS, ISO_TONES, type IsoTone } from '@/constants/iso-palette';
import { buildIsoFaces, type IsoBoxGeometry } from '@/engine/isometric/iso-point';

interface IsoBoxProps {
  geometry: IsoBoxGeometry;
  tone?: IsoTone;
  strokeWidth?: number;
}

export function IsoBox({ geometry, tone = 'cream', strokeWidth = 1.5 }: IsoBoxProps) {
  const faces = buildIsoFaces(geometry);
  const palette = ISO_TONES[tone];

  return (
    <g stroke={ISO_COLORS.ink} strokeWidth={strokeWidth} strokeLinejoin="round">
      <polygon points={faces.left} fill={palette.left} />
      <polygon points={faces.right} fill={palette.right} />
      <polygon points={faces.top} fill={palette.top} />
    </g>
  );
}

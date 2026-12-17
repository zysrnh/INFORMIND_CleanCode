import { ISO_SHADES, ISO_STROKE } from '@/constants/theme';
import { useProjection } from '@/components/iso/ProjectionContext';
import type { IsoToneName, Size3, Vec3 } from '@/types/iso';

interface IsoBoxProps {
  position: Vec3;
  size: Size3;
  tone?: IsoToneName;
  strokeWidth?: number;
  highlighted?: boolean;
}

export function IsoBox({
  position,
  size,
  tone = 'paper',
  strokeWidth = ISO_STROKE.width,
  highlighted = false,
}: IsoBoxProps) {
  const { boxFaces } = useProjection();
  const faces = boxFaces(position, size);
  const shade = ISO_SHADES[tone];
  const stroke = highlighted ? ISO_STROKE.highlight : ISO_STROKE.ink;

  return (
    <g stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round">
      <polygon points={faces.left} fill={shade.left} />
      <polygon points={faces.right} fill={shade.right} />
      <polygon points={faces.top} fill={shade.top} />
    </g>
  );
}

import { getBoxFaces } from '@/lib/board-projection';
import type { IsoBoxSpec } from '@/types/canvas';

interface IsoBoxProps {
  spec: IsoBoxSpec;
}

export function IsoBox({ spec }: IsoBoxProps) {
  const faces = getBoxFaces(spec);
  const { palette } = spec;
  const hasSides = spec.height > 0;

  return (
    <g>
      {hasSides && <polygon points={faces.left} fill={palette.left} />}
      {hasSides && <polygon points={faces.right} fill={palette.right} />}
      <polygon points={faces.top} fill={palette.top} />
    </g>
  );
}

import { buildIsoFaces, type IsoBoxGeometry } from '@/engine/isometric/iso-point';

export type IsoTone = 'cream' | 'accent' | 'ink' | 'soft';

interface TonePalette {
  top: string;
  left: string;
  right: string;
}

const TONE_PALETTES: Readonly<Record<IsoTone, TonePalette>> = {
  cream: { top: '#FDFBF7', left: '#EDE6DA', right: '#DCD2C2' },
  accent: { top: '#E8733E', left: '#D95A24', right: '#B54516' },
  ink: { top: '#3B332E', left: '#2B2420', right: '#1F1A17' },
  soft: { top: '#FAF8F3', left: '#E6DDD0', right: '#D6CBB9' },
};

interface IsoBoxProps {
  geometry: IsoBoxGeometry;
  tone?: IsoTone;
  strokeWidth?: number;
}

export function IsoBox({ geometry, tone = 'cream', strokeWidth = 1.5 }: IsoBoxProps) {
  const faces = buildIsoFaces(geometry);
  const palette = TONE_PALETTES[tone];

  return (
    <g stroke="#1F1A17" strokeWidth={strokeWidth} strokeLinejoin="round">
      <polygon points={faces.left} fill={palette.left} />
      <polygon points={faces.right} fill={palette.right} />
      <polygon points={faces.top} fill={palette.top} />
    </g>
  );
}

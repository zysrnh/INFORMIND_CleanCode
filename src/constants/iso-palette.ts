export type IsoTone = 'cream' | 'accent' | 'ink' | 'soft';

export interface TonePalette {
  top: string;
  left: string;
  right: string;
}

export const ISO_COLORS = {
  ink: '#1F1A17',
  muted: '#6B625B',
  bg: '#FAF8F3',
  accent: '#D95A24',
  accentSoft: '#F6D9C8',
  creamLeft: '#EDE6DA',
  goldPin: '#D4A62A',
} as const;

export const ISO_TONES: Readonly<Record<IsoTone, TonePalette>> = {
  cream: { top: '#FDFBF7', left: '#EDE6DA', right: '#DCD2C2' },
  accent: { top: '#E8733E', left: '#D95A24', right: '#B54516' },
  ink: { top: '#3B332E', left: '#2B2420', right: '#1F1A17' },
  soft: { top: '#FAF8F3', left: '#E6DDD0', right: '#D6CBB9' },
};

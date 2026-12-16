export type IsoTone = 'cream' | 'accent' | 'ink' | 'soft';

export interface TonePalette {
  top: string;
  left: string;
  right: string;
}

export const ISO_COLORS = {
  ink: '#141210',
  muted: '#524B45',
  bg: '#FAF7F0',
  accent: '#FF6B2B',
  accentSoft: '#FFE2D4',
  creamLeft: '#EBE4D5',
  goldPin: '#FFC833',
} as const;

export const ISO_TONES: Readonly<Record<IsoTone, TonePalette>> = {
  cream: { top: '#FFFFFF', left: '#EBE4D5', right: '#D8CEBA' },
  accent: { top: '#FF814A', left: '#FF6B2B', right: '#D94D14' },
  ink: { top: '#35302C', left: '#24201D', right: '#141210' },
  soft: { top: '#DBE8FF', left: '#A9C8FF', right: '#78A8FF' },
};

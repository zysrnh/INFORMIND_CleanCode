export type IsoTone = 'cream' | 'accent' | 'ink' | 'soft';

export interface TonePalette {
  top: string;
  left: string;
  right: string;
}

export const ISO_COLORS = {
  ink: '#1C1917',
  muted: '#5F5852',
  bg: '#FDF9F3',
  accent: '#FF7A6B',
  accentSoft: '#FFE3DF',
  creamLeft: '#EFE8DC',
  goldPin: '#FFD24C',
} as const;

export const ISO_TONES: Readonly<Record<IsoTone, TonePalette>> = {
  cream: { top: '#FFFFFF', left: '#EFE8DC', right: '#DFD5C5' },
  accent: { top: '#FF9083', left: '#FF7A6B', right: '#E05E50' },
  ink: { top: '#3B3531', left: '#292522', right: '#1C1917' },
  soft: { top: '#E3F0FF', left: '#B8D7FF', right: '#8EC0FF' },
};

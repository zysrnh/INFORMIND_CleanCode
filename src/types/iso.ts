export interface Vec3 {
  x: number;
  y: number;
  z: number;
}

export interface Size3 {
  w: number;
  d: number;
  h: number;
}

export interface Point2D {
  x: number;
  y: number;
}

export interface BoxFaces {
  top: string;
  left: string;
  right: string;
}

export type IsoToneName = 'paper' | 'orange' | 'teal' | 'tealDark' | 'tan' | 'ink' | 'white';

export type HeroPartId = 'motherboard' | 'cpu' | 'ram' | 'gpu' | 'psu' | 'ssd' | 'cooler';

export interface HeroStep {
  code: string;
  partId: HeroPartId;
  label: string;
  shortLabel: string;
  instruction: string;
  slotCenter: Vec3;
  floatAmp: number;
  floatDuration: number;
  mobileVisible: boolean;
}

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

export type IsoToneName =
  | 'paper'
  | 'orange'
  | 'teal'
  | 'tealDark'
  | 'tan'
  | 'ink'
  | 'white'
  | 'cobalt'
  | 'yellow'
  | 'lilac'
  | 'mint'
  | 'steel'
  | 'slate'
  | 'graphite'
  | 'pcb';

export type PopAccentKey = 'blue' | 'yellow' | 'orange' | 'mint' | 'lilac';

export type HeroPartId =
  | 'motherboard'
  | 'cpu'
  | 'ram'
  | 'gpu'
  | 'psu'
  | 'ssd'
  | 'cooler'
  | 'case'
  | 'hdd'
  | 'paste'
  | 'fans'
  | 'topfans'
  | 'cables';

export type MountId = Exclude<HeroPartId, 'case'>;

export interface HeroStep {
  code: string;
  partId: HeroPartId;
  label: string;
  shortLabel: string;
  model: string;
  accent: PopAccentKey;
  instruction: string;
  slotCenter: Vec3;
  floatAmp: number;
  floatDuration: number;
  mobileVisible: boolean;
}

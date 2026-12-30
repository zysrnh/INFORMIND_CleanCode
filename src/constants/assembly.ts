import { BRAND, SERIES } from './hardware-names';
import type { MountId, HeroPartId } from '@/types/iso';
import { HERO_STEPS } from './hero-steps';

// Parents precede children so a single pass can detach dependent hardware.
export const MOUNT_ORDER: readonly MountId[] = [
  'motherboard',
  'cpu',
  'paste',
  'cooler',
  'ram',
  'ssd',
  'psu',
  'hdd',
  'gpu',
  'fans',
  'rearfan',
  'topfans',
  'cables',
];

export const REQUIRES: Record<MountId, readonly MountId[]> = {
  motherboard: [],
  cpu: ['motherboard'],
  paste: ['cpu'],
  cooler: ['paste'],
  ram: ['motherboard'],
  ssd: ['motherboard'],
  gpu: ['motherboard'],
  psu: [],
  hdd: [],
  fans: [],
  rearfan: [],
  topfans: [],
  cables: [],
};

export const START_REQUIRED: readonly MountId[] = [
  'motherboard',
  'cpu',
  'paste',
  'cooler',
  'ram',
  'psu',
  'gpu',
];

export type ExplodedPartId = Exclude<MountId, 'cables'>;

export interface ExplodedConfig {
  dx: number;
  dy: number;
  dz: number;
  level: 2 | 3 | 4;
  delay: number;
  waveDelay: number;
  floatAmp: number;
  floatDuration: number;
  shadowRx: number;
  shadowRy: number;
  shortLabel: string;
}

const EXPLODE_SYNC_DELAY_SEC = 0.32;
const WAVE_PERIOD_SEC = 3.4;

export const EXPLODED_OFFSETS: Readonly<Record<ExplodedPartId, ExplodedConfig>> = {
  motherboard: {
    dx: 0,
    dy: 0,
    dz: 1.45,
    level: 2,
    delay: EXPLODE_SYNC_DELAY_SEC,
    waveDelay: 0.48,
    floatAmp: 6.5,
    floatDuration: WAVE_PERIOD_SEC,
    shadowRx: 58,
    shadowRy: 24,
    shortLabel: 'Motherboard',
  },
  hdd: {
    dx: 0,
    dy: 0,
    dz: 1.55,
    level: 2,
    delay: EXPLODE_SYNC_DELAY_SEC,
    waveDelay: 1.92,
    floatAmp: 7.5,
    floatDuration: WAVE_PERIOD_SEC,
    shadowRx: 24,
    shadowRy: 11,
    shortLabel: 'HDD',
  },
  psu: {
    dx: 0,
    dy: 0,
    dz: 1.65,
    level: 2,
    delay: EXPLODE_SYNC_DELAY_SEC,
    waveDelay: 0.24,
    floatAmp: 7.5,
    floatDuration: WAVE_PERIOD_SEC,
    shadowRx: 34,
    shadowRy: 15,
    shortLabel: 'PSU',
  },
  ssd: {
    dx: 0,
    dy: 0,
    dz: 3.05,
    level: 3,
    delay: EXPLODE_SYNC_DELAY_SEC,
    waveDelay: 0.72,
    floatAmp: 8.5,
    floatDuration: WAVE_PERIOD_SEC,
    shadowRx: 18,
    shadowRy: 8,
    shortLabel: 'SSD M.2',
  },
  cpu: {
    dx: 0,
    dy: 0,
    dz: 3.2,
    level: 3,
    delay: EXPLODE_SYNC_DELAY_SEC,
    waveDelay: 0.96,
    floatAmp: 8.5,
    floatDuration: WAVE_PERIOD_SEC,
    shadowRx: 20,
    shadowRy: 9,
    shortLabel: 'CPU',
  },
  paste: {
    dx: 0,
    dy: 0,
    dz: 3.9,
    level: 3,
    delay: EXPLODE_SYNC_DELAY_SEC,
    waveDelay: 1.08,
    floatAmp: 8.0,
    floatDuration: WAVE_PERIOD_SEC,
    shadowRx: 12,
    shadowRy: 6,
    shortLabel: 'Pasta',
  },
  ram: {
    dx: 0,
    dy: 0,
    dz: 4.65,
    level: 4,
    delay: EXPLODE_SYNC_DELAY_SEC,
    waveDelay: 1.68,
    floatAmp: 8.8,
    floatDuration: WAVE_PERIOD_SEC,
    shadowRx: 26,
    shadowRy: 11,
    shortLabel: 'RAM',
  },
  gpu: {
    dx: 0,
    dy: 0,
    dz: 4.85,
    level: 4,
    delay: EXPLODE_SYNC_DELAY_SEC,
    waveDelay: 1.2,
    floatAmp: 9.0,
    floatDuration: WAVE_PERIOD_SEC,
    shadowRx: 46,
    shadowRy: 18,
    shortLabel: 'GPU',
  },
  cooler: {
    dx: 0,
    dy: 0,
    dz: 5.1,
    level: 4,
    delay: EXPLODE_SYNC_DELAY_SEC,
    waveDelay: 1.44,
    floatAmp: 9.0,
    floatDuration: WAVE_PERIOD_SEC,
    shadowRx: 26,
    shadowRy: 12,
    shortLabel: 'Cooler',
  },
  fans: {
    dx: 2.4,
    dy: 0,
    dz: 0,
    level: 2,
    delay: EXPLODE_SYNC_DELAY_SEC,
    waveDelay: 2.4,
    floatAmp: 7.5,
    floatDuration: WAVE_PERIOD_SEC,
    shadowRx: 22,
    shadowRy: 10,
    shortLabel: 'Fan Depan',
  },
  topfans: {
    dx: 0,
    dy: -2.2,
    dz: 0,
    level: 2,
    delay: EXPLODE_SYNC_DELAY_SEC,
    waveDelay: 2.16,
    floatAmp: 7.5,
    floatDuration: WAVE_PERIOD_SEC,
    shadowRx: 24,
    shadowRy: 10,
    shortLabel: 'Fan Atas',
  },
  rearfan: {
    dx: -2.2,
    dy: 0,
    dz: 0,
    level: 2,
    delay: EXPLODE_SYNC_DELAY_SEC,
    waveDelay: 0,
    floatAmp: 7.5,
    floatDuration: WAVE_PERIOD_SEC,
    shadowRx: 20,
    shadowRy: 9,
    shortLabel: 'Fan Belakang',
  },
};

export function getStep(id: HeroPartId) {
  const found = HERO_STEPS.find((step) => step.partId === id);
  if (!found) throw new Error('Missing hardware description for ' + id);
  return found;
}

export const WORKBENCH_TEXT = {
  inventory: 'Komponen',
  preset: 'Midrange',
  clear: 'Bongkar semua',
  fill: 'Rakit lengkap',
  open: 'Buka panel',
  close: 'Tutup panel',
  panel: 'kaca',
  turnOn: 'Nyalakan PC',
  turnOff: 'Matikan PC',
  install: 'Pasang',
  remove: 'Lepas',
  installed: 'terpasang.',
  removed: 'dilepas.',
  removeHint: 'Klik untuk melepas',
  installHint: 'Klik untuk memasang',
  hint: 'Klik komponen untuk melepas. Klik + atau seret komponen ke slotnya.',
  dragging: 'Lepaskan di slot yang disorot.',
  miss: 'Slot berbeda. Seret ke tanda + yang disorot.',
  powerOff: 'PC dimatikan.',
  ready: `POST OK · ${SERIES.cpu} 5 7600 · 32 GB`,
  noSsd: 'POST OK · SSD belum terpasang.',
  notReady: 'Belum siap.',
  stopFirst: 'Matikan PC dulu sebelum mengubah rakitan.',
  openFirst: 'Buka panel kaca dulu.',
  opened: 'Panel kaca dibuka.',
  closed: 'Panel kaca ditutup.',
  empty: 'Casing kosong. Pasang motherboard dulu.',
  full: 'Semua komponen terpasang.',
  prerequisite: 'dulu.',
  related: 'komponen terkait',
  on: 'ON',
  off: 'OFF',
  bios: 'BIOS · POST',
  firmware: 'Awan Mikro Indonesia',
  boot: 'BOOT',
  postReady: 'READY',
} as const;

export const PREVIEW_POST_STEPS = [
  { id: 'psu', label: 'ATX/EPS 650W RAIL' },
  { id: 'cpu', label: `${BRAND.amb} ${SERIES.cpu.toUpperCase()} 5 7600` },
  { id: 'ram', label: 'DDR5 32GB DUAL CH' },
  { id: 'gpu', label: 'PCIE GPU DETECTED' },
  { id: 'ssd', label: `NVME ${BRAND.kangston.toUpperCase()} 1TB`, missing: 'NO NVME BOOT DISK' },
  { id: 'hdd', label: `SATA ${BRAND.sigate.toUpperCase()} 2TB` },
] satisfies readonly { id: MountId; label: string; missing?: string }[];

export const PREVIEW_TEXT = {
  controls: 'Kontrol',
  hideControls: 'Tutup kontrol',
  section: 'Eksplorasi',
  title: 'Kenali isi PC',
  mouseHint: 'Arahkan kursor ke komponen untuk melihat fungsinya.',
  touchHint: 'Ketuk komponen untuk melihat fungsinya.',
  gestureHint: 'Seret untuk memutar. Gunakan dua jari untuk zoom dan menggeser.',
  dragHint: 'Seret untuk memutar. Geser roda mouse untuk zoom, Shift + seret untuk menggeser.',
  cables: 'Kabel',
  backToParts: 'Kembali ke komponen',
  cableHint: 'Pilih satu kabel untuk memasang atau melepasnya.',
  showPower: 'Buka Kontrol untuk mematikan PC.',
} as const;

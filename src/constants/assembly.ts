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
  section: 'Cara kerja',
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

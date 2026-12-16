import type { HeroPartId, HeroStep } from '@/types/iso';

export interface HeroQuickPill {
  partId: HeroPartId;
  label: string;
  accent: HeroStep['accent'];
}

export const HERO_PANEL_SPECS = {
  left: {
    header: 'CPU · SOCKET',
    lines: ['AM4 · AM5 · LGA1700', 'TDP 65W–125W'],
  },
  right: {
    header: 'GPU · POWER',
    lines: ['PCIe x16 · DUAL FAN', '8-PIN · POST OK'],
  },
} as const;

export const HERO_QUICK_PILLS: readonly HeroQuickPill[] = [
  { partId: 'cpu', label: 'CPU', accent: 'orange' },
  { partId: 'ram', label: 'RAM', accent: 'lilac' },
  { partId: 'gpu', label: 'GPU', accent: 'blue' },
  { partId: 'psu', label: 'PSU', accent: 'yellow' },
];

export const HERO_STEPS: readonly HeroStep[] = [
  {
    code: '01',
    partId: 'motherboard',
    label: 'Motherboard',
    shortLabel: 'Mobo',
    specTag: 'ATX · PCB',
    accent: 'mint',
    instruction: 'Pasang motherboard pada dudukan standoff dengan port I/O sejajar tepi casing.',
    slotCenter: { x: 4.4, y: 3.5, z: 0.4 },
    floatAmp: 3,
    floatDuration: 4.8,
    mobileVisible: false,
  },
  {
    code: '02',
    partId: 'cpu',
    label: 'Prosesor (CPU)',
    shortLabel: 'CPU',
    specTag: 'AM5 · LGA1700',
    accent: 'orange',
    instruction: 'Buka tuas soket, sejajarkan segitiga emas di sudut CPU, lalu kunci kembali.',
    slotCenter: { x: 3.6, y: 2.7, z: 0.65 },
    floatAmp: 5,
    floatDuration: 3.6,
    mobileVisible: true,
  },
  {
    code: '03',
    partId: 'ram',
    label: 'Memori (RAM)',
    shortLabel: 'RAM',
    specTag: 'DDR4 · DDR5',
    accent: 'lilac',
    instruction: 'Cocokkan takik modul DDR4/DDR5 pada slot DIMM lalu tekan hingga terkunci klik.',
    slotCenter: { x: 6.2, y: 2.6, z: 0.55 },
    floatAmp: 4,
    floatDuration: 4.1,
    mobileVisible: true,
  },
  {
    code: '04',
    partId: 'gpu',
    label: 'Kartu Grafis (GPU)',
    shortLabel: 'GPU',
    specTag: 'PCIe x16',
    accent: 'blue',
    instruction: 'Pasang GPU ke slot PCIe x16 utama dan pastikan konektor daya 8-pin terpasang.',
    slotCenter: { x: 3.6, y: 5.5, z: 0.6 },
    floatAmp: 5,
    floatDuration: 4.4,
    mobileVisible: true,
  },
  {
    code: '05',
    partId: 'psu',
    label: 'Power Supply (PSU)',
    shortLabel: 'PSU',
    specTag: 'ATX · 80+ GOLD',
    accent: 'yellow',
    instruction: 'Tempatkan PSU di sudut platform lalu hubungkan kabel daya ke motherboard & GPU.',
    slotCenter: { x: 10.6, y: 3.4, z: 0.2 },
    floatAmp: 3.5,
    floatDuration: 5.0,
    mobileVisible: true,
  },
  {
    code: '06',
    partId: 'ssd',
    label: 'SSD NVMe M.2',
    shortLabel: 'SSD',
    specTag: 'NVMe Gen4',
    accent: 'orange',
    instruction: 'Sisipkan modul SSD NVMe ke slot M.2 dan kencangkan baut pengunci di ujung papan.',
    slotCenter: { x: 1.7, y: 1.5, z: 0.5 },
    floatAmp: 6,
    floatDuration: 3.4,
    mobileVisible: false,
  },
  {
    code: '07',
    partId: 'cooler',
    label: 'CPU Cooler',
    shortLabel: 'Cooler',
    specTag: 'TOWER · HEATPIPE',
    accent: 'mint',
    instruction: 'Pasang tower heatsink bersirip di atas prosesor untuk menjaga suhu tetap stabil.',
    slotCenter: { x: 3.6, y: 2.7, z: 1.25 },
    floatAmp: 5.5,
    floatDuration: 3.9,
    mobileVisible: false,
  },
];

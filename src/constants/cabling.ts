import type { CableId, CableRoute, WiringLayer } from '@/types/cabling';
import { THEME_COLORS } from './theme';

// Points use the same case-space coordinates as the sockets, including height.
export const CABLE_ROUTES: Record<CableId, CableRoute> = {
  eps_8pin: {
    requires: ['psu', 'motherboard'],
    purpose: 'Menyalurkan daya dari PSU ke rangkaian pengatur daya prosesor di motherboard.',
    label: 'EPS · CPU 8-pin',
    color: THEME_COLORS.lilac,
    width: 6.5,
    start: [3.13, 8.9, 1.04],
    behindTray: { guide: [3.84, 8.82, 1.08], entry: [4.32, 9.29, 0.1], exit: [1.07, 0.15, 0.1] },
    bends: [
      [1.23, 0.08, 0.73],
      [1.79, 0.13, 1.06],
    ],
    end: [1.78, 0.57, 0.77],
  },
  atx_24pin: {
    requires: ['psu', 'motherboard'],
    purpose: 'Memasok daya utama untuk motherboard, RAM, dan perangkat di slot ekspansi.',
    label: 'ATX · 24-pin',
    color: THEME_COLORS.yellow,
    width: 10.5,
    start: [3.13, 9.66, 1.04],
    behindTray: { guide: [4.18, 9.71, 1.14], entry: [4.78, 9.29, 0.1], exit: [8.81, 1.75, 0.12] },
    bends: [
      [8.86, 2.08, 1.09],
      [8.42, 2.48, 1.45],
      [7.74, 2.47, 1.4],
    ],
    end: [7.72, 2.47, 0.75],
  },
  pcie_8pin: {
    requires: ['psu', 'gpu'],
    purpose: 'Memberi kartu grafis daya tambahan dari PSU saat mengolah gambar dan grafis 3D.',
    label: 'PCIe · GPU 8-pin',
    color: THEME_COLORS.cobalt,
    width: 7.6,
    start: [3.13, 10.35, 1.04],
    bends: [
      [4.69, 10.35, 0.78],
      [5.91, 9.74, 0.63],
      [6.68, 8.48, 0.77],
      [7.54, 7.48, 1.47],
      [7.64, 6.29, 3.39],
      [7.32, 5.46, 3.58],
      [6.88, 5.46, 3.56],
    ],
    end: [6.88, 5.46, 3.24],
  },
  sata_power: {
    requires: ['psu', 'hdd'],
    purpose:
      'Mengalirkan daya dari PSU untuk memutar piringan dan menjalankan elektronik hard disk.',
    label: 'SATA · Daya HDD',
    color: THEME_COLORS.gold,
    width: 5.6,
    start: [3.13, 10.83, 0.63],
    bends: [
      [4.45, 10.76, 0.31],
      [6.36, 10.69, 0.24],
      [6.76, 10.39, 0.28],
    ],
    end: [7.32, 10.39, 0.32],
  },
  sata_data: {
    requires: ['motherboard', 'hdd'],
    purpose: 'Membawa data antara hard disk dan motherboard saat kamu membuka atau menyimpan file.',
    label: 'SATA · Data HDD',
    color: THEME_COLORS.orange,
    width: 4.8,
    start: [7.32, 9.61, 0.31],
    bends: [
      [6.97, 9.6, 0.39],
      [6.91, 8.47, 0.32],
      [8.63, 8.45, 0.27],
      [8.67, 7.53, 0.26],
      [8.64, 6.36, 0.49],
    ],
    end: [8.03, 6.37, 0.57],
  },
  cooler_pwm: {
    requires: ['motherboard', 'cooler'],
    purpose:
      'Menghubungkan kipas pendingin prosesor ke motherboard agar kecepatannya bisa mengikuti suhu CPU.',
    label: 'CPU FAN · Pendingin',
    color: '#CFDBE8',
    width: 3.6,
    start: [4.36, 1.79, 1.62],
    bends: [
      [4.74, 1.7, 1.38],
      [4.95, 1.29, 0.78],
      [5.17, 1.08, 0.71],
    ],
    end: [5.16, 0.62, 0.62],
  },
  front_fans: {
    requires: ['motherboard', 'fans'],
    purpose: 'Menghubungkan kipas casing ke pengendali kecepatan dan pencahayaan.',
    label: 'Hub kipas · PWM dan ARGB',
    color: THEME_COLORS.mint,
    width: 4.4,
    start: [11.1, 5.37, 0.72],
    bends: [
      [10.86, 5.22, 0.47],
      [10.64, 3.85, 0.26],
      [8.57, 3.87, 0.24],
    ],
    end: [7.97, 3.89, 0.59],
  },
  roof_pwm: {
    requires: ['motherboard', 'topfans'],
    purpose: 'Membawa sinyal pengatur kecepatan kipas di bagian atas casing.',
    label: 'CHA FAN · Kipas atas',
    color: '#B4C0DA',
    width: 3.6,
    start: [6.38, -0.3, 0.89],
    bends: [
      [6.52, 0.07, 0.98],
      [7.2, 0.14, 0.86],
    ],
    end: [7.22, 0.58, 0.61],
  },
  rear_pwm: {
    requires: ['motherboard', 'rearfan'],
    purpose: 'Menghubungkan kipas belakang ke motherboard untuk mengatur pembuangan udara panas.',
    label: 'CHA FAN · Belakang',
    color: '#BAC6DF',
    width: 3.2,
    start: [-0.32, 1.31, 0.63],
    bends: [
      [-0.07, 1.36, 0.57],
      [-0.04, 0.41, 0.46],
      [0.11, 0.36, 0.51],
    ],
    end: [0.91, 0.46, 0.62],
  },
  front_panel: {
    requires: ['motherboard'],
    purpose: 'Menghubungkan tombol daya dan lampu indikator di casing ke motherboard.',
    label: 'F_PANEL · Daya dan LED',
    color: '#73D5C1',
    width: 4,
    start: [10.95, 11.41, 0.22],
    bends: [
      [10.89, 10.9, 0.18],
      [10.73, 8.01, 0.28],
      [9.53, 7.76, 0.27],
      [8.16, 7.74, 0.35],
    ],
    end: [7.16, 7.72, 0.57],
  },
};

export const WIRING_LAYERS: Record<WiringLayer, readonly CableId[]> = {
  floor: ['front_panel'],
  board: [
    'rear_pwm',
    'eps_8pin',
    'roof_pwm',
    'cooler_pwm',
    'sata_power',
    'sata_data',
    'front_fans',
    'atx_24pin',
  ],
  high: ['pcie_8pin'],
};
export const CABLE_IDS = Object.values(WIRING_LAYERS).flat();
export const BOOT_CABLES: readonly CableId[] = [
  'atx_24pin',
  'eps_8pin',
  'pcie_8pin',
  'cooler_pwm',
  'front_panel',
];

export const SLEEVE_COLORS = {
  outline: '#101521',
  jacket: '#273040',
  ridge: '#737F98',
  plug: '#384355',
};
export const PLUG_SCALE = 0.048;
export const PLUG_HEIGHT = 0.17;
export const COMB_GAP = 36;

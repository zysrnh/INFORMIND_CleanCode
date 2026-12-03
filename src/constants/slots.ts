import type { PowerConnectorId } from '@/types/build';
import type { HardwareCategory } from '@/types/hardware';

export interface SlotDefinition {
  category: HardwareCategory;
  label: string;
  stepOrder: number;
  x: number;
  y: number;
  width: number;
  height: number;
  layer: number;
  requiresLatch: boolean;
  requiresOrientationCheck: boolean;
  instruction: string;
}

export interface PowerConnectorDefinition {
  id: PowerConnectorId;
  label: string;
  targetCategory: HardwareCategory;
  x: number;
  y: number;
  instruction: string;
}

export const SLOT_DEFINITIONS: readonly SlotDefinition[] = [
  {
    category: 'motherboard',
    label: 'Motherboard',
    stepOrder: 1,
    x: 400,
    y: 260,
    width: 320,
    height: 240,
    layer: 0,
    requiresLatch: false,
    requiresOrientationCheck: false,
    instruction: 'Pasang motherboard ke dudukan standoff casing dengan posisi I/O shield sejajar.',
  },
  {
    category: 'cpu',
    label: 'Prosesor (CPU)',
    stepOrder: 2,
    x: 400,
    y: 185,
    width: 68,
    height: 68,
    layer: 1,
    requiresLatch: true,
    requiresOrientationCheck: true,
    instruction:
      'Buka tuas soket, sejajarkan penanda segitiga emas pada sudut CPU, lalu kunci kembali.',
  },
  {
    category: 'ram',
    label: 'Memori (RAM)',
    stepOrder: 3,
    x: 485,
    y: 195,
    width: 52,
    height: 110,
    layer: 1,
    requiresLatch: true,
    requiresOrientationCheck: true,
    instruction:
      'Buka kait ujung slot DIMM, cocokan takik (notch) DDR4/DDR5, tekan hingga berbunyi klik.',
  },
  {
    category: 'storage',
    label: 'Penyimpanan (SSD)',
    stepOrder: 4,
    x: 345,
    y: 285,
    width: 84,
    height: 36,
    layer: 1,
    requiresLatch: false,
    requiresOrientationCheck: true,
    instruction:
      'Masukkan modul SSD ke slot M.2 pada sudut 30 derajat lalu kencangkan baut pengunci.',
  },
  {
    category: 'gpu',
    label: 'Kartu Grafis (GPU)',
    stepOrder: 5,
    x: 370,
    y: 345,
    width: 220,
    height: 82,
    layer: 2,
    requiresLatch: true,
    requiresOrientationCheck: false,
    instruction: 'Buka kait slot PCIe x16 utama dan dorong kartu grafis hingga terkunci rata.',
  },
  {
    category: 'psu',
    label: 'Power Supply (PSU)',
    stepOrder: 6,
    x: 590,
    y: 435,
    width: 160,
    height: 110,
    layer: 0,
    requiresLatch: false,
    requiresOrientationCheck: false,
    instruction: 'Tempatkan PSU pada kompartemen bawah lalu sambungkan kabel daya utama ke board.',
  },
];

export const POWER_CONNECTORS: readonly PowerConnectorDefinition[] = [
  {
    id: 'atx_24pin',
    label: 'Kabel ATX 24-Pin',
    targetCategory: 'motherboard',
    x: 525,
    y: 255,
    instruction: 'Hubungkan konektor daya utama ATX 24-pin ke sisi kanan motherboard.',
  },
  {
    id: 'eps_8pin',
    label: 'Kabel CPU EPS 8-Pin',
    targetCategory: 'cpu',
    x: 350,
    y: 135,
    instruction: 'Hubungkan konektor daya prosesor 8-pin di sudut kiri atas motherboard.',
  },
  {
    id: 'pcie_8pin',
    label: 'Kabel PCIe 8-Pin GPU',
    targetCategory: 'gpu',
    x: 495,
    y: 355,
    instruction: 'Hubungkan kabel daya PCIe 8-pin jika GPU memerlukan daya tambahan.',
  },
];

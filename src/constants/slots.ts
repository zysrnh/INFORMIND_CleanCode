import type { PowerConnectorId } from '@/types/build';
import type { HardwareCategory } from '@/types/hardware';

/** Slot footprint uses board units (flat motherboard plane), projected later by lib/isometric. */
export interface SlotDefinition {
  category: HardwareCategory;
  label: string;
  stepOrder: number;
  x: number;
  y: number;
  width: number;
  height: number;
  baseZ: number;
  layer: number;
  requiresLatch: boolean;
  /** 0 means the part has no orientation key to align. */
  rotationStepDeg: number;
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
    x: 0,
    y: 0,
    width: 360,
    height: 260,
    baseZ: 0,
    layer: 0,
    requiresLatch: false,
    rotationStepDeg: 0,
    instruction: 'Pasang motherboard ke dudukan standoff casing dengan posisi I/O shield sejajar.',
  },
  {
    category: 'cpu',
    label: 'Prosesor (CPU)',
    stepOrder: 2,
    x: 150,
    y: 55,
    width: 60,
    height: 60,
    baseZ: 6,
    layer: 1,
    requiresLatch: true,
    rotationStepDeg: 90,
    instruction:
      'Buka tuas soket, sejajarkan penanda segitiga emas pada sudut CPU, lalu kunci kembali.',
  },
  {
    category: 'ram',
    label: 'Memori (RAM)',
    stepOrder: 3,
    x: 238,
    y: 30,
    width: 34,
    height: 130,
    baseZ: 6,
    layer: 1,
    requiresLatch: true,
    rotationStepDeg: 180,
    instruction:
      'Buka kait ujung slot DIMM, cocokan takik (notch) DDR4/DDR5, tekan hingga berbunyi klik.',
  },
  {
    category: 'storage',
    label: 'Penyimpanan (SSD)',
    stepOrder: 4,
    x: 110,
    y: 150,
    width: 90,
    height: 20,
    baseZ: 6,
    layer: 1,
    requiresLatch: false,
    rotationStepDeg: 180,
    instruction:
      'Masukkan modul SSD ke slot M.2 pada sudut 30 derajat lalu kencangkan baut pengunci.',
  },
  {
    category: 'gpu',
    label: 'Kartu Grafis (GPU)',
    stepOrder: 5,
    x: 50,
    y: 185,
    width: 230,
    height: 50,
    baseZ: 6,
    layer: 2,
    requiresLatch: true,
    rotationStepDeg: 0,
    instruction: 'Buka kait slot PCIe x16 utama dan dorong kartu grafis hingga terkunci rata.',
  },
  {
    category: 'psu',
    label: 'Power Supply (PSU)',
    stepOrder: 6,
    x: 230,
    y: 285,
    width: 120,
    height: 55,
    baseZ: 0,
    layer: 0,
    requiresLatch: false,
    rotationStepDeg: 0,
    instruction: 'Tempatkan PSU pada kompartemen bawah lalu sambungkan kabel daya utama ke board.',
  },
];

export const POWER_CONNECTORS: readonly PowerConnectorDefinition[] = [
  {
    id: 'atx_24pin',
    label: 'Kabel ATX 24-Pin',
    targetCategory: 'motherboard',
    x: 338,
    y: 100,
    instruction: 'Hubungkan konektor daya utama ATX 24-pin ke sisi kanan motherboard.',
  },
  {
    id: 'eps_8pin',
    label: 'Kabel CPU EPS 8-Pin',
    targetCategory: 'cpu',
    x: 150,
    y: 18,
    instruction: 'Hubungkan konektor daya prosesor 8-pin di sudut kiri atas motherboard.',
  },
  {
    id: 'pcie_8pin',
    label: 'Kabel PCIe 8-Pin GPU',
    targetCategory: 'gpu',
    x: 268,
    y: 198,
    instruction: 'Hubungkan kabel daya PCIe 8-pin jika GPU memerlukan daya tambahan.',
  },
];

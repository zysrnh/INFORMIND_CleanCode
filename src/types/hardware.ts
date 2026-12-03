export type CpuSocket = 'AM4' | 'AM5' | 'LGA1700';
export type MemoryType = 'DDR4' | 'DDR5';
export type FormFactor = 'ATX' | 'mATX';
export type StorageInterface = 'NVMe' | 'SATA';
export type EfficiencyRating = '80+ Bronze' | '80+ Gold';

interface HardwareBase {
  id: string;
  name: string;
  brand: string;
  priceIdr: number;
  tdpWatt: number;
  spriteUrl: string;
}

export interface Cpu extends HardwareBase {
  category: 'cpu';
  socket: CpuSocket;
  cores: number;
  baseClockGhz: number;
  auxPowerPin: '8-pin EPS';
}

export interface Motherboard extends HardwareBase {
  category: 'motherboard';
  socket: CpuSocket;
  memoryType: MemoryType;
  memorySlots: 2 | 4;
  formFactor: FormFactor;
}

export interface Ram extends HardwareBase {
  category: 'ram';
  memoryType: MemoryType;
  sizeGb: number;
  speedMhz: number;
  modulesCount: 1 | 2;
}

export interface Gpu extends HardwareBase {
  category: 'gpu';
  vramGb: number;
  lengthMm: number;
  requiresAuxPower: boolean;
}

export interface Psu extends HardwareBase {
  category: 'psu';
  wattage: number;
  efficiencyRating: EfficiencyRating;
}

export interface Storage extends HardwareBase {
  category: 'storage';
  capacityGb: number;
  interfaceType: StorageInterface;
}

export type Hardware = Cpu | Motherboard | Ram | Gpu | Psu | Storage;
export type HardwareCategory = Hardware['category'];

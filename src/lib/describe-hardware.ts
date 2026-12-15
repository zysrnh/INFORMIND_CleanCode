import { assertNever } from './assert-never';
import type { Hardware } from '@/types/hardware';

export function describeHardware(hardware: Hardware): string {
  switch (hardware.category) {
    case 'cpu':
      return `${String(hardware.cores)} core · ${hardware.socket}`;
    case 'motherboard':
      return `${hardware.socket} · ${hardware.memoryType} · ${hardware.formFactor}`;
    case 'ram':
      return `${String(hardware.sizeGb)} GB ${hardware.memoryType}`;
    case 'gpu':
      return `${String(hardware.vramGb)} GB VRAM · ${String(hardware.tdpWatt)} W`;
    case 'psu':
      return `${String(hardware.wattage)} W · ${hardware.efficiencyRating}`;
    case 'storage':
      return `${String(hardware.capacityGb)} GB ${hardware.interfaceType}`;
    default:
      return assertNever(hardware);
  }
}

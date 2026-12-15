import { assertNever } from '@/lib/assert-never';
import type { BuildState } from '@/types/build';
import type { Hardware } from '@/types/hardware';

export function placeHardware(build: BuildState, hardware: Hardware): BuildState {
  switch (hardware.category) {
    case 'motherboard':
      return { ...build, motherboard: hardware };
    case 'cpu':
      return { ...build, cpu: hardware };
    case 'ram':
      return { ...build, ram: hardware };
    case 'gpu':
      return { ...build, gpu: hardware };
    case 'storage':
      return { ...build, storage: hardware };
    case 'psu':
      return { ...build, psu: hardware };
    default:
      return assertNever(hardware);
  }
}

import {
  BASE_SYSTEM_OVERHEAD_WATT,
  PSU_HEADROOM_MULTIPLIER,
  PSU_ROUNDING_STEP_WATT,
} from '@/constants/power';
import type { BuildState, PowerDraw } from '@/types/build';

export function calculatePowerDraw(build: BuildState): PowerDraw {
  const { motherboard, cpu, ram, gpu, storage, psu } = build;
  const totalWatt = [motherboard, cpu, ram, gpu, storage, psu].reduce(
    (sum, part) => sum + (part?.tdpWatt ?? 0),
    BASE_SYSTEM_OVERHEAD_WATT,
  );
  const recommendedPsuWatt =
    Math.ceil((totalWatt * PSU_HEADROOM_MULTIPLIER) / PSU_ROUNDING_STEP_WATT) *
    PSU_ROUNDING_STEP_WATT;
  const psuWatt = build.psu?.wattage ?? null;

  return {
    totalWatt,
    recommendedPsuWatt,
    psuWatt,
    isSufficient: psuWatt !== null && psuWatt >= recommendedPsuWatt,
  };
}

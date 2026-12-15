import { calculatePowerDraw } from '@/engine/power/calculate-power-draw';
import type { BuildState } from '@/types/build';
import type { CompatibilityIssue } from '@/types/result';

export type CompatibilityRule = (build: BuildState) => CompatibilityIssue | null;

export const checkCpuSocket: CompatibilityRule = ({ cpu, motherboard }) => {
  if (!cpu || !motherboard) return null;
  if (cpu.socket === motherboard.socket) return null;

  return {
    code: 'CPU_SOCKET_MISMATCH',
    severity: 'error',
    category: 'cpu',
    message: `Soket CPU ${cpu.socket} tidak cocok dengan motherboard ${motherboard.socket}.`,
    remediation: `Pilih CPU bersoket ${motherboard.socket}.`,
  };
};

export const checkRamType: CompatibilityRule = ({ ram, motherboard }) => {
  if (!ram || !motherboard) return null;
  if (ram.memoryType === motherboard.memoryType) return null;

  return {
    code: 'RAM_TYPE_MISMATCH',
    severity: 'error',
    category: 'ram',
    message: `RAM ${ram.memoryType} tidak muat di slot ${motherboard.memoryType}, takiknya berbeda.`,
    remediation: `Pilih RAM ${motherboard.memoryType}.`,
  };
};

export const checkPsuCapacity: CompatibilityRule = (build) => {
  const power = calculatePowerDraw(build);
  if (power.psuWatt === null || power.isSufficient) return null;

  return {
    code: 'PSU_INSUFFICIENT',
    severity: 'warning',
    category: 'psu',
    message: `PSU ${String(power.psuWatt)} W kurang dari rekomendasi ${String(power.recommendedPsuWatt)} W.`,
    remediation: `Gunakan PSU minimal ${String(power.recommendedPsuWatt)} W.`,
  };
};

export const COMPATIBILITY_RULES: readonly CompatibilityRule[] = [
  checkCpuSocket,
  checkRamType,
  checkPsuCapacity,
];

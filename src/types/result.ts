import type { HardwareCategory } from './hardware';

export interface ServiceError {
  code: 'NOT_FOUND' | 'UNAUTHORIZED' | 'NETWORK' | 'UNKNOWN';
  message: string;
}

export type ServiceResult<T> = { ok: true; data: T } | { ok: false; error: ServiceError };

export type CompatibilitySeverity = 'error' | 'warning';

export type CompatibilityCode =
  | 'CPU_SOCKET_MISMATCH'
  | 'RAM_TYPE_MISMATCH'
  | 'PSU_INSUFFICIENT'
  | 'MISSING_MOTHERBOARD'
  | 'MISSING_CPU'
  | 'MISSING_RAM'
  | 'MISSING_STORAGE'
  | 'MISSING_PSU'
  | 'CPU_POWER_UNCONNECTED'
  | 'GPU_POWER_UNCONNECTED'
  | 'RAM_SUBOPTIMAL_CHANNEL';

export interface CompatibilityIssue {
  code: CompatibilityCode;
  severity: CompatibilitySeverity;
  category: HardwareCategory | 'power';
  message: string;
  remediation: string;
}

export type PostStepId =
  'power_rails' | 'cpu_socket' | 'dram_training' | 'pcie_bus' | 'storage_boot';

export type PostStepStatus = 'pending' | 'running' | 'passed' | 'failed';

export interface PostStepResult {
  id: PostStepId;
  label: string;
  status: PostStepStatus;
  detail: string;
}

export interface PostResult {
  passed: boolean;
  totalWattage: number;
  recommendedPsuWattage: number;
  steps: PostStepResult[];
}

export type PostStatus = 'idle' | 'running' | 'passed' | 'failed';

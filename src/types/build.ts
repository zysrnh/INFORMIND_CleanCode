import type { Cpu, Gpu, HardwareCategory, Motherboard, Psu, Ram, Storage } from './hardware';

export type SlotStatus = 'empty' | 'latch_open' | 'aligned' | 'installed' | 'error';

export type PowerConnectorId = 'atx_24pin' | 'eps_8pin' | 'pcie_8pin';

export type RamChannelMode = 'single' | 'dual_optimal' | 'dual_suboptimal';

export interface BuildState {
  motherboard: Motherboard | null;
  cpu: Cpu | null;
  ram: Ram | null;
  gpu: Gpu | null;
  storage: Storage | null;
  psu: Psu | null;
}

export interface MechanicalSlotState {
  status: SlotStatus;
  isLatchOpen: boolean;
  isOrientedCorrectly: boolean;
}

export interface AssemblyState {
  build: BuildState;
  slotStates: Record<HardwareCategory, MechanicalSlotState>;
  ramChannelMode: RamChannelMode;
  connectedCables: Record<PowerConnectorId, boolean>;
}

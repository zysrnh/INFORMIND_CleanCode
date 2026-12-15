import type {
  Cpu,
  Gpu,
  Hardware,
  HardwareCategory,
  Motherboard,
  Psu,
  Ram,
  Storage,
} from './hardware';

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

export interface AssemblyFeedback {
  tone: 'success' | 'error';
  message: string;
  // Increments on every feedback so the UI can replay animations for identical messages.
  sequence: number;
}

export interface SimulatorState extends AssemblyState {
  selected: Hardware | null;
  rotationDeg: number;
  feedback: AssemblyFeedback | null;
  /** Survives feedback being cleared, so repeated errors still get a new sequence. */
  feedbackSequence: number;
}

export type AssemblyAction =
  | { type: 'select'; hardware: Hardware; initialRotationDeg: number }
  | { type: 'toggleLatch' }
  | { type: 'rotate' }
  | { type: 'install' }
  | { type: 'connectCable' }
  | { type: 'reset' };

export interface PowerDraw {
  totalWatt: number;
  recommendedPsuWatt: number;
  psuWatt: number | null;
  isSufficient: boolean;
}

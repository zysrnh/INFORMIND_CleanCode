import { ASSEMBLY_MESSAGES } from '@/constants/simulator-text';
import type { SlotDefinition } from '@/constants/slots';
import { evaluateBuild } from '@/engine/compatibility/evaluate-build';
import { assertNever } from '@/lib/assert-never';
import { getAssemblyProgress } from './assembly-steps';
import { isOriented } from './orientation';
import { placeHardware } from './place-hardware';
import type {
  AssemblyAction,
  AssemblyFeedback,
  MechanicalSlotState,
  RamChannelMode,
  SimulatorState,
} from '@/types/build';
import type { Hardware } from '@/types/hardware';

const EMPTY_SLOT: MechanicalSlotState = {
  status: 'empty',
  isLatchOpen: false,
  isOrientedCorrectly: false,
};

export function createInitialSimulatorState(): SimulatorState {
  return {
    build: { motherboard: null, cpu: null, ram: null, gpu: null, storage: null, psu: null },
    slotStates: {
      motherboard: EMPTY_SLOT,
      cpu: EMPTY_SLOT,
      ram: EMPTY_SLOT,
      gpu: EMPTY_SLOT,
      storage: EMPTY_SLOT,
      psu: EMPTY_SLOT,
    },
    ramChannelMode: 'single',
    connectedCables: { atx_24pin: false, eps_8pin: false, pcie_8pin: false },
    selected: null,
    rotationDeg: 0,
    feedback: null,
    feedbackSequence: 0,
  };
}

function withFeedback(
  state: SimulatorState,
  tone: AssemblyFeedback['tone'],
  message: string,
): SimulatorState {
  const sequence = state.feedbackSequence + 1;
  return { ...state, feedbackSequence: sequence, feedback: { tone, message, sequence } };
}

function getCurrentSlot(state: SimulatorState): SlotDefinition | null {
  const { current } = getAssemblyProgress(state);
  return current.kind === 'slot' ? current.slot : null;
}

function updateSlot(
  state: SimulatorState,
  slot: SlotDefinition,
  patch: Partial<MechanicalSlotState>,
): SimulatorState['slotStates'] {
  return { ...state.slotStates, [slot.category]: { ...state.slotStates[slot.category], ...patch } };
}

function selectHardware(state: SimulatorState, hardware: Hardware, rotationDeg: number) {
  const slot = getCurrentSlot(state);
  if (slot?.category !== hardware.category) return state;
  return { ...state, selected: hardware, rotationDeg, feedback: null };
}

function toggleLatch(state: SimulatorState): SimulatorState {
  const slot = getCurrentSlot(state);
  if (!slot?.requiresLatch) return state;

  const isLatchOpen = !state.slotStates[slot.category].isLatchOpen;
  const slotStates = updateSlot(state, slot, {
    isLatchOpen,
    status: isLatchOpen ? 'latch_open' : 'empty',
  });
  const message = isLatchOpen
    ? ASSEMBLY_MESSAGES.latchOpened
    : ASSEMBLY_MESSAGES.latchClosedManually;
  return withFeedback({ ...state, slotStates }, 'success', message);
}

function rotateSelected(state: SimulatorState): SimulatorState {
  const slot = getCurrentSlot(state);
  if (!slot || slot.rotationStepDeg === 0) return state;
  if (!state.selected) return withFeedback(state, 'error', ASSEMBLY_MESSAGES.noSelectionToRotate);

  const rotationDeg = state.rotationDeg + slot.rotationStepDeg;
  const isOrientedCorrectly = isOriented(rotationDeg, slot.rotationStepDeg);
  const slotStates = updateSlot(state, slot, { isOrientedCorrectly });
  const next = { ...state, rotationDeg, slotStates, feedback: null };
  return isOrientedCorrectly ? withFeedback(next, 'success', ASSEMBLY_MESSAGES.aligned) : next;
}

function findInstallBlocker(state: SimulatorState, slot: SlotDefinition): string | null {
  const { selected } = state;
  if (!selected) return ASSEMBLY_MESSAGES.noSelection;
  if (slot.requiresLatch && !state.slotStates[slot.category].isLatchOpen) {
    return ASSEMBLY_MESSAGES.latchClosed;
  }
  if (!isOriented(state.rotationDeg, slot.rotationStepDeg))
    return ASSEMBLY_MESSAGES.wrongOrientation;

  const blocking = evaluateBuild(placeHardware(state.build, selected)).find(
    (issue) => issue.severity === 'error' && issue.category === slot.category,
  );
  return blocking ? `${blocking.message} ${blocking.remediation}` : null;
}

function getRamChannelMode(state: SimulatorState, hardware: Hardware): RamChannelMode {
  if (hardware.category !== 'ram') return state.ramChannelMode;
  return hardware.modulesCount === 2 ? 'dual_optimal' : 'single';
}

function installSelected(state: SimulatorState): SimulatorState {
  const slot = getCurrentSlot(state);
  if (!slot) return state;

  const blocker = findInstallBlocker(state, slot);
  if (blocker !== null || !state.selected) {
    const slotStates = updateSlot(state, slot, { status: 'error' });
    return withFeedback(
      { ...state, slotStates },
      'error',
      blocker ?? ASSEMBLY_MESSAGES.noSelection,
    );
  }

  const installed: SimulatorState = {
    ...state,
    build: placeHardware(state.build, state.selected),
    slotStates: updateSlot(state, slot, {
      status: 'installed',
      isLatchOpen: false,
      isOrientedCorrectly: true,
    }),
    ramChannelMode: getRamChannelMode(state, state.selected),
    selected: null,
    rotationDeg: 0,
  };
  const suffix = slot.requiresLatch ? ` ${ASSEMBLY_MESSAGES.latchRelockedSuffix}` : '';
  return withFeedback(
    installed,
    'success',
    `${slot.label} ${ASSEMBLY_MESSAGES.installedSuffix}${suffix}`,
  );
}

function connectCable(state: SimulatorState): SimulatorState {
  const { current } = getAssemblyProgress(state);
  if (current.kind !== 'cable') return state;

  const { connector } = current;
  const connectedCables = { ...state.connectedCables, [connector.id]: true };
  const message = `${connector.label} ${ASSEMBLY_MESSAGES.cableConnectedSuffix}`;
  return withFeedback({ ...state, connectedCables }, 'success', message);
}

export function assemblyReducer(state: SimulatorState, action: AssemblyAction): SimulatorState {
  switch (action.type) {
    case 'select':
      return selectHardware(state, action.hardware, action.initialRotationDeg);
    case 'toggleLatch':
      return toggleLatch(state);
    case 'rotate':
      return rotateSelected(state);
    case 'install':
      return installSelected(state);
    case 'connectCable':
      return connectCable(state);
    case 'reset':
      return createInitialSimulatorState();
    default:
      return assertNever(action);
  }
}

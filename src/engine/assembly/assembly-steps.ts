import {
  POWER_CONNECTORS,
  SLOT_DEFINITIONS,
  type PowerConnectorDefinition,
  type SlotDefinition,
} from '@/constants/slots';
import type { AssemblyState } from '@/types/build';

export type AssemblyStep =
  | { kind: 'slot'; slot: SlotDefinition }
  | { kind: 'cable'; connector: PowerConnectorDefinition }
  | { kind: 'post' };

export interface AssemblyProgress {
  steps: AssemblyStep[];
  currentIndex: number;
  current: AssemblyStep;
}

const POST_STEP: AssemblyStep = { kind: 'post' };

function isConnectorRequired(connector: PowerConnectorDefinition, state: AssemblyState): boolean {
  if (connector.id !== 'pcie_8pin') return true;
  return state.build.gpu?.requiresAuxPower ?? false;
}

export function getAssemblySteps(state: AssemblyState): AssemblyStep[] {
  const slotSteps = [...SLOT_DEFINITIONS]
    .sort((a, b) => a.stepOrder - b.stepOrder)
    .map((slot): AssemblyStep => ({ kind: 'slot', slot }));
  const cableSteps = POWER_CONNECTORS.filter((connector) =>
    isConnectorRequired(connector, state),
  ).map((connector): AssemblyStep => ({ kind: 'cable', connector }));

  return [...slotSteps, ...cableSteps, POST_STEP];
}

function isStepComplete(step: AssemblyStep, state: AssemblyState): boolean {
  if (step.kind === 'slot') return state.build[step.slot.category] !== null;
  if (step.kind === 'cable') return state.connectedCables[step.connector.id];
  return false;
}

export function getAssemblyProgress(state: AssemblyState): AssemblyProgress {
  const steps = getAssemblySteps(state);
  const firstIncomplete = steps.findIndex((step) => !isStepComplete(step, state));
  const currentIndex = firstIncomplete === -1 ? steps.length - 1 : firstIncomplete;

  return { steps, currentIndex, current: steps[currentIndex] ?? POST_STEP };
}

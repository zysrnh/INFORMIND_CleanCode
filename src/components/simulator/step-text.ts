import { SIMULATOR_TEXT } from '@/constants/simulator-text';
import type { AssemblyStep } from '@/engine/assembly/assembly-steps';
import { assertNever } from '@/lib/assert-never';

export function getStepKey(step: AssemblyStep): string {
  switch (step.kind) {
    case 'slot':
      return step.slot.category;
    case 'cable':
      return step.connector.id;
    case 'post':
      return 'post';
    default:
      return assertNever(step);
  }
}

export function getStepTitle(step: AssemblyStep): string {
  switch (step.kind) {
    case 'slot':
      return step.slot.label;
    case 'cable':
      return step.connector.label;
    case 'post':
      return SIMULATOR_TEXT.postTitle;
    default:
      return assertNever(step);
  }
}

export function getStepInstruction(step: AssemblyStep): string {
  switch (step.kind) {
    case 'slot':
      return step.slot.instruction;
    case 'cable':
      return step.connector.instruction;
    case 'post':
      return SIMULATOR_TEXT.postInstruction;
    default:
      return assertNever(step);
  }
}

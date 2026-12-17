'use client';

import { Button } from '@/components/ui/Button';
import { ACTION_LABELS } from '@/constants/simulator-text';
import type { SlotDefinition } from '@/constants/slots';
import type { AssemblyStep } from '@/engine/assembly/assembly-steps';
import { assertNever } from '@/lib/assert-never';
import type { SimulatorState } from '@/types/build';

export type ActionAttentionTarget = 'latch' | 'rotate' | null;

interface ActionBarProps {
  currentStep: AssemblyStep;
  state: SimulatorState;
  isPostRunning: boolean;
  hasPostResult: boolean;
  attentionTarget: ActionAttentionTarget;
  attentionSequence: number | null;
  onToggleLatch: () => void;
  onRotate: () => void;
  onInstall: () => void;
  onConnectCable: () => void;
  onStartPost: () => void;
}

interface SlotActionsProps {
  slot: SlotDefinition;
  isLatchOpen: boolean;
  attentionTarget: ActionAttentionTarget;
  attentionSequence: number | null;
  onToggleLatch: () => void;
  onRotate: () => void;
  onInstall: () => void;
}

function AttentionOverlay({ sequence }: { sequence: number }) {
  return (
    <span
      key={sequence}
      aria-hidden="true"
      className="catalog-attention pointer-events-none absolute inset-0"
    />
  );
}

function SlotActions({
  slot,
  isLatchOpen,
  attentionTarget,
  attentionSequence,
  onToggleLatch,
  onRotate,
  onInstall,
}: SlotActionsProps) {
  return (
    <>
      {slot.requiresLatch && (
        <Button
          variant="secondary"
          className="relative flex-1 overflow-hidden"
          aria-pressed={isLatchOpen}
          onClick={onToggleLatch}
        >
          {attentionTarget === 'latch' && attentionSequence !== null && (
            <AttentionOverlay sequence={attentionSequence} />
          )}
          <span className="relative z-10">
            {isLatchOpen ? ACTION_LABELS.closeLatch : ACTION_LABELS.openLatch}
          </span>
        </Button>
      )}
      {slot.rotationStepDeg > 0 && (
        <Button
          variant="secondary"
          className="relative flex-1 overflow-hidden"
          onClick={onRotate}
        >
          {attentionTarget === 'rotate' && attentionSequence !== null && (
            <AttentionOverlay sequence={attentionSequence} />
          )}
          <span className="relative z-10">
            {ACTION_LABELS.rotate} {String(slot.rotationStepDeg)}°
          </span>
        </Button>
      )}
      <Button variant="lilac" className="flex-1" onClick={onInstall}>
        {ACTION_LABELS.install}
      </Button>
    </>
  );
}

function getPostLabel(isPostRunning: boolean, hasPostResult: boolean): string {
  if (isPostRunning) return ACTION_LABELS.postRunning;
  return hasPostResult ? ACTION_LABELS.restartPost : ACTION_LABELS.startPost;
}

function StepActions(props: ActionBarProps) {
  const { currentStep } = props;
  switch (currentStep.kind) {
    case 'slot':
      return (
        <SlotActions
          slot={currentStep.slot}
          isLatchOpen={props.state.slotStates[currentStep.slot.category].isLatchOpen}
          attentionTarget={props.attentionTarget}
          attentionSequence={props.attentionSequence}
          onToggleLatch={props.onToggleLatch}
          onRotate={props.onRotate}
          onInstall={props.onInstall}
        />
      );
    case 'cable':
      return (
        <Button variant="lilac" className="flex-1" onClick={props.onConnectCable}>
          {ACTION_LABELS.connectCable}
        </Button>
      );
    case 'post':
      return (
        <Button
          variant="lilac"
          className="flex-1"
          disabled={props.isPostRunning}
          onClick={props.onStartPost}
        >
          {getPostLabel(props.isPostRunning, props.hasPostResult)}
        </Button>
      );
    default:
      return assertNever(currentStep);
  }
}

// Fixed to the bottom on small screens so actions stay within thumb reach while the page scrolls.
export function ActionBar(props: ActionBarProps) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-20 border-t-2 border-ink bg-bg/95 px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] backdrop-blur-xs lg:static lg:mt-3 lg:border-0 lg:bg-transparent lg:p-0 lg:backdrop-blur-none">
      <div className="mx-auto flex max-w-7xl gap-2.5">
        <StepActions {...props} />
      </div>
    </div>
  );
}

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

interface AdjustmentButtonProps {
  target: NonNullable<ActionAttentionTarget>;
  label: string;
  onAdjust: () => void;
  attentionTarget: ActionAttentionTarget;
  attentionSequence: number | null;
  isPressed?: boolean;
}

function AdjustmentButton({
  target,
  label,
  onAdjust,
  attentionTarget,
  attentionSequence,
  isPressed,
}: AdjustmentButtonProps) {
  return (
    <Button
      variant="secondary"
      className="relative flex-1 overflow-hidden"
      aria-pressed={isPressed}
      onClick={onAdjust}
    >
      {attentionTarget === target && attentionSequence !== null && (
        <span
          key={attentionSequence}
          aria-hidden="true"
          className="catalog-attention pointer-events-none absolute inset-0"
        />
      )}
      <span className="relative z-10">{label}</span>
    </Button>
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
  const attention = { attentionTarget, attentionSequence };
  return (
    <>
      {slot.requiresLatch && (
        <AdjustmentButton
          target="latch"
          label={isLatchOpen ? ACTION_LABELS.closeLatch : ACTION_LABELS.openLatch}
          isPressed={isLatchOpen}
          onAdjust={onToggleLatch}
          {...attention}
        />
      )}
      {slot.rotationStepDeg > 0 && (
        <AdjustmentButton
          target="rotate"
          label={ACTION_LABELS.rotate + ' ' + String(slot.rotationStepDeg) + '°'}
          onAdjust={onRotate}
          {...attention}
        />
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
    <div className="fixed inset-x-0 bottom-0 z-20 border-t-2 border-ink bg-bg/95 px-3 pt-2 sm:px-4 sm:pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] backdrop-blur-xs lg:static lg:mt-3 lg:border-0 lg:bg-transparent lg:p-0 lg:backdrop-blur-none">
      <div className="mx-auto flex max-w-7xl gap-2 sm:gap-2.5 max-sm:[&>button]:px-1 max-sm:[&>button]:py-2 max-sm:[&>button]:text-[13px] max-[355px]:[&>button]:text-xs">
        <StepActions {...props} />
      </div>
    </div>
  );
}

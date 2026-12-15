'use client';

import { AnimatePresence } from 'framer-motion';
import { CANVAS_VIEW_BOX, LATCH_SPECS } from '@/constants/canvas';
import { SIMULATOR_TEXT } from '@/constants/simulator-text';
import { POWER_CONNECTORS, SLOT_DEFINITIONS } from '@/constants/slots';
import type { AssemblyStep } from '@/engine/assembly/assembly-steps';
import type { SimulatorState } from '@/types/build';
import { BoardBase } from './BoardBase';
import { GhostPart } from './GhostPart';
import { InstalledPart } from './InstalledPart';
import { PostLed, type PostStatus } from './PostLed';
import { PowerCable } from './PowerCable';
import { SlotLatch } from './SlotLatch';
import { StepTarget } from './SlotTarget';

export interface BuildCanvasProps {
  state: SimulatorState;
  currentStep: AssemblyStep;
  postStatus: PostStatus;
  onInstall: () => void;
  onConnectCable: () => void;
}

export function BuildCanvas({
  state,
  currentStep,
  postStatus,
  onInstall,
  onConnectCable,
}: BuildCanvasProps) {
  const { build, feedback, selected } = state;
  const hasMotherboard = build.motherboard !== null;
  const boardSlot = SLOT_DEFINITIONS.find((slot) => slot.category === 'motherboard') ?? null;
  const installedSlots = SLOT_DEFINITIONS.filter((slot) => build[slot.category] !== null);
  const errorSequence = feedback?.tone === 'error' ? feedback.sequence : null;

  return (
    <svg
      viewBox={CANVAS_VIEW_BOX}
      className="block h-auto max-h-[50svh] w-full lg:max-h-none"
      role="group"
      aria-label={SIMULATOR_TEXT.canvasLabel}
    >
      <BoardBase emptyBoardSlot={hasMotherboard ? null : boardSlot} />
      <AnimatePresence>
        {installedSlots.map((slot) => (
          <InstalledPart key={slot.category} category={slot.category} />
        ))}
      </AnimatePresence>
      {hasMotherboard &&
        LATCH_SPECS.map((latch, index) => (
          <SlotLatch
            key={index}
            latch={latch}
            isOpen={state.slotStates[latch.category].isLatchOpen}
          />
        ))}
      {hasMotherboard &&
        POWER_CONNECTORS.map((connector) => (
          <PowerCable
            key={connector.id}
            connector={connector}
            isConnected={state.connectedCables[connector.id]}
          />
        ))}
      <PostLed status={postStatus} />
      <StepTarget step={currentStep} onInstall={onInstall} onConnectCable={onConnectCable} />
      {currentStep.kind === 'slot' && selected && (
        <GhostPart
          key={selected.id}
          slot={currentStep.slot}
          rotationDeg={state.rotationDeg}
          errorSequence={errorSequence}
          onInstall={onInstall}
        />
      )}
    </svg>
  );
}

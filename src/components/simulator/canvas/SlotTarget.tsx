import { motion } from 'framer-motion';
import type { KeyboardEvent } from 'react';
import { PULSE_TRANSITION } from '@/constants/animation';
import {
  CANVAS_COLORS,
  CONNECTOR_HIT_SIZE,
  PULSE_OPACITY_KEYFRAMES,
  TARGET_DASH_ARRAY,
  TARGET_STROKE_WIDTH,
} from '@/constants/canvas';
import { SIMULATOR_TEXT } from '@/constants/simulator-text';
import type { AssemblyStep } from '@/engine/assembly/assembly-steps';
import { type FlatArea, getConnectorArea, getFlatAreaPoints, getSlotArea } from './canvas-geometry';

interface SlotTargetProps {
  area: FlatArea;
  label: string;
  onActivate: () => void;
}

/** Pulsing tap target; larger than the part so it stays ≥44px on phones. */
export function SlotTarget({ area, label, onActivate }: SlotTargetProps) {
  function handleKeyDown(event: KeyboardEvent<SVGPolygonElement>) {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    onActivate();
  }

  return (
    <motion.polygon
      points={getFlatAreaPoints(area)}
      role="button"
      tabIndex={0}
      aria-label={label}
      className="cursor-pointer"
      fill={CANVAS_COLORS.targetFill}
      stroke={CANVAS_COLORS.target}
      strokeWidth={TARGET_STROKE_WIDTH}
      strokeDasharray={TARGET_DASH_ARRAY}
      animate={{ opacity: PULSE_OPACITY_KEYFRAMES }}
      transition={PULSE_TRANSITION}
      onClick={onActivate}
      onKeyDown={handleKeyDown}
    />
  );
}

interface StepTargetProps {
  step: AssemblyStep;
  onInstall: () => void;
  onConnectCable: () => void;
}

export function StepTarget({ step, onInstall, onConnectCable }: StepTargetProps) {
  if (step.kind === 'slot') {
    const label = `${SIMULATOR_TEXT.slotTargetLabel} ${step.slot.label}`;
    return <SlotTarget area={getSlotArea(step.slot)} label={label} onActivate={onInstall} />;
  }
  if (step.kind === 'cable') {
    const area = getConnectorArea(step.connector, CONNECTOR_HIT_SIZE);
    const label = `${SIMULATOR_TEXT.connectorTargetLabel} ${step.connector.label}`;
    return <SlotTarget area={area} label={label} onActivate={onConnectCable} />;
  }
  return null;
}

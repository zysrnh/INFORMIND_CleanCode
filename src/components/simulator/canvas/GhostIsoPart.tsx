import { HardwareModel } from '@/components/iso/HardwareModel';
import { useProjection } from '@/components/iso/ProjectionContext';
import { GhostPart } from './GhostPart';
import { getStep } from '@/constants/assembly';
import { ORBIT } from '@/constants/orbit';
import { CATEGORY_TO_MOUNT, SLOT_BADGE_HEIGHT } from '@/constants/rig';
import { ACTION_LABELS, SIMULATOR_TEXT } from '@/constants/simulator-text';
import type { SlotDefinition } from '@/constants/slots';
import { THEME_COLORS } from '@/constants/theme';
import { isOriented } from '@/engine/assembly/orientation';
import type { SimulatorState } from '@/types/build';

interface GhostIsoPartProps {
  slot: SlotDefinition;
  state: SimulatorState;
  onInstall: () => void;
}
function getAlignmentHint(slot: SlotDefinition, state: SimulatorState) {
  if (slot.requiresLatch && !state.slotStates[slot.category].isLatchOpen)
    return SIMULATOR_TEXT.openFirst;
  if (!slot.rotationStepDeg) return SIMULATOR_TEXT.installHint;
  if (isOriented(state.rotationDeg, slot.rotationStepDeg)) return SIMULATOR_TEXT.alignedAngle;
  const degrees = ((state.rotationDeg % ORBIT.fullTurn) + ORBIT.fullTurn) % ORBIT.fullTurn;
  return ACTION_LABELS.rotate + ' · ' + String(degrees) + '°';
}

function AlignmentBadge({ slot, state }: Omit<GhostIsoPartProps, 'onInstall'>) {
  const { project } = useProjection();
  const { x, y, z } = getStep(CATEGORY_TO_MOUNT[slot.category]).slotCenter;
  const badgePt = project(x, y, z + SLOT_BADGE_HEIGHT);
  const isReady =
    isOriented(state.rotationDeg, slot.rotationStepDeg) &&
    (!slot.requiresLatch || state.slotStates[slot.category].isLatchOpen);
  return (
    <g
      pointerEvents="none"
      transform={`translate(${badgePt.x.toFixed(1)} ${badgePt.y.toFixed(1)})`}
    >
      <rect
        x="-66"
        y="-22"
        width="132"
        height="24"
        rx="12"
        fill={isReady ? THEME_COLORS.mint : THEME_COLORS.yellow}
        stroke={THEME_COLORS.ink}
        strokeWidth="2"
      />
      <text y="-6" fill={THEME_COLORS.ink} textAnchor="middle" fontSize={10} fontWeight="bold">
        {getAlignmentHint(slot, state)}
      </text>
    </g>
  );
}
export function GhostIsoPart({ slot, state, onInstall }: GhostIsoPartProps) {
  const { feedback } = state;
  const errorSequence = feedback?.tone === 'error' ? feedback.sequence : null;
  return (
    <GhostPart errorSequence={errorSequence} onInstall={onInstall}>
      <g opacity={0.92}>
        <HardwareModel id={CATEGORY_TO_MOUNT[slot.category]} isHighlighted />
      </g>
      <AlignmentBadge slot={slot} state={state} />
    </GhostPart>
  );
}

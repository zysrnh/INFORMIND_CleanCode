import { MountSlot } from '@/components/hero/MountSlot';
import { PartButton } from '@/components/iso/PartButton';
import { useProjection } from '@/components/iso/ProjectionContext';
import { CABLE_ROUTES } from '@/constants/cabling';
import { CATEGORY_TO_MOUNT, CONNECTOR_MARKER_HEIGHT } from '@/constants/rig';
import { SIMULATOR_TEXT } from '@/constants/simulator-text';
import type { PowerConnectorDefinition } from '@/constants/slots';
import { THEME_COLORS } from '@/constants/theme';
import { assertNever } from '@/lib/assert-never';
import type { AssemblyStep } from '@/engine/assembly/assembly-steps';
import type { SimulatorState } from '@/types/build';
import { GhostIsoPart } from './GhostIsoPart';

export interface BuildTargetProps {
  state: SimulatorState;
  currentStep: AssemblyStep;
  onInstall: () => void;
  onConnectCable: () => void;
}
interface CableTargetProps {
  connector: PowerConnectorDefinition;
  onConnect: () => void;
}
function CableTarget({ connector, onConnect }: CableTargetProps) {
  const { project } = useProjection();
  const [x, y, z] = CABLE_ROUTES[connector.id].end;
  const point = project(x, y, z + CONNECTOR_MARKER_HEIGHT);
  return (
    <PartButton
      label={SIMULATOR_TEXT.connectorTargetLabel + ' ' + connector.label}
      className="cursor-pointer"
      transform={'translate(' + point.x.toFixed(1) + ' ' + point.y.toFixed(1) + ')'}
      onActivate={onConnect}
    >
      <circle r={16} fill={THEME_COLORS.yellow} stroke={THEME_COLORS.ink} strokeWidth={2.2} />
      <path d="M-5 0H5 M0 -5V5" stroke={THEME_COLORS.ink} strokeWidth={2.8} strokeLinecap="round" />
    </PartButton>
  );
}

export function BuildTarget({ currentStep, state, onInstall, onConnectCable }: BuildTargetProps) {
  switch (currentStep.kind) {
    case 'cable':
      return <CableTarget connector={currentStep.connector} onConnect={onConnectCable} />;
    case 'post':
      return null;
    case 'slot':
      return (
        <>
          <PartButton
            label={SIMULATOR_TEXT.slotTargetLabel + ' ' + currentStep.slot.label}
            className="cursor-pointer"
            onActivate={onInstall}
          >
            <MountSlot
              id={CATEGORY_TO_MOUNT[currentStep.slot.category]}
              active={state.selected !== null}
            />
          </PartButton>
          {state.selected && (
            <GhostIsoPart
              key={state.selected.id}
              slot={currentStep.slot}
              state={state}
              onInstall={onInstall}
            />
          )}
        </>
      );
    default:
      return assertNever(currentStep);
  }
}

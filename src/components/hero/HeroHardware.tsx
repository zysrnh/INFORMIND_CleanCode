import { Fragment, memo, type ReactNode } from 'react';
import type { CableId } from '@/types/cabling';
import { ORBIT } from '@/constants/orbit';
import { CableSlots, Wiring } from './Wiring';
import { InspectablePart } from './InspectablePart';
import { useProjection } from '@/components/iso/ProjectionContext';
import { CaseModel, CaseGlass } from '@/components/iso/parts/CaseModel';
import { BoardHeatsinks } from '@/components/iso/parts/MotherboardModel';
import {
  WORKBENCH_TEXT as TEXT,
  EXPLODED_OFFSETS,
  getStep,
  type ExplodedPartId,
} from '@/constants/assembly';
import { missingParent } from '@/engine/assembly';
import { RigPowerContext } from '@/hooks/useRigPower';
import { useWorkbench } from '@/hooks/useWorkbench';
import type { MountId } from '@/types/iso';
import { ExplodedPart } from './ExplodedPart';
import { HardwareMount, type HardwareInteraction } from './HardwareMount';
import { MountSlot } from './MountSlot';

const EXPLODED_INTERNAL_IDS: readonly ExplodedPartId[] = [
  'motherboard',
  'psu',
  'hdd',
  'ssd',
  'cpu',
  'ram',
  'gpu',
  'cooler',
];

const BOARD_MOUNTED_IDS = new Set<MountId>(['cpu', 'ssd', 'ram', 'gpu', 'cooler']);

function orderParts(frontX: number, frontY: number): MountId[] {
  const parts: MountId[] = ['cpu', 'paste', 'cooler'];
  if (frontX >= 0) parts.push('ram');
  else parts.unshift('ram');
  if (frontY >= 0) parts.push('gpu', 'ssd');
  else parts.unshift('ssd', 'gpu');
  // Hide the modular ends behind the PSU when viewing its AC inlet.
  if (frontX < 0 && frontY >= 0) return ['motherboard', ...parts, 'hdd', 'cables', 'psu'];
  if (frontY >= 0) return ['motherboard', ...parts, 'psu', 'hdd', 'cables'];
  if (frontX < frontY) return ['hdd', 'motherboard', ...parts, 'cables', 'psu'];
  return ['psu', 'hdd', 'motherboard', ...parts, 'cables'];
}

function orderExplodedParts(frontX: number, frontY: number): ExplodedPartId[] {
  const fallbackOrder = orderParts(frontX, frontY);
  return [...EXPLODED_INTERNAL_IDS].sort((a, b) => {
    const levelDiff = EXPLODED_OFFSETS[a].level - EXPLODED_OFFSETS[b].level;
    if (levelDiff !== 0) return levelDiff;
    return fallbackOrder.indexOf(a) - fallbackOrder.indexOf(b);
  });
}

function DropTarget() {
  const { dragging, closed, installed } = useWorkbench();
  if (!dragging || closed || missingParent(dragging, installed)) return null;
  return (
    <g pointerEvents="all" data-mount={dragging}>
      <MountSlot id={dragging} active />
    </g>
  );
}

function CasePanel({
  isRotating,
  isReadOnly = false,
  isExploded = false,
  isClosing = false,
}: Pick<HardwareInteraction, 'isRotating'> & {
  isReadOnly?: boolean;
  isExploded?: boolean;
  isClosing?: boolean;
}) {
  const { closed } = useWorkbench();
  const label = isReadOnly
    ? getStep('case').label
    : (closed ? TEXT.open : TEXT.close) + ' ' + TEXT.panel;
  return (
    <InspectablePart label={label} part="case" isRotating={isRotating} isReadOnly={isReadOnly}>
      {closed ? (
        <CaseGlass />
      ) : (
        <CaseModel hideLowerWall={isExploded && !isClosing} fadeInLowerWall={isClosing} />
      )}
    </InspectablePart>
  );
}

interface HeroHardwareProps extends HardwareInteraction {
  activeCable?: CableId;
  isExploded?: boolean;
  isClosing?: boolean;
  focusedPart?: ExplodedPartId | null;
  skipExplodeEntrance?: boolean;
}
interface CaseWallProps {
  facing: number;
  isExploded?: boolean;
  children: ReactNode;
}
function CaseWall({ facing, isExploded = false, children }: CaseWallProps) {
  const { closed } = useWorkbench();
  if (closed || isExploded || facing <= ORBIT.cutawayStart) return <g>{children}</g>;
  const amount = Math.min(1, (facing - ORBIT.cutawayStart) / (Math.SQRT2 - ORBIT.cutawayStart));
  return (
    <g
      opacity={1 - amount * (1 - ORBIT.wallOpacity)}
      className={amount > 0.6 ? 'cutaway-wall' : undefined}
    >
      {children}
    </g>
  );
}

function WiringLayer({
  layer,
  isExploded,
  isClosing,
  props,
}: {
  layer: 'floor' | 'board' | 'high';
  isExploded: boolean;
  isClosing: boolean;
  props: HeroHardwareProps;
}) {
  if (isExploded && !isClosing) return null;
  return (
    <g
      data-workflow-accessories=""
      data-cable-layer={layer}
      style={isClosing ? { opacity: 0 } : undefined}
    >
      <Wiring layer={layer} {...props} />
    </g>
  );
}

function InternalHardware(props: HeroHardwareProps) {
  const { frontX, frontY } = useProjection();
  const { installed } = useWorkbench();
  const isExploded = Boolean(props.isExploded);
  const isClosing = Boolean(props.isClosing);
  const ordered = isExploded ? orderExplodedParts(frontX, frontY) : orderParts(frontX, frontY);
  const boardDz = EXPLODED_OFFSETS.motherboard.dz;

  return (
    <>
      <WiringLayer layer="floor" isExploded={isExploded} isClosing={isClosing} props={props} />
      {ordered.map((id) => {
        if (id === 'cables') return null;
        return (
          <Fragment key={id}>
            <ExplodedPart
              config={EXPLODED_OFFSETS[id]}
              slotCenter={getStep(id).slotCenter}
              anchorOffsetZ={isExploded && BOARD_MOUNTED_IDS.has(id) ? boardDz : 0}
              enabled={isExploded && installed.includes(id)}
              isFocused={props.focusedPart === id}
            >
              <HardwareMount {...props} id={id} isReadOnly={isExploded} />
              {id === 'motherboard' && installed.includes('motherboard') && (
                <g data-install="motherboard">
                  <BoardHeatsinks foreground />
                </g>
              )}
            </ExplodedPart>
            {id === 'motherboard' && (
              <WiringLayer
                layer="board"
                isExploded={isExploded}
                isClosing={isClosing}
                props={props}
              />
            )}
          </Fragment>
        );
      })}
      <WiringLayer layer="high" isExploded={isExploded} isClosing={isClosing} props={props} />
    </>
  );
}

export const HeroHardware = memo(function HeroHardware(props: HeroHardwareProps) {
  const { frontX, frontY } = useProjection();
  const { closed, installed, connected, power } = useWorkbench();
  const isExploded = Boolean(props.isExploded);
  const isClosing = Boolean(props.isClosing);
  const isClosed = closed && !isExploded;
  const rear = (
    <CaseWall key="rear" facing={-frontX} isExploded={isExploded}>
      <ExplodedPart
        config={EXPLODED_OFFSETS.rearfan}
        slotCenter={getStep('rearfan').slotCenter}
        enabled={isExploded && installed.includes('rearfan')}
        isFocused={props.focusedPart === 'rearfan'}
      >
        <RigPowerContext.Provider value={power && connected.includes('rear_pwm')}>
          <HardwareMount {...props} id="rearfan" isReadOnly={isExploded} />
        </RigPowerContext.Provider>
      </ExplodedPart>
    </CaseWall>
  );
  const front = (
    <CaseWall key="front" facing={frontX} isExploded={isExploded}>
      <ExplodedPart
        config={EXPLODED_OFFSETS.fans}
        slotCenter={getStep('fans').slotCenter}
        enabled={isExploded && installed.includes('fans')}
        isFocused={props.focusedPart === 'fans'}
      >
        <RigPowerContext.Provider value={power && connected.includes('front_fans')}>
          <HardwareMount {...props} id="fans" isReadOnly={isExploded} />
        </RigPowerContext.Provider>
      </ExplodedPart>
    </CaseWall>
  );
  const roof = (
    <CaseWall key="roof" facing={-frontY} isExploded={isExploded}>
      <ExplodedPart
        config={EXPLODED_OFFSETS.topfans}
        slotCenter={getStep('topfans').slotCenter}
        enabled={isExploded && installed.includes('topfans')}
        isFocused={props.focusedPart === 'topfans'}
      >
        <RigPowerContext.Provider value={power && connected.includes('roof_pwm')}>
          <HardwareMount {...props} id="topfans" isReadOnly={isExploded} />
        </RigPowerContext.Provider>
      </ExplodedPart>
    </CaseWall>
  );
  return (
    <g
      className={isExploded ? 'exploded-rig' : undefined}
      data-entered={props.skipExplodeEntrance ? 'true' : undefined}
      data-closing={isClosing ? 'true' : undefined}
      data-has-focus={props.focusedPart ? 'true' : undefined}
    >
      {isClosed ? (
        <CaseModel fadeInLowerWall={isClosing} />
      ) : (
        <CasePanel
          isRotating={props.isRotating}
          isReadOnly={isExploded}
          isExploded={isExploded}
          isClosing={isClosing}
        />
      )}
      {frontX >= 0 ? rear : front}
      {frontY >= 0 && roof}
      <InternalHardware {...props} />
      {frontY < 0 && roof}
      {frontX >= 0 ? front : rear}
      {!isExploded && <CableSlots {...props} />}
      <DropTarget />
      {isClosed && (
        <CasePanel isRotating={props.isRotating} isExploded={isExploded} isClosing={isClosing} />
      )}
    </g>
  );
});

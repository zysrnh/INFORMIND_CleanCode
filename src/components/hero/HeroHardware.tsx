import { Fragment, useState, type ReactNode } from 'react';
import type { CableId } from '@/types/cabling';
import { ORBIT } from '@/constants/orbit';
import { CableSlots, Wiring } from './Wiring';
import { InspectablePart } from './InspectablePart';
import { useProjection } from '@/components/iso/ProjectionContext';
import { CaseModel, CaseGlass, EmptyRack, RearWall } from '@/components/iso/parts/CaseModel';
import { BoardHeatsinks } from '@/components/iso/parts/MotherboardModel';
import {
  WORKBENCH_TEXT as TEXT,
  EXPLODED_OFFSETS,
  getStep,
  type ExplodedPartId,
} from '@/constants/assembly';
import { getMountLabel, missingParent } from '@/engine/assembly';
import { RigPowerContext } from '@/hooks/useRigPower';
import { useWorkbench } from '@/hooks/useWorkbench';
import type { MountId } from '@/types/iso';
import { ExplodedPart } from './ExplodedPart';
import { HardwareMount, type HardwareInteraction } from './HardwareMount';
import { MountSlot } from './MountSlot';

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

function DropTarget() {
  const { dragging, closed, installed } = useWorkbench();
  if (!dragging || closed || missingParent(dragging, installed)) return null;
  return (
    <g pointerEvents="all" data-mount={dragging}>
      <MountSlot id={dragging} active />
    </g>
  );
}

function CasePanel({ isRotating }: Pick<HardwareInteraction, 'isRotating'>) {
  const { closed } = useWorkbench();
  const label = (closed ? TEXT.open : TEXT.close) + ' ' + TEXT.panel;
  return (
    <InspectablePart label={label} part="case" isRotating={isRotating}>
      {closed ? <CaseGlass /> : <CaseModel />}
    </InspectablePart>
  );
}

interface HeroHardwareProps extends HardwareInteraction {
  activeCable?: CableId;
  isExploded?: boolean;
}

interface InternalHardwareProps extends HeroHardwareProps {
  hoveredExploded: ExplodedPartId | null;
  onHoverExploded: (id: ExplodedPartId | null) => void;
}
interface CaseWallProps {
  facing: number;
  children: ReactNode;
}
function CaseWall({ facing, children }: CaseWallProps) {
  const { closed } = useWorkbench();
  if (closed || facing <= ORBIT.cutawayStart) return <g>{children}</g>;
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

function InternalHardware({ hoveredExploded, onHoverExploded, ...props }: InternalHardwareProps) {
  const { frontX, frontY } = useProjection();
  const { installed } = useWorkbench();
  const isExploded = Boolean(props.isExploded);
  return (
    <>
      {!isExploded && <Wiring layer="floor" {...props} />}
      {isExploded && (
        <g pointerEvents="none" opacity={0.72}>
          {(['motherboard', 'psu', 'hdd'] as const).map((slotId) => (
            <MountSlot key={slotId} id={slotId} active={hoveredExploded === slotId} />
          ))}
        </g>
      )}
      {orderParts(frontX, frontY).map((id) => {
        if (id === 'cables') return null;
        return (
          <Fragment key={id}>
            <ExplodedPart
              id={id}
              config={EXPLODED_OFFSETS[id]}
              slotCenter={getStep(id).slotCenter}
              enabled={isExploded}
              hoveredId={hoveredExploded}
              onHover={onHoverExploded}
            >
              <HardwareMount {...props} id={id} />
              {id === 'motherboard' && installed.includes('motherboard') && (
                <g data-install="motherboard">
                  <BoardHeatsinks foreground />
                </g>
              )}
              {isExploded && id === 'motherboard' && (
                <g pointerEvents="none" opacity={0.65}>
                  {(['cpu', 'ram', 'ssd', 'gpu'] as const).map((slotId) => (
                    <MountSlot key={slotId} id={slotId} active={hoveredExploded === slotId} />
                  ))}
                </g>
              )}
            </ExplodedPart>
            {!isExploded && id === 'motherboard' && <Wiring layer="board" {...props} />}
          </Fragment>
        );
      })}
      {!isExploded && <Wiring layer="high" {...props} />}
    </>
  );
}
export function HeroHardware(props: HeroHardwareProps) {
  const { frontX, frontY } = useProjection();
  const { closed, installed, connected, power } = useWorkbench();
  const [hoveredExploded, setHoveredExploded] = useState<ExplodedPartId | null>(null);
  const isExploded = Boolean(props.isExploded);
  const rearSlot = EXPLODED_OFFSETS.rear.slotCenter ?? { x: -0.5, y: 2.2, z: 2.1 };
  const rear = (
    <CaseWall key="rear" facing={-frontX}>
      <ExplodedPart
        id="rear"
        config={EXPLODED_OFFSETS.rear}
        slotCenter={rearSlot}
        enabled={isExploded}
        hoveredId={hoveredExploded}
        onHover={setHoveredExploded}
      >
        <InspectablePart
          part="fans"
          label={getMountLabel(installed.includes('fans'), getStep('fans').label)}
          isDisabled={closed}
          isRotating={props.isRotating}
        >
          <RigPowerContext.Provider value={power && connected.includes('rear_pwm')}>
            <RearWall fitted={installed.includes('fans')} />
          </RigPowerContext.Provider>
        </InspectablePart>
      </ExplodedPart>
    </CaseWall>
  );
  const front = (
    <CaseWall key="front" facing={frontX}>
      {isExploded && <EmptyRack front />}
      <ExplodedPart
        id="fans"
        config={EXPLODED_OFFSETS.fans}
        slotCenter={getStep('fans').slotCenter}
        enabled={isExploded}
        hoveredId={hoveredExploded}
        onHover={setHoveredExploded}
      >
        <RigPowerContext.Provider value={power && connected.includes('front_fans')}>
          <HardwareMount {...props} id="fans" />
        </RigPowerContext.Provider>
      </ExplodedPart>
    </CaseWall>
  );
  const roof = (
    <CaseWall key="roof" facing={-frontY}>
      {isExploded && <EmptyRack front={false} />}
      <ExplodedPart
        id="topfans"
        config={EXPLODED_OFFSETS.topfans}
        slotCenter={getStep('topfans').slotCenter}
        enabled={isExploded}
        hoveredId={hoveredExploded}
        onHover={setHoveredExploded}
      >
        <RigPowerContext.Provider value={power && connected.includes('roof_pwm')}>
          <HardwareMount {...props} id="topfans" />
        </RigPowerContext.Provider>
      </ExplodedPart>
    </CaseWall>
  );
  return (
    <>
      {closed ? <CaseModel /> : <CasePanel isRotating={props.isRotating} />}
      {frontX >= 0 ? rear : front}
      {frontY >= 0 && roof}
      <InternalHardware
        {...props}
        hoveredExploded={hoveredExploded}
        onHoverExploded={setHoveredExploded}
      />
      {frontY < 0 && roof}
      {frontX >= 0 ? front : rear}
      {!isExploded && <CableSlots {...props} />}
      <DropTarget />
      {closed && <CasePanel isRotating={props.isRotating} />}
    </>
  );
}

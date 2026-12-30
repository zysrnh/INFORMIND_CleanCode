import { Fragment, memo, type ReactNode } from 'react';
import type { CableId } from '@/types/cabling';
import { ORBIT } from '@/constants/orbit';
import { CableSlots, Wiring } from './Wiring';
import { InspectablePart } from './InspectablePart';
import { useProjection } from '@/components/iso/ProjectionContext';
import { CaseModel, CaseGlass, EmptyRack } from '@/components/iso/parts/CaseModel';
import { BoardHeatsinks } from '@/components/iso/parts/MotherboardModel';
import { WORKBENCH_TEXT as TEXT, EXPLODED_OFFSETS, getStep } from '@/constants/assembly';
import { missingParent } from '@/engine/assembly';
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

function CasePanel({
  isRotating,
  isReadOnly = false,
}: Pick<HardwareInteraction, 'isRotating'> & { isReadOnly?: boolean }) {
  const { closed } = useWorkbench();
  const label = isReadOnly
    ? getStep('case').label
    : (closed ? TEXT.open : TEXT.close) + ' ' + TEXT.panel;
  return (
    <InspectablePart label={label} part="case" isRotating={isRotating} isReadOnly={isReadOnly}>
      {closed ? <CaseGlass /> : <CaseModel />}
    </InspectablePart>
  );
}

interface HeroHardwareProps extends HardwareInteraction {
  activeCable?: CableId;
  isExploded?: boolean;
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

function InternalHardware(props: HeroHardwareProps) {
  const { frontX, frontY } = useProjection();
  const { installed } = useWorkbench();
  const isExploded = Boolean(props.isExploded);
  return (
    <>
      {!isExploded && <Wiring layer="floor" {...props} />}
      {isExploded && (
        <g pointerEvents="none" opacity={0.72}>
          {(['motherboard', 'psu', 'hdd'] as const)
            .filter((slotId) => installed.includes(slotId))
            .map((slotId) => (
              <MountSlot key={slotId} id={slotId} active={false} />
            ))}
        </g>
      )}
      {orderParts(frontX, frontY).map((id) => {
        if (id === 'cables') return null;
        return (
          <Fragment key={id}>
            <ExplodedPart
              config={EXPLODED_OFFSETS[id]}
              slotCenter={getStep(id).slotCenter}
              enabled={isExploded && installed.includes(id)}
            >
              <HardwareMount {...props} id={id} isReadOnly={isExploded} />
              {id === 'motherboard' && installed.includes('motherboard') && (
                <g data-install="motherboard">
                  <BoardHeatsinks foreground />
                </g>
              )}
              {isExploded && id === 'motherboard' && installed.includes('motherboard') && (
                <g pointerEvents="none" opacity={0.65}>
                  {(['cpu', 'ram', 'ssd', 'gpu'] as const)
                    .filter((slotId) => installed.includes(slotId))
                    .map((slotId) => (
                      <MountSlot key={slotId} id={slotId} active={false} />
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
export const HeroHardware = memo(function HeroHardware(props: HeroHardwareProps) {
  const { frontX, frontY } = useProjection();
  const { closed, installed, connected, power } = useWorkbench();
  const isExploded = Boolean(props.isExploded);
  const rear = (
    <CaseWall key="rear" facing={-frontX}>
      <ExplodedPart
        config={EXPLODED_OFFSETS.rearfan}
        slotCenter={getStep('rearfan').slotCenter}
        enabled={isExploded && installed.includes('rearfan')}
      >
        <RigPowerContext.Provider value={power && connected.includes('rear_pwm')}>
          <HardwareMount {...props} id="rearfan" isReadOnly={isExploded} />
        </RigPowerContext.Provider>
      </ExplodedPart>
    </CaseWall>
  );
  const front = (
    <CaseWall key="front" facing={frontX}>
      {isExploded && installed.includes('fans') && <EmptyRack front />}
      <ExplodedPart
        config={EXPLODED_OFFSETS.fans}
        slotCenter={getStep('fans').slotCenter}
        enabled={isExploded && installed.includes('fans')}
      >
        <RigPowerContext.Provider value={power && connected.includes('front_fans')}>
          <HardwareMount {...props} id="fans" isReadOnly={isExploded} />
        </RigPowerContext.Provider>
      </ExplodedPart>
    </CaseWall>
  );
  const roof = (
    <CaseWall key="roof" facing={-frontY}>
      <ExplodedPart
        config={EXPLODED_OFFSETS.topfans}
        slotCenter={getStep('topfans').slotCenter}
        enabled={isExploded && installed.includes('topfans')}
      >
        <RigPowerContext.Provider value={power && connected.includes('roof_pwm')}>
          <HardwareMount {...props} id="topfans" isReadOnly={isExploded} />
        </RigPowerContext.Provider>
      </ExplodedPart>
    </CaseWall>
  );
  return (
    <g className={isExploded ? 'exploded-rig' : undefined}>
      {closed ? <CaseModel /> : <CasePanel isRotating={props.isRotating} isReadOnly={isExploded} />}
      {frontX >= 0 ? rear : front}
      {frontY >= 0 && roof}
      <InternalHardware {...props} />
      {frontY < 0 && roof}
      {frontX >= 0 ? front : rear}
      {!isExploded && <CableSlots {...props} />}
      <DropTarget />
      {closed && <CasePanel isRotating={props.isRotating} />}
    </g>
  );
});

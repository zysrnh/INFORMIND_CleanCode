import { memo } from 'react';
import { HardwareModel } from '@/components/iso/HardwareModel';
import { InspectablePart } from './InspectablePart';
import { EmptyRack, RearWall } from '@/components/iso/parts/CaseModel';
import { getStep } from '@/constants/assembly';
import { getMountLabel, missingParent } from '@/engine/assembly';
import { useWorkbench } from '@/hooks/useWorkbench';
import type { MountId, HeroPartId } from '@/types/iso';
import { MountSlot } from './MountSlot';

export interface HardwareInteraction {
  hovered: HeroPartId | null;
  isRotating: boolean;
}
interface HardwareMountProps extends HardwareInteraction {
  id: MountId;
  isReadOnly?: boolean;
}
function Rack({ id }: { id: MountId }) {
  if (id === 'rearfan') return <RearWall fitted={false} />;
  if (id !== 'fans' && id !== 'topfans') return null;
  return <EmptyRack front={id === 'fans'} />;
}
interface MountContentProps {
  id: MountId;
  isInstalled: boolean;
  isActive: boolean;
  showBackdropRack: boolean;
}
function MountContent({ id, isInstalled, isActive, showBackdropRack }: MountContentProps) {
  if (isInstalled && id !== 'cables')
    return (
      <>
        {showBackdropRack && <Rack id={id} />}
        <g data-install={id}>
          <HardwareModel id={id} isHighlighted={isActive} />
        </g>
      </>
    );
  return (
    <>
      <Rack id={id} />
      <MountSlot id={id} active={isActive} />
    </>
  );
}

export const HardwareMount = memo(function HardwareMount({
  id,
  hovered,
  isRotating,
  isReadOnly = false,
}: HardwareMountProps) {
  const { installed, focus, closed, isAssembling, dragging } = useWorkbench();
  const isInstalled = installed.includes(id);
  if (id === 'cables') return null;
  const isActive = dragging ? dragging === id : (hovered ?? focus) === id;
  const isCovered = (id === 'paste' || id === 'cpu') && installed.includes('cooler');
  if (!isInstalled && (closed || isAssembling || missingParent(id, installed)))
    return <Rack id={id} />;
  return (
    <InspectablePart
      label={isReadOnly ? getStep(id).label : getMountLabel(isInstalled, getStep(id).label)}
      aria-pressed={isReadOnly ? undefined : isInstalled}
      data-mount={isInstalled ? undefined : id}
      isDisabled={closed || isCovered}
      part={id}
      isRotating={isRotating}
      isReadOnly={isReadOnly}
    >
      <MountContent
        id={id}
        isInstalled={isInstalled}
        isActive={isActive}
        showBackdropRack={!isReadOnly}
      />
    </InspectablePart>
  );
});

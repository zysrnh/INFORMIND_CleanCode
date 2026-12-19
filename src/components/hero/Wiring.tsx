import { memo } from 'react';
import { IsoPipe } from '@/components/iso/IsoPipe';
import { useProjection } from '@/components/iso/ProjectionContext';
import { CABLE_IDS, CABLE_ROUTES, WIRING_LAYERS } from '@/constants/cabling';
import { getMountLabel } from '@/engine/assembly';
import { missingEndpoint } from '@/engine/wiring';
import { useWorkbench } from '@/hooks/useWorkbench';
import type { CableId, WiringLayer } from '@/types/cabling';
import { InspectablePart } from './InspectablePart';
import { SlotMarker } from './MountSlot';

interface CableInteraction {
  activeCable?: CableId;
  isRotating: boolean;
}

export const Wiring = memo(function Wiring({
  layer,
  isRotating,
  activeCable,
}: CableInteraction & { layer: WiringLayer }) {
  const { connected, closed } = useWorkbench();
  return WIRING_LAYERS[layer].map((id) => {
    if (!connected.includes(id)) return null;
    return (
      <InspectablePart
        key={id}
        isDisabled={closed}
        label={getMountLabel(true, CABLE_ROUTES[id].label)}
        part="cables"
        cable={id}
        isRotating={isRotating}
      >
        <g data-install={id}>
          <IsoPipe id={id} isHighlighted={activeCable === id} />
        </g>
      </InspectablePart>
    );
  });
});

export function CableSlots({ activeCable, isRotating }: CableInteraction) {
  const { connected, installed, closed, power, isAssembling, dragging } = useWorkbench();
  const { project } = useProjection();
  if (closed || power || isAssembling || dragging || isRotating) return null;
  return CABLE_IDS.map((id) => {
    if (connected.includes(id) || missingEndpoint(id, installed)) return null;
    const route = CABLE_ROUTES[id];
    return (
      <InspectablePart
        key={id}
        part="cables"
        cable={id}
        isRotating={isRotating}
        label={getMountLabel(false, route.label)}
      >
        <SlotMarker point={project(...route.end)} active={activeCable === id} />
      </InspectablePart>
    );
  });
}

import { memo } from 'react';
import { HardwareModel } from '@/components/iso/HardwareModel';
import { IsoPipe } from '@/components/iso/IsoPipe';
import { ProjectionProvider } from '@/components/iso/ProjectionContext';
import { CaseModel, EmptyRack, RearWall } from '@/components/iso/parts/CaseModel';
import { PasteTube } from '@/components/iso/IsoDecor';
import { WIRING_LAYERS } from '@/constants/cabling';
import { createProjection } from '@/engine/iso';
import type { CableId } from '@/types/cabling';
import type { HeroPartId } from '@/types/iso';

interface PartDetailProps {
  id: HeroPartId;
  cable?: CableId;
}

// Look at the face of each part independently of the chassis rotation.
const ANGLES = {
  motherboard: [23, 63],
  cpu: [30, 69],
  cooler: [0, 48],
  paste: [0, 42],
  ram: [-24, 28],
  gpu: [24, 25],
  psu: [12, 34],
  ssd: [30, 62],
  hdd: [18, 56],
  fans: [-27, 25],
  rearfan: [153, 25],
  topfans: [27, 25],
  case: [0, 38],
  cables: [5, 48],
} satisfies Record<HeroPartId, [number, number]>;

function DetailModel({ id, cable }: PartDetailProps) {
  if (id === 'case')
    return (
      <>
        <CaseModel />
        <RearWall fitted={false} />
        <EmptyRack front={false} />
        <EmptyRack front />
      </>
    );
  if (id === 'paste') return <PasteTube />;
  if (id === 'cables') {
    const routes = cable ? [cable] : Object.values(WIRING_LAYERS).flat();
    return routes.map((route) => <IsoPipe key={route} id={route} />);
  }
  return <HardwareModel id={id} />;
}

// Use the projected geometry, including connectors, to fit even a long M.2 drive.
function fitDetail(node: SVGGElement | null) {
  if (!node) return;
  const { x, y, width, height } = node.getBBox();
  const margin = Math.max(width, height) * 0.06;
  const viewBox = [x - margin, y - margin, width + margin * 2, height + margin * 2];
  node.ownerSVGElement?.setAttribute('viewBox', viewBox.join(' '));
}

export const PartDetail = memo(function PartDetail({ id, cable }: PartDetailProps) {
  const [rotation, tilt] = ANGLES[id];
  return (
    <div className="part-detail" aria-hidden="true">
      <svg key={cable ?? id} width="100%" height="100%" focusable="false">
        <ProjectionProvider value={createProjection(rotation, tilt)}>
          <g ref={fitDetail}>
            <DetailModel id={id} cable={cable} />
          </g>
        </ProjectionProvider>
      </svg>
    </div>
  );
});

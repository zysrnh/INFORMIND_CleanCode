import { getStep } from '@/constants/assembly';
import type { MountId } from '@/types/iso';
import { useProjection } from '@/components/iso/ProjectionContext';
import { FanRack, RearFan, TopFans } from '@/components/iso/parts/CaseModel';
import { CoolerModel } from '@/components/iso/parts/CoolerModel';
import { CpuModel } from '@/components/iso/parts/CpuModel';
import { GpuModel } from '@/components/iso/parts/GpuModel';
import { HddModel } from '@/components/iso/parts/HddModel';
import { MotherboardModel } from '@/components/iso/parts/MotherboardModel';
import { PsuModel } from '@/components/iso/parts/PsuModel';
import { RamModel } from '@/components/iso/parts/RamModel';
import { SsdModel } from '@/components/iso/parts/SsdModel';

function Paste() {
  const { isoCircle } = useProjection();
  return (
    <polygon
      points={isoCircle(getStep('paste').slotCenter, 0.36)}
      fill="#A6B2C3"
      stroke="#8796A7"
      strokeWidth={1.2}
    />
  );
}

const MODELS = {
  motherboard: MotherboardModel,
  cpu: CpuModel,
  cooler: CoolerModel,
  psu: PsuModel,
  gpu: GpuModel,
  ram: RamModel,
  ssd: SsdModel,
  hdd: HddModel,
  paste: Paste,
  fans: FanRack,
  rearfan: RearFan,
  topfans: TopFans,
};

interface HardwareModelProps {
  id: Exclude<MountId, 'cables'>;
  isHighlighted?: boolean;
}
export function HardwareModel({ id, isHighlighted = false }: HardwareModelProps) {
  const Model = MODELS[id];
  return <Model isHighlighted={isHighlighted} />;
}

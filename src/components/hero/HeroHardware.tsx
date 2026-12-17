import { motion, useReducedMotion } from 'framer-motion';
import { useProjection } from '@/components/iso/ProjectionContext';
import {
  CaseModel,
  CaseGlass,
  FanRack,
  RearWall,
  TopFans,
  EmptyRack,
} from '@/components/iso/parts/CaseModel';
import { CoolerModel } from '@/components/iso/parts/CoolerModel';
import { CpuModel } from '@/components/iso/parts/CpuModel';
import { GpuModel } from '@/components/iso/parts/GpuModel';
import { HddModel } from '@/components/iso/parts/HddModel';
import { MotherboardModel, BoardHeatsinks } from '@/components/iso/parts/MotherboardModel';
import { PowerLeads, PsuModel } from '@/components/iso/parts/PsuModel';
import { RamModel } from '@/components/iso/parts/RamModel';
import { SsdModel } from '@/components/iso/parts/SsdModel';
import { ASSEMBLY_DRAG, getStep } from '@/constants/assembly';
import { HERO_MOTION } from '@/constants/theme';
import { missingParent } from '@/engine/assembly';
import type { MountId, HeroPartId } from '@/types/iso';
import { useAssembly } from './AssemblyProvider';
import { MountSlot } from './MountSlot';

interface Interaction {
  hover: (id: HeroPartId | null) => void;
  hovered: HeroPartId | null;
  rotating: boolean;
}
function Paste() {
  const { isoCircle } = useProjection();
  return (
    <polygon
      points={isoCircle(3.6, 2.7, 0.84, 0.36)}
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
  cables: PowerLeads,
  fans: FanRack,
  topfans: TopFans,
};

function orderParts(frontX: number, frontY: number): MountId[] {
  const parts: MountId[] = ['cpu', 'paste', 'cooler'];
  if (frontX >= 0) parts.push('ram');
  else parts.unshift('ram');
  if (frontY >= 0) parts.push('gpu', 'ssd');
  else parts.unshift('ssd', 'gpu');
  const side: MountId[] = frontY >= 0 ? ['psu', 'hdd'] : ['hdd', 'psu'];
  if (frontX >= 0) return ['motherboard', ...parts, 'cables', ...side];
  parts.splice(parts.indexOf('gpu') + 1, 0, 'cables');
  return [...side, 'motherboard', ...parts];
}

function Mount({ id, hover, hovered, rotating }: Interaction & { id: MountId }) {
  const { installed, focus, act, closed, dragging, setDragging } = useAssembly();
  const reduced = useReducedMotion();
  const mounted = installed.includes(id);
  const step = getStep(id);
  const active = dragging ? dragging === id : hovered === id || focus === id;
  const Model = MODELS[id];
  const ready = !missingParent(id, installed);
  const covered =
    (id === 'paste' && installed.includes('cooler')) ||
    (id === 'cpu' && installed.includes('cooler'));
  if (!mounted && (!ready || closed)) return null;
  return (
    <g
      role="button"
      tabIndex={closed || covered ? -1 : 0}
      aria-label={(mounted ? 'Lepas ' : 'Pasang ') + step.label}
      aria-pressed={mounted}
      aria-hidden={closed || covered}
      className={
        'nb-focus ' +
        (closed
          ? 'pointer-events-none'
          : rotating
            ? 'cursor-grabbing'
            : 'pointer-events-auto cursor-pointer')
      }
      onMouseEnter={() => {
        if (!rotating) hover(id);
      }}
      onMouseLeave={() => {
        hover(null);
      }}
      onClick={() => {
        act(id);
        hover(null);
      }}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          act(id);
        }
      }}
      onDragOver={(event) => {
        if (dragging && !mounted) {
          event.preventDefault();
          event.dataTransfer.dropEffect = 'move';
        }
      }}
      onDrop={(event) => {
        if (!dragging) return;
        event.preventDefault();
        event.stopPropagation();
        const matched =
          !mounted && dragging === id && event.dataTransfer.getData(ASSEMBLY_DRAG) === id;
        act(matched ? id : 'miss');
        setDragging(null);
      }}
    >
      {mounted ? (
        <motion.g
          initial={reduced ? false : { y: -25, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={HERO_MOTION.snapSpring}
        >
          <Model isHighlighted={active} />
        </motion.g>
      ) : (
        <>
          {(id === 'fans' || id === 'topfans') && <EmptyRack front={id === 'fans'} />}
          <MountSlot id={id} active={active} />
        </>
      )}
    </g>
  );
}

export function HeroHardware(props: Interaction) {
  const { frontX, frontY } = useProjection();
  const { closed, installed, act, dragging } = useAssembly();
  const rear = (
    <g
      className="pointer-events-auto cursor-pointer"
      onClick={() => {
        act(closed ? 'case' : 'fans');
      }}
    >
      <RearWall fitted={installed.includes('fans')} />
    </g>
  );
  const front = <Mount {...props} id="fans" />;
  const roof = <Mount {...props} id="topfans" />;
  const toggle = () => {
    act('case');
    props.hover(null);
  };
  const panelProps = {
    role: 'button',
    tabIndex: 0,
    'aria-label': closed ? 'Buka panel kaca' : 'Tutup panel kaca',
    className: 'pointer-events-auto cursor-pointer nb-focus',
    onClick: toggle,
    onKeyDown: (event: React.KeyboardEvent<SVGGElement>) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        toggle();
      }
    },
  };
  return (
    <>
      <g {...(closed ? {} : panelProps)}>
        <CaseModel />
      </g>
      {frontX >= 0 ? rear : front}
      {frontY >= 0 && roof}
      {orderParts(frontX, frontY).map((id) => (
        <Mount key={id} {...props} id={id} />
      ))}
      {installed.includes('motherboard') && <BoardHeatsinks foreground />}
      {frontY < 0 && roof}
      {frontX >= 0 ? front : rear}
      {dragging && !closed && !missingParent(dragging, installed) && (
        <g pointerEvents="none">
          <MountSlot id={dragging} active />
        </g>
      )}
      {closed && (
        <g {...panelProps}>
          <CaseGlass />
        </g>
      )}
    </>
  );
}

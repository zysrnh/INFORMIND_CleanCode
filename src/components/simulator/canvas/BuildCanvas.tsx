'use client';

import { motion, type PanInfo } from 'framer-motion';
import { useMemo, type ComponentType, type KeyboardEvent } from 'react';
import { AssemblyPowerProvider } from '@/components/hero/AssemblyProvider';
import { MountSlot } from '@/components/hero/MountSlot';
import { IsoPipe } from '@/components/iso/IsoPipe';
import { ProjectionContext, useProjection } from '@/components/iso/ProjectionContext';
import { CaseModel, FanRack, RearWall, TopFans } from '@/components/iso/parts/CaseModel';
import { CpuModel } from '@/components/iso/parts/CpuModel';
import { GpuModel } from '@/components/iso/parts/GpuModel';
import { BoardHeatsinks, MotherboardModel } from '@/components/iso/parts/MotherboardModel';
import { PsuModel } from '@/components/iso/parts/PsuModel';
import { RamModel } from '@/components/iso/parts/RamModel';
import { SsdModel } from '@/components/iso/parts/SsdModel';
import {
  DRAG_INSTALL_THRESHOLD_PX,
  FADE_IN_TRANSITION,
  GHOST_BOB_PX,
  GHOST_HOVER_OFFSET_PX,
  PULSE_TRANSITION,
  SHAKE_KEYFRAMES_PX,
  SHAKE_TRANSITION,
} from '@/constants/animation';
import { getStep } from '@/constants/assembly';
import { SIMULATOR_TEXT } from '@/constants/simulator-text';
import { THEME_COLORS } from '@/constants/theme';
import { createProjection } from '@/engine/iso';
import type { AssemblyStep } from '@/engine/assembly/assembly-steps';
import type { PowerConnectorId, SimulatorState } from '@/types/build';
import type { HardwareCategory } from '@/types/hardware';
import type { MountId, Vec3 } from '@/types/iso';
import type { PostStatus } from './PostLed';

export interface BuildCanvasProps {
  state: SimulatorState;
  currentStep: AssemblyStep;
  postStatus: PostStatus;
  onInstall: () => void;
  onConnectCable: () => void;
}

const SIMULATOR_VIEWBOX = '238 86 670 465';
const HOVER_KEYFRAMES = [
  -GHOST_HOVER_OFFSET_PX,
  -GHOST_HOVER_OFFSET_PX - GHOST_BOB_PX,
  -GHOST_HOVER_OFFSET_PX,
];

const CATEGORY_TO_MOUNT: Record<HardwareCategory, MountId> = {
  motherboard: 'motherboard',
  cpu: 'cpu',
  ram: 'ram',
  storage: 'ssd',
  gpu: 'gpu',
  psu: 'psu',
};

const MODELS: Record<HardwareCategory, ComponentType<{ isHighlighted: boolean }>> = {
  motherboard: MotherboardModel,
  cpu: CpuModel,
  ram: RamModel,
  storage: SsdModel,
  gpu: GpuModel,
  psu: PsuModel,
};

interface CablePipeSpec {
  start: Vec3;
  control: Vec3;
  end: Vec3;
  color: string;
  thickness: number;
}

const CABLE_PIPES: Record<PowerConnectorId, CablePipeSpec> = {
  atx_24pin: {
    start: { x: 8.75, y: 1.73, z: 0.95 },
    control: { x: 8.5, y: 2.07, z: 1.45 },
    end: { x: 7.79, y: 2.6, z: 0.61 },
    color: THEME_COLORS.yellow,
    thickness: 4,
  },
  pcie_8pin: {
    start: { x: 8.75, y: 3.24, z: 0.85 },
    control: { x: 8.4, y: 5.66, z: 2.14 },
    end: { x: 5.99, y: 4.92, z: 1.65 },
    color: THEME_COLORS.cobalt,
    thickness: 4,
  },
  eps_8pin: {
    start: { x: 9.17, y: 1.1, z: 0.55 },
    control: { x: 6, y: -0.71, z: 0.9 },
    end: { x: 1.78, y: 0.59, z: 0.72 },
    color: THEME_COLORS.lilac,
    thickness: 3,
  },
};

function handleActivateKey(event: KeyboardEvent<SVGGElement>, action: () => void) {
  if (event.key !== 'Enter' && event.key !== ' ') return;
  event.preventDefault();
  action();
}

function CableTarget({
  connectorId,
  label,
  onConnect,
}: {
  connectorId: PowerConnectorId;
  label: string;
  onConnect: () => void;
}) {
  const { project } = useProjection();
  const { end } = CABLE_PIPES[connectorId];
  const pt = project(end.x, end.y, end.z + 0.35);

  return (
    <g
      role="button"
      tabIndex={0}
      aria-label={`${SIMULATOR_TEXT.connectorTargetLabel} ${label}`}
      className="nb-focus cursor-pointer"
      transform={`translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)})`}
      onClick={onConnect}
      onKeyDown={(event) => {
        handleActivateKey(event, onConnect);
      }}
    >
      <circle r={16} fill={THEME_COLORS.yellow} stroke={THEME_COLORS.ink} strokeWidth={2.2} />
      <path d="M-5 0H5 M0 -5V5" stroke={THEME_COLORS.ink} strokeWidth={2.8} strokeLinecap="round" />
    </g>
  );
}

function GhostIsoPart({
  category,
  rotationDeg,
  requiresRotation,
  requiresLatch,
  isLatchOpen,
  errorSequence,
  onInstall,
}: {
  category: HardwareCategory;
  rotationDeg: number;
  requiresRotation: boolean;
  requiresLatch: boolean;
  isLatchOpen: boolean;
  errorSequence: number | null;
  onInstall: () => void;
}) {
  const { project } = useProjection();
  const Model = MODELS[category];
  const mountId = CATEGORY_TO_MOUNT[category];
  const slotCenter = getStep(mountId).slotCenter;
  const badgePt = project(slotCenter.x, slotCenter.y, slotCenter.z + 2.3);
  const normalizedDeg = ((rotationDeg % 360) + 360) % 360;
  const aligned = !requiresRotation || normalizedDeg === 0;
  const ready = aligned && (!requiresLatch || isLatchOpen);

  function handleDragEnd(_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) {
    if (info.offset.y > DRAG_INSTALL_THRESHOLD_PX) onInstall();
  }

  const badgeText = requiresLatch && !isLatchOpen
    ? 'Buka tuas dulu'
    : requiresRotation
      ? aligned
        ? 'Posisi sejajar · 0°'
        : `Putar · ${String(normalizedDeg)}°`
      : 'Seret / klik pasang';

  return (
    <motion.g
      initial={{ y: -GHOST_HOVER_OFFSET_PX, opacity: 0 }}
      animate={{ y: HOVER_KEYFRAMES, opacity: 1 }}
      transition={{ y: PULSE_TRANSITION, opacity: FADE_IN_TRANSITION }}
    >
      <motion.g
        key={errorSequence ?? 'idle'}
        animate={errorSequence === null ? undefined : { x: [...SHAKE_KEYFRAMES_PX] }}
        transition={SHAKE_TRANSITION}
      >
        <motion.g
          drag="y"
          dragSnapToOrigin
          dragConstraints={{ top: 0, bottom: GHOST_HOVER_OFFSET_PX }}
          onDragEnd={handleDragEnd}
          onTap={onInstall}
          className="cursor-grab active:cursor-grabbing"
        >
          <g opacity={0.92}>
            <Model isHighlighted />
          </g>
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
              fill={ready ? THEME_COLORS.mint : THEME_COLORS.yellow}
              stroke={THEME_COLORS.ink}
              strokeWidth="2"
            />
            <text
              y="-6"
              fill={THEME_COLORS.ink}
              textAnchor="middle"
              fontSize={10}
              fontWeight="bold"
            >
              {badgeText}
            </text>
          </g>
        </motion.g>
      </motion.g>
    </motion.g>
  );
}

function SimulatorRigScene({
  state,
  currentStep,
  postStatus,
  onInstall,
  onConnectCable,
}: BuildCanvasProps) {
  const { build, connectedCables, feedback, selected, slotStates } = state;
  const errorSequence = feedback?.tone === 'error' ? feedback.sequence : null;
  const activeSlotCategory = currentStep.kind === 'slot' ? currentStep.slot.category : null;
  const connectedIds = (Object.keys(CABLE_PIPES) as PowerConnectorId[]).filter(
    (id) => connectedCables[id],
  );

  return (
    <>
      <CaseModel />
      <RearWall fitted />
      <TopFans isHighlighted={false} />

      {build.motherboard && (
        <g className="pc-part-install">
          <MotherboardModel isHighlighted={false} />
        </g>
      )}
      {build.cpu && (
        <g className="pc-part-install">
          <CpuModel isHighlighted={false} />
        </g>
      )}
      {build.ram && (
        <g className="pc-part-install">
          <RamModel isHighlighted={false} />
        </g>
      )}
      {build.gpu && (
        <g className="pc-part-install">
          <GpuModel isHighlighted={false} />
        </g>
      )}
      {build.storage && (
        <g className="pc-part-install">
          <SsdModel isHighlighted={false} />
        </g>
      )}
      {connectedIds.map((id) => {
        const pipe = CABLE_PIPES[id];
        return (
          <g key={id} className="pc-part-install">
            <IsoPipe
              start={pipe.start}
              control={pipe.control}
              end={pipe.end}
              color={pipe.color}
              thickness={pipe.thickness}
            />
          </g>
        );
      })}
      {build.psu && (
        <g className="pc-part-install">
          <PsuModel isHighlighted={false} />
        </g>
      )}
      {build.motherboard && (
        <g className="pc-part-install">
          <BoardHeatsinks foreground />
        </g>
      )}
      <FanRack isHighlighted={false} />

      {activeSlotCategory && (
        <g
          role="button"
          tabIndex={0}
          aria-label={`${SIMULATOR_TEXT.slotTargetLabel} ${currentStep.kind === 'slot' ? currentStep.slot.label : ''}`}
          className="nb-focus cursor-pointer"
          onClick={onInstall}
          onKeyDown={(event) => {
            handleActivateKey(event, onInstall);
          }}
        >
          <MountSlot id={CATEGORY_TO_MOUNT[activeSlotCategory]} active={selected !== null} />
        </g>
      )}

      {currentStep.kind === 'cable' && (
        <CableTarget
          connectorId={currentStep.connector.id}
          label={currentStep.connector.label}
          onConnect={onConnectCable}
        />
      )}

      {currentStep.kind === 'slot' && selected && (
        <GhostIsoPart
          key={selected.id}
          category={currentStep.slot.category}
          rotationDeg={state.rotationDeg}
          requiresRotation={currentStep.slot.rotationStepDeg > 0}
          requiresLatch={currentStep.slot.requiresLatch}
          isLatchOpen={slotStates[currentStep.slot.category].isLatchOpen}
          errorSequence={errorSequence}
          onInstall={onInstall}
        />
      )}

      {postStatus !== 'idle' && (
        <g pointerEvents="none" transform="translate(256 106)">
          <rect
            width="104"
            height="24"
            rx="12"
            fill={
              postStatus === 'passed'
                ? THEME_COLORS.mint
                : postStatus === 'failed'
                  ? THEME_COLORS.orange
                  : THEME_COLORS.yellow
            }
            stroke={THEME_COLORS.ink}
            strokeWidth="2"
          />
          <text
            x="52"
            y="16"
            fill={THEME_COLORS.ink}
            textAnchor="middle"
            fontSize={10}
            fontWeight="bold"
          >
            {postStatus === 'passed'
              ? 'POST · PASS'
              : postStatus === 'failed'
                ? 'POST · FAIL'
                : 'POST · RUN'}
          </text>
        </g>
      )}
    </>
  );
}

export function BuildCanvas(props: BuildCanvasProps) {
  const projection = useMemo(() => createProjection(0), []);

  return (
    <AssemblyPowerProvider power={props.postStatus === 'passed'}>
      <ProjectionContext.Provider value={projection}>
        <svg
          viewBox={SIMULATOR_VIEWBOX}
          className="block h-auto max-h-[50svh] w-full overflow-visible select-none lg:max-h-none"
          role="group"
          aria-label={SIMULATOR_TEXT.canvasLabel}
        >
          <SimulatorRigScene {...props} />
        </svg>
      </ProjectionContext.Provider>
    </AssemblyPowerProvider>
  );
}

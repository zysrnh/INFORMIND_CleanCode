'use client';
import { useMemo } from 'react';
import { AssemblyPowerProvider } from '@/components/hero/AssemblyProvider';
import { HardwareModel } from '@/components/iso/HardwareModel';
import { IsoPipe } from '@/components/iso/IsoPipe';
import { ProjectionProvider } from '@/components/iso/ProjectionContext';
import { CaseModel, FanRack, RearWall, TopFans } from '@/components/iso/parts/CaseModel';
import { BoardHeatsinks } from '@/components/iso/parts/MotherboardModel';
import { CATEGORY_TO_MOUNT, POST_BADGES, RIG_LAYERS, SIMULATOR_VIEWBOX } from '@/constants/rig';
import { SIMULATOR_TEXT } from '@/constants/simulator-text';
import { POWER_CONNECTORS } from '@/constants/slots';
import { THEME_COLORS } from '@/constants/theme';
import { createProjection } from '@/engine/iso';
import type { SimulatorState } from '@/types/build';
import { BuildTarget, type BuildTargetProps } from './BuildTarget';
import type { PostStatus } from '@/types/result';

export interface BuildCanvasProps extends BuildTargetProps {
  postStatus: PostStatus;
}

function PowerLeads({ connectedCables }: Pick<SimulatorState, 'connectedCables'>) {
  return POWER_CONNECTORS.filter(({ id }) => connectedCables[id]).map(({ id }) => (
    <g key={id} className="pc-part-install">
      <IsoPipe id={id} />
    </g>
  ));
}

function InstalledLayers({
  build,
  connectedCables,
}: Pick<SimulatorState, 'build' | 'connectedCables'>) {
  return RIG_LAYERS.map((layer) => {
    if (layer === 'cables') return <PowerLeads key={layer} connectedCables={connectedCables} />;
    if (!build[layer]) return null;
    return (
      <g key={layer} className="pc-part-install">
        <HardwareModel id={CATEGORY_TO_MOUNT[layer]} />
      </g>
    );
  });
}

function PostBadge({ postStatus }: Pick<BuildCanvasProps, 'postStatus'>) {
  if (postStatus === 'idle') return null;
  const badge = POST_BADGES[postStatus];
  return (
    <g pointerEvents="none" transform="translate(256 106)">
      <rect
        width="104"
        height="24"
        rx="12"
        fill={badge.color}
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
        {badge.label}
      </text>
    </g>
  );
}
function SimulatorRigScene(props: BuildCanvasProps) {
  const { build, connectedCables } = props.state;
  return (
    <>
      <CaseModel />
      <RearWall fitted />
      <TopFans isHighlighted={false} />
      <InstalledLayers build={build} connectedCables={connectedCables} />
      {build.motherboard && (
        <g className="pc-part-install">
          <BoardHeatsinks foreground />
        </g>
      )}
      <FanRack isHighlighted={false} />
      <BuildTarget {...props} />
      <PostBadge postStatus={props.postStatus} />
    </>
  );
}
export function BuildCanvas(props: BuildCanvasProps) {
  const projection = useMemo(() => createProjection(0), []);

  return (
    <AssemblyPowerProvider power={props.postStatus === 'passed'}>
      <ProjectionProvider value={projection}>
        <svg
          viewBox={SIMULATOR_VIEWBOX}
          className="block h-auto max-h-[39svh] sm:max-h-[44svh] w-full overflow-visible select-none lg:max-h-none"
          role="group"
          aria-label={SIMULATOR_TEXT.canvasLabel}
        >
          <SimulatorRigScene {...props} />
        </svg>
      </ProjectionProvider>
    </AssemblyPowerProvider>
  );
}

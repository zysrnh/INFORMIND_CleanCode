import { motion } from 'framer-motion';
import { CABLE_DRAW_TRANSITION } from '@/constants/animation';
import {
  CABLE_STROKE_WIDTH,
  CANVAS_COLORS,
  CONNECTOR_HEIGHT,
  CONNECTOR_SIZE,
  CONNECTOR_Z,
  PALETTES,
} from '@/constants/canvas';
import type { PowerConnectorDefinition } from '@/constants/slots';
import type { IsoBoxSpec } from '@/types/canvas';
import { getCablePath } from './canvas-geometry';
import { IsoBox } from './IsoBox';

interface PowerCableProps {
  connector: PowerConnectorDefinition;
  isConnected: boolean;
}

export function PowerCable({ connector, isConnected }: PowerCableProps) {
  const height = isConnected ? CONNECTOR_HEIGHT.live : CONNECTOR_HEIGHT.idle;
  const half = CONNECTOR_SIZE / 2;
  const plug: IsoBoxSpec = {
    x: connector.x - half,
    y: connector.y - half,
    width: CONNECTOR_SIZE,
    depth: CONNECTOR_SIZE,
    z: CONNECTOR_Z,
    height,
    palette: isConnected ? PALETTES.connectorLive : PALETTES.connector,
  };

  return (
    <g>
      <IsoBox spec={plug} />
      {isConnected && (
        <motion.path
          d={getCablePath([connector.x, connector.y], CONNECTOR_Z + height)}
          fill="none"
          stroke={CANVAS_COLORS.cable}
          strokeWidth={CABLE_STROKE_WIDTH}
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={CABLE_DRAW_TRANSITION}
        />
      )}
    </g>
  );
}

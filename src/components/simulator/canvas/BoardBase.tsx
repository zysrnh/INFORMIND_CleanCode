import {
  CANVAS_COLORS,
  CASE_FLOOR,
  OUTLINE_DASH_ARRAY,
  PSU_BAY,
  STANDOFF,
  STANDOFF_POINTS,
  TARGET_STROKE_WIDTH,
} from '@/constants/canvas';
import type { SlotDefinition } from '@/constants/slots';
import { projectPoint } from '@/lib/board-projection';
import { getFlatAreaPoints, getSlotArea } from './canvas-geometry';
import { IsoBox } from './IsoBox';

interface BoardBaseProps {
  /** Motherboard slot to outline while it is still empty; null hides the outline. */
  emptyBoardSlot: SlotDefinition | null;
}

export function BoardBase({ emptyBoardSlot }: BoardBaseProps) {
  return (
    <g>
      <IsoBox spec={CASE_FLOOR} />
      <IsoBox spec={PSU_BAY} />
      {emptyBoardSlot && (
        <polygon
          points={getFlatAreaPoints(getSlotArea(emptyBoardSlot, 0))}
          fill="none"
          stroke={CANVAS_COLORS.outline}
          strokeWidth={TARGET_STROKE_WIDTH}
          strokeDasharray={OUTLINE_DASH_ARRAY}
        />
      )}
      {emptyBoardSlot &&
        STANDOFF_POINTS.map((point) => {
          const [cx, cy] = projectPoint(point, STANDOFF.z);
          return (
            <circle
              key={point.join('-')}
              cx={cx}
              cy={cy}
              r={STANDOFF.radius}
              fill={CANVAS_COLORS.standoff}
            />
          );
        })}
    </g>
  );
}

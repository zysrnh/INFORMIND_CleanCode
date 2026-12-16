import type {
  BoardPoint,
  HardwareVisual,
  IsoBoxSpec,
  IsoMarkerSpec,
  IsoPalette,
  LatchSpec,
} from '@/types/canvas';
import type { HardwareCategory } from '@/types/hardware';

export const CANVAS_VIEW_BOX = '0 -30 600 370';

/** 2:1-ish isometric projection: screenX = scaleX·(x − y) + originX, screenY = scaleY·(x + y) + originY − z. */
export const ISO_PROJECTION = { scaleX: 0.75, scaleY: 0.38, originX: 290, originY: 40 } as const;

export const PALETTES = {
  caseFloor: { top: '#ffffff', left: '#d6d3c9', right: '#b4b2a9' },
  psuBay: { top: '#ebe9e1', left: '#d3d1c7', right: '#b4b2a9' },
  pcb: { top: '#1d9e75', left: '#0f6e56', right: '#085041' },
  socket: { top: '#d3d1c7', left: '#b4b2a9', right: '#888780' },
  slotDark: { top: '#444441', left: '#2c2c2a', right: '#2c2c2a' },
  chip: { top: '#b4b2a9', left: '#888780', right: '#5f5e5a' },
  ram: { top: '#534ab7', left: '#3c3489', right: '#26215c' },
  ssd: { top: '#2c2c2a', left: '#444441', right: '#444441' },
  gpu: { top: '#5f5e5a', left: '#444441', right: '#2c2c2a' },
  accent: { top: '#d85a30', left: '#993c1d', right: '#712b13' },
  psu: { top: '#888780', left: '#5f5e5a', right: '#444441' },
  connector: { top: '#d3d1c7', left: '#888780', right: '#5f5e5a' },
  connectorLive: { top: '#ba7517', left: '#854f0b', right: '#633806' },
} as const satisfies Record<string, IsoPalette>;

export const CANVAS_COLORS = {
  keyMarker: '#ba7517',
  chipMarker: '#ef9f27',
  latchClosed: '#888780',
  latchOpen: '#ef9f27',
  cable: '#ba7517',
  target: '#378add',
  targetFill: 'rgba(55, 138, 221, 0.12)',
  error: '#e24b4a',
  success: '#639922',
  outline: '#888780',
  standoff: '#888780',
} as const;

export const CASE_FLOOR: IsoBoxSpec = {
  x: -30,
  y: -30,
  width: 420,
  depth: 400,
  z: 0,
  height: 0,
  palette: PALETTES.caseFloor,
};

export const PSU_BAY: IsoBoxSpec = {
  x: 220,
  y: 275,
  width: 140,
  depth: 75,
  z: 0,
  height: 1,
  palette: PALETTES.psuBay,
};

export const STANDOFF_POINTS: readonly BoardPoint[] = [
  [15, 15],
  [345, 15],
  [15, 245],
  [345, 245],
  [180, 130],
];

export const SLOT_HIT_PADDING = 16;
export const CONNECTOR_SIZE = 16;
export const CONNECTOR_HIT_SIZE = 44;
export const CONNECTOR_Z = 6;
export const PSU_CABLE_ORIGIN = { point: [290, 300] as BoardPoint, z: 31 } as const;
export const POST_LED = { point: [330, 90] as BoardPoint, z: 7, radius: 6 } as const;

const box = (
  rect: readonly [x: number, y: number, width: number, depth: number],
  z: number,
  height: number,
  palette: IsoPalette,
): IsoBoxSpec => ({ x: rect[0], y: rect[1], width: rect[2], depth: rect[3], z, height, palette });

const CPU_KEY: readonly BoardPoint[] = [
  [154, 59],
  [168, 59],
  [154, 73],
];
const RAM_KEY: readonly BoardPoint[] = [
  [241, 66],
  [269, 66],
  [255, 77],
];
const SSD_KEY: readonly BoardPoint[] = [
  [135, 152],
  [135, 168],
  [143, 160],
];

export const HARDWARE_VISUALS: Record<HardwareCategory, HardwareVisual> = {
  motherboard: {
    boxes: [
      box([0, 0, 360, 260], 0, 6, PALETTES.pcb),
      box([145, 50, 70, 70], 6, 1, PALETTES.socket),
      box([240, 26, 12, 138], 6, 3, PALETTES.slotDark),
      box([258, 26, 12, 138], 6, 3, PALETTES.slotDark),
      box([110, 155, 90, 10], 6, 1, PALETTES.slotDark),
      box([50, 203, 230, 10], 6, 3, PALETTES.slotDark),
    ],
    markers: [
      { points: CPU_KEY, center: [180, 85], z: 7.5, color: CANVAS_COLORS.keyMarker },
      { points: RAM_KEY, center: [255, 95], z: 9.5, color: CANVAS_COLORS.keyMarker },
      { points: SSD_KEY, center: [155, 160], z: 7.5, color: CANVAS_COLORS.keyMarker },
    ],
  },
  cpu: {
    boxes: [box([150, 55, 60, 60], 7, 5, PALETTES.chip)],
    markers: [{ points: CPU_KEY, center: [180, 85], z: 12.5, color: CANVAS_COLORS.chipMarker }],
  },
  ram: {
    boxes: [
      box([239, 30, 10, 130], 9, 26, PALETTES.ram),
      box([257, 30, 10, 130], 9, 26, PALETTES.ram),
    ],
    markers: [],
  },
  storage: { boxes: [box([110, 153, 90, 14], 7, 3, PALETTES.ssd)], markers: [] },
  gpu: {
    boxes: [
      box([50, 185, 230, 50], 9, 16, PALETTES.gpu),
      box([60, 195, 210, 6], 25, 1, PALETTES.accent),
    ],
    markers: [],
  },
  psu: { boxes: [box([230, 285, 120, 55], 1, 30, PALETTES.psu)], markers: [] },
};

/** Key marker on the part itself; the ghost rotates it until it matches the slot key. */
export const ORIENTATION_MARKERS: Partial<Record<HardwareCategory, IsoMarkerSpec>> = {
  cpu: { points: CPU_KEY, center: [180, 85], z: 12.5, color: CANVAS_COLORS.chipMarker },
  ram: { points: RAM_KEY, center: [255, 95], z: 35.5, color: CANVAS_COLORS.chipMarker },
  storage: { points: SSD_KEY, center: [155, 160], z: 10.5, color: CANVAS_COLORS.chipMarker },
};

export const LATCH_SPECS: readonly LatchSpec[] = [
  {
    category: 'cpu',
    pivot: [222, 120],
    direction: [0, -1],
    length: 62,
    z: 7,
    closedDeg: 0,
    openDeg: 75,
  },
  {
    category: 'ram',
    pivot: [255, 24],
    direction: [0, -1],
    length: 14,
    z: 6,
    closedDeg: 90,
    openDeg: 30,
  },
  {
    category: 'ram',
    pivot: [255, 166],
    direction: [0, 1],
    length: 14,
    z: 6,
    closedDeg: 90,
    openDeg: 30,
  },
  {
    category: 'gpu',
    pivot: [284, 208],
    direction: [1, 0],
    length: 14,
    z: 6,
    closedDeg: 90,
    openDeg: 30,
  },
];

export const TARGET_STROKE_WIDTH = 1.5;
export const TARGET_DASH_ARRAY = '5 4';
export const TARGET_LIFT_Z = 1;
export const PULSE_OPACITY_KEYFRAMES: number[] = [0.45, 1, 0.45];
export const LATCH_STROKE_WIDTH = 4;
export const CABLE_STROKE_WIDTH = 3;
export const CABLE_SAG = { x: 30, y: 20 } as const;
export const CONNECTOR_HEIGHT = { idle: 3, live: 6 } as const;
export const STANDOFF = { radius: 4, z: 2 } as const;
export const OUTLINE_DASH_ARRAY = '6 5';

export const POST_LED_COLORS = {
  running: CANVAS_COLORS.chipMarker,
  passed: CANVAS_COLORS.success,
  failed: CANVAS_COLORS.error,
} as const;

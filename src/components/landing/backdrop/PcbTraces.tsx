import { THEME_COLORS } from '@/constants/theme';

interface TraceCorner {
  id: string;
  className: string;
  paths: readonly string[];
  pads: readonly [number, number][];
}

const TRACE_CORNERS: readonly TraceCorner[] = [
  {
    id: 'trace-tl',
    className: 'top-0 left-0 h-56 w-56',
    paths: ['M 24 88 L 62 88 L 96 122 L 154 122', 'M 88 22 L 88 54 L 122 88'],
    pads: [
      [24, 88],
      [154, 122],
      [88, 22],
      [122, 88],
    ],
  },
  {
    id: 'trace-tr',
    className: 'top-0 right-0 h-56 w-56',
    paths: ['M 200 94 L 156 94 L 124 62 L 68 62', 'M 140 20 L 140 48 L 108 80'],
    pads: [
      [200, 94],
      [68, 62],
      [140, 20],
      [108, 80],
    ],
  },
  {
    id: 'trace-bl',
    className: 'bottom-0 left-0 h-56 w-56',
    paths: ['M 28 128 L 72 128 L 106 162 L 166 162', 'M 90 198 L 90 166 L 120 136'],
    pads: [
      [28, 128],
      [166, 162],
      [90, 198],
      [120, 136],
    ],
  },
  {
    id: 'trace-br',
    className: 'right-0 bottom-0 h-56 w-56',
    paths: ['M 196 122 L 150 122 L 118 154 L 66 154', 'M 134 202 L 134 170 L 102 138'],
    pads: [
      [196, 122],
      [66, 154],
      [134, 202],
      [102, 138],
    ],
  },
];

export function PcbTraces() {
  return (
    <>
      {TRACE_CORNERS.map((corner) => (
        <svg
          key={corner.id}
          viewBox="0 0 224 224"
          className={`pointer-events-none absolute opacity-25 ${corner.className}`}
        >
          {corner.paths.map((d) => (
            <path
              key={d}
              d={d}
              fill="none"
              stroke={THEME_COLORS.ink}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ))}
          {corner.pads.map(([cx, cy]) => (
            <circle
              key={`${String(cx)}-${String(cy)}`}
              cx={cx}
              cy={cy}
              r="3.5"
              fill={THEME_COLORS.paper}
              stroke={THEME_COLORS.ink}
              strokeWidth="2"
            />
          ))}
        </svg>
      ))}
    </>
  );
}

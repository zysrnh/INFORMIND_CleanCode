import { useId } from 'react';

const LANES = [0, 7, 14];
const PADS = [
  [73, 38],
  [80, 45],
  [87, 52],
  [222, 91],
  [214, 99],
  [206, 107],
  [108, 184],
  [156, 175],
  [167, 175],
  [178, 175],
] as const;

function SolderMask() {
  return (
    <g stroke="var(--pcb-trace)" strokeWidth="1.4" fill="none" strokeLinejoin="round">
      {LANES.map((d) => (
        <g key={d}>
          <path transform={'translate(' + String(d) + ' ' + String(d) + ')'} d="M-14 10H45L73 38" />
          <path
            transform={'translate(0 ' + String(d) + ')'}
            d="M320 10H273L241 42H189L168 63V101L132 137H98L73 162H0"
          />
          <path
            transform={'translate(' + String(d) + ' 0)'}
            d="M12 0V68L38 94V128L12 154V240 M286 0V25L246 65V112L223 135V181L253 211H286V240"
          />
          <path
            transform={'translate(0 ' + String(d) + ')'}
            d="M320 162H289L262 189H214L193 210H95L80 225H58V240"
          />
        </g>
      ))}
      <path d="M108 184H134L156 162H181L206 137V107 M214 99V137L184 167H164L156 175 M222 91V128" />
      <path d="M0 202H48L84 166V135L106 113V86L83 63H66L47 44V0 M320 202H290L264 228V240" />
      {PADS.map(([x, y]) => (
        <circle
          key={x}
          cx={x}
          cy={y}
          r="3.1"
          stroke="var(--pcb-pad-stroke)"
          fill="var(--pcb-pad-fill)"
          strokeWidth="1.6"
        />
      ))}
      <g transform="translate(43 99)">
        <path d="M-5 4H34M-5 11H34M-5 18H34M-5 25H34" stroke="var(--pcb-pin)" strokeWidth="3" />
        <rect
          width="29"
          height="29"
          rx="2"
          fill="var(--pcb-chip-fill)"
          stroke="var(--pcb-chip-stroke)"
        />
        <circle cx="6" cy="6" r="2" fill="var(--pcb-pin)" stroke="none" />
      </g>
      <path
        d="M109 13H151M109 19H151 M276 144V98 M282 144V98"
        stroke="var(--pcb-pad-stroke)"
        strokeWidth="3.5"
        strokeDasharray="3.5 4"
      />
      <path
        d="M19 184H33M19 192H33M177 33H191M177 41H191"
        stroke="var(--pcb-pin)"
        strokeWidth="5"
      />
      <path
        d="M23 184H29M23 192H29M181 33H187M181 41H187"
        stroke="var(--pcb-chip-fill)"
        strokeWidth="5"
      />
    </g>
  );
}

export function PcbTraces() {
  const id = useId();
  return (
    <svg width="100%" height="100%" className="absolute inset-0" aria-hidden="true">
      <defs>
        <pattern id={id} width="320" height="240" patternUnits="userSpaceOnUse">
          <SolderMask />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={'url(#' + id + ')'} />
    </svg>
  );
}

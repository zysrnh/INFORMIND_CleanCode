import { memo } from 'react';
import { IsoPart } from '@/components/iso/IsoPart';
import { useProjection } from '@/components/iso/ProjectionContext';
import { THEME_COLORS } from '@/constants/theme';

const DIMMS = [535, 575, 615, 655];
const MOUNTS = [
  [28, 28],
  [766, 28],
  [28, 720],
  [769, 720],
] as const;
const SIGNALS = [0, 8, 16, 24];
const VRMS = [94, 132, 170, 208, 246, 284, 322];
const IO_PORTS = [22, 89, 157, 223];

function Circuitry() {
  return (
    <g fill="none">
      <path
        d="M82 5L310 233V315L625 630H714L769 685 M317 753L14 450V408 M504 291L780 567"
        stroke="#C3D0E4"
        strokeWidth="24"
      />
      <path
        d="M172 4L368 200M200 4L354 158M510 371L775 636M519 363L780 624"
        stroke="#F8FBFF"
        strokeWidth="8"
      />
      {SIGNALS.map((offset) => (
        <path
          key={offset}
          transform={'translate(' + String(offset) + ' 0)'}
          d="M163 14L208 59V118L293 203M388 200L474 114V13M430 242L487 299V351L579 443M206 307V363L351 508H458L601 651H749M320 515L460 655H501M484 238L635 389H686L748 451"
          stroke="#96A3C0"
          strokeWidth="3"
        />
      ))}
      <path d="M104 704H457 M80 419H475" stroke="#0F1422" strokeWidth="30" />
      <path d="M104 704H457 M80 419H475" stroke="#A6B3CE" strokeWidth="5" />
      <path
        d="M739 112V350M755 112V350M517 705H711"
        stroke={THEME_COLORS.gold}
        strokeWidth="8"
        strokeDasharray="4 9"
      />
    </g>
  );
}

function Socket() {
  return (
    <g>
      <rect
        x="234"
        y="144"
        width="214"
        height="214"
        rx="14"
        fill="#101523"
        stroke="#0C101E"
        strokeWidth="12"
      />
      <rect
        x="242"
        y="151"
        width="195"
        height="199"
        rx="12"
        fill="#B6C4D7"
        stroke="#F2F7FF"
        strokeWidth="7"
      />
      <rect x="258" y="166" width="164" height="167" rx="6" fill="#51483B" />
      <path d="M454 135V336L433 365H288" stroke="#FAFAFF" strokeWidth="7" fill="none" />
      {VRMS.map((y) => (
        <g key={y}>
          <rect
            x="121"
            y={y - 15}
            width="34"
            height="32"
            rx="4"
            fill="#8590A4"
            stroke="#131928"
            strokeWidth="4"
          />
          <circle cx="178" cy={y} r="13" fill="#CCD5E2" stroke="#18202E" strokeWidth="4" />
        </g>
      ))}
    </g>
  );
}

const BoardPrint = memo(function BoardPrint() {
  return (
    <>
      <Circuitry />
      <Socket />
      {DIMMS.map((x) => (
        <g key={x}>
          <rect
            x={x}
            y="69"
            width="23"
            height="333"
            rx="5"
            fill="#111421"
            stroke="#7786A1"
            strokeWidth="3"
          />
          <path
            d={'M' + String(x + 12) + ' 70V85 M' + String(x + 12) + ' 387V402'}
            stroke="white"
            strokeWidth="17"
          />
        </g>
      ))}
      <rect
        x="81"
        y="492"
        width="435"
        height="38"
        fill="#DEE6EC"
        stroke="#111721"
        strokeWidth="5"
      />
      <path d="M98 511H500" stroke="#151B2C" strokeWidth="12" />
      <circle cx="686" cy="413" r="37" stroke="#121725" fill="#D1DBEA" strokeWidth="8" />
      <path d="M674 413H698 M686 401V425" stroke="#738398" strokeWidth="4" />
      <rect
        x="641"
        y="479"
        width="130"
        height="115"
        fill="#EEF2FA"
        stroke="#141A2B"
        strokeWidth="5"
      />
      <path d="M646 494H766M646 505H766M646 569H766M646 578H766" stroke="#8391AE" strokeWidth="4" />
      <text
        x="707"
        y="550"
        fontStyle="italic"
        textAnchor="middle"
        fontSize="29"
        fontWeight="900"
        fill="#162230"
      >
        ASRock
      </text>
      <text transform="translate(505 349) rotate(-90)" fill="white" fontSize="24" fontWeight="bold">
        B650M PRO RS
      </text>
      {MOUNTS.map(([x, y]) => (
        <circle
          key={x + y}
          cx={x}
          cy={y}
          r="12"
          fill="#252C3B"
          stroke={THEME_COLORS.gold}
          strokeWidth="6"
        />
      ))}
    </>
  );
});

export function MotherboardModel({ isHighlighted }: { isHighlighted: boolean }) {
  return (
    <g>
      <IsoPart
        position={{ x: 0.2, y: 0.2, z: 0.05 }}
        size={{ w: 8, d: 7.56, h: 0.35 }}
        tone="pcb"
        highlighted={isHighlighted}
        top={<BoardPrint />}
      />
      <BoardHeatsinks foreground={false} />
    </g>
  );
}

function IoShield() {
  return (
    <IsoPart
      position={{ x: 0.32, y: 0.69, z: 0.4 }}
      size={{ w: 1.02, d: 3.14, h: 0.85 }}
      tone="steel"
      strokeWidth={1.5}
      top={
        <>
          <path d="M6 4H64L92 32V215L6 132Z" fill="#37445D" />
          <path
            d="M16 8V132L93 209M28 9V123L95 190M40 9V117L96 173"
            fill="none"
            stroke="#D6DEF0"
            strokeWidth="5"
          />
          <path d="M7 156L94 243M7 175L94 262" stroke="#243045" strokeWidth="7" />
          <text
            transform="translate(70 125) rotate(-90)"
            fontSize="25"
            fill="white"
            fontWeight="900"
          >
            ASRock
          </text>
          <text
            transform="translate(55 305) rotate(-90)"
            fontSize="39"
            fill="#343C52"
            fontWeight="900"
            fontStyle="italic"
          >
            RS
          </text>
        </>
      }
      end={
        <>
          {IO_PORTS.map((x) => (
            <rect
              key={x}
              x={x}
              y="19"
              width="48"
              height="45"
              stroke="#C4CEE1"
              strokeWidth="4"
              fill="#354054"
            />
          ))}
        </>
      }
    />
  );
}

// Draw tall edge components last when looking from the back of the motherboard.
export function BoardHeatsinks({ foreground }: { foreground: boolean }) {
  const { frontX, frontY } = useProjection();
  return (
    <g pointerEvents={foreground ? 'none' : undefined}>
      {frontX < 0 === foreground && <IoShield />}
      {frontY < 0 === foreground && (
        <IsoPart
          position={{ x: 2.21, y: 0.33, z: 0.4 }}
          size={{ w: 2.61, d: 0.64, h: 0.53 }}
          tone="steel"
          strokeWidth={1.35}
          top={<path d="M8 19H253 M8 32H253 M8 45H253" stroke="#94A1B7" strokeWidth="5" />}
        />
      )}
    </g>
  );
}

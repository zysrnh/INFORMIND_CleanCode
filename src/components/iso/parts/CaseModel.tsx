import { useAssembly } from '@/components/hero/AssemblyProvider';
import { Fan } from '@/components/iso/Fan';
import { IsoPart } from '@/components/iso/IsoPart';
import { IsoBox } from '@/components/iso/IsoBox';
import { useProjection } from '@/components/iso/ProjectionContext';
import { THEME_COLORS } from '@/constants/theme';

const FAN_CENTRES = [143, 420, 697];
const MOUNTS = [
  [120, 123],
  [862, 123],
  [120, 819],
  [862, 819],
] as const;
const FRONT = { x: 12.3, y: -0.6, z: 0.05 };
const REAR = { x: -0.74, y: -0.6, z: 0.05 };
const PANEL = { w: 0.44, d: 8.4, h: 2.55 };
const TOP = { x: -0.35, y: -0.75, z: 0.05 };
const ROOF = { w: 12.65, d: 0.43, h: 2.55 };

function Tray() {
  return (
    <>
      <rect
        x="34"
        y="34"
        width="1292"
        height="812"
        rx="20"
        fill="#CED7E6"
        stroke="#748298"
        strokeWidth="15"
      />
      <rect
        x="69"
        y="70"
        width="845"
        height="781"
        rx="17"
        fill="#AAB7CB"
        stroke="#EAF0FA"
        strokeWidth="9"
      />
      <rect
        x="932"
        y="155"
        width="342"
        height="321"
        fill="#8D9CB1"
        rx="13"
        stroke="#EFF4FC"
        strokeWidth="8"
      />
      <rect
        x="932"
        y="523"
        width="342"
        height="252"
        fill="#8D9CB1"
        rx="13"
        stroke="#EFF4FC"
        strokeWidth="8"
      />
      <path
        d="M283 392H640V655H283Z M99 161H171V427H99Z M775 174V619"
        stroke="#8B9AAE"
        fill="none"
        strokeWidth="21"
      />
      <path d="M1026 113H1190 M954 498H1088 M961 807H1129" stroke="#30394B" strokeWidth="22" />
      {MOUNTS.map(([x, y]) => (
        <circle
          key={x + y}
          cx={x}
          cy={y}
          r="15"
          fill="#202637"
          stroke={THEME_COLORS.gold}
          strokeWidth="9"
        />
      ))}
    </>
  );
}

function FrontLip() {
  const { power } = useAssembly();
  return (
    <g>
      <text x="59" y="49" fontSize="46" fill="#F8FAFF" fontWeight="900" letterSpacing="5">
        MONTECH
      </text>
      <path d="M430 36H1020" stroke="#111622" strokeWidth="28" strokeDasharray="10 15" />
      <path d="M1080 35H1230" stroke="#7388AA" strokeWidth="14" strokeDasharray="50 30" />
      <circle
        cx={1294}
        cy={35}
        r={21}
        stroke={power ? THEME_COLORS.mint : '#93A3B7'}
        strokeWidth="8"
        fill="#1E2330"
      />
    </g>
  );
}

export function CaseModel() {
  return (
    <>
      <IsoPart
        position={{ x: -0.8, y: -0.8, z: -0.65 }}
        size={{ w: 13.6, d: 8.8, h: 0.7 }}
        tone="slate"
        wide={<FrontLip />}
        end={<path d="M50 36H824" stroke="#0E1727" strokeWidth="28" strokeDasharray="11 16" />}
        top={<Tray />}
      />
      <IsoBox
        position={{ x: -0.32, y: 7.8, z: 0.05 }}
        size={{ w: 12.62, d: 0.2, h: 0.15 }}
        strokeWidth={1.1}
        tone="graphite"
      />
    </>
  );
}

export function CaseGlass() {
  const { boxFaces } = useProjection();
  const pane = boxFaces({ x: -0.74, y: -0.75, z: 2.59 }, { w: 13.48, d: 8.68, h: 0.08 });
  return (
    <g strokeLinejoin="round">
      <polygon
        points={pane.top}
        fill="#749CDC"
        fillOpacity=".25"
        stroke="#131D2E"
        strokeWidth={6}
      />
      <polygon points={pane.top} fill="none" stroke="#B8E3FF" strokeWidth={2} />
      <polygon points={pane.left} fill="#455877" stroke="#1C263B" strokeWidth={2} />
      <polygon points={pane.right} fill="#253348" stroke="#1C263B" strokeWidth={2} />
    </g>
  );
}

export function FanRack({ isHighlighted }: { isHighlighted: boolean }) {
  return (
    <IsoPart
      position={FRONT}
      size={PANEL}
      tone="graphite"
      highlighted={isHighlighted}
      end={
        <>
          {FAN_CENTRES.map((x) => (
            <Fan key={x} x={x} y={127} radius={114} rgb spinning />
          ))}
        </>
      }
      top={<path d="M21 19V818" stroke={THEME_COLORS.lilac} strokeWidth="8" />}
    />
  );
}

export function RearWall({ fitted }: { fitted: boolean }) {
  const { frontX } = useProjection();
  return (
    <IsoPart
      position={REAR}
      size={PANEL}
      tone="slate"
      end={
        <g transform={frontX > 0 ? 'translate(840 0) scale(-1 1)' : undefined}>
          {fitted ? (
            <Fan x={140} y={128} radius={112} rgb spinning />
          ) : (
            <circle cx={140} cy={128} r="103" fill="#181F30" />
          )}
          <rect
            x="280"
            y="43"
            width="195"
            height="181"
            rx="8"
            fill="#151D2C"
            stroke="#94A3BD"
            strokeWidth="5"
          />
          <path
            d="M310 85H448 M310 132H448 M310 180H448"
            stroke="#879AB6"
            strokeWidth={24}
            strokeDasharray="44 40"
          />
          <path
            d="M528 52H803M528 99H803M528 146H803M528 193H803"
            stroke="#1A2336"
            strokeWidth={26}
          />
        </g>
      }
    />
  );
}

export function TopFans({ isHighlighted }: { isHighlighted: boolean }) {
  return (
    <IsoPart
      position={TOP}
      size={ROOF}
      tone="slate"
      highlighted={isHighlighted}
      wide={
        <>
          <path
            d="M30 126H282 M955 126H1236"
            stroke="#161F32"
            strokeWidth="151"
            strokeDasharray="11 18"
          />
          <Fan x={459} y={127} radius={115} spinning />
          <Fan x={761} y={127} radius={115} spinning />
        </>
      }
    />
  );
}

export function EmptyRack({ front }: { front: boolean }) {
  return (
    <IsoPart
      position={front ? FRONT : TOP}
      size={front ? PANEL : ROOF}
      tone="slate"
      end={
        front ? (
          <>
            {FAN_CENTRES.map((x) => (
              <circle
                key={x}
                cx={x}
                cy={127}
                r={107}
                fill="#151B28"
                stroke="#67758A"
                strokeWidth="9"
              />
            ))}
          </>
        ) : undefined
      }
      wide={
        front ? undefined : (
          <path d="M50 128H1215" stroke="#171D2E" strokeWidth="167" strokeDasharray="14 19" />
        )
      }
    />
  );
}

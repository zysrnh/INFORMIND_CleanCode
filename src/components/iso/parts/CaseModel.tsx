import { BRAND } from '@/constants/hardware-names';
import { memo } from 'react';
import { useRigPower } from '@/hooks/useRigPower';
import { Fan } from '@/components/iso/Fan';
import { IsoPart } from '@/components/iso/IsoPart';
import { IsoBox } from '@/components/iso/IsoBox';
import { useFacing, useProjection } from '@/components/iso/ProjectionContext';
import { THEME_COLORS } from '@/constants/theme';

const FAN_CENTRES = [210, 610, 1010];
const MOUNTS = [
  [128, 128],
  [866, 128],
  [128, 864],
  [866, 864],
] as const;
const FRONT = { x: 11.1, y: -0.7, z: 0.05 };
const REAR = { x: -0.74, y: -0.7, z: 0.05 };
const PANEL = { w: 0.44, d: 12.2, h: 3.7 };
const TOP = { x: -0.3, y: -0.7, z: 0.05 };
const ROOF = { w: 11.4, d: 0.4, h: 3.7 };

const BAY_RAILS = [
  { x: 49, y: 910, w: 355, h: 314 },
  { x: 797, y: 961, w: 343, h: 241 },
];
const CABLE_CLIPS = [208, 407, 606, 805];

function CableChannel() {
  return (
    <g>
      <rect
        x="923"
        y="85"
        width="239"
        height="802"
        rx="21"
        fill="#ACB9CE"
        stroke="#8A9AB3"
        strokeWidth="7"
      />
      <path d="M1015 125V840M1068 125V840" stroke="#8698B4" strokeWidth="12" />
      <path
        d="M961 195V290M961 560V687M496 1009H580M100 95H230"
        stroke="#30394B"
        strokeWidth="36"
      />
      {CABLE_CLIPS.map((y) => (
        <g key={y}>
          <rect
            x="995"
            y={y}
            width="96"
            height="31"
            rx="8"
            fill="#5F6E86"
            stroke="#35415A"
            strokeWidth="5"
          />
          <path d={'M1014 ' + String(y + 15) + 'h56'} stroke="#CDD8EB" strokeWidth="6" />
        </g>
      ))}
      <path
        d="M1130 126V850 M452 1143H738 M452 1177H738"
        stroke="#697A97"
        strokeWidth="16"
        strokeDasharray="14 21"
      />
    </g>
  );
}

function Tray() {
  return (
    <>
      <rect
        x="20"
        y="20"
        width="1200"
        height="1200"
        rx="22"
        fill="#CED7E6"
        stroke="#748298"
        strokeWidth="13"
      />
      <rect
        x="66"
        y="70"
        width="847"
        height="830"
        rx="17"
        fill="#AAB7CB"
        stroke="#EAF0FA"
        strokeWidth="9"
      />
      <CableChannel />
      {BAY_RAILS.map(({ x, y, w, h }) => (
        <g key={x} transform={'translate(' + String(x) + ' ' + String(y) + ')'}>
          <rect width={w} height={h} rx="14" fill="#8190A4" stroke="#F0F4FB" strokeWidth="7" />
          {[12, w - 12].map((left) => (
            <path
              key={left}
              d={'M' + String(left) + ' 12v' + String(h - 24)}
              stroke="#34415C"
              strokeWidth="6"
              strokeDasharray="10 14"
            />
          ))}
        </g>
      ))}
      <path
        d="M283 392H640V655H283Z M99 161H171V427H99Z M775 174V619"
        stroke="#8B9AAE"
        fill="none"
        strokeWidth="21"
      />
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
  const power = useRigPower();
  return (
    <g>
      <text x="59" y="39" fontSize="34" fill="#F8FAFF" fontWeight="900" letterSpacing="5">
        {BRAND.montek.toUpperCase()}
      </text>
      <path
        d="M370 26H915"
        stroke="#111622"
        strokeWidth="28"
        strokeLinecap="butt"
        strokeDasharray="10 15"
      />
      <path d="M980 26H1110" stroke="#7388AA" strokeWidth="14" strokeDasharray="50 30" />
      <circle
        cx={1175}
        cy={26}
        r={16}
        stroke={power ? THEME_COLORS.mint : '#93A3B7'}
        strokeWidth="8"
        fill="#1E2330"
      />
    </g>
  );
}

// The cutaway keeps the power supply and drive accessible from the open side.
function LowerWall() {
  const { frontY } = useProjection();
  const depth = Math.max(0, Math.min(1, -frontY * 2));
  if (depth === 0) return null;
  return (
    <g opacity={depth}>
      <IsoPart
        position={{ x: -0.3, y: 11.42, z: 0.05 }}
        size={{ w: 11.4, d: 0.14, h: 3.7 }}
        tone="slate"
        wide={
          <g fill="none">
            <path
              d="M34 185H1106"
              stroke="#1B2536"
              strokeWidth="246"
              strokeLinecap="butt"
              strokeDasharray="11 23"
            />
            <path d="M34 115H1106M34 250H1106" stroke="#3B485D" strokeWidth="12" />
          </g>
        }
      />
    </g>
  );
}

export const CaseModel = memo(function CaseModel({
  hideLowerWall = false,
  fadeInLowerWall = false,
}: {
  hideLowerWall?: boolean;
  fadeInLowerWall?: boolean;
}) {
  return (
    <>
      <IsoPart
        position={{ x: -0.8, y: -0.8, z: -0.47 }}
        size={{ w: 12.4, d: 12.4, h: 0.52 }}
        tone="slate"
        wide={<FrontLip />}
        end={
          <path
            d="M50 26H1190"
            stroke="#0E1727"
            strokeWidth="28"
            strokeLinecap="butt"
            strokeDasharray="11 16"
          />
        }
        top={<Tray />}
      />
      <IsoBox
        position={{ x: -0.3, y: 11.46, z: 0.05 }}
        size={{ w: 11.4, d: 0.14, h: 0.15 }}
        strokeWidth={1.1}
        tone="graphite"
      />
      {!hideLowerWall &&
        (fadeInLowerWall ? (
          <g data-workflow-accessories="" style={{ opacity: 0 }}>
            <LowerWall />
          </g>
        ) : (
          <LowerWall />
        ))}
    </>
  );
});

export function CaseGlass() {
  const { boxFaces, project } = useProjection();
  const pane = boxFaces({ x: -0.74, y: -0.74, z: 3.75 }, { w: 12.28, d: 12.28, h: 0.08 });
  const a1 = project(1.2, 0.2, 3.84);
  const a2 = project(4.8, 0.2, 3.84);
  const a3 = project(1.4, 3.6, 3.84);
  const a4 = project(0.2, 2.4, 3.84);
  const b1 = project(6.6, 0.2, 3.84);
  const b2 = project(8.1, 0.2, 3.84);
  const b3 = project(0.2, 8.1, 3.84);
  const b4 = project(0.2, 6.6, 3.84);
  return (
    <g className="case-glass-in" strokeLinejoin="round">
      <polygon
        points={pane.top}
        fill="#749CDC"
        fillOpacity=".22"
        stroke="#131D2E"
        strokeWidth={5}
      />
      <polygon
        points={`${String(a1.x)},${String(a1.y)} ${String(a2.x)},${String(a2.y)} ${String(a3.x)},${String(a3.y)} ${String(a4.x)},${String(a4.y)}`}
        fill="#E6F2FF"
        fillOpacity=".16"
      />
      <polygon
        points={`${String(b1.x)},${String(b1.y)} ${String(b2.x)},${String(b2.y)} ${String(b3.x)},${String(b3.y)} ${String(b4.x)},${String(b4.y)}`}
        fill="#E6F2FF"
        fillOpacity=".1"
      />
      <polygon
        points={pane.top}
        fill="none"
        stroke="#B8E3FF"
        strokeOpacity=".7"
        strokeWidth={1.8}
      />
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
            <Fan key={x} x={x} y={185} radius={166} rgb spinning />
          ))}
        </>
      }
      top={<path d="M21 19V1201" stroke={THEME_COLORS.lilac} strokeWidth="8" />}
    />
  );
}

export const RearWall = memo(function RearWall({
  fitted,
  isHighlighted = false,
}: {
  fitted: boolean;
  isHighlighted?: boolean;
}) {
  const { reverseX } = useFacing();
  return (
    <IsoPart
      position={REAR}
      size={PANEL}
      tone="slate"
      highlighted={isHighlighted}
      end={
        <g transform={!reverseX ? 'translate(1220 0) scale(-1 1)' : undefined}>
          {fitted ? (
            <Fan x={185} y={185} radius={151} rgb spinning />
          ) : (
            <circle cx={185} cy={185} r="145" fill="#181F30" />
          )}
          <rect
            x="358"
            y="43"
            width="166"
            height="285"
            rx="8"
            fill="#151D2C"
            stroke="#94A3BD"
            strokeWidth="5"
          />
          <path
            d="M384 90H497 M384 145H497 M384 200H497 M384 255H497"
            stroke="#879AB6"
            strokeWidth={24}
            strokeDasharray="44 40"
          />
          <path
            d="M575 89H884 M575 152H884 M575 215H884 M575 278H884"
            stroke="#1A2336"
            strokeWidth={29}
          />
          <rect x="915" y="46" width="280" height="279" rx="12" fill="#1C2539" />
          <path
            d="M943 85H1165M943 124H1165M943 163H1165M943 202H1165M943 241H1165M943 280H1165"
            stroke="#647188"
            strokeWidth={14}
            strokeDasharray="13 17"
          />
        </g>
      }
    />
  );
});

export function RearFan({ isHighlighted }: { isHighlighted: boolean }) {
  return <RearWall fitted isHighlighted={isHighlighted} />;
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
            d="M30 185H180 M960 185H1110"
            stroke="#161F32"
            strokeWidth="222"
            strokeLinecap="butt"
            strokeDasharray="11 18"
          />
          <Fan x={380} y={185} radius={165} spinning />
          <Fan x={760} y={185} radius={165} spinning />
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
                cy={185}
                r={154}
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
          <path
            d="M50 185H1090"
            stroke="#171D2E"
            strokeWidth="226"
            strokeLinecap="butt"
            strokeDasharray="14 19"
          />
        )
      }
    />
  );
}

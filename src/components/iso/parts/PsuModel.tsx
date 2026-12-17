import { Fan } from '@/components/iso/Fan';
import { IsoPart } from '@/components/iso/IsoPart';
import { IsoPipe } from '@/components/iso/IsoPipe';
import { THEME_COLORS } from '@/constants/theme';
import { useProjection } from '@/components/iso/ProjectionContext';

const RINGS = [32, 48, 64, 80, 96, 112];
const MESH_ROWS = [18, 34, 50, 66, 82, 98, 114, 130, 146, 162];

function Guard() {
  return (
    <>
      <Fan x={145} y={130} radius={116} spinning />
      <g stroke="#A6B4CB" fill="none" strokeWidth="3">
        <path d="M29 18L260 242 M29 242L260 18" strokeWidth="6" />
        {RINGS.map((r) => (
          <circle key={r} cx="145" cy="130" r={r} />
        ))}
      </g>
      {[29, 260].map((x) => (
        <g key={x} fill="#DCE3EF" stroke="#0F1421" strokeWidth="5">
          <circle cx={x} cy="18" r="8" />
          <circle cx={x} cy="242" r="8" />
        </g>
      ))}
    </>
  );
}

function PsuBadge() {
  return (
    <g textAnchor="middle" fontWeight="900" fill="white">
      <rect
        x="10"
        y="10"
        width="270"
        height="160"
        rx="9"
        fill="#171C29"
        stroke="#EFCA67"
        strokeWidth="3"
      />
      <text x="145" y="50" fontSize="26">
        COOLER MASTER
      </text>
      <text x="145" y="101" fontSize="43" fill={THEME_COLORS.gold}>
        MWE GOLD
      </text>
      <text x="145" y="149" fontSize="41">
        650 <tspan fontSize="26">V3</tspan>
      </text>
    </g>
  );
}

function PowerInlet() {
  return (
    <>
      {MESH_ROWS.map((y) => (
        <path
          key={y}
          d={'M11 ' + String(y) + 'h239'}
          stroke="#58657C"
          strokeWidth="8"
          strokeDasharray="4 10"
        />
      ))}
      <rect
        x="30"
        y="49"
        width="110"
        height="76"
        rx="13"
        fill="#111522"
        stroke="#A4B0C6"
        strokeWidth="4"
      />
      <path d="M59 83V102 M85 68V86 M111 83V102" stroke="#CBD6E7" strokeWidth="7" />
      <rect x="166" y="51" width="55" height="74" rx="5" stroke="#CBD6E7" strokeWidth="4" />
      <path d="M194 69V82 M185 105h18" stroke="#FFF" strokeWidth="6" />
    </>
  );
}

export function PowerLeads({ isHighlighted }: { isHighlighted: boolean }) {
  return (
    <g>
      <IsoPipe
        start={{ x: 8.75, y: 1.73, z: 0.95 }}
        control={{ x: 8.5, y: 2.07, z: 1.45 }}
        end={{ x: 7.79, y: 2.6, z: 0.61 }}
        color={THEME_COLORS.yellow}
        thickness={4}
      />
      <IsoPipe
        start={{ x: 8.75, y: 3.24, z: 0.85 }}
        control={{ x: 8.4, y: 5.66, z: 2.14 }}
        end={{ x: 5.99, y: 4.92, z: 1.65 }}
        color={isHighlighted ? THEME_COLORS.orange : THEME_COLORS.cobalt}
        thickness={4}
      />
      <IsoPipe
        start={{ x: 9.17, y: 1.1, z: 0.55 }}
        control={{ x: 6, y: -0.71, z: 0.9 }}
        end={{ x: 1.78, y: 0.59, z: 0.72 }}
        color={THEME_COLORS.lilac}
        thickness={3}
      />
    </g>
  );
}

export function PsuModel({ isHighlighted }: { isHighlighted: boolean }) {
  const { frontX } = useProjection();
  return (
    <g>
      <IsoPart
        position={{ x: 8.75, y: 1.1, z: 0.07 }}
        size={{ w: 2.9, d: 2.6, h: 1.8 }}
        tone="slate"
        highlighted={isHighlighted}
        top={<Guard />}
        wide={<PsuBadge />}
        end={
          frontX >= 0 ? (
            <PowerInlet />
          ) : (
            <path
              d="M25 74H91M121 74H226 M25 105H57 M121 105H195"
              stroke="#171F2F"
              strokeWidth="21"
            />
          )
        }
      />
    </g>
  );
}

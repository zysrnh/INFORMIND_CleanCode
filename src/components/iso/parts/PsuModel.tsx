import { BRAND, SERIES } from '@/constants/hardware-names';
import { Fan } from '@/components/iso/Fan';
import { IsoPart } from '@/components/iso/IsoPart';
import { THEME_COLORS } from '@/constants/theme';
import { useFacing } from '@/components/iso/ProjectionContext';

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
        {BRAND.kuler.toUpperCase()}
      </text>
      <text x="145" y="101" fontSize="43" fill={THEME_COLORS.gold}>
        {SERIES.psu.toUpperCase()}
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

export function PsuModel({ isHighlighted }: { isHighlighted: boolean }) {
  const { reverseX } = useFacing();
  return (
    <g>
      <IsoPart
        position={{ x: -0.25, y: 8.36, z: 0.07 }}
        size={{ w: 3.38, d: 3.03, h: 1.89 }}
        tone="slate"
        highlighted={isHighlighted}
        top={
          <g transform="scale(1.166)">
            <Guard />
          </g>
        }
        wide={
          <g transform="scale(1.166 1.05)">
            <PsuBadge />
          </g>
        }
        end={
          reverseX ? (
            <g transform="scale(1.166 1.05)">
              <PowerInlet />
            </g>
          ) : (
            <g transform="translate(34 78)">
              {[0, 79, 158].map((offset) => (
                <g key={offset} transform={'translate(' + String(offset) + ' 0)'}>
                  <rect
                    width="65"
                    height="47"
                    rx="6"
                    fill="#101722"
                    stroke="#65748A"
                    strokeWidth="3"
                  />
                  <path
                    d="M9 14H56M9 32H56"
                    stroke="#A2AEC3"
                    strokeWidth="7"
                    strokeDasharray="4 10"
                  />
                </g>
              ))}
            </g>
          )
        }
      />
    </g>
  );
}

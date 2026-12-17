import { IsoPart } from '@/components/iso/IsoPart';
import { useProjection } from '@/components/iso/ProjectionContext';
import { THEME_COLORS } from '@/constants/theme';

const STICKS = [5.95, 6.75];

function FuryHeatSpreader() {
  return (
    <>
      <path d="M3 107H317V121H3Z" fill={THEME_COLORS.gold} />
      <path d="M9 113H310" stroke="#6E5524" strokeWidth="10" strokeDasharray="1 6" />
      <path
        d="M9 19H128L196 87H313 M12 31H123L190 99H314"
        fill="none"
        stroke="#62718A"
        strokeWidth="5"
      />
      <path
        d="M19 1L33 21 M44 1L58 21 M69 1L83 21 M94 1L108 21"
        stroke={THEME_COLORS.lilac}
        strokeWidth="9"
      />
      <g fontStyle="italic" fill="white" fontWeight="900" textAnchor="middle">
        <text x="76" y="82" fontSize="46">
          FURY
        </text>
        <text x="240" y="56" fontSize="34">
          BEAST
        </text>
      </g>
    </>
  );
}

export function RamModel({ isHighlighted }: { isHighlighted: boolean }) {
  const { frontX } = useProjection();
  return (
    <g>
      {(frontX >= 0 ? STICKS : [...STICKS].reverse()).map((x) => (
        <IsoPart
          key={x}
          position={{ x, y: 0.92, z: 0.52 }}
          size={{ w: 0.24, d: 3.2, h: 1.25 }}
          tone="graphite"
          highlighted={isHighlighted}
          end={<FuryHeatSpreader />}
          top={
            <path
              d="M12 10V306"
              stroke={THEME_COLORS.lilac}
              strokeWidth="9"
              strokeDasharray="187 14 54 15 29"
            />
          }
        />
      ))}
    </g>
  );
}

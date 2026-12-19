import { BRAND, SERIES } from '@/constants/hardware-names';
import { IsoPart } from '@/components/iso/IsoPart';
import { THEME_COLORS } from '@/constants/theme';

export function CpuLid() {
  return (
    <g>
      <path
        d="M14 9H39V26H74V9H96V26H131V9H156Q162 9 162 16V39H145V74H162V96H145V131H162V155Q162 162 155 162H131V145H96V162H74V145H39V162H15Q9 162 9 155V131H26V96H9V74H26V39H9V15Z"
        fill="#E9EDF3"
        stroke="#9AA8BF"
        strokeWidth="4"
      />
      <path d="M6 145V165H26Z" fill={THEME_COLORS.gold} />
      <g textAnchor="middle" fontWeight="900" fill="#242F41">
        <text x="85" y="60" fontSize="22">
          {BRAND.amb}
        </text>
        <text x="85" y="93" fontSize="29">
          {SERIES.cpu.toUpperCase()}
        </text>
        <text x="85" y="121" fontSize="21">
          5 7600
        </text>
      </g>
    </g>
  );
}

export function CpuModel({ isHighlighted }: { isHighlighted: boolean }) {
  return (
    <IsoPart
      position={{ x: 2.75, y: 1.85, z: 0.54 }}
      size={{ w: 1.7, d: 1.7, h: 0.28 }}
      tone="tealDark"
      highlighted={isHighlighted}
      top={<CpuLid />}
      wide={<path d="M8 17H162" stroke={THEME_COLORS.gold} strokeDasharray="4 7" strokeWidth="9" />}
    />
  );
}

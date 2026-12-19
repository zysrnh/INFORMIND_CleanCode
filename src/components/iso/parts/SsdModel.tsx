import { BRAND } from '@/constants/hardware-names';
import { IsoPart } from '@/components/iso/IsoPart';
import { THEME_COLORS } from '@/constants/theme';

export function NvmeLabel() {
  return (
    <>
      <rect x="4" y="3" width="316" height="71" fill="#244E78" />
      <rect x="40" y="6" width="233" height="64" rx="5" fill="#F5F9FF" />
      <circle cx="18" cy="38" r="10" fill="#17263F" stroke={THEME_COLORS.gold} strokeWidth="5" />
      <text x="51" y="38" fontSize="33" fontWeight="900" fill="#14273E">
        {BRAND.kangston}
      </text>
      <text x="189" y="61" fontSize="24" fontWeight="900" fill="#14273E">
        1 TB
      </text>
      <path d="M51 56H158" stroke="#273552" strokeWidth="12" strokeDasharray="4 5 2 6" />
      <path d="M304 7V68" strokeWidth="26" stroke={THEME_COLORS.gold} strokeDasharray="4 5" />
    </>
  );
}

export function SsdModel({ isHighlighted }: { isHighlighted: boolean }) {
  return (
    <IsoPart
      position={{ x: 1.44, y: 6.87, z: 0.41 }}
      size={{ w: 3.23, d: 0.77, h: 0.14 }}
      tone="cobalt"
      highlighted={isHighlighted}
      top={<NvmeLabel />}
      strokeWidth={1.4}
    />
  );
}

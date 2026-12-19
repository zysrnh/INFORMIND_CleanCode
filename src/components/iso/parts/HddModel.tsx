import { BRAND } from '@/constants/hardware-names';
import { IsoPart } from '@/components/iso/IsoPart';

function DriveLabel() {
  return (
    <>
      <rect
        x="11"
        y="10"
        width="249"
        height="151"
        fill="#DAE1E9"
        stroke="#8E99AD"
        strokeWidth="4"
        rx="27"
      />
      <path d="M147 24Q235 10 242 73" stroke="#A2AEC3" strokeWidth="11" fill="none" />
      <rect x="35" y="25" width="171" height="122" rx="9" fill="white" />
      <path d="M35 30H207V63L35 84Z" fill="#82CB52" />
      <path d="M35 59L206 45V78L35 103Z" fill="#24312D" />
      <text x="52" y="84" fill="white" fontSize="24" fontWeight="900" transform="rotate(-7 52 84)">
        {BRAND.sigate.toUpperCase()}
      </text>
      <text x="49" y="134" fontSize="32" fontWeight="900">
        2 TB
      </text>
      <path d="M134 122H195" stroke="#263340" strokeWidth="20" strokeDasharray="5 4 2 4" />
      <path d="M12 13h1 M12 158h1 M256 13h1 M256 158h1" stroke="#46536C" strokeWidth="12" />
    </>
  );
}

export function HddModel({ isHighlighted }: { isHighlighted: boolean }) {
  return (
    <IsoPart
      position={{ x: 7.32, y: 8.96, z: 0.08 }}
      size={{ w: 3.13, d: 2.09, h: 0.62 }}
      tone="steel"
      highlighted={isHighlighted}
      top={
        <g transform="scale(1.155 1.222)">
          <DriveLabel />
        </g>
      }
      wide={<path d="M9 21H304" stroke="#3B465D" strokeWidth="19" />}
      end={<path d="M12 27H192" stroke="#1C2232" strokeWidth="22" />}
    />
  );
}

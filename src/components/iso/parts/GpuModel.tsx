import { Fan } from '@/components/iso/Fan';
import { IsoBox } from '@/components/iso/IsoBox';
import { IsoPart } from '@/components/iso/IsoPart';
import { THEME_COLORS } from '@/constants/theme';

const PULSE_RED = '#FF5266';
const FAN_CENTERS = [135, 416];
const GRILLE = Array.from({ length: 18 }, (_, index) => index * 12 + 24);

function PulseCover() {
  return (
    <>
      <path
        d="M5 6H563V182H494L480 193H63L46 175H5Z"
        fill="#414A5E"
        stroke="#171D29"
        strokeWidth="5"
      />
      <path
        d="M8 29H76L119 74H255L329 151H450L504 88H562 M8 102H44L112 181H244L282 143L329 187H475L556 102"
        stroke={PULSE_RED}
        fill="none"
        strokeWidth="6"
      />
      <path d="M217 6H355L328 29H242Z M226 181L261 147H314L344 181Z" fill="#1B2231" />
      <path d="M228 48L318 142M249 48L327 129M262 48L311 99" stroke="#79839A" strokeWidth="4" />
      {FAN_CENTERS.map((x) => (
        <Fan key={x} x={x} y={97} radius={88} label="PULSE" accent={PULSE_RED} spinning />
      ))}
    </>
  );
}

function PulseEdge() {
  return (
    <>
      <rect x="10" y="9" width="550" height="75" rx="8" fill="#121927" />
      <path d="M12 89H545L566 72" stroke={PULSE_RED} strokeWidth="7" fill="none" />
      {GRILLE.map((x) => (
        <path key={x} d={'M' + String(x) + ' 17 v56'} stroke="#8190A8" strokeWidth="5" />
      ))}
      <path d="M245 82L283 10H303L267 82Z" fill={PULSE_RED} />
      <text
        x="416"
        y="61"
        fontSize="44"
        fontWeight="900"
        fontStyle="italic"
        textAnchor="middle"
        fill="white"
      >
        SAPPHIRE
      </text>
    </>
  );
}

export function GpuModel({ isHighlighted }: { isHighlighted: boolean }) {
  return (
    <g>
      <IsoBox
        position={{ x: 0.46, y: 4.82, z: 0.43 }}
        size={{ w: 0.14, d: 1.94, h: 1.22 }}
        tone="steel"
        strokeWidth={1.2}
      />
      <IsoPart
        position={{ x: 0.6, y: 4.82, z: 0.54 }}
        size={{ w: 5.7, d: 1.94, h: 1 }}
        tone="graphite"
        highlighted={isHighlighted}
        top={<PulseCover />}
        wide={<PulseEdge />}
        end={
          <path d="M14 79H159L181 48M18 26H133" stroke={PULSE_RED} strokeWidth="8" fill="none" />
        }
      />
      <IsoPart
        position={{ x: 5.69, y: 4.75, z: 1.54 }}
        size={{ w: 0.51, d: 0.29, h: 0.14 }}
        tone="graphite"
        strokeWidth={1}
        top={
          <path
            d="M8 6H43 M8 21H43"
            stroke={THEME_COLORS.gold}
            strokeDasharray="4 6"
            strokeWidth="6"
          />
        }
      />
    </g>
  );
}

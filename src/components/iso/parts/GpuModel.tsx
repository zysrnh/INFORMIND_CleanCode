import { BRAND, SERIES } from '@/constants/hardware-names';
import { Fan } from '@/components/iso/Fan';
import { IsoBox } from '@/components/iso/IsoBox';
import { IsoPart } from '@/components/iso/IsoPart';
import { useFacing } from '@/components/iso/ProjectionContext';
import { THEME_COLORS } from '@/constants/theme';

const GPU_RED = '#FF5266';
const FAN_CENTERS = [185, 556];
const GRILLE = Array.from({ length: 18 }, (_, index) => index * 12 + 24);

function GpuCover() {
  return (
    <>
      <path
        d="M5 7H728L739 18V217L720 233H56L38 217H5Z"
        fill="#303948"
        stroke="#121823"
        strokeWidth="6"
      />
      <path
        d="M9 39H70L120 89H329L416 172H575L684 59H733 M8 137H44L133 226H321L382 178L432 225H622L728 129"
        stroke={GPU_RED}
        fill="none"
        strokeWidth="5"
      />
      <path d="M302 7H456L416 43H327Z M321 231L359 188H394L431 231Z" fill="#151D28" />
      {FAN_CENTERS.map((x) => (
        <Fan
          key={x}
          x={x}
          y={118}
          radius={109}
          label={SERIES.gpu.toUpperCase()}
          accent={GPU_RED}
          spinning
        />
      ))}
    </>
  );
}

function Backplate() {
  return (
    <>
      <path d="M12 12H728V225H12Z" fill="#222B3B" stroke="#111625" strokeWidth={5} />
      <path
        d="M18 154H110L238 26H527M450 216H616L733 99"
        fill="none"
        stroke={GPU_RED}
        strokeWidth={7}
      />
      <path
        d="M62 33V116 M91 33V94 M126 33V65 M567 157L682 43 M596 157L706 47 M625 157L711 71"
        stroke="#8490A4"
        strokeWidth={11}
      />
      <text
        x={356}
        y={144}
        fontWeight="900"
        fontStyle="italic"
        textAnchor="middle"
        fontSize={73}
        fill="white"
      >
        {SERIES.gpu.toUpperCase()}
      </text>
    </>
  );
}

function GpuEdge() {
  return (
    <>
      <rect x="10" y="9" width="550" height="75" rx="8" fill="#121927" />
      <path d="M12 89H545L566 72" stroke={GPU_RED} strokeWidth="7" fill="none" />
      {GRILLE.map((x) => (
        <path key={x} d={'M' + String(x) + ' 17 v56'} stroke="#8190A8" strokeWidth="5" />
      ))}
      <path d="M245 82L283 10H303L267 82Z" fill={GPU_RED} />
      <text
        x="416"
        y="61"
        fontSize="44"
        fontWeight="900"
        fontStyle="italic"
        textAnchor="middle"
        fill="white"
      >
        {BRAND.sapira.toUpperCase()}
      </text>
    </>
  );
}

function RearBracket() {
  return (
    <IsoPart
      position={{ x: -0.3, y: 5.06, z: 0.4 }}
      size={{ w: 0.14, d: 1.61, h: 2.67 }}
      tone="steel"
      strokeWidth={1.2}
      end={
        <path
          d="M34 24V237 M109 24V237"
          stroke="#495771"
          strokeWidth="28"
          strokeDasharray="40 20"
        />
      }
    />
  );
}

function GpuCard({ isHighlighted }: { isHighlighted: boolean }) {
  const { reverseY } = useFacing();
  return (
    <IsoPart
      position={{ x: -0.16, y: 5.18, z: 0.55 }}
      size={{ w: 7.42, d: 1.35, h: 2.38 }}
      tone="graphite"
      highlighted={isHighlighted}
      top={
        <g transform="scale(1.17 1.35)">
          <GpuEdge />
        </g>
      }
      wide={!reverseY ? <GpuCover /> : <Backplate />}
      end={
        <path
          d="M21 18H116 M21 196H83L119 162 M23 218H97L121 195"
          stroke={GPU_RED}
          strokeWidth="7"
          fill="none"
        />
      }
    />
  );
}

export function GpuModel({ isHighlighted }: { isHighlighted: boolean }) {
  const { reverseX } = useFacing();
  return (
    <g>
      {!reverseX && <RearBracket />}
      <IsoBox
        position={{ x: 1.19, y: 5.25, z: 0.4 }}
        size={{ w: 3.96, d: 0.12, h: 0.16 }}
        tone="tan"
        strokeWidth={0.8}
      />
      <GpuCard isHighlighted={isHighlighted} />
      {reverseX && <RearBracket />}
      <IsoPart
        position={{ x: 6.62, y: 5.28, z: 2.93 }}
        size={{ w: 0.51, d: 0.36, h: 0.14 }}
        tone="graphite"
        strokeWidth={1}
        top={
          <path
            d="M8 9H43 M8 26H43"
            stroke={THEME_COLORS.gold}
            strokeDasharray="4 6"
            strokeWidth="6"
          />
        }
      />
    </g>
  );
}

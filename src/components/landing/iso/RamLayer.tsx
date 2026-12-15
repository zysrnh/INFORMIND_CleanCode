import { buildIsoQuad } from '@/engine/isometric/iso-point';
import { RAM_STICKS } from '@/engine/isometric/rig-geometry';
import { IsoBox } from './IsoBox';

interface RamLayerProps {
  isActive: boolean;
}

const CHIP_OFFSETS: readonly number[] = [0.4, 1.15, 1.9, 2.65];

export function RamLayer({ isActive }: RamLayerProps) {
  return (
    <g>
      {RAM_STICKS.map((stick, stickIndex) => {
        const pinStrip = buildIsoQuad(
          [stick.x + stick.w, stick.y + 0.15, stick.z + 0.02],
          [stick.x + stick.w, stick.y + stick.d - 0.15, stick.z + 0.02],
          [stick.x + stick.w, stick.y + stick.d - 0.15, stick.z + 0.22],
          [stick.x + stick.w, stick.y + 0.15, stick.z + 0.22],
        );

        return (
          <g key={stickIndex}>
            <IsoBox geometry={stick} tone={isActive ? 'accent' : 'cream'} />
            <polygon points={pinStrip.points} fill="#D4A62A" stroke="#1F1A17" strokeWidth={0.9} />
            {CHIP_OFFSETS.map((offset, chipIndex) => {
              const chip = buildIsoQuad(
                [stick.x + stick.w, stick.y + offset, stick.z + 0.45],
                [stick.x + stick.w, stick.y + offset + 0.45, stick.z + 0.45],
                [stick.x + stick.w, stick.y + offset + 0.45, stick.z + 1.05],
                [stick.x + stick.w, stick.y + offset, stick.z + 1.05],
              );
              return (
                <polygon
                  key={chipIndex}
                  points={chip.points}
                  fill={isActive ? '#FAF8F3' : '#1F1A17'}
                  opacity={isActive ? 0.85 : 0.72}
                />
              );
            })}
          </g>
        );
      })}
    </g>
  );
}

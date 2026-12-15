'use client';

import { useMemo, useState } from 'react';
import { SLOT_DEFINITIONS } from '@/constants/slots';
import { buildIsoBoxFaces, type IsoBoxSpec } from '@/lib/isometric';
import type { HardwareCategory } from '@/types/hardware';

const PREVIEW_BOXES: Record<HardwareCategory, IsoBoxSpec> = {
  motherboard: { x: 0, y: 0, z: 0, w: 8, d: 6.4, h: 0.35, color: '#0F6E56' },
  cpu: { x: 2.3, y: 1.5, z: 0.35, w: 1.8, d: 1.8, h: 0.35, color: '#D97706' },
  ram: { x: 5.2, y: 0.9, z: 0.35, w: 0.55, d: 4.0, h: 1.15, color: '#14B8A6' },
  storage: { x: 0.7, y: 0.9, z: 0.35, w: 1.4, d: 0.55, h: 0.16, color: '#7C3AED' },
  gpu: { x: 0.8, y: 4.3, z: 0.45, w: 5.8, d: 1.4, h: 0.85, color: '#C2410C' },
  psu: { x: 8.6, y: 1.8, z: 0, w: 2.5, d: 2.6, h: 1.9, color: '#4A525D' },
};

export function HeroPreview() {
  const [selected, setSelected] = useState<HardwareCategory>('cpu');
  const activeSlot = useMemo(
    () => SLOT_DEFINITIONS.find((slot) => slot.category === selected) ?? SLOT_DEFINITIONS[0],
    [selected],
  );

  return (
    <div id="preview-board" className="nb-card overflow-hidden">
      <div className="flex items-center justify-between border-b-2 border-[#181B20] bg-[#181B20] px-4 py-2 text-[#F4F3EE]">
        <span className="font-mono text-xs font-semibold tracking-wider uppercase">
          Preview 2.5D · Mode Tamu
        </span>
        <span className="font-mono text-xs text-[#D6D3C9]">6 Slot Aktif</span>
      </div>

      <div className="bg-[#F4F3EE] p-4">
        <svg
          viewBox="0 0 540 315"
          className="w-full"
          role="img"
          aria-label="Pratinjau rakit PC 2.5D"
        >
          {SLOT_DEFINITIONS.map((slot) => {
            const faces = buildIsoBoxFaces(PREVIEW_BOXES[slot.category]);
            const isSelected = slot.category === selected;
            const stroke = isSelected ? '#181B20' : '#27272A';
            const strokeWidth = isSelected ? 2.4 : 1.4;

            return (
              <g
                key={slot.category}
                onClick={() => {
                  setSelected(slot.category);
                }}
                className="cursor-pointer transition-opacity hover:opacity-90"
              >
                <polygon
                  points={faces.left}
                  fill={faces.leftFill}
                  stroke={stroke}
                  strokeWidth={strokeWidth}
                />
                <polygon
                  points={faces.right}
                  fill={faces.rightFill}
                  stroke={stroke}
                  strokeWidth={strokeWidth}
                />
                <polygon
                  points={faces.top}
                  fill={faces.topFill}
                  stroke={stroke}
                  strokeWidth={strokeWidth}
                />
              </g>
            );
          })}
        </svg>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {SLOT_DEFINITIONS.map((slot) => {
            const isSelected = slot.category === selected;
            return (
              <button
                key={slot.category}
                type="button"
                onClick={() => {
                  setSelected(slot.category);
                }}
                className={`border-2 border-[#181B20] px-2.5 py-1 font-mono text-xs font-bold uppercase transition-colors ${
                  isSelected
                    ? 'bg-[#181B20] text-[#F4F3EE]'
                    : 'bg-[#FFFFFF] text-[#181B20] hover:bg-[#E7E5DF]'
                }`}
              >
                {slot.stepOrder}. {slot.category}
              </button>
            );
          })}
        </div>

        {activeSlot && (
          <div className="mt-3 border-2 border-[#181B20] bg-[#FFFFFF] p-3">
            <p className="font-mono text-xs font-bold text-[#0F6E56] uppercase">
              Slot {activeSlot.stepOrder}: {activeSlot.label}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#4A525D]">{activeSlot.instruction}</p>
          </div>
        )}
      </div>
    </div>
  );
}

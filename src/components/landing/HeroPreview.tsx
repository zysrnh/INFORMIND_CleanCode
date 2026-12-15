'use client';

import { useMemo, useState } from 'react';
import { SLOT_DEFINITIONS } from '@/constants/slots';
import { buildIsoBoxFaces, type IsoBoxSpec } from '@/lib/isometric';
import type { HardwareCategory } from '@/types/hardware';

const PREVIEW_BOXES: Record<HardwareCategory, IsoBoxSpec> = {
  motherboard: { x: 0, y: 0, z: 0, w: 8, d: 6.4, h: 0.4, color: '#EFECE4' },
  cpu: { x: 2.3, y: 1.5, z: 0.4, w: 1.8, d: 1.8, h: 0.35, color: '#D95D24' },
  ram: { x: 5.2, y: 0.9, z: 0.4, w: 0.55, d: 4.0, h: 1.15, color: '#3D6B58' },
  storage: { x: 0.7, y: 0.9, z: 0.4, w: 1.5, d: 0.55, h: 0.18, color: '#231B15' },
  gpu: { x: 0.8, y: 4.3, z: 0.48, w: 5.8, d: 1.4, h: 0.85, color: '#D95D24' },
  psu: { x: 8.6, y: 1.8, z: 0, w: 2.5, d: 2.6, h: 1.9, color: '#DDD5C5' },
};

export function HeroPreview() {
  const [selected, setSelected] = useState<HardwareCategory>('cpu');
  const activeSlot = useMemo(
    () => SLOT_DEFINITIONS.find((slot) => slot.category === selected) ?? SLOT_DEFINITIONS[0],
    [selected],
  );

  return (
    <div id="preview-board" className="nb-card overflow-hidden">
      <div className="flex items-center justify-between border-b-2 border-[#231B15] bg-[#231B15] px-4 py-2 text-[#FAF8F3]">
        <span className="font-mono text-xs font-semibold tracking-wider uppercase">
          Preview 2.5D · Mode Tamu
        </span>
        <span className="font-mono text-xs text-[#D95D24]">6 Slot Interaktif</span>
      </div>

      <div className="bg-[#FAF8F3] p-4">
        <svg
          viewBox="0 0 540 295"
          className="w-full"
          role="img"
          aria-label="Pratinjau rakit PC 2.5D"
        >
          {/* Garis jalur isometrik terinspirasi gaya diagram sistem */}
          <line x1="20" y1="10" x2="520" y2="260" stroke="#DDD5C5" strokeWidth="1.5" />
          <line x1="70" y1="10" x2="520" y2="235" stroke="#DDD5C5" strokeWidth="1.5" />
          <line
            x1="45"
            y1="10"
            x2="520"
            y2="247"
            stroke="#D95D24"
            strokeWidth="1.5"
            strokeDasharray="5 5"
          />

          {SLOT_DEFINITIONS.map((slot) => {
            const faces = buildIsoBoxFaces(PREVIEW_BOXES[slot.category]);
            const isSelected = slot.category === selected;
            const stroke = isSelected ? '#231B15' : '#4A4036';
            const strokeWidth = isSelected ? 2.4 : 1.5;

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

        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {SLOT_DEFINITIONS.map((slot) => {
            const isSelected = slot.category === selected;
            return (
              <button
                key={slot.category}
                type="button"
                onClick={() => {
                  setSelected(slot.category);
                }}
                className={`cursor-pointer border-2 border-[#231B15] px-2.5 py-1 font-mono text-[11px] font-bold uppercase transition-colors ${
                  isSelected
                    ? 'bg-[#231B15] text-[#FAF8F3]'
                    : 'bg-[#FFFFFF] text-[#231B15] hover:bg-[#EFECE4]'
                }`}
              >
                {slot.stepOrder}. {slot.category}
              </button>
            );
          })}
        </div>

        {activeSlot && (
          <div className="mt-2.5 border-2 border-[#231B15] bg-[#FFFFFF] px-3 py-2.5">
            <p className="font-mono text-xs font-bold text-[#D95D24] uppercase">
              Slot {activeSlot.stepOrder}: {activeSlot.label}
            </p>
            <p className="mt-0.5 text-xs leading-relaxed text-[#5C534A]">
              {activeSlot.instruction}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

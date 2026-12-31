'use client';
import { useLayoutEffect, useRef, useState } from 'react';
import { HardwareModel } from '@/components/iso/HardwareModel';
import { CaseModel } from '@/components/iso/parts/CaseModel';
import type { MountId } from '@/types/iso';
type Part = Exclude<MountId, 'cables'>;
const PARTS: Part[] = [
  'rearfan',
  'topfans',
  'motherboard',
  'cpu',
  'ssd',
  'cooler',
  'ram',
  'gpu',
  'psu',
  'hdd',
  'fans',
];
export function ManualArtwork({
  part,
  focus,
  label,
}: {
  part?: Part;
  focus?: Part;
  label: string;
}) {
  const group = useRef<SVGGElement>(null);
  const [viewBox, setViewBox] = useState('180 -30 800 650');
  useLayoutEffect(() => {
    const box = group.current?.getBBox();
    if (!box || !box.width || !box.height) return;
    const pad = Math.max(box.width, box.height) * 0.12;
    setViewBox(
      `${String(box.x - pad)} ${String(box.y - pad)} ${String(box.width + pad * 2)} ${String(box.height + pad * 2)}`,
    );
  }, [part]);
  return (
    <svg viewBox={viewBox} role="img" aria-label={label} className="manual-artwork">
      <g ref={group}>
        {part ? (
          <HardwareModel id={part} />
        ) : (
          <>
            <g opacity={focus ? 0.35 : 1}>
              <CaseModel />
            </g>
            {PARTS.map((id) => (
              <g
                key={id}
                style={{
                  opacity: focus && focus !== id ? 0.28 : 1,
                  transition: 'opacity 250ms ease',
                }}
              >
                <HardwareModel id={id} isHighlighted={focus === id} />
              </g>
            ))}
          </>
        )}
      </g>
    </svg>
  );
}

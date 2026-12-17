import { Fan } from './Fan';
import { IsoPart } from './IsoPart';
import { useProjection } from './ProjectionContext';
import { THEME_COLORS } from '@/constants/theme';

import { useAssembly } from '@/components/hero/AssemblyProvider';
import { getStep } from '@/constants/assembly';
import type { MountId } from '@/types/iso';
import type { ReactNode } from 'react';

function Supply({ id, children }: { id: MountId; children: ReactNode }) {
  const { act, installed } = useAssembly();
  const label = (installed.includes(id) ? 'Lepas ' : 'Pasang ') + getStep(id).model;
  return (
    <g
      role="button"
      aria-label={label}
      tabIndex={0}
      className="nb-focus cursor-pointer hover:brightness-125"
      onClick={() => {
        act(id);
      }}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          act(id);
        }
      }}
    >
      <title>{label}</title>
      {children}
    </g>
  );
}

const SPARES = [0.78, 3.06];

function PasteTube() {
  const { project } = useProjection();
  const { x, y } = project(-1.38, 3.35, 0.55);
  return (
    <g transform={'translate(' + [x, y].join(' ') + ') rotate(-30)'}>
      <path d="M-47 0H-38 M32 0H46 M46 -5V5 M32 -9V9" stroke="#23354E" strokeWidth="4" />
      <path d="M-40 -3L-30 -7V7L-40 3Z" fill="#7792B6" stroke="#192538" />
      <rect
        x="-30"
        y="-7"
        width="61"
        height="14"
        rx="2"
        fill="#263E67"
        stroke="#12223A"
        strokeWidth="1.4"
      />
      <text x="-22" y="3.4" fontWeight="bold" fontSize="10" fill="white">
        MX-4
      </text>
      <rect x="10" y="-5" width="15" height="10" rx="2" fill={THEME_COLORS.mint} />
    </g>
  );
}

// Loose accessories sit on the yellow work mat in Beranda.
export function IsoDecor() {
  return (
    <g>
      {SPARES.map((y, i) => (
        <Supply id={i === 0 ? 'fans' : 'topfans'} key={y}>
          <IsoPart
            position={{ x: -3.99, y, z: 0.36 }}
            size={{ w: 1.96, d: 1.96, h: 0.35 }}
            tone="slate"
            strokeWidth={1.5}
            top={
              <>
                <Fan x={98} y={98} radius={90} rgb={i === 0} />
                <path d="M12 12h1 M183 12h1 M12 184h1 M183 184h1" stroke="white" strokeWidth="8" />
              </>
            }
          />
        </Supply>
      ))}
      <Supply id="paste">
        <PasteTube />
      </Supply>
    </g>
  );
}

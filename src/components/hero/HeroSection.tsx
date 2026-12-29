'use client';

import { HardwareModel } from '@/components/iso/HardwareModel';
import { ProjectionProvider } from '@/components/iso/ProjectionContext';
import { CaseModel, RearWall } from '@/components/iso/parts/CaseModel';
import { BoardHeatsinks } from '@/components/iso/parts/MotherboardModel';
import { getStep } from '@/constants/assembly';
import { DEFAULT_PROJECTION } from '@/engine/iso';
import { RigPowerContext } from '@/hooks/useRigPower';
import type { MountId } from '@/types/iso';

// Keep every component aligned to its real mounting location, gently lifted along Z.
const EXPLODED_PARTS = [
  { id: 'topfans', lift: 1.1 },
  { id: 'motherboard', lift: 0.5 },
  { id: 'cpu', lift: 1.4 },
  { id: 'cooler', lift: 2.45 },
  { id: 'ram', lift: 1.6 },
  { id: 'gpu', lift: 1.7 },
  { id: 'ssd', lift: 1.15 },
  { id: 'psu', lift: 0.85 },
  { id: 'hdd', lift: 0.7 },
  { id: 'fans', lift: 0.55 },
] satisfies readonly { id: Exclude<MountId, 'cables'>; lift: number }[];

function ExplodedHardware() {
  const { project } = DEFAULT_PROJECTION;
  const origin = project(0, 0, 0);
  return (
    <svg viewBox="210 10 750 550" className="exploded-hero-art" aria-hidden="true">
      <ProjectionProvider value={DEFAULT_PROJECTION}>
        <RigPowerContext.Provider value={false}>
          <ellipse cx="580" cy="445" rx="260" ry="86" fill="#091c54" opacity="0.17" />
          <CaseModel />
          <RearWall fitted />
          {EXPLODED_PARTS.map(({ id, lift }) => {
            const lifted = project(0, 0, lift);
            const center = getStep(id).slotCenter;
            const socket = project(center.x, center.y, center.z);
            const end = project(center.x, center.y, center.z + lift);
            return (
              <g key={id}>
                <path
                  d={`M${String(socket.x)} ${String(socket.y)}L${String(end.x)} ${String(end.y)}`}
                  stroke="#b9d6ff"
                  strokeWidth="1.2"
                  strokeDasharray="3 5"
                  opacity="0.6"
                />
                <g transform={`translate(0 ${String(lifted.y - origin.y)})`}>
                  <HardwareModel id={id} />
                  {id === 'motherboard' && <BoardHeatsinks foreground />}
                </g>
              </g>
            );
          })}
        </RigPowerContext.Provider>
      </ProjectionProvider>
    </svg>
  );
}

export function HeroSection() {
  return (
    <section id="beranda" className="exploded-hero" aria-labelledby="hero-title">
      <div className="hero-heading">
        <p className="section-eyebrow">SIMULATOR RAKIT PC · EDURIG</p>
        <h1 id="hero-title">
          Rakit PC.
          <br />
          <span>Tanpa Takut Salah.</span>
        </h1>
      </div>
      <div className="exploded-hero-stage">
        <ExplodedHardware />
      </div>
      <div className="hero-caption">
        <p>
          Kenali komponennya. Pahami susunannya.
          <br />
          Mulai perjalanan merakit PC dari sini.
        </p>
        <span aria-hidden="true">SCROLL UNTUK JELAJAHI ↓</span>
      </div>
    </section>
  );
}

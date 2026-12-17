import { motion, useReducedMotion } from 'framer-motion';
import type { KeyboardEvent } from 'react';
import { useProjection } from '@/components/iso/ProjectionContext';
import { CoolerModel } from '@/components/iso/parts/CoolerModel';
import { CpuModel } from '@/components/iso/parts/CpuModel';
import { GpuModel } from '@/components/iso/parts/GpuModel';
import { BoardHeatsinks, MotherboardModel } from '@/components/iso/parts/MotherboardModel';
import { PsuModel } from '@/components/iso/parts/PsuModel';
import { RamModel } from '@/components/iso/parts/RamModel';
import { SsdModel } from '@/components/iso/parts/SsdModel';
import { HERO_STEPS } from '@/constants/heroSteps';
import { HERO_MOTION } from '@/constants/theme';
import type { HeroPartId } from '@/types/iso';

export interface HeroHardwareProps {
  activePartId: HeroPartId | null;
  hoveredPart: HeroPartId | null;
  onHoverPart: (id: HeroPartId | null) => void;
  onClickPart: (id: HeroPartId) => void;
  isDragging: boolean;
  glowId: string;
}

// The PSU is beside the board, the GPU runs along its front and RAM is to the right of the socket.
function orderParts(frontX: number, frontY: number) {
  const parts: HeroPartId[] = ['cpu', 'cooler'];
  if (frontX + frontY >= 0) parts.unshift('ssd');
  else parts.push('ssd');
  if (frontX >= 0) parts.push('ram');
  else parts.unshift('ram');
  if (frontY >= 0) parts.push('gpu');
  else parts.unshift('gpu');
  parts.unshift('motherboard');
  if (frontX >= 0) parts.push('psu');
  else parts.unshift('psu');
  return parts;
}

const PART_MODELS = {
  motherboard: MotherboardModel,
  ssd: SsdModel,
  cpu: CpuModel,
  cooler: CoolerModel,
  ram: RamModel,
  gpu: GpuModel,
  psu: PsuModel,
};

export function HeroHardware({
  activePartId,
  hoveredPart,
  onHoverPart,
  onClickPart,
  isDragging,
  glowId,
}: HeroHardwareProps) {
  const prefersReducedMotion = useReducedMotion();
  const { frontX, frontY } = useProjection();
  const order = orderParts(frontX, frontY);
  const handlePartKeyDown = (event: KeyboardEvent<SVGGElement>, partId: HeroPartId): void => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    onClickPart(partId);
  };

  return (
    <>
      {order.map((partId, idx) => {
        const step = HERO_STEPS.find((s) => s.partId === partId);
        if (!step) return null;

        const Model = PART_MODELS[partId];
        const isActive = partId === activePartId;
        const isHovered = !isDragging && partId === hoveredPart;
        const isHighlighted = isActive || isHovered;
        const isCoolerYielding = partId === 'cooler' && activePartId === 'cpu';
        const liftTarget = isCoolerYielding
          ? HERO_MOTION.explodedLiftPx * 2.2
          : isActive && partId !== 'motherboard'
            ? HERO_MOTION.explodedLiftPx
            : isHovered
              ? HERO_MOTION.hoverLiftPx
              : 0;
        const idleY =
          prefersReducedMotion ||
          isDragging ||
          isActive ||
          isHovered ||
          isCoolerYielding ||
          partId === 'motherboard'
            ? liftTarget
            : [0, -step.floatAmp, 0];

        return (
          <motion.g
            key={partId}
            tabIndex={0}
            role="button"
            aria-label={`Pilih ${step.label}`}
            aria-pressed={isActive}
            className={`nb-focus pointer-events-auto ${isDragging ? 'cursor-grabbing' : 'cursor-pointer'}`}
            filter={isActive && partId !== 'motherboard' ? `url(#${glowId})` : undefined}
            initial={prefersReducedMotion ? false : { opacity: 0, y: -32 }}
            animate={{ opacity: isCoolerYielding ? 0.22 : 1, y: idleY }}
            transition={
              Array.isArray(idleY)
                ? {
                    opacity: { duration: 0.3, delay: idx * HERO_MOTION.entranceStaggerSec },
                    y: { duration: step.floatDuration, repeat: Infinity, ease: 'easeInOut' },
                  }
                : { ...HERO_MOTION.snapSpring, delay: 0 }
            }
            onMouseDown={(event) => {
              event.preventDefault();
            }}
            onMouseEnter={() => {
              if (!isDragging) onHoverPart(partId);
            }}
            onMouseLeave={() => {
              onHoverPart(null);
            }}
            onClick={() => {
              onClickPart(partId);
            }}
            onKeyDown={(event) => {
              handlePartKeyDown(event, partId);
            }}
          >
            <Model isHighlighted={isHighlighted} />
          </motion.g>
        );
      })}
      <BoardHeatsinks foreground />
    </>
  );
}

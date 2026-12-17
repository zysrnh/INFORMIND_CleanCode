'use client';

import { motion } from 'framer-motion';
import { useEffect, useMemo, useState, type RefObject } from 'react';
import { HeroScene } from '@/components/hero/HeroScene';
import { HERO_STEPS } from '@/constants/heroSteps';
import { ORBIT } from '@/constants/orbit';
import { HERO_MOTION } from '@/constants/theme';
import { PLATFORM_CENTER } from '@/engine/iso';
import { useOrbit } from '@/hooks/useOrbit';
import { OrbitControls } from './OrbitControls';
import { WorkflowPanels } from './WorkflowPanels';
import type { HeroPartId } from '@/types/iso';

const SVG_W = 885;
const SVG_H = 495;
const ASM_W_RATIO = 650 / SVG_W;
const ASM_CENTER_DX_RATIO = 468 / SVG_W - 0.5;
const ASM_CENTER_DY_RATIO = 262.5 / SVG_H - 0.5;
const ASM_ASPECT = 650 / 455;
const HERO_INNER_MAX_W = 1180;
const HERO_INNER_PAD_X = 80;
const HERO_COL7_SHIFT_X = 40;
const VIEWBOX_CENTER_X = 105 + SVG_W / 2;
const VIEWBOX_CENTER_Y = 55 + SVG_H / 2;

export const CHOREOGRAPHY_DURATION_SEC = 0.52;

interface StageSize {
  width: number;
  height: number;
}

interface StageGeometry {
  baseSvgW: number;
  baseSvgH: number;
  berandaX: number;
  berandaY: number;
  berandaScale: number;
  alurX: number;
  alurY: number;
}

interface DesktopHeroWorkflowStageProps {
  mode: 'beranda' | 'alur';
  animateTransition: boolean;
  containerRef: RefObject<HTMLElement | null>;
  selectedPart: HeroPartId | null;
  hoveredPart: HeroPartId | null;
  onSelectPart: (partId: HeroPartId) => void;
  onHoverPart: (partId: HeroPartId | null) => void;
  prefersReducedMotion: boolean;
}

function computeStageGeometry({ width, height }: StageSize): StageGeometry {
  const innerW = Math.min(width, HERO_INNER_MAX_W) - HERO_INNER_PAD_X;
  const col7W = (7 / 12) * innerW + HERO_COL7_SHIFT_X;
  const maxBerandaH = Math.max(360, Math.min(640, height * 0.78));
  const asmWBeranda = Math.min(col7W, maxBerandaH * ASM_ASPECT);

  // Fit the actual rotating base. The illustration's original viewBox includes the two spec cards.
  const scale = Math.min(ORBIT.maxScale, width / ORBIT.fitWidth, height / ORBIT.fitHeight);
  const baseSvgW = SVG_W * scale;
  const baseSvgH = SVG_H * scale;
  const berandaScale = asmWBeranda / (baseSvgW * ASM_W_RATIO);
  const alurX = (VIEWBOX_CENTER_X - PLATFORM_CENTER.x) * scale;
  const alurY = (VIEWBOX_CENTER_Y - PLATFORM_CENTER.y + ORBIT.centerOffsetY) * scale;

  const berandaCenterX = width / 2 + (5 / 24) * innerW - HERO_COL7_SHIFT_X / 2;
  const berandaX = berandaCenterX - width / 2 - ASM_CENTER_DX_RATIO * baseSvgW * berandaScale;
  const berandaY = -ASM_CENTER_DY_RATIO * baseSvgH * berandaScale;

  return { baseSvgW, baseSvgH, berandaX, berandaY, berandaScale, alurX, alurY };
}

export function DesktopHeroWorkflowStage({
  mode,
  animateTransition,
  containerRef,
  selectedPart,
  hoveredPart,
  onSelectPart,
  onHoverPart,
  prefersReducedMotion,
}: DesktopHeroWorkflowStageProps) {
  const [stageSize, setStageSize] = useState<StageSize>({ width: 1200, height: 700 });
  const [hasMeasured, setHasMeasured] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return undefined;

    const updateSize = (): void => {
      setStageSize({ width: el.clientWidth, height: el.clientHeight });
      setHasMeasured(true);
    };
    updateSize();

    const observer = new ResizeObserver(updateSize);
    observer.observe(el);
    return () => {
      observer.disconnect();
    };
  }, [containerRef]);

  const geo = useMemo(() => computeStageGeometry(stageSize), [stageSize]);
  const activeStep = selectedPart
    ? HERO_STEPS.find((step) => step.partId === selectedPart)
    : undefined;

  const isAlur = mode === 'alur';
  const orbit = useOrbit(isAlur);
  const target = isAlur
    ? { x: geo.alurX, y: geo.alurY, scale: 1 }
    : { x: geo.berandaX, y: geo.berandaY, scale: geo.berandaScale };
  const duration =
    prefersReducedMotion || !animateTransition || !hasMeasured ? 0 : CHOREOGRAPHY_DURATION_SEC;

  return (
    <motion.div
      aria-hidden={false}
      exit={{ opacity: 0.25, transition: { duration: CHOREOGRAPHY_DURATION_SEC } }}
      className="pointer-events-none absolute inset-0 z-[15] overflow-hidden"
    >
      <motion.div
        initial={false}
        animate={target}
        transition={{
          duration,
          ease: HERO_MOTION.smoothEase,
        }}
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          width: geo.baseSvgW,
          height: geo.baseSvgH,
          marginLeft: -geo.baseSvgW / 2,
          marginTop: -geo.baseSvgH / 2,
          opacity: hasMeasured ? 1 : 0,
        }}
        {...orbit.handlers}
        className={
          isAlur
            ? 'pointer-events-auto touch-pan-y cursor-grab active:cursor-grabbing'
            : 'pointer-events-none'
        }
      >
        <HeroScene
          activeStep={activeStep}
          hoveredPart={hoveredPart}
          onHoverPart={onHoverPart}
          onClickPart={onSelectPart}
          isOrbitView={isAlur}
          angle={orbit.angle}
          isDragging={orbit.isDragging}
          className="h-full w-full"
        />
      </motion.div>
      {isAlur && (
        <>
          <WorkflowPanels />
          <OrbitControls angle={orbit.angle} onTurn={orbit.turn} />
        </>
      )}
    </motion.div>
  );
}

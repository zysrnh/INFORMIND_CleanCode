'use client';

import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';
import { useEffect, useMemo, useState, type RefObject } from 'react';
import { HeroScene } from '@/components/hero/HeroScene';
import { ORBIT } from '@/constants/orbit';
import { HERO_MOTION } from '@/constants/theme';
import { PLATFORM_CENTER } from '@/engine/iso';
import { usePreview } from '@/hooks/usePreview';
import { useOrbit } from '@/hooks/useOrbit';
import { OrbitControls } from './OrbitControls';
import { WorkflowPanels } from './WorkflowPanels';

const SVG_W = 885;
const SVG_H = 495;
const ASM_W_RATIO = 650 / SVG_W;
const ASM_CENTER_DX_RATIO = (PLATFORM_CENTER.x - 105) / SVG_W - 0.5;
const ASM_CENTER_DY_RATIO = (PLATFORM_CENTER.y - ORBIT.centerOffsetY - 55) / SVG_H - 0.5;
const ASM_ASPECT = 650 / ORBIT.fitHeight;
const HERO_INNER_MAX_W = 1180;
const HERO_INNER_PAD_X = 80;
const HERO_COL7_SHIFT_X = 40;
const VIEWBOX_CENTER_X = 105 + SVG_W / 2;
const VIEWBOX_CENTER_Y = 55 + SVG_H / 2;

const RIG_ORIGIN = { x: 0.5 + ASM_CENTER_DX_RATIO, y: 0.5 + ASM_CENTER_DY_RATIO };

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
  previewX: number;
  previewScale: number;
  heightRatio: number;
}

interface DesktopHeroWorkflowStageProps {
  mode: 'beranda' | 'alur';
  animateTransition: boolean;
  toolsHost: HTMLDivElement | null;
  containerRef: RefObject<HTMLElement | null>;
  prefersReducedMotion: boolean;
}

function computeStageGeometry({ width, height }: StageSize): StageGeometry {
  const innerW = Math.min(width, HERO_INNER_MAX_W) - HERO_INNER_PAD_X;
  const col7W = (7 / 12) * innerW + HERO_COL7_SHIFT_X;
  const maxBerandaH = Math.min(640, height * 0.91);
  const asmWBeranda = Math.min(col7W, maxBerandaH * ASM_ASPECT);

  // Reserve the side panels and keep the full rotating chassis in view.
  const scale = Math.min(
    ORBIT.maxScale,
    (width - 2 * Math.min(222, width * 0.19)) / ORBIT.fitWidth,
    height / ORBIT.fitHeight,
  );
  const baseSvgW = SVG_W * scale;
  const baseSvgH = SVG_H * scale;
  const berandaScale = asmWBeranda / (baseSvgW * ASM_W_RATIO);
  const alurX = (VIEWBOX_CENTER_X - PLATFORM_CENTER.x) * scale;
  const alurY = (VIEWBOX_CENTER_Y - PLATFORM_CENTER.y + ORBIT.centerOffsetY) * scale;

  const berandaCenterX = width / 2 + (5 / 24) * innerW - HERO_COL7_SHIFT_X / 2;
  const berandaX = berandaCenterX - width / 2 - ASM_CENTER_DX_RATIO * baseSvgW * berandaScale;
  const berandaY = -ASM_CENTER_DY_RATIO * baseSvgH * berandaScale;

  // In preview, only the explanation on the left needs a gutter.
  const gutter = Math.min(248, width * 0.19) + 48;
  const previewWidth = Math.min(width - gutter - 24, ORBIT.fitWidth * scale * ORBIT.previewScale);
  const previewScale = previewWidth / (ORBIT.fitWidth * scale);
  const shift = Math.max(0, gutter - (width - previewWidth) / 2);
  const previewX = alurX * previewScale + shift;
  const heightRatio = Math.max(1, (previewScale * scale * ORBIT.fitHeight) / height);
  return {
    baseSvgW,
    baseSvgH,
    berandaX,
    berandaY,
    berandaScale,
    alurX,
    alurY,
    previewX,
    previewScale,
    heightRatio,
  };
}

export function DesktopHeroWorkflowStage({
  mode,
  animateTransition,
  containerRef,
  toolsHost,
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
  const isAlur = mode === 'alur';
  const { preview } = usePreview();
  const orbit = useOrbit(isAlur, true, RIG_ORIGIN);
  const { attach } = orbit.zoom;
  const target = preview
    ? { x: geo.previewX, y: geo.alurY * geo.previewScale, scale: geo.previewScale }
    : isAlur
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
      <div
        className={isAlur ? 'rig-window absolute inset-0' : 'absolute inset-0'}
        data-preview={preview}
      >
        <motion.div
          ref={attach}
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
              ? 'pointer-events-auto touch-none cursor-grab active:cursor-grabbing'
              : 'pointer-events-none'
          }
        >
          <motion.div className="h-full w-full" style={orbit.zoom.style}>
            <HeroScene
              previewScale={preview ? geo.heightRatio : 1}
              isOrbitView={isAlur}
              angle={orbit.angle}
              elevation={orbit.elevation}
              isRotating={orbit.isRotating}
              className="h-full w-full"
            />
          </motion.div>
        </motion.div>
      </div>
      {isAlur && <WorkflowPanels />}
      {isAlur &&
        toolsHost &&
        createPortal(
          <OrbitControls
            zoom={orbit.zoom}
            angle={orbit.angle}
            onTurn={orbit.turn}
            onTilt={orbit.tilt}
            isTop={orbit.isTop}
            onTop={orbit.topView}
          />,
          toolsHost,
        )}
    </motion.div>
  );
}

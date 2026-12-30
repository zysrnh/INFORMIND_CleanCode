'use client';

import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';
import { useEffect, useMemo, useState, type RefObject } from 'react';
import { HeroScene } from '@/components/hero/HeroScene';
import { ORBIT } from '@/constants/orbit';
import { HERO_MOTION } from '@/constants/theme';
import { EXPLODED_BOUNDS, PLATFORM_CENTER, computeExplodedFit } from '@/engine/iso';
import { usePreview } from '@/hooks/usePreview';
import { useOrbit } from '@/hooks/useOrbit';
import { OrbitControls } from './OrbitControls';
import { WorkflowPanels } from './WorkflowPanels';

const SVG_W = 885;
const SVG_H = 495;
const ASM_CENTER_DX_RATIO = (PLATFORM_CENTER.x - 105) / SVG_W - 0.5;
const ASM_CENTER_DY_RATIO = (PLATFORM_CENTER.y - ORBIT.centerOffsetY - 55) / SVG_H - 0.5;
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
  // Reserve the side panels and keep the full rotating chassis in view.
  const scale = Math.min(
    ORBIT.maxScale,
    (width - 2 * Math.min(222, width * 0.19)) / ORBIT.fitWidth,
    height / ORBIT.fitHeight,
  );
  const baseSvgW = SVG_W * scale;
  const baseSvgH = SVG_H * scale;
  const alurX = (VIEWBOX_CENTER_X - PLATFORM_CENTER.x) * scale;
  const alurY = (VIEWBOX_CENTER_Y - PLATFORM_CENTER.y + ORBIT.centerOffsetY) * scale;

  const explodedFit = computeExplodedFit(width, height);
  const berandaScale = explodedFit.scale / scale;
  const berandaX =
    (VIEWBOX_CENTER_X - EXPLODED_BOUNDS.centerX) * explodedFit.scale + explodedFit.centerOffsetX;
  const berandaY =
    (VIEWBOX_CENTER_Y - EXPLODED_BOUNDS.centerY) * explodedFit.scale + explodedFit.centerOffsetY;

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
      exit={{
        opacity: 0,
        scale: 0.96,
        transition: { duration: 0.28, ease: HERO_MOTION.smoothEase },
      }}
      className="pointer-events-none absolute inset-0 z-[15] overflow-hidden"
    >
      <div
        className={isAlur ? 'rig-window absolute inset-0' : 'absolute inset-0'}
        data-preview={preview}
      >
        <motion.div
          className="absolute inset-0"
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.93, x: -28 }}
          animate={
            hasMeasured ? { opacity: 1, scale: 1, x: 0 } : { opacity: 0, scale: 0.93, x: -28 }
          }
          transition={{
            duration: prefersReducedMotion ? 0 : 0.46,
            ease: HERO_MOTION.smoothEase,
          }}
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
            }}
            {...orbit.handlers}
            className={
              isAlur
                ? 'pointer-events-auto touch-none cursor-grab active:cursor-grabbing'
                : 'pointer-events-auto'
            }
          >
            <motion.div className="h-full w-full" style={orbit.zoom.style}>
              <HeroScene
                previewScale={preview ? geo.heightRatio : 1}
                isOrbitView={isAlur}
                isExploded={!isAlur && hasMeasured}
                angle={orbit.angle}
                elevation={orbit.elevation}
                isRotating={orbit.isRotating}
                className="h-full w-full"
              />
            </motion.div>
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

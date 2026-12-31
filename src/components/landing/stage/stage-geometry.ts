import { ORBIT } from '@/constants/orbit';
import { EXPLODED_BOUNDS, PLATFORM_CENTER, computeExplodedFit } from '@/engine/iso';

const SVG_W = 885;
const SVG_H = 495;
const ASM_CENTER_DX_RATIO = (PLATFORM_CENTER.x - 105) / SVG_W - 0.5;
const ASM_CENTER_DY_RATIO = (PLATFORM_CENTER.y - ORBIT.centerOffsetY - 55) / SVG_H - 0.5;
const VIEWBOX_CENTER_X = 105 + SVG_W / 2;
const VIEWBOX_CENTER_Y = 55 + SVG_H / 2;

export const DEFAULT_NAVBAR_TOP_PX = 84;
export const RIG_ORIGIN = { x: 0.5 + ASM_CENTER_DX_RATIO, y: 0.5 + ASM_CENTER_DY_RATIO };

export interface BoxSize {
  width: number;
  height: number;
}

export interface SlotMetrics {
  cx: number;
  cy: number;
  width: number;
  height: number;
}

export interface StageGeometry {
  scale: number;
  baseSvgW: number;
  baseSvgH: number;
  berandaX: number;
  berandaY: number;
  berandaScale: number;
  alurX: number;
  alurY: number;
  previewX: number;
  previewY: number;
  previewScale: number;
  exploreExplodedX: number;
  exploreExplodedY: number;
  exploreExplodedScale: number;
  aboutX: number;
  aboutY: number;
  aboutScale: number;
  aboutExplodedX: number;
  aboutExplodedY: number;
  aboutExplodedScale: number;
  heightRatio: number;
}

export function computeStageGeometry(
  stageSize: BoxSize,
  mainTopPx: number,
  slotMetrics: SlotMetrics | null,
  aboutSlotMetrics: SlotMetrics | null,
): StageGeometry {
  const { width, height } = stageSize;
  const mainHeight = Math.max(240, height - mainTopPx);
  const mainOffsetY = mainTopPx / 2;

  const scale = Math.min(
    ORBIT.maxScale,
    (width - 2 * Math.min(222, width * 0.19)) / ORBIT.fitWidth,
    mainHeight / ORBIT.fitHeight,
  );
  const baseSvgW = SVG_W * scale;
  const baseSvgH = SVG_H * scale;
  const alurX = (VIEWBOX_CENTER_X - PLATFORM_CENTER.x) * scale;
  const alurBaseY = (VIEWBOX_CENTER_Y - PLATFORM_CENTER.y + ORBIT.centerOffsetY) * scale;
  const alurY = alurBaseY + mainOffsetY;

  const fallbackFit = computeExplodedFit(width, height);
  const fallbackScale = Math.min(fallbackFit.scale, (width * 0.46) / EXPLODED_BOUNDS.width);
  const heroSvgScale = slotMetrics
    ? Math.min(
        slotMetrics.width / EXPLODED_BOUNDS.width,
        slotMetrics.height / EXPLODED_BOUNDS.height,
      )
    : fallbackScale;
  const slotCx = slotMetrics ? slotMetrics.cx : width / 2;
  const slotCy = slotMetrics ? slotMetrics.cy : height / 2;
  const berandaScale = heroSvgScale / scale;
  const berandaX = slotCx - width / 2 + (VIEWBOX_CENTER_X - EXPLODED_BOUNDS.centerX) * heroSvgScale;
  const berandaY =
    slotCy - height / 2 + (VIEWBOX_CENTER_Y - EXPLODED_BOUNDS.centerY) * heroSvgScale;

  // Center the rig cleanly in exploration preview when side panels are hidden.
  const previewWidth = Math.min(width - 48, ORBIT.fitWidth * scale * ORBIT.previewScale);
  const previewScale = previewWidth / (ORBIT.fitWidth * scale);
  const previewX = alurX * previewScale;
  const previewY = alurBaseY * previewScale + mainOffsetY;
  const heightRatio = Math.max(1, (previewScale * scale * ORBIT.fitHeight) / mainHeight);

  // Fit the 4-level exploded view comfortably on the left, leaving room for right info text.
  const rightInfoGutter = Math.min(310, width * 0.24);
  const exploreFitScale = Math.min(
    (width - rightInfoGutter - 48) / EXPLODED_BOUNDS.width,
    (mainHeight - 40) / EXPLODED_BOUNDS.height,
  );
  const exploreExplodedScale = exploreFitScale / scale;
  const exploreExplodedX =
    -rightInfoGutter / 2 + (VIEWBOX_CENTER_X - EXPLODED_BOUNDS.centerX) * exploreFitScale;
  const exploreExplodedY =
    (VIEWBOX_CENTER_Y - EXPLODED_BOUNDS.centerY) * exploreFitScale + mainOffsetY;

  // Fit the assembled or exploded rig cleanly inside the right-hand .about-rig showcase slot.
  const aboutSvgScale = aboutSlotMetrics
    ? Math.min(
        (aboutSlotMetrics.width * 0.9) / ORBIT.fitWidth,
        (aboutSlotMetrics.height * 0.9) / ORBIT.fitHeight,
      )
    : scale * 0.64;
  const aboutScale = aboutSvgScale / scale;
  const aboutCx = aboutSlotMetrics ? aboutSlotMetrics.cx : width * 0.67;
  const aboutCy = aboutSlotMetrics ? aboutSlotMetrics.cy : height * 0.36;
  const aboutX = aboutCx - width / 2 + (VIEWBOX_CENTER_X - PLATFORM_CENTER.x) * aboutSvgScale;
  const aboutY =
    aboutCy -
    height / 2 +
    (VIEWBOX_CENTER_Y - PLATFORM_CENTER.y + ORBIT.centerOffsetY) * aboutSvgScale;

  const aboutExplodedSvgScale = aboutSlotMetrics
    ? Math.min(
        (aboutSlotMetrics.width * 1.06) / EXPLODED_BOUNDS.width,
        (aboutSlotMetrics.height * 1.06) / EXPLODED_BOUNDS.height,
      )
    : scale * 0.58;
  const aboutExplodedScale = aboutExplodedSvgScale / scale;
  const aboutExplodedX =
    aboutCx - width / 2 + (VIEWBOX_CENTER_X - EXPLODED_BOUNDS.centerX) * aboutExplodedSvgScale;
  const aboutExplodedY =
    aboutCy - height / 2 + (VIEWBOX_CENTER_Y - EXPLODED_BOUNDS.centerY) * aboutExplodedSvgScale;

  return {
    scale,
    baseSvgW,
    baseSvgH,
    berandaX,
    berandaY,
    berandaScale,
    alurX,
    alurY,
    previewX,
    previewY,
    previewScale,
    exploreExplodedX,
    exploreExplodedY,
    exploreExplodedScale,
    aboutX,
    aboutY,
    aboutScale,
    aboutExplodedX,
    aboutExplodedY,
    aboutExplodedScale,
    heightRatio,
  };
}

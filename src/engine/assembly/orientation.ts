const FULL_TURN_DEG = 360;

export function isOriented(rotationDeg: number, stepDeg: number): boolean {
  if (stepDeg === 0) return true;
  return rotationDeg % FULL_TURN_DEG === 0;
}

/** Random source is injected so the engine stays deterministic and testable. */
export function pickInitialRotation(stepDeg: number, random01: number): number {
  if (stepDeg === 0) return 0;
  const wrongPositions = FULL_TURN_DEG / stepDeg - 1;
  const offset = Math.min(Math.floor(random01 * wrongPositions), wrongPositions - 1);
  return stepDeg * (1 + offset);
}

'use client';

import { HeroScene } from '@/components/hero/HeroScene';
import { ORBIT_VIEWBOX } from '@/engine/iso';
import { useOrbit } from '@/hooks/useOrbit';
import { useStepCycle } from '@/hooks/useStepCycle';
import { OrbitControls } from './OrbitControls';

function MobileWorkflow() {
  const { activeStep, hoveredPart, selectPart, setHoveredPart } = useStepCycle();
  const orbit = useOrbit(true);
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col items-center gap-4 px-3">
      <div {...orbit.handlers} className="w-full touch-pan-y cursor-grab active:cursor-grabbing">
        <HeroScene
          activeStep={activeStep}
          hoveredPart={hoveredPart}
          onHoverPart={setHoveredPart}
          onClickPart={selectPart}
          angle={orbit.angle}
          isDragging={orbit.isDragging}
          isOrbitView
          viewBox={ORBIT_VIEWBOX}
          className="w-full"
        />
      </div>
      <OrbitControls angle={orbit.angle} onTurn={orbit.turn} />
    </div>
  );
}

export function WorkflowSection({ hideScene = false }: { hideScene?: boolean }) {
  return (
    <section
      id="alur"
      aria-label="Cara Kerja"
      className="landing-section bg-soft-dots relative overflow-hidden bg-surface py-10 sm:py-14 lg:py-0"
    >
      {!hideScene && <MobileWorkflow />}
    </section>
  );
}

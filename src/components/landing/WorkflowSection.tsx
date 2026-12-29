'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { useLayoutEffect, useRef } from 'react';
import { HeroCopy } from '@/components/hero/HeroCopy';
import { HeroScene } from '@/components/hero/HeroScene';
import { HeroWordmark } from '@/components/hero/HeroWordmark';
import type { SectionId } from '@/constants/landing';
import { HERO_MOTION } from '@/constants/theme';
import { EXPLODED_VIEWBOX, ORBIT_VIEWBOX } from '@/engine/iso';
import { usePreview } from '@/hooks/usePreview';
import { useOrbit } from '@/hooks/useOrbit';
import { OrbitControls } from './OrbitControls';
import { WorkflowPanels } from './WorkflowPanels';

interface MobileStageProps {
  mode: 'beranda' | 'alur';
  onNavigate: (next: SectionId) => void;
  showCopy?: boolean;
}

export function MobileHeroWorkflowStage({ mode, onNavigate, showCopy = false }: MobileStageProps) {
  const { expanded } = usePreview();
  const isHero = mode === 'beranda';
  const orbit = useOrbit(true, !isHero);
  const { attach } = orbit.zoom;
  const reduced = useReducedMotion();
  const stageRef = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    if (stageRef.current) stageRef.current.scrollTop = 0;
  }, [mode]);

  return (
    <motion.section
      ref={stageRef}
      layoutScroll
      data-preview={!isHero && !expanded}
      data-exploded={isHero && !showCopy}
      id={mode}
      aria-label={isHero ? 'Beranda' : 'Cara Kerja'}
      className={
        'landing-section mobile-stage ' +
        (isHero ? 'mobile-intro bg-hero-blue-grid' : 'mobile-assembly bg-soft-dots')
      }
    >
      {isHero && showCopy && <HeroCopy onNavigate={onNavigate} />}
      <div className="mobile-rig-stage relative">
        {isHero && <HeroWordmark orientation="vertical" />}
        <motion.div
          layout={!reduced}
          layoutDependency={mode + String(expanded)}
          transition={{ layout: { duration: 0.45, ease: HERO_MOTION.smoothEase } }}
          ref={attach}
          {...orbit.handlers}
          className={
            'mobile-rig-view relative z-10 cursor-grab active:cursor-grabbing ' +
            (isHero ? 'py-8' : '')
          }
        >
          <motion.div className="h-full w-full" style={orbit.zoom.style}>
            <HeroScene
              angle={orbit.angle}
              elevation={orbit.elevation}
              isRotating={orbit.isRotating}
              isOrbitView={!isHero}
              isExploded={isHero}
              viewBox={isHero ? EXPLODED_VIEWBOX : ORBIT_VIEWBOX}
            />
          </motion.div>
        </motion.div>
        {!isHero && (
          <OrbitControls
            zoom={orbit.zoom}
            angle={orbit.angle}
            onTurn={orbit.turn}
            onTilt={orbit.tilt}
            isTop={orbit.isTop}
            onTop={orbit.topView}
          />
        )}
      </div>
      {!isHero && <WorkflowPanels />}
    </motion.section>
  );
}

export function WorkflowSection() {
  return (
    <section
      id="alur"
      aria-label="Cara Kerja"
      className="landing-section bg-soft-dots relative overflow-hidden bg-surface"
    />
  );
}

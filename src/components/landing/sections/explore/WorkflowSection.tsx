'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useLayoutEffect, useRef } from 'react';
import { HeroBackdrop } from '@/components/hero/HeroBackdrop';
import { HeroCopy } from '@/components/hero/HeroCopy';
import { HeroScene } from '@/components/hero/HeroScene';
import { HeroWordmark } from '@/components/hero/HeroWordmark';
import { Button } from '@/components/ui/Button';
import { EXPLODED_OFFSETS, type ExplodedPartId } from '@/constants/assembly';
import { HERO_COPY, type SectionId } from '@/constants/landing';
import { HERO_MOTION } from '@/constants/theme';
import { EXPLODED_VIEWBOX, ORBIT_VIEWBOX } from '@/engine/iso';
import { usePreview } from '@/hooks/usePreview';
import { useOrbit } from '@/hooks/useOrbit';
import { ExplodePartCard } from '@/components/landing/stage/ExplodePartCard';

interface MobileStageProps {
  mode: 'beranda' | 'alur';
  isExploreExploded?: boolean;
  onNavigate: (next: SectionId) => void;
  showCopy?: boolean;
}

export function MobileHeroWorkflowStage({
  mode,
  isExploreExploded = false,
  onNavigate,
  showCopy = false,
}: MobileStageProps) {
  const { expanded, selection, inspect } = usePreview();
  const isHero = mode === 'beranda';
  const showExploded = isHero || isExploreExploded;
  const focusedPart: ExplodedPartId | null =
    !isHero && isExploreExploded && selection.hovered && selection.hovered in EXPLODED_OFFSETS
      ? (selection.hovered as ExplodedPartId)
      : null;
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
      aria-label={isHero ? 'Beranda' : 'Eksplorasi'}
      className={
        'landing-section mobile-stage relative ' +
        (isHero ? 'mobile-intro bg-surface' : 'mobile-assembly bg-soft-dots')
      }
    >
      {isHero && <HeroBackdrop />}
      {isHero && showCopy && <HeroCopy onNavigate={onNavigate} />}
      <div className="mobile-rig-stage relative z-10">
        {isHero && <HeroWordmark orientation="vertical" />}
        <motion.div
          layout={!reduced}
          layoutDependency={mode + String(expanded)}
          transition={{ layout: { duration: 0.45, ease: HERO_MOTION.smoothEase } }}
          ref={attach}
          {...orbit.handlers}
          className={
            'mobile-rig-view relative z-10 cursor-grab active:cursor-grabbing ' +
            (isHero ? 'py-4' : '')
          }
        >
          <motion.div className="h-full w-full" style={orbit.zoom.style}>
            <HeroScene
              angle={orbit.angle}
              elevation={orbit.elevation}
              isRotating={orbit.isRotating}
              isOrbitView={!isHero}
              isExploded={showExploded}
              focusedParts={focusedPart ? [focusedPart] : undefined}
              viewBox={showExploded ? EXPLODED_VIEWBOX : ORBIT_VIEWBOX}
            />
          </motion.div>
        </motion.div>
        {isHero && !showCopy && (
          <div className="relative z-20 mt-2 flex flex-col items-center gap-2 px-3 text-center">
            <p className="max-w-[420px] text-xs leading-snug font-medium text-ink sm:text-sm">
              {HERO_COPY.subtitle}
            </p>
            <Button variant="lilac" href="/simulator" className="px-4 py-1.5 text-xs sm:text-sm">
              {HERO_COPY.primaryCta}
            </Button>
          </div>
        )}
      </div>
      <AnimatePresence>
        {!isHero && isExploreExploded && (
          <ExplodePartCard
            partId={focusedPart}
            isPinned={selection.pinned}
            prefersReducedMotion={Boolean(reduced)}
            onClose={() => {
              inspect(null);
            }}
          />
        )}
      </AnimatePresence>
    </motion.section>
  );
}

export function WorkflowSection() {
  return (
    <section
      id="alur"
      aria-label="Eksplorasi"
      className="landing-section bg-soft-dots relative overflow-hidden bg-surface"
    />
  );
}

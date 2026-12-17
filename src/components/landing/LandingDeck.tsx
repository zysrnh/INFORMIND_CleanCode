'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useCallback, useRef, useState, type ReactNode } from 'react';
import { HeroSection } from '@/components/hero/HeroSection';
import { DeckBottomRail } from '@/components/layout/DeckBottomRail';
import { Navbar } from '@/components/layout/Navbar';
import { NAV_ITEMS, type SectionId } from '@/constants/landing';
import { HERO_MOTION } from '@/constants/theme';
import { useDeckNavigation } from '@/hooks/useDeckNavigation';
import type { HeroPartId } from '@/types/iso';
import { AboutSection } from './AboutSection';
import { ContactSection } from './ContactSection';
import { DeckBackdrop } from './DeckBackdrop';
import { DeckWipeOverlay, WIPE_DURATION_SEC } from './DeckWipeOverlay';
import { DesktopHeroWorkflowStage } from './DesktopHeroWorkflowStage';
import { HelperSection } from './HelperSection';
import { WorkflowSection } from './WorkflowSection';

const REDUCED_MOTION_DURATION = 0.14;
const FADE_TRANSITION_DURATION = 0.26;

interface RenderDesktopSectionParams {
  id: SectionId;
  onNavigate: (next: SectionId) => void;
  selectedPart: HeroPartId | null;
  onSelectPart: (partId: HeroPartId) => void;
}

function renderDesktopSection({
  id,
  onNavigate,
  selectedPart,
  onSelectPart,
}: RenderDesktopSectionParams): ReactNode {
  switch (id) {
    case 'beranda':
      return (
        <HeroSection
          onNavigate={onNavigate}
          selectedPart={selectedPart}
          onSelectPart={onSelectPart}
          hideScene
        />
      );
    case 'about':
      return <AboutSection />;
    case 'alur':
      return <WorkflowSection hideScene />;
    case 'helper':
      return <HelperSection />;
    case 'kontak':
      return <ContactSection onNavigate={onNavigate} />;
  }
}

function renderMobileSection(id: SectionId, onNavigate: (next: SectionId) => void): ReactNode {
  if (id === 'beranda') return <HeroSection onNavigate={onNavigate} />;
  if (id === 'alur') return <WorkflowSection />;
  return renderDesktopSection({
    id,
    onNavigate,
    selectedPart: null,
    onSelectPart: () => undefined,
  });
}

export function LandingDeck() {
  const { slide, activeId, isDesktop, handleNavigate } = useDeckNavigation();
  const [selectedPart, setSelectedPart] = useState<HeroPartId | null>(null);
  const [hoveredPart, setHoveredPart] = useState<HeroPartId | null>(null);
  const mainRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const handleSelectPart = useCallback((partId: HeroPartId) => {
    setSelectedPart((prev) => (prev === partId ? null : partId));
  }, []);

  const isHeroOrWorkflow = activeId === 'beranda' || activeId === 'alur';
  const isHeroWorkflowTransition =
    isDesktop &&
    ((slide.previousId === 'beranda' && activeId === 'alur') ||
      (slide.previousId === 'alur' && activeId === 'beranda'));

  return (
    <div className="relative min-h-screen bg-bg text-ink lg:flex lg:h-dvh lg:items-center lg:justify-center lg:overflow-hidden lg:px-10 lg:py-7">
      <DeckBackdrop />
      <div className="relative z-10 w-full lg:h-full lg:max-w-[1320px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden translate-x-3 translate-y-3 rounded-[22px] border-2 border-ink bg-pop-yellow lg:block"
        />
        <div className="relative flex min-h-screen w-full flex-col bg-bg lg:h-full lg:min-h-0 lg:overflow-hidden lg:rounded-[22px] lg:border-2 lg:border-ink lg:bg-surface lg:shadow-[7px_7px_0_var(--ink)]">
          <Navbar activeId={activeId} onNavigate={handleNavigate} />

          {isDesktop ? (
            <main ref={mainRef} className="relative flex-1 overflow-hidden">
              <AnimatePresence initial={false} mode="sync">
                <motion.div
                  key={activeId}
                  initial={
                    prefersReducedMotion || isHeroWorkflowTransition
                      ? { opacity: 0, zIndex: isHeroWorkflowTransition ? 0 : 20 }
                      : {
                          clipPath:
                            slide.direction === 1 ? 'inset(0% 100% 0% 0%)' : 'inset(0% 0% 0% 100%)',
                          zIndex: 20,
                        }
                  }
                  animate={
                    prefersReducedMotion || isHeroWorkflowTransition
                      ? { opacity: 1, zIndex: isHeroWorkflowTransition ? 0 : 20 }
                      : { clipPath: 'inset(0% 0% 0% 0%)', zIndex: isHeroOrWorkflow ? 10 : 20 }
                  }
                  exit={
                    prefersReducedMotion || isHeroWorkflowTransition
                      ? { opacity: 0, zIndex: 0 }
                      : { opacity: 0.25, zIndex: 0 }
                  }
                  transition={{
                    duration: prefersReducedMotion
                      ? REDUCED_MOTION_DURATION
                      : isHeroWorkflowTransition
                        ? FADE_TRANSITION_DURATION
                        : WIPE_DURATION_SEC,
                    ease: HERO_MOTION.smoothEase,
                  }}
                  className="absolute inset-0 h-full w-full"
                >
                  {renderDesktopSection({
                    id: activeId,
                    onNavigate: handleNavigate,
                    selectedPart,
                    onSelectPart: handleSelectPart,
                  })}
                </motion.div>
              </AnimatePresence>

              <AnimatePresence initial={false}>
                {isHeroOrWorkflow && (
                  <DesktopHeroWorkflowStage
                    key="shared-hero-workflow"
                    mode={activeId}
                    animateTransition={isHeroWorkflowTransition}
                    containerRef={mainRef}
                    selectedPart={selectedPart}
                    hoveredPart={hoveredPart}
                    onSelectPart={handleSelectPart}
                    onHoverPart={setHoveredPart}
                    prefersReducedMotion={Boolean(prefersReducedMotion)}
                  />
                )}
              </AnimatePresence>
            </main>
          ) : (
            <main>
              {NAV_ITEMS.map((item) => (
                <div key={item.id}>{renderMobileSection(item.id, handleNavigate)}</div>
              ))}
            </main>
          )}

          {isDesktop &&
            !prefersReducedMotion &&
            slide.transitionId > 0 &&
            !isHeroWorkflowTransition && (
              <DeckWipeOverlay
                slideKey={`wipe-${String(slide.transitionId)}`}
                direction={slide.direction}
              />
            )}

          <DeckBottomRail activeId={activeId} onNavigate={handleNavigate} />
        </div>
      </div>
    </div>
  );
}

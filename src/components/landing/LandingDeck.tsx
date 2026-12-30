'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useRef, useState, type ReactNode } from 'react';
import { HeroSection } from '@/components/hero/HeroSection';
import { DeckBottomRail } from '@/components/layout/DeckBottomRail';
import { Navbar } from '@/components/layout/Navbar';
import type { SectionId } from '@/constants/landing';
import { HERO_MOTION } from '@/constants/theme';
import { useDeckNavigation } from '@/hooks/useDeckNavigation';
import { AssemblyProvider } from '@/components/hero/AssemblyProvider';
import { AboutSection } from './AboutSection';
import { ContactSection } from './ContactSection';
import { DeckBackdrop } from './DeckBackdrop';
import { DeckWipeOverlay, WIPE_DURATION_SEC } from './DeckWipeOverlay';
import { DesktopHeroWorkflowStage } from './DesktopHeroWorkflowStage';
import { HelperSection } from './HelperSection';
import { MobileHeroWorkflowStage, WorkflowSection } from './WorkflowSection';

const REDUCED_MOTION_DURATION = 0.14;
const FADE_TRANSITION_DURATION = 0.26;
const HERO_TRANSITION_DURATION = 0.42;

interface RenderSectionParams {
  id: SectionId;
  onNavigate: (next: SectionId) => void;
}

function renderSection({ id, onNavigate }: RenderSectionParams): ReactNode {
  switch (id) {
    case 'beranda':
      return <HeroSection />;
    case 'about':
      return <AboutSection />;
    case 'alur':
      return <WorkflowSection />;
    case 'helper':
      return <HelperSection />;
    case 'kontak':
      return <ContactSection onNavigate={onNavigate} />;
  }
}

export function LandingDeck() {
  const { slide, activeId, isDesktop, handleNavigate } = useDeckNavigation();
  const mainRef = useRef<HTMLElement>(null);
  const [toolsHost, setToolsHost] = useState<HTMLDivElement | null>(null);
  const prefersReducedMotion = Boolean(useReducedMotion());

  const isHero = activeId === 'beranda';
  const isAlur = activeId === 'alur';
  const isFromOrToHero = isHero || slide.previousId === 'beranda';
  const isHeroWorkflowTransition =
    isDesktop &&
    ((slide.previousId === 'beranda' && activeId === 'alur') ||
      (slide.previousId === 'alur' && activeId === 'beranda'));
  const viewTransition = {
    duration: prefersReducedMotion ? REDUCED_MOTION_DURATION : HERO_TRANSITION_DURATION,
    ease: HERO_MOTION.smoothEase,
  };

  return (
    <AssemblyProvider inWorkflow={isAlur}>
      <div className="deck-shell relative flex h-dvh items-center justify-center overflow-hidden bg-bg text-ink lg:pt-10 lg:pb-6">
        <DeckBackdrop showOnMobile />
        <div className="deck-frame relative z-10 h-full w-full lg:max-w-[1480px]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 translate-x-[5px] translate-y-[5px] rounded-[18px] border-2 border-border bg-surface-alt lg:translate-x-3 lg:translate-y-3 lg:rounded-[22px]"
          />
          <div className="relative flex h-full min-h-0 w-full flex-col overflow-hidden rounded-[18px] border-2 border-border bg-surface shadow-[var(--shadow-lg)] lg:rounded-[22px]">
            <AnimatePresence initial={false} mode="sync">
              {isHero ? (
                <motion.div
                  key="beranda-view"
                  initial={
                    prefersReducedMotion
                      ? { opacity: 0, zIndex: 20 }
                      : { opacity: 0, scale: 0.98, zIndex: 20 }
                  }
                  animate={{ opacity: 1, scale: 1, x: 0, zIndex: 20 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0, zIndex: 10 }
                      : { opacity: 0, scale: 0.96, x: -24 * slide.direction, zIndex: 10 }
                  }
                  transition={viewTransition}
                  className="absolute inset-0 h-full w-full bg-surface"
                >
                  <HeroSection />
                </motion.div>
              ) : (
                <motion.div
                  key="deck-view"
                  initial={
                    prefersReducedMotion
                      ? { opacity: 0, zIndex: 20 }
                      : { opacity: 0, x: 24 * slide.direction, zIndex: 20 }
                  }
                  animate={{ opacity: 1, scale: 1, x: 0, zIndex: 20 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0, zIndex: 10 }
                      : { opacity: 0, scale: 0.97, zIndex: 10 }
                  }
                  transition={viewTransition}
                  className="absolute inset-0 flex h-full min-h-0 w-full flex-col bg-surface"
                >
                  <div className="shrink-0 pt-4 lg:pt-5">
                    <Navbar activeId={activeId} onNavigate={handleNavigate}>
                      {isDesktop && isAlur && (
                        <div className="absolute left-1/2 -translate-x-1/2" ref={setToolsHost} />
                      )}
                    </Navbar>
                  </div>

                  {isDesktop ? (
                    <main ref={mainRef} className="relative flex-1 overflow-hidden">
                      <AnimatePresence initial={false} mode="sync">
                        <motion.div
                          key={activeId}
                          initial={
                            prefersReducedMotion || isHeroWorkflowTransition
                              ? { opacity: 0, zIndex: isAlur ? 10 : 20 }
                              : {
                                  clipPath:
                                    slide.direction === 1
                                      ? 'inset(0% 100% 0% 0%)'
                                      : 'inset(0% 0% 0% 100%)',
                                  zIndex: 20,
                                }
                          }
                          animate={
                            prefersReducedMotion || isHeroWorkflowTransition
                              ? { opacity: 1, zIndex: isAlur ? 10 : 20 }
                              : { clipPath: 'inset(0% 0% 0% 0%)', zIndex: isAlur ? 10 : 20 }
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
                          {renderSection({
                            id: activeId,
                            onNavigate: handleNavigate,
                          })}
                        </motion.div>
                      </AnimatePresence>

                      <AnimatePresence initial={false}>
                        {isAlur && (
                          <DesktopHeroWorkflowStage
                            key="shared-hero-workflow"
                            mode="alur"
                            animateTransition={false}
                            containerRef={mainRef}
                            toolsHost={toolsHost}
                            prefersReducedMotion={prefersReducedMotion}
                          />
                        )}
                      </AnimatePresence>
                    </main>
                  ) : (
                    <main
                      className="mobile-deck relative min-h-0 flex-1 overflow-hidden"
                      data-lenis-prevent=""
                    >
                      {isAlur ? (
                        <MobileHeroWorkflowStage mode="alur" onNavigate={handleNavigate} />
                      ) : (
                        <motion.div
                          key={activeId}
                          className="h-full"
                          initial={
                            prefersReducedMotion ? false : { opacity: 0, x: slide.direction * 24 }
                          }
                          animate={{ opacity: 1, x: 0 }}
                          transition={{
                            duration: FADE_TRANSITION_DURATION,
                            ease: HERO_MOTION.smoothEase,
                          }}
                        >
                          {renderSection({ id: activeId, onNavigate: handleNavigate })}
                        </motion.div>
                      )}
                    </main>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

            {isDesktop && !prefersReducedMotion && slide.transitionId > 0 && !isFromOrToHero && (
              <DeckWipeOverlay
                slideKey={`wipe-${String(slide.transitionId)}`}
                direction={slide.direction}
              />
            )}
          </div>

          <DeckBottomRail activeId={activeId} onNavigate={handleNavigate} />
        </div>
      </div>
    </AssemblyProvider>
  );
}

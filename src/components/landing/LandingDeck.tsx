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

interface RenderSectionParams {
  id: SectionId;
  onNavigate: (next: SectionId) => void;
}

function renderSection({ id, onNavigate }: RenderSectionParams): ReactNode {
  switch (id) {
    case 'beranda':
      return <HeroSection onNavigate={onNavigate} />;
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
  const prefersReducedMotion = useReducedMotion();

  const isHeroOrWorkflow = activeId === 'beranda' || activeId === 'alur';
  const isHeroWorkflowTransition =
    isDesktop &&
    ((slide.previousId === 'beranda' && activeId === 'alur') ||
      (slide.previousId === 'alur' && activeId === 'beranda'));

  return (
    <AssemblyProvider inWorkflow={activeId === 'alur'}>
      <div className="deck-shell relative flex h-dvh items-center justify-center overflow-hidden bg-bg text-ink lg:pt-7 lg:pb-10">
        <DeckBackdrop showOnMobile />
        <div className="deck-frame relative z-10 h-full w-full lg:max-w-[1320px]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 translate-x-[5px] translate-y-[5px] rounded-[18px] border-2 border-ink bg-pop-lilac lg:translate-x-3 lg:translate-y-3 lg:rounded-[22px]"
          />
          <div className="relative flex h-full min-h-0 w-full flex-col overflow-hidden rounded-[18px] border-2 border-ink bg-surface shadow-[3px_3px_0_var(--ink)] lg:rounded-[22px] lg:shadow-[7px_7px_0_var(--ink)]">
            <Navbar activeId={activeId} onNavigate={handleNavigate}>
              {isDesktop && activeId === 'alur' && (
                <div className="absolute left-1/2 -translate-x-1/2" ref={setToolsHost} />
              )}
            </Navbar>

            {isDesktop ? (
              <main
                ref={mainRef}
                className={
                  activeId === 'beranda'
                    ? 'relative flex-1 overflow-hidden'
                    : 'relative flex-1 overflow-hidden pb-7'
                }
              >
                <AnimatePresence initial={false} mode="sync">
                  <motion.div
                    key={activeId}
                    initial={
                      prefersReducedMotion || isHeroWorkflowTransition
                        ? {
                            opacity: 0,
                            zIndex: isHeroWorkflowTransition ? 0 : isHeroOrWorkflow ? 10 : 20,
                          }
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
                        ? {
                            opacity: 1,
                            zIndex: isHeroWorkflowTransition ? 0 : isHeroOrWorkflow ? 10 : 20,
                          }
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
                    {renderSection({
                      id: activeId,
                      onNavigate: handleNavigate,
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
                      toolsHost={toolsHost}
                      prefersReducedMotion={Boolean(prefersReducedMotion)}
                    />
                  )}
                </AnimatePresence>
              </main>
            ) : (
              <main
                className={
                  activeId === 'beranda'
                    ? 'mobile-deck relative min-h-0 flex-1 overflow-hidden'
                    : 'mobile-deck relative min-h-0 flex-1 overflow-hidden pb-7'
                }
                data-lenis-prevent=""
              >
                {isHeroOrWorkflow ? (
                  <MobileHeroWorkflowStage mode={activeId} onNavigate={handleNavigate} />
                ) : (
                  <motion.div
                    key={activeId}
                    className="h-full"
                    initial={prefersReducedMotion ? false : { opacity: 0, x: slide.direction * 24 }}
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

            {isDesktop &&
              !prefersReducedMotion &&
              slide.transitionId > 0 &&
              !isHeroWorkflowTransition && (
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

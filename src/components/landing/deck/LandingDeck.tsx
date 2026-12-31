'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useRef, useState, type ReactNode, type RefObject } from 'react';
import { AssemblyProvider } from '@/components/hero/AssemblyProvider';
import { HeroSection } from '@/components/hero/HeroSection';
import { DeckBottomRail } from '@/components/layout/DeckBottomRail';
import { Navbar } from '@/components/layout/Navbar';
import type { SectionId } from '@/constants/landing';
import { HERO_MOTION } from '@/constants/theme';
import { useDeckNavigation } from '@/hooks/useDeckNavigation';
import type { HeroStagePhase, RigStageMode } from '@/hooks/useHeroWorkflowTransition';
import { ABOUT_FEATURES, AboutSection } from '@/components/landing/sections/about/AboutSection';
import {
  MobileHeroWorkflowStage,
  WorkflowSection,
} from '@/components/landing/sections/explore/WorkflowSection';
import { HelperSection } from '@/components/landing/sections/help/HelperSection';
import { DesktopHeroWorkflowStage } from '@/components/landing/stage/DesktopHeroWorkflowStage';
import { DeckBackdrop } from './DeckBackdrop';
import { DeckWipeOverlay, WIPE_DURATION_SEC } from './DeckWipeOverlay';

const REDUCED_MOTION_DURATION = 0.14;
const FADE_TRANSITION_DURATION = 0.26;
const HERO_TRANSITION_DURATION = 0.42;

interface SectionRenderContext {
  aboutSlotRef?: RefObject<HTMLDivElement | null>;
  hideAboutInlineRig?: boolean;
  aboutFeatureIdx?: number;
  onSelectAboutFeature?: (index: number) => void;
}

function renderSection(id: SectionId, ctx?: SectionRenderContext): ReactNode {
  switch (id) {
    case 'beranda':
      return null;
    case 'about':
      return (
        <AboutSection
          rigSlotRef={ctx?.aboutSlotRef}
          hideInlineRig={ctx?.hideAboutInlineRig}
          selectedIndex={ctx?.aboutFeatureIdx}
          onSelectIndex={ctx?.onSelectAboutFeature}
        />
      );
    case 'alur':
      return <WorkflowSection />;
    case 'helper':
      return <HelperSection />;
  }
}

function ExplodeToggleButton({ active, onToggle }: { active: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onToggle}
      className={
        'nb-focus inline-flex min-h-9 cursor-pointer items-center gap-2 rounded-md border-2 border-border px-3 text-xs font-bold shadow-[var(--shadow-sm)] transition-colors duration-200 lg:min-h-10 lg:px-4 lg:text-sm ' +
        (active ? 'bg-accent text-on-accent' : 'bg-surface text-text hover:bg-surface-alt')
      }
    >
      <svg
        aria-hidden="true"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 2 2 7l10 5 10-5-10-5Z" />
        <path d="m2 12 10 5 10-5" />
        <path d="m2 17 10 5 10-5" />
      </svg>
      {active ? 'Rakit' : 'Explode'}
    </button>
  );
}

export function LandingDeck() {
  const { slide, activeId, isDesktop, handleNavigate } = useDeckNavigation();
  const stageHostRef = useRef<HTMLDivElement>(null);
  const heroSlotRef = useRef<HTMLDivElement>(null);
  const aboutSlotRef = useRef<HTMLDivElement>(null);
  const mainRef = useRef<HTMLElement>(null);
  const [stagePhase, setStagePhase] = useState<HeroStagePhase>('beranda');
  const [explodedSlideId, setExplodedSlideId] = useState<number | null>(null);
  const [aboutFeatureIdx, setAboutFeatureIdx] = useState(0);
  const prefersReducedMotion = Boolean(useReducedMotion());

  const isHero = activeId === 'beranda';
  const isAlur = activeId === 'alur';
  const isAbout = activeId === 'about';
  const activeAboutFeature = ABOUT_FEATURES[aboutFeatureIdx] ?? ABOUT_FEATURES[0];
  const aboutExploded = activeAboutFeature.exploded;
  const aboutFocusParts = isAbout ? activeAboutFeature.parts : undefined;
  const exploreExploded = isAlur && explodedSlideId === slide.transitionId;
  const exploreToggle = isAlur ? (
    <ExplodeToggleButton
      active={exploreExploded}
      onToggle={() => {
        setExplodedSlideId((prev) => (prev === slide.transitionId ? null : slide.transitionId));
      }}
    />
  ) : undefined;
  const isStageSection = (id: SectionId | null): boolean =>
    id === 'beranda' || id === 'alur' || id === 'about';
  const isSharedStageActive = isStageSection(activeId);
  const stageMode: RigStageMode = isAlur ? 'alur' : isAbout ? 'about' : 'beranda';
  const isFromOrToHero = isHero || slide.previousId === 'beranda';
  const isSharedStageTransition =
    isDesktop && isStageSection(slide.previousId) && isStageSection(activeId);
  const isTargetPreClosing =
    isDesktop && (isAlur || isAbout) && (stagePhase === 'beranda' || stagePhase === 'rotating');
  const isStageSettling =
    isDesktop &&
    (isAlur || isAbout) &&
    (stagePhase === 'closing' ||
      stagePhase === 'alur' ||
      stagePhase === 'about' ||
      stagePhase === 'returning');

  const showHeroOverlay =
    isHero ||
    (isDesktop &&
      (isAlur || isAbout) &&
      slide.previousId === 'beranda' &&
      stagePhase !== 'alur' &&
      stagePhase !== 'about');
  const showDeckLayer = !isHero || (isDesktop && stagePhase === 'returning');
  const showWorkflowNavbar = !isHero && ((!isAlur && !isAbout) || isStageSettling);
  const navbarDelay =
    isDesktop &&
    isSharedStageTransition &&
    (stagePhase === 'closing' || (isAbout && stagePhase === 'returning')) &&
    !prefersReducedMotion
      ? stagePhase === 'closing'
        ? 0.28
        : 0.1
      : 0;

  return (
    <AssemblyProvider inWorkflow={isAlur}>
      <div className="deck-shell relative flex h-dvh items-center justify-center overflow-hidden bg-bg text-ink lg:pt-10 lg:pb-6">
        <DeckBackdrop showOnMobile />
        <div className="deck-frame relative z-10 h-full w-full lg:max-w-[1480px]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 translate-x-[5px] translate-y-[5px] rounded-[18px] border-2 border-border bg-surface-alt lg:translate-x-3 lg:translate-y-3 lg:rounded-[22px]"
          />
          <div
            ref={stageHostRef}
            className="relative flex h-full min-h-0 w-full flex-col overflow-hidden rounded-[18px] border-2 border-border bg-surface shadow-[var(--shadow-lg)] lg:rounded-[22px]"
          >
            {isDesktop ? (
              <>
                {/* Desktop deck view: Navbar + active non-Hero section (underlies receding Hero) */}
                {showDeckLayer && (
                  <div className="relative z-10 flex h-full min-h-0 w-full flex-col bg-surface">
                    <motion.div
                      initial={
                        prefersReducedMotion
                          ? false
                          : {
                              opacity: showWorkflowNavbar ? 1 : 0,
                              y: showWorkflowNavbar ? 0 : -10,
                            }
                      }
                      animate={{
                        opacity: showWorkflowNavbar ? 1 : 0,
                        y: showWorkflowNavbar ? 0 : -10,
                      }}
                      transition={{
                        duration: prefersReducedMotion ? 0 : showWorkflowNavbar ? 0.42 : 0.2,
                        delay: showWorkflowNavbar ? navbarDelay : 0,
                        ease: HERO_MOTION.smoothEase,
                      }}
                      className={
                        'relative z-20 shrink-0 pt-4 lg:pt-5 ' +
                        (showWorkflowNavbar ? 'pointer-events-auto' : 'pointer-events-none')
                      }
                    >
                      <Navbar
                        activeId={activeId}
                        onNavigate={handleNavigate}
                        rightAction={exploreToggle}
                      />
                    </motion.div>

                    <main ref={mainRef} className="relative flex-1 overflow-hidden">
                      <AnimatePresence initial={false} mode="sync">
                        <motion.div
                          key={activeId}
                          initial={
                            prefersReducedMotion || isSharedStageTransition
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
                            prefersReducedMotion || isSharedStageTransition
                              ? {
                                  opacity: isTargetPreClosing ? 0 : 1,
                                  zIndex: isAlur ? 10 : 20,
                                }
                              : { clipPath: 'inset(0% 0% 0% 0%)', zIndex: isAlur ? 10 : 20 }
                          }
                          exit={
                            prefersReducedMotion || isSharedStageTransition
                              ? { opacity: 0, zIndex: 0 }
                              : { opacity: 0.25, zIndex: 0 }
                          }
                          transition={{
                            duration: prefersReducedMotion
                              ? REDUCED_MOTION_DURATION
                              : isSharedStageTransition
                                ? FADE_TRANSITION_DURATION
                                : WIPE_DURATION_SEC,
                            delay:
                              (isAlur || isAbout) && stagePhase === 'closing' ? navbarDelay : 0,
                            ease: HERO_MOTION.smoothEase,
                          }}
                          className="absolute inset-0 h-full w-full"
                        >
                          {renderSection(activeId, {
                            aboutSlotRef,
                            hideAboutInlineRig: true,
                            aboutFeatureIdx,
                            onSelectAboutFeature: setAboutFeatureIdx,
                          })}
                        </motion.div>
                      </AnimatePresence>
                    </main>
                  </div>
                )}

                {/* Desktop Hero copy/backdrop overlay (stays visible during rotate, recedes on close) */}
                {showHeroOverlay && (
                  <motion.div
                    initial={
                      isHero &&
                      (slide.previousId === 'alur' || slide.previousId === 'about') &&
                      !prefersReducedMotion
                        ? { opacity: 0 }
                        : false
                    }
                    animate={{ opacity: 1 }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.34,
                      delay:
                        isHero &&
                        (slide.previousId === 'alur' || slide.previousId === 'about') &&
                        !prefersReducedMotion
                          ? 0.14
                          : 0,
                      ease: HERO_MOTION.smoothEase,
                    }}
                    className="pointer-events-none absolute inset-0 z-10 h-full w-full"
                  >
                    <HeroSection
                      heroSlotRef={heroSlotRef}
                      hideInlineScene
                      isReceding={isAlur || isAbout}
                    />
                  </motion.div>
                )}

                {/* Single persistent mounted desktop PC stage shared seamlessly across Beranda, Tentang & Eksplorasi */}
                <AnimatePresence>
                  {isSharedStageActive && (
                    <DesktopHeroWorkflowStage
                      key="shared-desktop-rig-stage"
                      mode={stageMode}
                      isExploreExploded={exploreExploded}
                      aboutExploded={aboutExploded}
                      aboutFocusParts={aboutFocusParts}
                      stageHostRef={stageHostRef}
                      heroSlotRef={heroSlotRef}
                      aboutSlotRef={aboutSlotRef}
                      mainRef={mainRef}
                      prefersReducedMotion={prefersReducedMotion}
                      onPhaseChange={setStagePhase}
                    />
                  )}
                </AnimatePresence>
              </>
            ) : (
              <AnimatePresence initial={false} mode="sync">
                {isHero ? (
                  <motion.div
                    key="mobile-beranda-view"
                    initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
                    transition={{
                      duration: prefersReducedMotion
                        ? REDUCED_MOTION_DURATION
                        : HERO_TRANSITION_DURATION,
                      ease: HERO_MOTION.smoothEase,
                    }}
                    className="absolute inset-0 h-full w-full bg-surface"
                  >
                    <HeroSection />
                  </motion.div>
                ) : (
                  <motion.div
                    key="mobile-deck-view"
                    initial={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, x: 24 * slide.direction }
                    }
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{
                      duration: prefersReducedMotion
                        ? REDUCED_MOTION_DURATION
                        : HERO_TRANSITION_DURATION,
                      ease: HERO_MOTION.smoothEase,
                    }}
                    className="absolute inset-0 flex h-full min-h-0 w-full flex-col bg-surface"
                  >
                    <div className="shrink-0 pt-4">
                      <Navbar
                        activeId={activeId}
                        onNavigate={handleNavigate}
                        rightAction={exploreToggle}
                      />
                    </div>
                    <main
                      className="mobile-deck relative min-h-0 flex-1 overflow-hidden"
                      data-lenis-prevent=""
                    >
                      {isAlur ? (
                        <MobileHeroWorkflowStage
                          mode="alur"
                          isExploreExploded={exploreExploded}
                          onNavigate={handleNavigate}
                        />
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
                          {renderSection(activeId)}
                        </motion.div>
                      )}
                    </main>
                  </motion.div>
                )}
              </AnimatePresence>
            )}

            {isDesktop &&
              !prefersReducedMotion &&
              slide.transitionId > 0 &&
              !isFromOrToHero &&
              !isSharedStageTransition && (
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

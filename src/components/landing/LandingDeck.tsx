'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';
import { HeroSection } from '@/components/hero/HeroSection';
import { DeckBottomRail } from '@/components/layout/DeckBottomRail';
import { Navbar } from '@/components/layout/Navbar';
import { NAV_ITEMS, type SectionId } from '@/constants/landing';
import { HERO_MOTION } from '@/constants/theme';
import { useDeckNavigation } from '@/hooks/useDeckNavigation';
import { AboutSection } from './AboutSection';
import { ContactSection } from './ContactSection';
import { DeckBackdrop } from './DeckBackdrop';
import { DeckWipeOverlay, WIPE_DURATION_SEC } from './DeckWipeOverlay';
import { HelperSection } from './HelperSection';
import { WorkflowSection } from './WorkflowSection';

const REDUCED_MOTION_DURATION = 0.14;

function renderSection(id: SectionId, onNavigate: (next: SectionId) => void): ReactNode {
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
  const { slide, activeId, isDesktop, handleNavigate, handleStepNext } = useDeckNavigation();
  const prefersReducedMotion = useReducedMotion();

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
            <main className="relative flex-1 overflow-hidden">
              <AnimatePresence initial={false} mode="sync">
                <motion.div
                  key={activeId}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : {
                          clipPath:
                            slide.direction === 1 ? 'inset(0% 100% 0% 0%)' : 'inset(0% 0% 0% 100%)',
                          zIndex: 10,
                        }
                  }
                  animate={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { clipPath: 'inset(0% 0% 0% 0%)', zIndex: 10 }
                  }
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0.25, zIndex: 0 }}
                  transition={{
                    duration: prefersReducedMotion ? REDUCED_MOTION_DURATION : WIPE_DURATION_SEC,
                    ease: HERO_MOTION.smoothEase,
                  }}
                  className="absolute inset-0 h-full w-full"
                >
                  {renderSection(activeId, handleNavigate)}
                </motion.div>
              </AnimatePresence>
            </main>
          ) : (
            <main>
              {NAV_ITEMS.map((item) => (
                <div key={item.id}>{renderSection(item.id, handleNavigate)}</div>
              ))}
            </main>
          )}

          {isDesktop && !prefersReducedMotion && slide.transitionId > 0 && (
            <DeckWipeOverlay
              slideKey={`wipe-${String(slide.transitionId)}`}
              direction={slide.direction}
            />
          )}

          <DeckBottomRail activeId={activeId} onNavigate={handleNavigate} onNext={handleStepNext} />
        </div>
      </div>
    </div>
  );
}

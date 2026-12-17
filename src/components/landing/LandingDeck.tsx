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
import { HelperSection } from './HelperSection';
import { WorkflowSection } from './WorkflowSection';

const SLIDE_OFFSET_PX = 28;
const SLIDE_DURATION = 0.36;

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
    <div className="min-h-screen bg-bg text-ink lg:flex lg:h-dvh lg:flex-col lg:overflow-hidden lg:p-4">
      <div className="relative flex min-h-screen flex-col bg-bg lg:h-full lg:min-h-0 lg:overflow-hidden lg:rounded-[26px] lg:border-2 lg:border-ink lg:bg-surface lg:shadow-[4px_4px_0_var(--ink)]">
        <Navbar activeId={activeId} onNavigate={handleNavigate} />

        {isDesktop ? (
          <main className="relative flex-1 overflow-hidden">
            <AnimatePresence initial={false} mode="wait">
              <motion.div
                key={activeId}
                initial={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, x: slide.direction * SLIDE_OFFSET_PX }
                }
                animate={{ opacity: 1, x: 0 }}
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, x: slide.direction * -SLIDE_OFFSET_PX }
                }
                transition={{
                  duration: prefersReducedMotion ? 0.14 : SLIDE_DURATION,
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

        <DeckBottomRail activeId={activeId} onNavigate={handleNavigate} onNext={handleStepNext} />
      </div>
    </div>
  );
}

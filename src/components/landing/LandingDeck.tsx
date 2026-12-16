'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useCallback, useEffect, useRef, useState, type ReactNode, type WheelEvent } from 'react';
import { HeroSection } from '@/components/hero/HeroSection';
import { DeckBottomRail } from '@/components/layout/DeckBottomRail';
import { Navbar } from '@/components/layout/Navbar';
import { NAV_ITEMS, type SectionId } from '@/constants/landing';
import { HERO_MOTION } from '@/constants/theme';
import { AboutSection } from './AboutSection';
import { ContactSection } from './ContactSection';
import { HelperSection } from './HelperSection';
import { WorkflowSection } from './WorkflowSection';

const DESKTOP_BREAKPOINT_PX = 1024;
const WHEEL_COOLDOWN_MS = 520;
const WHEEL_THRESHOLD = 20;
const SLIDE_OFFSET_PX = 28;
const SLIDE_DURATION = 0.36;

interface SlideState {
  index: number;
  direction: 1 | -1;
}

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
  const [slide, setSlide] = useState<SlideState>({ index: 0, direction: 1 });
  const [isDesktop, setIsDesktop] = useState(true);
  const lastWheelAt = useRef(0);
  const prefersReducedMotion = useReducedMotion();

  const totalSlides = NAV_ITEMS.length;
  const activeId: SectionId = NAV_ITEMS[slide.index]?.id ?? 'beranda';

  useEffect(() => {
    const syncViewport = (): void => {
      setIsDesktop(window.innerWidth >= DESKTOP_BREAKPOINT_PX);
    };
    syncViewport();
    window.addEventListener('resize', syncViewport);
    return () => {
      window.removeEventListener('resize', syncViewport);
    };
  }, []);

  const handleNavigate = useCallback((id: SectionId) => {
    const nextIndex = NAV_ITEMS.findIndex((item) => item.id === id);
    if (nextIndex !== -1) {
      setSlide((prev) => ({
        index: nextIndex,
        direction: nextIndex >= prev.index ? 1 : -1,
      }));
    }

    if (typeof window !== 'undefined' && window.innerWidth < DESKTOP_BREAKPOINT_PX) {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleStepNext = useCallback(() => {
    setSlide((prev) => ({
      index: (prev.index + 1) % totalSlides,
      direction: 1,
    }));
  }, [totalSlides]);

  const handleWheel = useCallback(
    (event: WheelEvent<HTMLDivElement>) => {
      if (!isDesktop) return;

      const now = Date.now();
      if (now - lastWheelAt.current < WHEEL_COOLDOWN_MS) return;

      const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
      if (Math.abs(delta) < WHEEL_THRESHOLD) return;

      lastWheelAt.current = now;
      const direction: 1 | -1 = delta > 0 ? 1 : -1;
      setSlide((prev) => {
        const nextIndex = Math.max(0, Math.min(totalSlides - 1, prev.index + direction));
        if (nextIndex === prev.index) return prev;
        return { index: nextIndex, direction };
      });
    },
    [isDesktop, totalSlides],
  );

  return (
    <div
      onWheel={handleWheel}
      className="min-h-screen bg-bg text-ink lg:flex lg:h-dvh lg:flex-col lg:overflow-hidden lg:p-4"
    >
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

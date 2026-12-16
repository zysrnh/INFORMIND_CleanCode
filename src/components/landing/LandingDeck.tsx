'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useCallback, useEffect, useRef, useState, type ReactNode, type WheelEvent } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { NAV_ITEMS, type SectionId } from '@/constants/landing';
import { AboutSection } from './AboutSection';
import { ContactSection } from './ContactSection';
import { HelperSection } from './HelperSection';
import { HeroSection } from './HeroSection';
import { WorkflowSection } from './WorkflowSection';

const DESKTOP_BREAKPOINT_PX = 1024;
const WHEEL_COOLDOWN_MS = 520;
const WHEEL_THRESHOLD = 20;

const SLIDE_TRANSITION = {
  duration: 0.46,
  ease: [0.22, 1, 0.36, 1] as const,
};

interface SlideState {
  index: number;
  direction: 1 | -1;
}

const SLIDE_VARIANTS = {
  enter: (direction: 1 | -1) => ({ x: `${String(direction * 100)}%` }),
  center: { x: '0%' },
  exit: (direction: 1 | -1) => ({ x: `${String(direction * -100)}%` }),
};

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
  const progressPercent = ((slide.index + 1) / totalSlides) * 100;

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
      className="min-h-screen bg-bg text-ink lg:flex lg:h-dvh lg:flex-col lg:overflow-hidden"
    >
      <Navbar activeId={activeId} onNavigate={handleNavigate} />

      {isDesktop && (
        <div aria-hidden="true" className="h-[3px] w-full shrink-0 bg-ink/10">
          <motion.div
            className="h-full bg-accent"
            initial={false}
            animate={{ width: `${String(progressPercent)}%` }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { type: 'spring', stiffness: 260, damping: 28 }
            }
          />
        </div>
      )}

      {isDesktop ? (
        <main className="relative flex-1 overflow-hidden">
          <AnimatePresence initial={false} custom={slide.direction} mode="sync">
            <motion.div
              key={activeId}
              custom={slide.direction}
              variants={prefersReducedMotion ? undefined : SLIDE_VARIANTS}
              initial={prefersReducedMotion ? { opacity: 0 } : 'enter'}
              animate={prefersReducedMotion ? { opacity: 1 } : 'center'}
              exit={prefersReducedMotion ? { opacity: 0 } : 'exit'}
              transition={prefersReducedMotion ? { duration: 0.12 } : SLIDE_TRANSITION}
              className="absolute inset-0 h-full w-full border-r-2 border-l-2 border-ink bg-bg"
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
    </div>
  );
}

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
const WHEEL_COOLDOWN_MS = 560;
const WHEEL_THRESHOLD = 20;

const WIPE_EASE = [0.22, 1, 0.36, 1] as const;
const WIPE_DURATION = 0.56;

const SCAN_RIBBONS: readonly { widthClass: string; colorClass: string; delay: number }[] = [
  { widthClass: 'w-[3px]', colorClass: 'bg-ink', delay: 0 },
  { widthClass: 'w-[10px]', colorClass: 'bg-accent', delay: 0.03 },
  { widthClass: 'w-[22px]', colorClass: 'bg-accent-soft', delay: 0.06 },
];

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

  const wipeEnterClip = slide.direction === 1 ? 'inset(0% 0% 0% 100%)' : 'inset(0% 100% 0% 0%)';
  const scanStartLeft = slide.direction === 1 ? '100%' : '-4%';
  const scanEndLeft = slide.direction === 1 ? '-4%' : '100%';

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
          <AnimatePresence initial={false} mode="sync">
            <motion.div
              key={activeId}
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { clipPath: wipeEnterClip, x: slide.direction * 36 }
              }
              animate={
                prefersReducedMotion ? { opacity: 1 } : { clipPath: 'inset(0% 0% 0% 0%)', x: 0 }
              }
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { x: slide.direction * -48, opacity: 0.4, scale: 0.985 }
              }
              transition={{
                duration: prefersReducedMotion ? 0.15 : WIPE_DURATION,
                ease: WIPE_EASE,
              }}
              className="absolute inset-0 h-full w-full"
            >
              {renderSection(activeId, handleNavigate)}
            </motion.div>
          </AnimatePresence>

          {!prefersReducedMotion &&
            SCAN_RIBBONS.map((ribbon, idx) => (
              <motion.div
                key={`deck-ribbon-${activeId}-${String(slide.direction)}-${String(idx)}`}
                aria-hidden="true"
                initial={{ left: scanStartLeft, opacity: 0.95 }}
                animate={{ left: scanEndLeft, opacity: 0 }}
                transition={{
                  duration: WIPE_DURATION,
                  delay: ribbon.delay,
                  ease: WIPE_EASE,
                }}
                className={`pointer-events-none absolute top-0 bottom-0 z-30 ${ribbon.widthClass} ${ribbon.colorClass}`}
              />
            ))}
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

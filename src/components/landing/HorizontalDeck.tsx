'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { NAV_ITEMS, type SlideId } from '@/constants/landing';
import { AboutSection } from './AboutSection';
import { ContactSection } from './ContactSection';
import { HelperSection } from './HelperSection';
import { HeroSection } from './HeroSection';
import { WorkflowSection } from './WorkflowSection';

const WHEEL_COOLDOWN_MS = 500;

export function HorizontalDeck() {
  const [activeIndex, setActiveIndex] = useState(0);
  const lastWheelAt = useRef(0);

  const totalSlides = NAV_ITEMS.length;
  const activeItem = NAV_ITEMS[activeIndex] ?? NAV_ITEMS[0];
  const activeSlide: SlideId = activeItem ? activeItem.id : 'beranda';

  const goToIndex = useCallback(
    (nextIndex: number) => {
      const clamped = Math.max(0, Math.min(totalSlides - 1, nextIndex));
      setActiveIndex(clamped);
    },
    [totalSlides],
  );

  const handleNavigate = useCallback((slide: SlideId) => {
    const idx = NAV_ITEMS.findIndex((item) => item.id === slide);
    if (idx !== -1) {
      setActiveIndex(idx);
    }
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'ArrowRight') {
        goToIndex(activeIndex + 1);
      } else if (event.key === 'ArrowLeft') {
        goToIndex(activeIndex - 1);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, goToIndex]);

  const handleWheel = (event: React.WheelEvent<HTMLDivElement>): void => {
    const now = Date.now();
    if (now - lastWheelAt.current < WHEEL_COOLDOWN_MS) return;

    const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
    if (Math.abs(delta) < 20) return;

    lastWheelAt.current = now;
    goToIndex(delta > 0 ? activeIndex + 1 : activeIndex - 1);
  };

  return (
    <div
      onWheel={handleWheel}
      className="flex h-screen w-screen flex-col overflow-hidden bg-[#FAF8F3]"
    >
      <Navbar activeSlide={activeSlide} onNavigate={handleNavigate} />

      <main className="relative flex-1 overflow-hidden">
        <div
          className="flex h-full transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${String(activeIndex * 100)}%)` }}
        >
          <div className="h-full w-screen shrink-0">
            <HeroSection onNavigate={handleNavigate} />
          </div>
          <div className="h-full w-screen shrink-0">
            <AboutSection />
          </div>
          <div className="h-full w-screen shrink-0">
            <WorkflowSection />
          </div>
          <div className="h-full w-screen shrink-0">
            <HelperSection />
          </div>
          <div className="h-full w-screen shrink-0">
            <ContactSection onNavigate={handleNavigate} />
          </div>
        </div>
      </main>

      <footer className="shrink-0 border-t-2 border-[#231B15] bg-[#EFECE4]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
          <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#231B15]">
            <span>
              0{String(activeIndex + 1)} / 0{String(totalSlides)}
            </span>
            <span className="hidden text-[#5C534A] sm:inline">
              · {activeItem?.label ?? 'Beranda'}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={activeIndex === 0}
              onClick={() => {
                goToIndex(activeIndex - 1);
              }}
              aria-label="Slide sebelumnya"
              className="nb-btn cursor-pointer bg-[#FFFFFF] px-2.5 py-1 font-mono text-xs font-bold text-[#231B15] disabled:cursor-not-allowed disabled:opacity-40"
            >
              ←
            </button>

            {NAV_ITEMS.map((item, index) => {
              const isCurrent = index === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    goToIndex(index);
                  }}
                  aria-label={`Ke bagian ${item.label}`}
                  className={`hidden cursor-pointer border-2 border-[#231B15] px-2.5 py-1 font-mono text-[11px] font-bold uppercase sm:inline-block ${
                    isCurrent
                      ? 'bg-[#231B15] text-[#FAF8F3]'
                      : 'bg-[#FFFFFF] text-[#231B15] hover:bg-[#FAF8F3]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}

            <button
              type="button"
              disabled={activeIndex === totalSlides - 1}
              onClick={() => {
                goToIndex(activeIndex + 1);
              }}
              aria-label="Slide berikutnya"
              className="nb-btn cursor-pointer bg-[#D95D24] px-2.5 py-1 font-mono text-xs font-bold text-[#FAF8F3] disabled:cursor-not-allowed disabled:opacity-40"
            >
              →
            </button>
          </div>

          <p className="hidden font-mono text-[11px] font-semibold text-[#5C534A] md:block">
            INFORMIND FEST VOL. II · 2026
          </p>
        </div>
      </footer>
    </div>
  );
}

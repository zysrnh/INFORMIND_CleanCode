'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { NAV_ITEMS, type SectionId } from '@/constants/landing';
import { getScrollRegion, useMobileSection } from './useMobileSection';

const DESKTOP_BREAKPOINT_PX = 1024;
const WHEEL_COOLDOWN_MS = 520;
const WHEEL_RESET_MS = 180;
const WHEEL_TRIGGER_PX = 36;
const LINE_HEIGHT_PX = 24;
const SCROLL_EDGE_TOLERANCE_PX = 2;
const DEFAULT_SLIDE_INDEX = Math.max(
  0,
  NAV_ITEMS.findIndex((item) => item.id === 'beranda'),
);

export interface SlideState {
  index: number;
  previousId: SectionId | null;
  direction: 1 | -1;
  transitionId: number;
}

export interface DeckNavigationState {
  slide: SlideState;
  activeId: SectionId;
  isDesktop: boolean;
  handleNavigate: (id: SectionId) => void;
}

function normalizeWheelDelta(event: WheelEvent): number {
  const rawDelta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;

  if (event.deltaMode === WheelEvent.DOM_DELTA_LINE) {
    return rawDelta * LINE_HEIGHT_PX;
  }
  if (event.deltaMode === WheelEvent.DOM_DELTA_PAGE) {
    return rawDelta * window.innerHeight;
  }

  return rawDelta;
}

function canScrollInnerSection(event: WheelEvent): boolean {
  if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return false;
  if (!(event.target instanceof Element)) return false;

  const section = getScrollRegion(event.target);
  if (!section) return false;

  const isScrollable = section.scrollHeight - section.clientHeight > SCROLL_EDGE_TOLERANCE_PX;
  if (!isScrollable) return false;

  if (event.deltaY > 0) {
    return (
      section.scrollTop + section.clientHeight < section.scrollHeight - SCROLL_EDGE_TOLERANCE_PX
    );
  }

  return section.scrollTop > SCROLL_EDGE_TOLERANCE_PX;
}

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable;
}

function getKeyboardDirection(key: string): 1 | -1 | 0 {
  if (key === 'ArrowDown' || key === 'ArrowRight' || key === 'PageDown') return 1;
  if (key === 'ArrowUp' || key === 'ArrowLeft' || key === 'PageUp') return -1;
  return 0;
}

export function useDeckNavigation(): DeckNavigationState {
  const [slide, setSlide] = useState<SlideState>({
    index: DEFAULT_SLIDE_INDEX,
    previousId: null,
    direction: 1,
    transitionId: 0,
  });
  const [isDesktop, setIsDesktop] = useState(true);
  const lastWheelTriggerRef = useRef(0);
  const lastWheelEventRef = useRef(0);
  const wheelDeltaRef = useRef(0);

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

  const stepSlide = useCallback(
    (direction: 1 | -1) => {
      setSlide((prev) => {
        const nextIndex = Math.max(0, Math.min(totalSlides - 1, prev.index + direction));
        if (nextIndex === prev.index) return prev;
        const previousId = NAV_ITEMS[prev.index]?.id ?? null;
        return { index: nextIndex, previousId, direction, transitionId: prev.transitionId + 1 };
      });
    },
    [totalSlides],
  );

  useMobileSection(isDesktop, stepSlide);

  const handleNavigate = useCallback((id: SectionId) => {
    const nextIndex = NAV_ITEMS.findIndex((item) => item.id === id);
    if (nextIndex !== -1) {
      setSlide((prev) => {
        if (nextIndex === prev.index) return prev;
        const previousId = NAV_ITEMS[prev.index]?.id ?? null;
        return {
          index: nextIndex,
          previousId,
          direction: nextIndex >= prev.index ? 1 : -1,
          transitionId: prev.transitionId + 1,
        };
      });
    }
  }, []);

  useEffect(() => {
    const handleWindowWheel = (event: WheelEvent): void => {
      if (event.ctrlKey) return;
      // Reading and opening help content must never advance the deck accidentally.
      if (activeId === 'helper' || activeId === 'about') {
        wheelDeltaRef.current = 0;
        return;
      }

      const now = Date.now();
      if (now - lastWheelTriggerRef.current < WHEEL_COOLDOWN_MS) {
        wheelDeltaRef.current = 0;
        return;
      }

      if (canScrollInnerSection(event)) {
        wheelDeltaRef.current = 0;
        return;
      }

      const delta = normalizeWheelDelta(event);
      if (delta === 0) return;

      const isStale = now - lastWheelEventRef.current > WHEEL_RESET_MS;
      const isReversed =
        wheelDeltaRef.current !== 0 && Math.sign(delta) !== Math.sign(wheelDeltaRef.current);
      if (isStale || isReversed) {
        wheelDeltaRef.current = 0;
      }

      lastWheelEventRef.current = now;
      wheelDeltaRef.current += delta;

      if (Math.abs(wheelDeltaRef.current) < WHEEL_TRIGGER_PX) return;

      const direction: 1 | -1 = wheelDeltaRef.current > 0 ? 1 : -1;
      wheelDeltaRef.current = 0;
      lastWheelTriggerRef.current = now;
      stepSlide(direction);
    };

    window.addEventListener('wheel', handleWindowWheel, { passive: true });
    return () => {
      window.removeEventListener('wheel', handleWindowWheel);
    };
  }, [activeId, stepSlide]);

  useEffect(() => {
    if (!isDesktop) return undefined;

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (isEditableTarget(event.target)) return;

      const direction = getKeyboardDirection(event.key);
      if (direction === 0) return;

      event.preventDefault();
      stepSlide(direction);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isDesktop, stepSlide]);

  return {
    slide,
    activeId,
    isDesktop,
    handleNavigate,
  };
}

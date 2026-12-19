import { useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { PREVIEW_POST_STEP_MS } from '@/constants/animation';
import { getPreviewPostLines } from '@/engine/assembly';
import { useWorkbench } from './useWorkbench';
import type { MountId } from '@/types/iso';

export function usePostPreview(installed: readonly MountId[]) {
  const prefersReducedMotion = useReducedMotion();
  const { connected } = useWorkbench();
  const lines = getPreviewPostLines(installed, connected);
  const [count, setCount] = useState(0);
  const isReady = prefersReducedMotion === true || count > lines.length;
  useEffect(() => {
    if (isReady) return;
    const timer = window.setTimeout(() => {
      setCount(count + 1);
    }, PREVIEW_POST_STEP_MS);
    return () => {
      window.clearTimeout(timer);
    };
  }, [isReady, count]);
  return { isReady, visibleLines: isReady ? lines : lines.slice(0, count) };
}

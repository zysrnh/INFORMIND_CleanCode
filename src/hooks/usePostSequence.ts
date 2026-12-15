import { useCallback, useEffect, useMemo, useState } from 'react';
import { POST_STEP_DELAY_MS } from '@/constants/animation';
import { simulatePost } from '@/engine/post/simulate-post';
import type { AssemblyState } from '@/types/build';
import type { PostResult, PostStepResult } from '@/types/result';

export interface PostSequence {
  result: PostResult | null;
  visibleSteps: PostStepResult[];
  isRunning: boolean;
  start: (state: AssemblyState) => void;
  clear: () => void;
}

/** Computes the POST result at once, then reveals its steps one by one for the console animation. */
export function usePostSequence(): PostSequence {
  const [result, setResult] = useState<PostResult | null>(null);
  const [visibleCount, setVisibleCount] = useState(0);
  const revealableCount = result
    ? result.steps.filter((step) => step.status !== 'pending').length
    : 0;
  const isRunning = visibleCount < revealableCount;

  useEffect(() => {
    if (!isRunning) return undefined;
    const timeoutId = setTimeout(() => {
      setVisibleCount((count) => count + 1);
    }, POST_STEP_DELAY_MS);
    return () => {
      clearTimeout(timeoutId);
    };
  }, [isRunning, visibleCount]);

  const start = useCallback((state: AssemblyState) => {
    setResult(simulatePost(state));
    setVisibleCount(0);
  }, []);

  const clear = useCallback(() => {
    setResult(null);
    setVisibleCount(0);
  }, []);

  const visibleSteps = useMemo(
    () => (result ? result.steps.slice(0, visibleCount) : []),
    [result, visibleCount],
  );

  return { result, visibleSteps, isRunning, start, clear };
}

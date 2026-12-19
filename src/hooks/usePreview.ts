import { createContext, useCallback, useContext, useState } from 'react';
import type { HeroPartId } from '@/types/iso';
import type { CableId } from '@/types/cabling';

interface Selection {
  hovered: HeroPartId | null;
  activeCable?: CableId;
  pinned: boolean;
}

const EMPTY: Selection = { hovered: null, pinned: false };

export function usePreviewState(inWorkflow: boolean) {
  const [expanded, setExpanded] = useState(false);
  const [selection, setSelection] = useState(EMPTY);
  const inspect = useCallback(
    (hovered: HeroPartId | null, activeCable?: CableId, pinned = false) => {
      setSelection((current) =>
        current.hovered === hovered &&
        current.activeCable === activeCable &&
        current.pinned === pinned
          ? current
          : { hovered, activeCable, pinned },
      );
    },
    [],
  );
  function toggle() {
    setSelection(EMPTY);
    setExpanded((open) => !open);
  }
  return { expanded, preview: inWorkflow && !expanded, toggle, selection, inspect };
}

export const PreviewContext = createContext<ReturnType<typeof usePreviewState> | null>(null);
export function usePreview() {
  const state = useContext(PreviewContext);
  if (!state) throw new Error('PreviewContext is required');
  return state;
}

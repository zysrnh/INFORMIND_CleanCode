import { useReducedMotion } from 'framer-motion';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useReducer,
  useState,
  type Dispatch,
} from 'react';
import { PART_MOTION } from '@/constants/animation';
import {
  INITIAL_BUILD,
  updateAssembly,
  type Assembly,
  type AssemblyAction,
} from '@/engine/assembly';
import { physicalParts, type PhysicalPart } from '@/engine/wiring';
import type { MountId } from '@/types/iso';

interface Removal {
  action: AssemblyAction;
  focus: Assembly['focus'];
  parts: readonly PhysicalPart[];
}

const NO_PARTS: readonly PhysicalPart[] = [];

interface Workbench extends Assembly {
  isManual: boolean;
  leaving: readonly PhysicalPart[];
  act: Dispatch<AssemblyAction>;
  isAssembling: boolean;
  dragging: MountId | null;
  setDragging: (id: MountId | null) => void;
}

export const WorkbenchContext = createContext<Workbench | null>(null);

export function useWorkbench() {
  const context = useContext(WorkbenchContext);
  if (!context) throw new Error('AssemblyProvider is required');
  return context;
}

export function useWorkbenchState(): Workbench {
  const prefersReducedMotion = useReducedMotion();
  const [state, dispatch] = useReducer(updateAssembly, INITIAL_BUILD);
  const [pending, setPending] = useState<Removal | null>(null);
  const [isManual, setManual] = useState(false);
  const [dragging, setDragging] = useState<MountId | null>(null);

  const act: Dispatch<AssemblyAction> = useCallback(
    (action) => {
      if (pending) return;
      setManual(true);
      const next = updateAssembly(state, action);
      const remaining = physicalParts(next);
      const removed = physicalParts(state).filter((id) => !remaining.includes(id));
      if (!removed.length || prefersReducedMotion) {
        dispatch(action);
        return;
      }
      // Keep the original SVG layers in place until their exit finishes.
      setPending({ action, focus: next.focus, parts: removed.reverse() });
    },
    [state, pending, prefersReducedMotion],
  );

  useEffect(() => {
    if (!pending) return;
    const duration = PART_MOTION.exitMs + (pending.parts.length - 1) * PART_MOTION.staggerMs;
    const timer = window.setTimeout(() => {
      dispatch(pending.action);
      setPending(null);
    }, duration);
    return () => {
      window.clearTimeout(timer);
    };
  }, [pending]);

  return {
    ...state,
    focus: pending?.focus ?? state.focus,
    isManual,
    leaving: pending?.parts ?? NO_PARTS,
    act,
    isAssembling: false,
    dragging,
    setDragging,
  };
}

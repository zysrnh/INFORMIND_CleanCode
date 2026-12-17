'use client';

import { useReducedMotion } from 'framer-motion';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useReducer,
  useRef,
  useState,
  type ReactNode,
  type Dispatch,
} from 'react';
import { MOUNT_ORDER } from '@/constants/assembly';
import {
  INITIAL_BUILD,
  updateAssembly,
  type Assembly,
  type AssemblyAction,
} from '@/engine/assembly';
import type { MountId } from '@/types/iso';

const AUTO_ASSEMBLE_INTERVAL_MS = 160;
const EMPTY_BUILD: Assembly = { ...INITIAL_BUILD, installed: [] };

interface Workbench extends Assembly {
  act: Dispatch<AssemblyAction>;
  dragging: MountId | null;
  setDragging: (id: MountId | null) => void;
}

const WorkbenchContext = createContext<Workbench | null>(null);

export function AssemblyProvider({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();
  const [state, dispatch] = useReducer(updateAssembly, EMPTY_BUILD);
  const [dragging, setDragging] = useState<MountId | null>(null);
  const cancelledRef = useRef(false);

  const act: Dispatch<AssemblyAction> = useCallback((action) => {
    cancelledRef.current = true;
    dispatch(action);
  }, []);

  useEffect(() => {
    if (reduced) {
      dispatch('fill');
      return;
    }

    let index = 0;
    const timer = window.setInterval(() => {
      const part = MOUNT_ORDER[index];
      if (!part || cancelledRef.current) {
        window.clearInterval(timer);
        return;
      }
      dispatch(part);
      index += 1;
    }, AUTO_ASSEMBLE_INTERVAL_MS);

    return () => {
      window.clearInterval(timer);
    };
  }, [reduced]);

  return (
    <WorkbenchContext.Provider value={{ ...state, act, dragging, setDragging }}>
      {children}
    </WorkbenchContext.Provider>
  );
}

export function useAssembly() {
  const context = useContext(WorkbenchContext);
  if (!context) throw new Error('AssemblyProvider is required');
  return context;
}

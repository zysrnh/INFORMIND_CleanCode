'use client';

import {
  createContext,
  useContext,
  useReducer,
  useState,
  type ReactNode,
  type Dispatch,
} from 'react';
import {
  INITIAL_BUILD,
  updateAssembly,
  type Assembly,
  type AssemblyAction,
} from '@/engine/assembly';
import type { MountId } from '@/types/iso';

interface Workbench extends Assembly {
  act: Dispatch<AssemblyAction>;
  dragging: MountId | null;
  setDragging: (id: MountId | null) => void;
}

const WorkbenchContext = createContext<Workbench | null>(null);

export function AssemblyProvider({ children }: { children: ReactNode }) {
  const [state, act] = useReducer(updateAssembly, INITIAL_BUILD);
  const [dragging, setDragging] = useState<MountId | null>(null);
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

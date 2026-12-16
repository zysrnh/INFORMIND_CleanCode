import { useCallback, useMemo, useReducer, type Dispatch } from 'react';
import { DEFAULT_HARDWARE_CATALOG } from '@/constants/catalog';
import { assemblyReducer, createInitialSimulatorState } from '@/engine/assembly/assembly-reducer';
import { getAssemblyProgress, type AssemblyProgress } from '@/engine/assembly/assembly-steps';
import { pickInitialRotation } from '@/engine/assembly/orientation';
import { evaluateBuild } from '@/engine/compatibility/evaluate-build';
import { calculatePowerDraw } from '@/engine/power/calculate-power-draw';
import { usePostSequence, type PostSequence } from './usePostSequence';
import type { AssemblyAction, PowerDraw, SimulatorState } from '@/types/build';
import type { Hardware } from '@/types/hardware';
import type { CompatibilityIssue } from '@/types/result';

interface AssemblyActions {
  selectHardware: (hardware: Hardware) => void;
  toggleLatch: () => void;
  rotate: () => void;
  install: () => void;
  connectCable: () => void;
}

export interface AssemblyController extends AssemblyActions {
  state: SimulatorState;
  progress: AssemblyProgress;
  catalog: readonly Hardware[];
  power: PowerDraw;
  issues: readonly CompatibilityIssue[];
  post: PostSequence;
  startPost: () => void;
  reset: () => void;
}

function useAssemblyActions(
  dispatch: Dispatch<AssemblyAction>,
  rotationStepDeg: number,
): AssemblyActions {
  // Randomness stays here so the reducer remains pure and testable.
  const selectHardware = useCallback(
    (hardware: Hardware) => {
      const initialRotationDeg = pickInitialRotation(rotationStepDeg, Math.random());
      dispatch({ type: 'select', hardware, initialRotationDeg });
    },
    [dispatch, rotationStepDeg],
  );
  const toggleLatch = useCallback(() => {
    dispatch({ type: 'toggleLatch' });
  }, [dispatch]);
  const rotate = useCallback(() => {
    dispatch({ type: 'rotate' });
  }, [dispatch]);
  const install = useCallback(() => {
    dispatch({ type: 'install' });
  }, [dispatch]);
  const connectCable = useCallback(() => {
    dispatch({ type: 'connectCable' });
  }, [dispatch]);

  return { selectHardware, toggleLatch, rotate, install, connectCable };
}

export function useAssembly(): AssemblyController {
  const [state, dispatch] = useReducer(assemblyReducer, undefined, createInitialSimulatorState);
  const post = usePostSequence();
  const progress = useMemo(() => getAssemblyProgress(state), [state]);
  const { current } = progress;

  const catalog = useMemo<readonly Hardware[]>(
    () =>
      current.kind === 'slot'
        ? DEFAULT_HARDWARE_CATALOG.filter((hardware) => hardware.category === current.slot.category)
        : [],
    [current],
  );
  const power = useMemo(() => calculatePowerDraw(state.build), [state.build]);
  const issues = useMemo(() => evaluateBuild(state.build), [state.build]);

  const rotationStepDeg = current.kind === 'slot' ? current.slot.rotationStepDeg : 0;
  const actions = useAssemblyActions(dispatch, rotationStepDeg);

  const { start, clear } = post;
  const startPost = useCallback(() => {
    start(state);
  }, [start, state]);
  const reset = useCallback(() => {
    dispatch({ type: 'reset' });
    clear();
  }, [clear]);

  return { state, progress, catalog, power, issues, post, startPost, reset, ...actions };
}

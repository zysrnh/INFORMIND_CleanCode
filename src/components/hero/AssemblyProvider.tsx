'use client';
import type { ReactNode } from 'react';
import { PreviewContext, usePreviewState } from '@/hooks/usePreview';
import { OrbitContext, useOrbitState } from '@/hooks/useOrbit';
import { RigPowerContext } from '@/hooks/useRigPower';
import { WorkbenchContext, useWorkbenchState } from '@/hooks/useWorkbench';

interface AssemblyProviderProps {
  children: ReactNode;
}

export function AssemblyProvider({
  children,
  inWorkflow,
}: AssemblyProviderProps & { inWorkflow: boolean }) {
  const preview = usePreviewState(inWorkflow);
  const workbench = useWorkbenchState();
  const orbit = useOrbitState();
  return (
    <WorkbenchContext.Provider value={workbench}>
      <OrbitContext.Provider value={orbit}>
        <PreviewContext.Provider value={preview}>
          <AssemblyPowerProvider power={workbench.power}>{children}</AssemblyPowerProvider>
        </PreviewContext.Provider>
      </OrbitContext.Provider>
    </WorkbenchContext.Provider>
  );
}

interface AssemblyPowerProviderProps extends AssemblyProviderProps {
  power: boolean;
}

export function AssemblyPowerProvider({ power, children }: AssemblyPowerProviderProps) {
  return <RigPowerContext.Provider value={power}>{children}</RigPowerContext.Provider>;
}

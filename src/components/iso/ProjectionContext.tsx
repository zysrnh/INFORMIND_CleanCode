import { createContext, useContext, useMemo, type ReactNode } from 'react';
import { DEFAULT_PROJECTION } from '@/engine/iso';

const ProjectionContext = createContext(DEFAULT_PROJECTION);
const FacingContext = createContext({ reverseX: false, reverseY: false });

interface ProjectionProviderProps {
  value: typeof DEFAULT_PROJECTION;
  children: ReactNode;
}

export function ProjectionProvider({ value, children }: ProjectionProviderProps) {
  // Artwork changes only when a different side faces the camera. The SVG
  // geometry below it still receives the exact projection on every frame.
  const reverseX = value.frontX < 0;
  const reverseY = value.frontY < 0;
  const facing = useMemo(() => ({ reverseX, reverseY }), [reverseX, reverseY]);

  return (
    <ProjectionContext.Provider value={value}>
      <FacingContext.Provider value={facing}>{children}</FacingContext.Provider>
    </ProjectionContext.Provider>
  );
}

export function useProjection() {
  return useContext(ProjectionContext);
}

export function useFacing() {
  return useContext(FacingContext);
}

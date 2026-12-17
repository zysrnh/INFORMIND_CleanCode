import { createContext, useContext } from 'react';
import { DEFAULT_PROJECTION } from '@/engine/iso';

export const ProjectionContext = createContext(DEFAULT_PROJECTION);

export function useProjection() {
  return useContext(ProjectionContext);
}

import { createContext, useContext } from 'react';
export const RigPowerContext = createContext(false);
export function useRigPower() {
  return useContext(RigPowerContext);
}

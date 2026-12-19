import { BOOT_CABLES, CABLE_IDS, CABLE_ROUTES } from '@/constants/cabling';
import { WORKBENCH_TEXT as TEXT } from '@/constants/assembly';
import type { CableId } from '@/types/cabling';
import type { MountId } from '@/types/iso';
import type { Assembly } from './assembly';

export function missingEndpoint(id: CableId, installed: readonly MountId[]) {
  return CABLE_ROUTES[id].requires.find((part) => !installed.includes(part));
}

export function missingBootCable(connected: readonly CableId[]) {
  return BOOT_CABLES.find((id) => !connected.includes(id));
}

// The inventory counts wiring as one completed step. Only individual routes are physical parts.
export function withWiring(state: Assembly, connected: readonly CableId[]): Assembly {
  const installed: MountId[] = state.installed.filter((part) => part !== 'cables');
  if (connected.length === CABLE_IDS.length) installed.push('cables');
  return { ...state, installed, connected };
}

export function toggleCable(state: Assembly, id: CableId): Assembly {
  const fitted = state.connected.includes(id);
  const connected = fitted
    ? state.connected.filter((item) => item !== id)
    : [...state.connected, id];
  const message = CABLE_ROUTES[id].label + ' ' + (fitted ? TEXT.removed : TEXT.installed);
  return withWiring({ ...state, focus: 'cables', focusCable: id, message }, connected);
}

export function physicalParts({ installed, connected }: Pick<Assembly, 'installed' | 'connected'>) {
  return [...installed.filter((part) => part !== 'cables'), ...connected];
}
export type PhysicalPart = ReturnType<typeof physicalParts>[number];

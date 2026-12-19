import {
  getStep,
  MOUNT_ORDER,
  REQUIRES,
  START_REQUIRED,
  WORKBENCH_TEXT as TEXT,
  PREVIEW_POST_STEPS,
} from '@/constants/assembly';
import { CABLE_IDS, CABLE_ROUTES } from '@/constants/cabling';
import type { CableId } from '@/types/cabling';
import { missingBootCable, missingEndpoint, toggleCable, withWiring } from './wiring';
import type { MountId, HeroPartId } from '@/types/iso';

export interface Assembly {
  installed: readonly MountId[];
  connected: readonly CableId[];
  focusCable?: CableId;
  closed: boolean;
  power: boolean;
  message: string;
  focus: HeroPartId | null;
}

export const INITIAL_BUILD: Assembly = {
  installed: MOUNT_ORDER,
  connected: CABLE_IDS,
  closed: false,
  power: false,
  message: '',
  focus: null,
};
export type AssemblyAction =
  | HeroPartId
  | { type: 'cable'; id: CableId }
  | 'clear'
  | 'fill'
  | 'power'
  | { type: 'miss'; id: MountId };

export function missingParent(id: MountId, installed: readonly MountId[]) {
  return REQUIRES[id].find((parent) => !installed.includes(parent));
}

export const EMPTY_BUILD: Assembly = { ...INITIAL_BUILD, installed: [], connected: [] };

export function getMountLabel(isInstalled: boolean, name: string) {
  return (isInstalled ? TEXT.remove : TEXT.install) + ' ' + name;
}

export function getPrerequisiteMessage(parent: MountId) {
  return [TEXT.install, getStep(parent).label, TEXT.prerequisite].join(' ');
}

export function getPreviewPostLines(installed: readonly MountId[], connected: readonly CableId[]) {
  return PREVIEW_POST_STEPS.flatMap(({ id, label, missing }) => {
    const isPresent =
      installed.includes(id) &&
      (id !== 'hdd' || (connected.includes('sata_power') && connected.includes('sata_data')));
    const text = isPresent ? label : missing;
    return text ? [{ isPresent, text }] : [];
  });
}

function detach(state: Assembly, id: MountId): Assembly {
  const kept: MountId[] = [];
  for (const item of MOUNT_ORDER) {
    if (
      item !== 'cables' &&
      item !== id &&
      state.installed.includes(item) &&
      !missingParent(item, kept)
    )
      kept.push(item);
  }
  const connected = state.connected.filter((cable) => !missingEndpoint(cable, kept));
  const extra = state.installed.filter((part) => part !== 'cables').length - kept.length - 1;
  const label = getStep(id).model;
  const message = extra
    ? [label, 'dan', String(extra), TEXT.related, TEXT.removed].join(' ')
    : label + ' ' + TEXT.removed;
  return withWiring({ ...state, installed: kept, focus: id, message }, connected);
}

function mount(state: Assembly, id: MountId): Assembly {
  const parent = missingParent(id, state.installed);
  if (parent) return { ...state, focus: parent, message: getPrerequisiteMessage(parent) };
  return {
    ...state,
    installed: [...state.installed, id],
    focus: id,
    message: getStep(id).model + ' ' + TEXT.installed,
  };
}

function togglePower(state: Assembly): Assembly {
  if (state.power) return { ...state, power: false, message: TEXT.powerOff, focus: null };
  const missing = START_REQUIRED.find((part) => !state.installed.includes(part));
  if (missing)
    return {
      ...state,
      focus: missing,
      message: TEXT.notReady + ' ' + getPrerequisiteMessage(missing),
    };
  const cable = missingBootCable(state.connected);
  if (cable)
    return {
      ...state,
      focus: 'cables',
      focusCable: cable,
      message: [TEXT.notReady, TEXT.install, CABLE_ROUTES[cable].label, TEXT.prerequisite].join(
        ' ',
      ),
    };
  const message = state.installed.includes('ssd') ? TEXT.ready : TEXT.noSsd;
  return { ...state, power: true, focus: null, message };
}

export function updateAssembly(state: Assembly, action: AssemblyAction): Assembly {
  if (action === 'power') return togglePower(state);
  if (state.power) return { ...state, message: TEXT.stopFirst };
  if (action === 'case')
    return {
      ...state,
      closed: !state.closed,
      focus: 'case',
      message: state.closed ? TEXT.opened : TEXT.closed,
    };
  if (state.closed) return { ...state, message: TEXT.openFirst, focus: 'case' };
  if (action === 'clear')
    return {
      ...EMPTY_BUILD,
      message: TEXT.empty,
      focus: 'motherboard',
    };
  if (action === 'fill') return { ...INITIAL_BUILD, message: TEXT.full };
  if (action === 'cables') return state;
  if (typeof action !== 'string' && action.type === 'cable') {
    const parent = missingEndpoint(action.id, state.installed);
    if (parent) return { ...state, focus: parent, message: getPrerequisiteMessage(parent) };
    return toggleCable(state, action.id);
  }
  if (typeof action !== 'string') return { ...state, focus: action.id, message: TEXT.miss };
  return state.installed.includes(action) ? detach(state, action) : mount(state, action);
}

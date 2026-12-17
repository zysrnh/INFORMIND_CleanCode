import { getStep, MOUNT_ORDER, REQUIRES, START_REQUIRED } from '@/constants/assembly';
import type { MountId, HeroPartId } from '@/types/iso';

export interface Assembly {
  installed: readonly MountId[];
  closed: boolean;
  power: boolean;
  message: string;
  focus: HeroPartId | null;
}

export const INITIAL_BUILD: Assembly = {
  installed: MOUNT_ORDER,
  closed: false,
  power: false,
  message: '',
  focus: null,
};
export type AssemblyAction = HeroPartId | 'clear' | 'fill' | 'power' | 'miss';

export function missingParent(id: MountId, installed: readonly MountId[]) {
  return REQUIRES[id].find((parent) => !installed.includes(parent));
}

function detach(state: Assembly, id: MountId): Assembly {
  const kept: MountId[] = [];
  for (const item of MOUNT_ORDER) {
    if (item !== id && state.installed.includes(item) && !missingParent(item, kept))
      kept.push(item);
  }
  const extra = state.installed.length - kept.length - 1;
  const label = getStep(id).model;
  const message = extra
    ? label + ' dan ' + String(extra) + ' komponen terkait dilepas.'
    : label + ' dilepas.';
  return { ...state, installed: kept, focus: id, message };
}

function mount(state: Assembly, id: MountId): Assembly {
  const parent = missingParent(id, state.installed);
  if (parent)
    return { ...state, focus: parent, message: 'Pasang ' + getStep(parent).label + ' dulu.' };
  return {
    ...state,
    installed: [...state.installed, id],
    focus: id,
    message: getStep(id).model + ' terpasang.',
  };
}

function togglePower(state: Assembly): Assembly {
  if (state.power) return { ...state, power: false, message: 'PC dimatikan.', focus: null };
  const missing = START_REQUIRED.find((part) => !state.installed.includes(part));
  if (missing)
    return {
      ...state,
      focus: missing,
      message: 'Belum siap. Pasang ' + getStep(missing).label + ' dulu.',
    };
  const message = state.installed.includes('ssd')
    ? 'POST OK · Ryzen 5 7600 · 32 GB'
    : 'POST OK · SSD belum terpasang.';
  return { ...state, power: true, focus: null, message };
}

export function updateAssembly(state: Assembly, action: AssemblyAction): Assembly {
  if (action === 'power') return togglePower(state);
  if (state.power) return { ...state, message: 'Matikan PC dulu sebelum mengubah rakitan.' };
  if (action === 'case')
    return {
      ...state,
      closed: !state.closed,
      focus: 'case',
      message: state.closed ? 'Panel kaca dibuka.' : 'Panel kaca ditutup.',
    };
  if (state.closed) return { ...state, message: 'Buka panel kaca dulu.', focus: 'case' };
  if (action === 'clear')
    return {
      ...INITIAL_BUILD,
      installed: [],
      message: 'Casing kosong. Pasang motherboard dulu.',
      focus: 'motherboard',
    };
  if (action === 'fill') return { ...INITIAL_BUILD, message: 'Semua komponen terpasang.' };
  if (action === 'miss')
    return { ...state, message: 'Slot berbeda. Seret ke tanda + yang disorot.' };
  return state.installed.includes(action) ? detach(state, action) : mount(state, action);
}

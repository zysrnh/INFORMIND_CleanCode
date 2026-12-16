import { POST_STEP_TEMPLATES } from '@/constants/post-messages';
import { checkCpuSocket, checkRamType } from '@/engine/compatibility/rules';
import { calculatePowerDraw } from '@/engine/power/calculate-power-draw';
import type { AssemblyState } from '@/types/build';
import type { PostResult, PostStepId, PostStepResult } from '@/types/result';

/** Returns a failure detail, or null when the step passes. */
type PostCheck = (state: AssemblyState) => string | null;

const checkPowerRails: PostCheck = (state) => {
  const power = calculatePowerDraw(state.build);
  if (power.psuWatt === null) return 'PSU tidak terdeteksi.';
  if (!state.connectedCables.atx_24pin) return 'Kabel ATX 24-pin belum tersambung.';
  if (!state.connectedCables.eps_8pin) return 'Kabel EPS 8-pin CPU belum tersambung.';
  if (power.isSufficient) return null;
  return `PSU ${String(power.psuWatt)} W kurang dari rekomendasi ${String(power.recommendedPsuWatt)} W.`;
};

const checkCpu: PostCheck = ({ build }) => {
  if (!build.cpu || !build.motherboard) return 'CPU tidak terdeteksi.';
  return checkCpuSocket(build)?.message ?? null;
};

const checkDram: PostCheck = ({ build }) => {
  if (!build.ram) return 'Memori tidak terdeteksi.';
  return checkRamType(build)?.message ?? null;
};

const checkPcie: PostCheck = ({ build, connectedCables }) => {
  if (!build.gpu) return 'GPU tidak terdeteksi.';
  if (build.gpu.requiresAuxPower && !connectedCables.pcie_8pin) {
    return 'Kabel PCIe 8-pin GPU belum tersambung.';
  }
  return null;
};

const checkStorage: PostCheck = ({ build }) =>
  build.storage ? null : 'Media boot tidak ditemukan.';

const POST_CHECKS: Record<PostStepId, PostCheck> = {
  power_rails: checkPowerRails,
  cpu_socket: checkCpu,
  dram_training: checkDram,
  pcie_bus: checkPcie,
  storage_boot: checkStorage,
};

export function simulatePost(state: AssemblyState): PostResult {
  let hasFailed = false;
  const steps = POST_STEP_TEMPLATES.map((template): PostStepResult => {
    const base = { id: template.id, label: template.label };
    if (hasFailed) return { ...base, status: 'pending', detail: '' };

    const failure = POST_CHECKS[template.id](state);
    if (failure === null) return { ...base, status: 'passed', detail: template.successDetail };

    hasFailed = true;
    return { ...base, status: 'failed', detail: failure };
  });
  const power = calculatePowerDraw(state.build);

  return {
    passed: !hasFailed,
    totalWattage: power.totalWatt,
    recommendedPsuWattage: power.recommendedPsuWatt,
    steps,
  };
}

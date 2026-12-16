import type { PostStepId } from '@/types/result';

export interface PostStepTemplate {
  id: PostStepId;
  label: string;
  successDetail: string;
}

export const POST_STEP_TEMPLATES: readonly PostStepTemplate[] = [
  {
    id: 'power_rails',
    label: 'Verifikasi Jalur Daya ATX & EPS',
    successDetail: 'Tegangan stabil, daya PSU mencukupi.',
  },
  {
    id: 'cpu_socket',
    label: 'Inisialisasi Soket & Mikrokode CPU',
    successDetail: 'Prosesor terdeteksi.',
  },
  {
    id: 'dram_training',
    label: 'Deteksi & Training Memori (DRAM)',
    successDetail: 'Memori lolos training.',
  },
  { id: 'pcie_bus', label: 'Enumerasi Bus PCIe & GPU', successDetail: 'Output video aktif.' },
  {
    id: 'storage_boot',
    label: 'Deteksi Media Penyimpanan & Boot',
    successDetail: 'Media boot ditemukan, masuk ke BIOS.',
  },
];

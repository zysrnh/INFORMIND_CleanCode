export interface PostStepTemplate {
  id: string;
  label: string;
}

export const POST_STEP_TEMPLATES: readonly PostStepTemplate[] = [
  { id: 'power_rails', label: 'Verifikasi Jalur Daya ATX & EPS' },
  { id: 'cpu_socket', label: 'Inisialisasi Soket & Mikrokode CPU' },
  { id: 'dram_training', label: 'Deteksi & Training Memori (DRAM)' },
  { id: 'pcie_bus', label: 'Enumerasi Bus PCIe & GPU' },
  { id: 'storage_boot', label: 'Deteksi Media Penyimpanan & Boot' },
];

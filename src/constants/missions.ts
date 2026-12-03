import type { Mission, QuizQuestion } from '@/types/mission';

export const DEFAULT_MISSIONS: readonly Mission[] = [
  {
    id: 'mission-office',
    slug: 'pc-standar-kantor',
    title: 'Rakit PC Standar Kantor',
    difficulty: 'pemula',
    description:
      'Rakit workstation perkantoran yang stabil dan hemat daya dengan memori minimal 16GB dan SSD 500GB.',
    budgetIdr: 7500000,
    targetCategories: ['motherboard', 'cpu', 'ram', 'storage', 'gpu', 'psu'],
    constraint: {
      minRamGb: 16,
      minStorageGb: 500,
      requiredCables: ['atx_24pin', 'eps_8pin'],
    },
  },
  {
    id: 'mission-editing',
    slug: 'pc-editing-grafis',
    title: 'Rakit PC Editing & Render',
    difficulty: 'menengah',
    description:
      'Susun PC untuk editing video 4K dengan RAM 32GB dual-channel, GPU minimal 12GB VRAM, dan PSU yang aman.',
    budgetIdr: 20000000,
    targetCategories: ['motherboard', 'cpu', 'ram', 'storage', 'gpu', 'psu'],
    constraint: {
      minRamGb: 32,
      minVramGb: 12,
      minStorageGb: 1000,
      requireDualChannel: true,
      requiredCables: ['atx_24pin', 'eps_8pin', 'pcie_8pin'],
    },
  },
  {
    id: 'mission-troubleshoot-post',
    slug: 'perbaikan-gagal-booting',
    title: 'Misi Perbaikan PC Gagal Booting',
    difficulty: 'troubleshooting',
    description:
      'Temukan penyebab PC gagal lolos POST: cek kecocokan RAM DDR4/DDR5, posisi dual-channel, serta kabel CPU EPS 8-pin.',
    budgetIdr: 15000000,
    targetCategories: ['motherboard', 'cpu', 'ram', 'storage', 'gpu', 'psu'],
    constraint: {
      requireDualChannel: true,
      requiredCables: ['atx_24pin', 'eps_8pin', 'pcie_8pin'],
    },
  },
];

export const EVALUATION_QUIZ: readonly QuizQuestion[] = [
  {
    id: 'quiz-ram-notch',
    prompt: 'Mengapa modul RAM DDR4 tidak dapat dipasang ke slot motherboard DDR5?',
    options: [
      'Tegangan listrik DDR4 terlalu kecil untuk slot DDR5',
      'Posisi takik (notch) kunci fisik dan standar kelistrikannya berbeda',
      'Kapasitas maksimal DDR4 hanya 8GB per keping',
      'Slot DDR5 hanya menerima SSD NVMe',
    ],
    correctIndex: 1,
    explanation:
      'Takik kunci pada modul DDR4 dan DDR5 sengaja ditempatkan di posisi berbeda agar tidak tertukar dan merusak pin.',
  },
  {
    id: 'quiz-eps-power',
    prompt: 'Apa dampak umum jika kabel daya CPU EPS 8-pin lupa dihubungkan ke motherboard?',
    options: [
      'Kipas PSU berputar sesaat atau menyala, namun sistem gagal POST tanpa tampilan layar',
      'Kecepatan SSD turun menjadi mode SATA',
      'Monitor menampilkan BIOS dengan kapasitas RAM setengah',
      'GPU langsung bekerja pada mode hemat daya',
    ],
    correctIndex: 0,
    explanation:
      'Prosesor tidak mendapat suplai daya utama dari rel 12V EPS sehingga inisialisasi CPU saat POST langsung terhenti.',
  },
  {
    id: 'quiz-psu-headroom',
    prompt:
      'Mengapa pemilihan kapasitas PSU perlu menyisakan headroom sekitar 25% di atas total TDP?',
    options: [
      'Agar ukuran fisik PSU muat di semua jenis casing mATX',
      'Menjaga efisiensi daya, kestabilan tegangan, serta mengantisipasi lonjakan beban sesaat',
      'Supaya RAM otomatis berjalan pada mode dual-channel',
      'Karena sistem operasi memotong kapasitas PSU sebesar 25%',
    ],
    correctIndex: 1,
    explanation:
      'Komponen seperti GPU dan CPU memiliki lonjakan daya sesaat (transient spike); headroom 25% menjaga PSU stabil dan efisien.',
  },
];

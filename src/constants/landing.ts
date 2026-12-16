import type { HardwareCategory } from '@/types/hardware';

export type SectionId = 'beranda' | 'about' | 'alur' | 'helper' | 'kontak';

export interface NavItem {
  id: SectionId;
  label: string;
  href: string;
}

export interface FeatureItem {
  code: string;
  title: string;
  description: string;
  focusCategory: HardwareCategory;
}

export interface WorkflowStep {
  step: string;
  title: string;
  detail: string;
}

export interface RoleSummary {
  role: string;
  access: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface ContactChannel {
  label: string;
  value: string;
  note: string;
}

export interface HeroCardSpec {
  category: HardwareCategory;
  code: string;
  label: string;
  spec: string;
  rotateClass: string;
  outerBgClass: string;
  innerBgClass: string;
}

export const HERO_COPY = {
  title: 'Mau rakit PC apa?',
  subPrefix: 'Rakit PC',
  subSuffix: 'dengan EduRig',
  description:
    'Validasi soket, daya PSU, dan simulasi POST secara interaktif untuk pelajar SMK dan mahasiswa IT.',
  primaryCta: 'Mulai Belajar',
  secondaryCta: 'Lihat Cara Kerja',
  illustrationTitle: 'Ilustrasi Isometrik 2.5D Komponen PC EduRig',
  illustrationAriaLabel:
    'Diagram isometrik 6 komponen komputer interaktif: Motherboard, CPU, RAM, Storage, GPU, dan PSU',
} as const;

export const HERO_CARDS: readonly HeroCardSpec[] = [
  {
    category: 'cpu',
    code: '01',
    label: 'CPU',
    spec: 'AM5 · LGA1700',
    rotateClass: '-rotate-6 translate-y-2',
    outerBgClass: 'bg-[#F6D9C8]',
    innerBgClass: 'bg-[#E38B5F]',
  },
  {
    category: 'ram',
    code: '02',
    label: 'RAM',
    spec: 'DDR4 · DDR5',
    rotateClass: '-rotate-2 -translate-y-1',
    outerBgClass: 'bg-[#D7EBE3]',
    innerBgClass: 'bg-[#5E9A84]',
  },
  {
    category: 'gpu',
    code: '03',
    label: 'GPU',
    spec: 'PCIe x16',
    rotateClass: 'rotate-3 -translate-y-1',
    outerBgClass: 'bg-[#EFE6D5]',
    innerBgClass: 'bg-[#D4B98C]',
  },
  {
    category: 'psu',
    code: '04',
    label: 'PSU',
    spec: '80+ Gold',
    rotateClass: 'rotate-6 translate-y-2',
    outerBgClass: 'bg-[#F4DFD0]',
    innerBgClass: 'bg-[#D95A24]/65',
  },
];

export const NAVBAR_COPY = {
  brand: 'edurig',
  glossaryCta: 'Glosarium',
  startCta: 'Mulai Belajar',
  openMenuLabel: 'Buka menu navigasi',
  closeMenuLabel: 'Tutup menu navigasi',
} as const;

export const NAV_ITEMS: readonly NavItem[] = [
  { id: 'beranda', label: 'Beranda', href: '#beranda' },
  { id: 'about', label: 'Tentang', href: '#about' },
  { id: 'alur', label: 'Cara Kerja', href: '#alur' },
  { id: 'helper', label: 'Bantuan', href: '#helper' },
  { id: 'kontak', label: 'Kontak', href: '#kontak' },
];

export const LANDING_FEATURES: readonly FeatureItem[] = [
  {
    code: '01',
    title: 'Kanvas Isometric 2.5D',
    description:
      'Visualisasi papan motherboard dan komponen PC berlapis berbasis SVG yang ringan, tajam, dan responsif tanpa beban grafis 3D berat.',
    focusCategory: 'motherboard',
  },
  {
    code: '02',
    title: 'Cek Kompatibilitas & Daya',
    description:
      'Deteksi otomatis kecocokan soket CPU (AM4/AM5/LGA1700), tipe RAM (DDR4/DDR5), dan total TDP terhadap kapasitas watt PSU.',
    focusCategory: 'cpu',
  },
  {
    code: '03',
    title: 'Simulasi POST & Diagnosa',
    description:
      'Uji menyalakan PC virtual tahap demi tahap lengkap dengan diagnosa kesalahan apabila ada kabel daya atau komponen yang belum tepat.',
    focusCategory: 'gpu',
  },
  {
    code: '04',
    title: 'Misi Belajar Terpandu',
    description:
      'Skenario rakitan nyata—mulai dari PC kantor, workstation editing 4K, hingga misi perbaikan PC gagal booting.',
    focusCategory: 'psu',
  },
];

export const WORKFLOW_STEPS: readonly WorkflowStep[] = [
  {
    step: '01',
    title: 'Masuk atau Coba Preview',
    detail:
      'Tamu dapat mengeksplorasi pratinjau komponen di Beranda. Login untuk membuka simulator penuh dan menyimpan rakitan.',
  },
  {
    step: '02',
    title: 'Pilih Misi atau Mode Bebas',
    detail:
      'Tentukan skenario belajar terpandu dengan target budget dan spesifikasi, atau bereksperimen bebas memilih komponen.',
  },
  {
    step: '03',
    title: 'Pasang Komponen ke Slot',
    detail:
      'Pasang Motherboard, CPU, RAM, SSD, GPU, dan PSU ke soket isometrik serta sambungkan kabel daya ATX, EPS, dan PCIe.',
  },
  {
    step: '04',
    title: 'Uji POST & Simpan Build',
    detail:
      'Jalankan simulasi Power-On Self-Test untuk memverifikasi rakitan bebas error, lalu simpan hasilnya ke riwayat akun Anda.',
  },
];

export const ROLE_SUMMARIES: readonly RoleSummary[] = [
  {
    role: 'Tamu',
    access: 'Akses Beranda, pratinjau slot 2.5D, dan panduan glosarium tanpa simpan rakitan.',
  },
  {
    role: 'Siswa / Pengguna',
    access: 'Akses penuh Misi Belajar, Simulator 2.5D, Uji POST, dan Simpan Build.',
  },
  {
    role: 'Admin / Instruktur',
    access: 'Kelola katalog komponen hardware dan skenario misi melalui dashboard terproteksi.',
  },
];

export const LANDING_FAQS: readonly FaqItem[] = [
  {
    id: 'faq-guest',
    question: 'Apakah EduRig bisa dicoba tanpa membuat akun?',
    answer:
      'Bisa. Pengunjung tamu dapat mengeksplorasi pratinjau slot komponen 2.5D dan panduan glosarium langsung di Beranda. Untuk menyimpan rakitan dan mengerjakan misi tercatat, silakan masuk melalui halaman login.',
  },
  {
    id: 'faq-spec',
    question: 'Apakah butuh laptop spesifikasi tinggi untuk menjalankan 2.5D?',
    answer:
      'Tidak. EduRig merender visual isometrik 2.5D menggunakan SVG interaktif yang ringan sehingga berjalan lancar di browser laptop standar maupun ponsel.',
  },
  {
    id: 'faq-check',
    question: 'Apa saja yang diperiksa oleh sistem validasi EduRig?',
    answer:
      'Engine EduRig memeriksa kecocokan soket CPU dan motherboard, kesesuaian tipe RAM DDR4/DDR5, kelengkapan kabel daya utama, serta batas aman total konsumsi daya (TDP) terhadap PSU.',
  },
];

export const CONTACT_CHANNELS: readonly ContactChannel[] = [
  {
    label: 'Email Tim',
    value: 'tim.edurig@informind.dev',
    note: 'Untuk pertanyaan teknis, kolaborasi sekolah, atau masukan fitur.',
  },
  {
    label: 'Repositori',
    value: 'github.com/zysrnh/INFORMIND_CleanCode',
    note: 'Terbuka untuk audit kode, dokumentasi arsitektur, dan panduan instalasi.',
  },
  {
    label: 'Dokumentasi',
    value: 'CLEAN_CODE.md',
    note: 'Pedoman arsitektur satu arah, standar TypeScript strict, dan audit kualitas kode.',
  },
];

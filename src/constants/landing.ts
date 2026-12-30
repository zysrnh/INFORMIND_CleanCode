import type { HardwareCategory } from '@/types/hardware';
import type { PopAccentKey } from '@/types/iso';

export type SectionId = 'beranda' | 'about' | 'alur' | 'helper' | 'kontak';

export interface NavItem {
  id: SectionId;
  label: string;
  href: string;
  accent: PopAccentKey;
}

export interface FeatureItem {
  code: string;
  title: string;
  description: string;
  focusCategory: HardwareCategory;
  accent: PopAccentKey;
}

export interface WorkflowStep {
  step: string;
  title: string;
  detail: string;
  accent: PopAccentKey;
}

export interface RoleSummary {
  role: string;
  access: string;
  accent: PopAccentKey;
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
  accent: PopAccentKey;
}

export const SLOT_ACCENT_BY_CATEGORY: Readonly<Record<HardwareCategory, PopAccentKey>> = {
  motherboard: 'mint',
  cpu: 'orange',
  ram: 'lilac',
  storage: 'yellow',
  gpu: 'blue',
  psu: 'yellow',
};

export const HERO_COPY = {
  titleLine1: 'Rakit PC',
  titleLine2: 'Tanpa Takut',
  titleLine3: 'Salah.',
  subtitle: 'Belajar rakit PC lewat simulasi 2.5D. Cek soket, hitung daya, uji POST.',
  idleHint: 'Klik komponen untuk melepasnya. Klik slot + untuk memasang kembali.',
  primaryCta: 'Mulai Rakit PC',
  secondaryCta: 'Lihat Cara Kerja',
  illustrationTitle: 'Ilustrasi Isometrik 2.5D Komponen PC EduRig',
  illustrationAriaLabel:
    'Diagram isometrik diorama perakitan PC interaktif: Motherboard, CPU, RAM, GPU, PSU, SSD NVMe, CPU Cooler, casing, HDD, kipas, kabel, dan pasta termal',
} as const;

export const NAVBAR_COPY = {
  brand: 'edurig',
  glossaryCta: 'Glosarium',
  startCta: 'Mulai Rakit',
} as const;

export const NAV_ITEMS: readonly NavItem[] = [
  { id: 'helper', label: 'Bantuan', href: '#helper', accent: 'mint' },
  { id: 'about', label: 'Tentang', href: '#about', accent: 'blue' },
  { id: 'beranda', label: 'Beranda', href: '#beranda', accent: 'lilac' },
  { id: 'alur', label: 'Eksplorasi', href: '#alur', accent: 'blue' },
  { id: 'kontak', label: 'Kontak', href: '#kontak', accent: 'lilac' },
];

export const LANDING_FEATURES: readonly FeatureItem[] = [
  {
    code: '01',
    title: 'Kanvas Isometric 2.5D',
    description:
      'Visualisasi papan motherboard dan komponen PC berlapis berbasis SVG yang ringan, tajam, dan responsif tanpa beban grafis 3D berat.',
    focusCategory: 'motherboard',
    accent: 'mint',
  },
  {
    code: '02',
    title: 'Cek Kompatibilitas & Daya',
    description:
      'Deteksi otomatis kecocokan soket CPU (AM4/AM5/LGA1700), tipe RAM (DDR4/DDR5), dan total TDP terhadap kapasitas watt PSU.',
    focusCategory: 'cpu',
    accent: 'orange',
  },
  {
    code: '03',
    title: 'Simulasi POST & Diagnosa',
    description:
      'Uji menyalakan PC virtual tahap demi tahap lengkap dengan diagnosa kesalahan apabila ada kabel daya atau komponen yang belum tepat.',
    focusCategory: 'gpu',
    accent: 'blue',
  },
  {
    code: '04',
    title: 'Misi Belajar Terpandu',
    description:
      'Skenario rakitan nyata—mulai dari PC kantor, workstation editing 4K, hingga misi perbaikan PC gagal booting.',
    focusCategory: 'psu',
    accent: 'yellow',
  },
];

export const WORKFLOW_STEPS: readonly WorkflowStep[] = [
  {
    step: '01',
    title: 'Masuk atau Coba Preview',
    detail:
      'Tamu dapat mengeksplorasi pratinjau komponen di Beranda. Login untuk membuka simulator penuh dan menyimpan rakitan.',
    accent: 'yellow',
  },
  {
    step: '02',
    title: 'Pilih Misi atau Mode Bebas',
    detail:
      'Tentukan skenario belajar terpandu dengan target budget dan spesifikasi, atau bereksperimen bebas memilih komponen.',
    accent: 'blue',
  },
  {
    step: '03',
    title: 'Pasang Komponen ke Slot',
    detail:
      'Pasang Motherboard, CPU, RAM, SSD, GPU, dan PSU ke soket isometrik serta sambungkan kabel daya ATX, EPS, dan PCIe.',
    accent: 'orange',
  },
  {
    step: '04',
    title: 'Uji POST & Simpan Build',
    detail:
      'Jalankan simulasi Power-On Self-Test untuk memverifikasi rakitan bebas error, lalu simpan hasilnya ke riwayat akun Anda.',
    accent: 'mint',
  },
];

export const ROLE_SUMMARIES: readonly RoleSummary[] = [
  {
    role: 'Tamu',
    access: 'Akses Beranda, pratinjau slot 2.5D, dan panduan glosarium tanpa simpan rakitan.',
    accent: 'yellow',
  },
  {
    role: 'Siswa / Pengguna',
    access: 'Akses penuh Misi Belajar, Simulator 2.5D, Uji POST, dan Simpan Build.',
    accent: 'blue',
  },
  {
    role: 'Admin / Instruktur',
    access: 'Kelola katalog komponen hardware dan skenario misi melalui dashboard terproteksi.',
    accent: 'lilac',
  },
];

export const LANDING_FAQS: readonly FaqItem[] = [
  {
    id: 'faq-guest',
    question: 'Apakah EduRig bisa dicoba tanpa membuat akun?',
    answer:
      'Bisa. Pengunjung tamu dapat mengeksplorasi pratinjau PC 2.5D dan panduan komponen langsung di Beranda dan Eksplorasi. Untuk menyimpan rakitan dan mengerjakan misi belajar, masuk melalui halaman login.',
  },
  {
    id: 'faq-spec',
    question: 'Apakah butuh laptop spesifikasi tinggi untuk menjalankan 2.5D?',
    answer:
      'Tidak. EduRig merender visual isometrik 2.5D menggunakan Layered Interactive SVG yang ringan sehingga berjalan lancar di browser laptop standar maupun ponsel tanpa GPU 3D berat.',
  },
  {
    id: 'faq-check',
    question: 'Apa saja yang diperiksa oleh sistem validasi EduRig?',
    answer:
      'Engine EduRig memeriksa kecocokan soket CPU dan motherboard (AM4/AM5/LGA1700), tipe RAM (DDR4/DDR5), kelengkapan kabel daya utama, serta total TDP terhadap kapasitas watt PSU.',
  },
  {
    id: 'faq-post',
    question: 'Kenapa simulasi POST bisa gagal atau menampilkan error?',
    answer:
      'Uji POST akan gagal jika komponen inti belum terpasang, soket CPU/RAM tidak cocok, kabel daya ATX/EPS/PCIe belum tersambung, atau kapasitas PSU lebih kecil dari total TDP rakitan.',
  },
  {
    id: 'faq-controls',
    question: 'Bagaimana cara mengontrol tampilan 2.5D di Eksplorasi?',
    answer:
      'Seret kanvas untuk memutar PC 360°, gunakan roda mouse untuk zoom, dan tekan tombol Explode untuk melihat posisi serta fungsi tiap komponen secara terpisah.',
  },
];

export const CONTACT_CHANNELS: readonly ContactChannel[] = [
  {
    label: 'Email Tim',
    value: 'tim.edurig@informind.dev',
    note: 'Untuk pertanyaan teknis, kolaborasi sekolah, atau masukan fitur.',
    accent: 'yellow',
  },
  {
    label: 'Repositori',
    value: 'github.com/zysrnh/INFORMIND_CleanCode',
    note: 'Terbuka untuk audit kode, dokumentasi arsitektur, dan panduan instalasi.',
    accent: 'blue',
  },
  {
    label: 'Dokumentasi',
    value: 'CLEAN_CODE.md',
    note: 'Pedoman arsitektur satu arah, standar TypeScript strict, dan audit kualitas kode.',
    accent: 'mint',
  },
];

export const SECTION_COPY = {
  about: {
    nextLabel: 'Lanjut →',
  },
  workflow: {
    title: 'Empat Langkah dari Pilih Komponen Hingga Uji POST',
    description:
      'Alur terstruktur yang memandu urutan perakitan komputer sekaligus memvalidasi setiap koneksi secara otomatis.',
  },
  helper: {
    title: 'Kenali 6 Komponen Inti & Pertanyaan Umum',
    description:
      'Panduan singkat urutan pemasangan komponen PC beserta jawaban atas pertanyaan yang paling sering diajukan.',
    slotHeading: 'Urutan Perakitan & Fungsi Slot',
    faqHeading: 'Pertanyaan Umum',
  },
  contact: {
    title: 'Hubungi Tim Pengembang',
    description:
      'Untuk masukan fitur, kolaborasi pembelajaran sekolah atau kampus, maupun tinjauan arsitektur kode proyek ini.',
    bannerTitle: 'Siap rakit PC pertamamu sekarang?',
    bannerSubtitle: 'Buka kanvas simulator 2.5D, pasang 6 komponen inti, dan jalankan uji POST.',
    bannerCta: 'Buka Simulator',
    backTopCta: 'Kembali ke Beranda',
  },
} as const;

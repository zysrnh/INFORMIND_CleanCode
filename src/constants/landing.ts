export type SlideId = 'beranda' | 'about' | 'alur' | 'helper' | 'kontak';

export interface NavItem {
  id: SlideId;
  label: string;
}

export interface FeatureItem {
  code: string;
  title: string;
  description: string;
  accentClass: string;
}

export interface WorkflowStep {
  step: string;
  title: string;
  detail: string;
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

export const LANDING_TAGLINE = 'Build with Logic, Test with Care, Master Hardware Anywhere.';

export const NAV_ITEMS: readonly NavItem[] = [
  { id: 'beranda', label: 'Beranda' },
  { id: 'about', label: 'Tentang' },
  { id: 'alur', label: 'Cara Kerja' },
  { id: 'helper', label: 'Bantuan' },
  { id: 'kontak', label: 'Kontak' },
];

export const HERO_METRICS: readonly { label: string; value: string }[] = [
  { label: 'Slot Mekanis', value: '6 Komponen' },
  { label: 'Validasi Real-Time', value: 'Soket · RAM · PSU' },
  { label: 'Grafis 2.5D', value: 'SVG Ringan' },
];

export const LANDING_FEATURES: readonly FeatureItem[] = [
  {
    code: '01 · 2.5D',
    title: 'Kanvas Isometric 2.5D',
    description:
      'Visualisasi papan motherboard dan komponen PC berlapis berbasis SVG yang ringan, tajam, dan responsif tanpa beban grafis 3D berat.',
    accentClass: 'bg-[#231B15] text-[#FAF8F3]',
  },
  {
    code: '02 · ENGINE',
    title: 'Cek Kompatibilitas & Daya',
    description:
      'Deteksi otomatis kecocokan soket CPU (AM4/AM5/LGA1700), tipe RAM (DDR4/DDR5), dan total TDP terhadap kapasitas watt PSU.',
    accentClass: 'bg-[#D95D24] text-[#FAF8F3]',
  },
  {
    code: '03 · POST',
    title: 'Simulasi POST & Troubleshooting',
    description:
      'Uji menyalakan PC virtual tahap demi tahap lengkap dengan diagnosa kesalahan apabila ada kabel daya atau komponen yang belum tepat.',
    accentClass: 'bg-[#3D6B58] text-[#FAF8F3]',
  },
  {
    code: '04 · MISI',
    title: 'Misi Belajar Terpandu',
    description:
      'Skenario rakitan nyata—mulai dari PC kantor, workstation editing 4K, hingga misi perbaikan PC gagal booting.',
    accentClass: 'bg-[#EFECE4] text-[#231B15]',
  },
];

export const WORKFLOW_STEPS: readonly WorkflowStep[] = [
  {
    step: '01',
    title: 'Masuk atau Coba Preview',
    detail:
      'Tamu dapat langsung melihat pratinjau komponen di Beranda. Login untuk membuka simulator penuh dan menyimpan rakitan.',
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

export const LANDING_FAQS: readonly FaqItem[] = [
  {
    id: 'faq-guest',
    question: 'Apakah EduRig bisa dicoba tanpa membuat akun?',
    answer:
      'Bisa. Pengunjung tamu dapat mengeksplorasi pratinjau slot komponen 2.5D dan panduan glosarium langsung di Landing Page. Untuk menyimpan rakitan dan mengerjakan misi tercatat, silakan masuk melalui halaman login.',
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
    label: 'Kompetisi',
    value: 'INFORMIND FEST VOL. II (2026)',
    note: 'Cabang Clean Code Web Programming · Subtema STEM',
  },
  {
    label: 'Email Tim',
    value: 'tim.edurig@informind.dev',
    note: 'Untuk pertanyaan teknis, kolaborasi sekolah, atau masukan fitur.',
  },
  {
    label: 'Repositori',
    value: 'github.com/zysrnh/INFORMIND_CleanCode',
    note: 'Terbuka untuk audit kode, dokumentasi arsitektur, dan panduan run.',
  },
];

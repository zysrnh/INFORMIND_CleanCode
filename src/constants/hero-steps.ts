import { BRAND, SERIES } from './hardware-names';
import type { HeroStep } from '@/types/iso';

export const HERO_STEPS: readonly HeroStep[] = [
  {
    partId: 'motherboard',
    purpose:
      'Papan utama yang menghubungkan prosesor, RAM, penyimpanan, dan kartu grafis agar bisa bertukar data.',
    label: 'Motherboard',
    shortLabel: 'Mobo',
    accent: 'mint',
    model: `${BRAND.asroti} B650M Pro RS WiFi`,
    instruction: `Sejajarkan port I/O ${BRAND.asroti} B650M dengan bagian belakang casing.`,
    slotCenter: { x: 4.2, y: 4.2, z: 0.4 },
  },
  {
    partId: 'cpu',
    purpose:
      'Menjalankan instruksi aplikasi dan mengolah data, mulai dari membuka dokumen sampai menghitung gerakan di dalam gim.',
    label: 'Prosesor (CPU)',
    shortLabel: 'CPU',
    accent: 'orange',
    model: `${BRAND.amb} ${SERIES.cpu} 5 7600`,
    instruction: `Sejajarkan segitiga emas ${SERIES.cpu} 5 7600 dengan tanda di soket AM5.`,
    slotCenter: { x: 3.6, y: 2.7, z: 0.65 },
  },
  {
    partId: 'ram',
    purpose:
      'Menyimpan sementara data yang sedang dipakai prosesor. Kapasitasnya membantu saat kamu membuka banyak aplikasi sekaligus.',
    label: 'Memori (RAM)',
    shortLabel: 'RAM',
    accent: 'lilac',
    model: `${BRAND.kangston} ${SERIES.ram} ${SERIES.ramVariant}`,
    instruction: `Pasang dua modul ${SERIES.ram} DDR5 16 GB di slot A2 dan B2.`,
    slotCenter: { x: 6.2, y: 2.6, z: 0.55 },
  },
  {
    partId: 'gpu',
    purpose: 'Mengolah gambar, video, dan grafis 3D untuk ditampilkan di monitor.',
    label: 'Kartu Grafis (GPU)',
    shortLabel: 'GPU',
    accent: 'blue',
    model: `${BRAND.sapira} ${SERIES.gpu} RX 9060 XT`,
    instruction:
      'Sejajarkan bracket GPU dengan belakang casing. Tekan kartu ke slot PCIe x16, lalu sambungkan daya 8-pin.',
    slotCenter: { x: 3.18, y: 5.31, z: 1.5 },
  },
  {
    partId: 'psu',
    purpose:
      'Mengubah listrik dari stopkontak menjadi daya yang dibutuhkan motherboard, kartu grafis, dan komponen lainnya.',
    label: 'Power Supply (PSU)',
    shortLabel: 'PSU',
    accent: 'yellow',
    model: `${BRAND.kuler} ${SERIES.psu} 650 V3`,
    instruction: `Hubungkan daya ATX, CPU dan GPU dari PSU ${BRAND.kuler} 650 W.`,
    slotCenter: { x: 1.44, y: 9.88, z: 0.95 },
  },
  {
    partId: 'ssd',
    purpose:
      'Menyimpan sistem operasi dan aplikasi. Jalur NVMe membuat data bisa dibaca dengan cepat saat PC dinyalakan.',
    label: 'SSD NVMe M.2',
    shortLabel: 'SSD',
    accent: 'orange',
    model: `${BRAND.kangston} NV3 1 TB`,
    instruction: `Masukkan ${BRAND.kangston} NV3 ke slot M.2 lalu kencangkan sekrupnya.`,
    slotCenter: { x: 3.05, y: 7.25, z: 0.5 },
  },
  {
    partId: 'cooler',
    purpose:
      'Memindahkan panas dari prosesor ke sirip logam. Kipas mengalirkan udara melewati sirip agar prosesor tetap sejuk.',
    label: 'CPU Cooler',
    shortLabel: 'Cooler',
    accent: 'mint',
    model: `${BRAND.amb} ${SERIES.cooler}`,
    instruction: `Pasang ${SERIES.cooler} di atas CPU lalu sambungkan ke CPU_FAN1.`,
    slotCenter: { x: 3.6, y: 2.7, z: 1.25 },
  },
  {
    partId: 'case',
    purpose:
      'Melindungi komponen dan menyediakan dudukan untuk motherboard, kipas, serta penyimpanan.',
    label: 'Casing PC',
    shortLabel: 'Casing',
    accent: 'lilac',
    model: `${BRAND.montek} Angin 100 ARGB`,
    instruction: 'Buka panel kaca untuk memasang atau melepas komponen.',
    slotCenter: { x: 5.4, y: 5.4, z: 3.75 },
  },
  {
    partId: 'hdd',
    purpose: 'Menyimpan banyak file seperti video, foto, dan cadangan data pada piringan magnetik.',
    label: 'Hard disk',
    shortLabel: 'HDD',
    accent: 'mint',
    model: `${BRAND.sigate} ${SERIES.hdd} 2 TB`,
    instruction: `Pasang ${BRAND.sigate} ${SERIES.hdd} di baki 3,5 inci lalu hubungkan kabel data dan daya SATA.`,
    slotCenter: { x: 8.89, y: 10.01, z: 0.52 },
  },

  {
    partId: 'paste',
    purpose:
      'Mengisi celah kecil antara prosesor dan pendingin supaya panas lebih mudah berpindah.',
    label: 'Pasta termal',
    shortLabel: 'Pasta',
    model: `${BRAND.arktik} MX-4`,
    accent: 'blue',
    instruction: 'Oleskan pasta di atas prosesor sebelum memasang pendingin.',
    slotCenter: { x: 3.6, y: 2.7, z: 0.84 },
  },
  {
    partId: 'fans',
    purpose: 'Tiga kipas depan memasukkan udara sejuk ke dalam casing untuk menjaga suhu komponen.',
    label: 'Kipas depan',
    shortLabel: 'Fan depan',
    model: `${BRAND.montek} ARGB`,
    accent: 'lilac',
    instruction: 'Pasang tiga kipas depan pada panel depan casing.',
    slotCenter: { x: 11.32, y: 5.4, z: 1.9 },
  },
  {
    partId: 'rearfan',
    purpose:
      'Kipas belakang membuang udara panas dari area prosesor dan VRM keluar lewat bagian belakang casing.',
    label: 'Kipas belakang',
    shortLabel: 'Fan belakang',
    model: `${BRAND.montek} ARGB 120`,
    accent: 'lilac',
    instruction: 'Pasang kipas pembuangan di dinding belakang casing.',
    slotCenter: { x: -0.5, y: 2.2, z: 2.1 },
  },
  {
    partId: 'topfans',
    purpose:
      'Mengeluarkan udara panas lewat bagian atas casing agar panas tidak terkumpul di sekitar prosesor.',
    label: 'Kipas atas',
    shortLabel: 'Fan atas',
    model: `${BRAND.arktik} P12`,
    accent: 'blue',
    instruction: 'Pasang dua kipas pembuangan di sisi atas casing.',
    slotCenter: { x: 5.4, y: -0.5, z: 1.9 },
  },
  {
    partId: 'cables',
    purpose: 'Menyalurkan daya ke komponen dan membawa data serta sinyal kendali antarperangkat.',
    label: 'Kabel daya',
    shortLabel: 'Kabel',
    model: 'Kabel daya dan data',
    accent: 'blue',
    instruction:
      'Klik satu kabel untuk melepasnya. Pilih tanda + pada soket untuk memasangnya kembali.',
    slotCenter: { x: 9.45, y: 4.8, z: 1.44 },
  },
];

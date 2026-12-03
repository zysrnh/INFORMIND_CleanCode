# INFORMIND_CleanCode
# <Nama Proyek>

Platform edukasi STEM berbasis web untuk mempelajari perakitan PC secara interaktif menggunakan visualisasi isometrik 2.5D (aset 2D berlapis bergaya 3D).

## Latar Belakang & Tujuan

Pemula sering kesulitan memahami detail mekanisme pemasangan komponen PC (seperti arah takik RAM, penanda pin CPU, pengait slot, dan jalur kabel daya) hanya dari teks atau video pasif. Aplikasi ini menyediakan simulasi perakitan langkah demi langkah yang menuntut aksi pengguna di setiap tahap sekaligus menguji pemahaman kompatibilitas perangkat keras.

## Fitur Utama

- **Simulasi Perakitan 2.5D Terarah:** Visualisasi isometrik potong-silang (*cutaway*) agar komponen dan posisi soket terlihat jelas di layar desktop maupun ponsel.
- **Interaksi Mekanis Per Langkah:** Pengguna membuka tuas pengait slot, mencocokkan orientasi atau takik komponen, lalu memasang komponen pada posisi yang tepat.
- **Validasi Kompatibilitas & Daya:** Pemeriksaan kecocokan soket CPU dan motherboard, tipe memori (DDR4/DDR5), serta estimasi kebutuhan daya PSU.
- **Simulasi Kesalahan & Troubleshooting:** Menampilkan konsekuensi kesalahan umum (misalnya RAM tidak terpasang dual-channel atau konektor daya CPU terlewat) agar pengguna memahami penyebab PC gagal menyala.
- **Evaluasi Pemahaman:** Latihan atau kuis singkat setelah tahap perakitan selesai.

## Tech Stack

- **Frontend:** React + TypeScript
- **Styling:** Tailwind CSS
- **Grafis & Animasi:** SVG Isometrik (2.5D) + transisi CSS
- **Linter & Formatter:** ESLint

## Struktur Folder (Rencana)

```text
src/
├── assets/        # Aset SVG isometrik tiap komponen dan layer status
├── components/    # Komponen UI, kanvas simulasi, dan panel langkah
├── data/          # Definisi skema langkah, aturan kompatibilitas, dan soal
├── hooks/         # State management alur perakitan dan validasi
├── types/         # Definisi tipe TypeScript (komponen, slot, step)
└── utils/         # Fungsi bantu kalkulasi daya dan pengecekan aturan
```

## Cara Menjalankan Proyek

### Prasyarat

- Node.js versi 18 atau lebih baru
- npm (atau package manager sejenis)

### Langkah Instalasi

1. Clone repositori ini:

```bash
git clone <url-repositori-github>
cd <nama-folder-proyek>
```

2. Pasang seluruh dependensi:

```bash
npm install
```

3. Jalankan server development:

```bash
npm run dev
```

4. Buka alamat lokal yang muncul di terminal (umumnya `http://localhost:5173`).

### Build Produksi & Cek Linter

- Build untuk produksi:

```bash
npm run build
```

- Jalankan pengecekan linter:

```bash
npm run lint
```
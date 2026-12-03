# EduRig — Simulator Rakit PC Virtual Isometric 2.5D

Platform edukasi STEM berbasis web untuk mempelajari perakitan PC secara interaktif menggunakan visualisasi isometrik 2.5D (_Layered Interactive SVG_), validasi kompatibilitas perangkat keras, estimasi daya PSU, serta simulasi POST (_Power-On Self-Test_) dan _troubleshooting_.

Dikembangkan untuk **INFORMIND FEST VOL. II (2026) — Lomba Clean Code Web Programming (Subtema STEM)**.

## Fitur Utama

- **Kanvas Perakitan Isometric 2.5D:** Visualisasi slot komponen berlapis berbasis SVG yang ringan, tajam di layar desktop maupun ponsel, dan bebas beban aset 3D berat.
- **Interaksi Mekanis Per Langkah:** Membuka tuas pengait soket/slot, mencocokkan orientasi dan takik komponen, memasang komponen ke slot yang tepat, hingga menghubungkan kabel daya (`ATX 24-pin`, `EPS 8-pin`, `PCIe 8-pin`).
- **Validasi Kompatibilitas & Daya:** Pemeriksaan kecocokan soket CPU dan motherboard (`AM4`, `AM5`, `LGA1700`), tipe memori (`DDR4`/`DDR5`), konfigurasi dual-channel, serta kalkulasi total TDP terhadap kapasitas PSU.
- **Simulasi POST & Misi Troubleshooting:** Uji booting virtual tahap demi tahap untuk mendiagnosis kesalahan pemasangan.

## Tech Stack

- **Framework:** Next.js (App Router) + React + TypeScript (`strict: true`)
- **Styling:** Tailwind CSS
- **Grafis & Animasi:** Layered Interactive SVG + Framer Motion
- **Backend / Database (Bertahap + Fallback Lokal):** Supabase (`@supabase/supabase-js`, `@supabase/ssr`)
- **Code Quality:** ESLint (`strictTypeChecked`), Prettier, JSCPD

## Struktur Folder

```text
src/
├── app/            # Routing Next.js (App Router), layout, dan halaman utama
├── components/     # Komponen UI generik dan kanvas simulasi 2.5D
├── engine/         # Pure TypeScript engine: validasi kompatibilitas, daya, dan POST
├── services/       # Layer akses data Supabase + fallback lokal (ServiceResult<T>)
├── hooks/          # Custom hooks orkestrasi state & progres belajar
├── constants/      # Data statis: definisi slot, katalog komponen, misi, preset animasi
├── types/          # Definisi tipe TypeScript (discriminated union & kontrak hasil)
└── lib/            # Utilitas kecil lintas-layer (assertNever, ServiceResult helper)
public/
└── sprites/        # Aset SVG isometrik ringan
supabase/
└── migrations/     # Skema dan seed SQL Supabase
```

Panduan standar pengkodean dan batasan dependensi antar-layer diatur lengkap di [CLEAN_CODE.md](./CLEAN_CODE.md).

## Prasyarat & Variabel Lingkungan

- Node.js versi 18 atau lebih baru (disarankan v20+)
- npm

Salin `.env.example` menjadi `.env.local` bila ingin menghubungkan Supabase:

```bash
cp .env.example .env.local
```

Variabel yang digunakan:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

## Cara Menjalankan Proyek

1. Pasang seluruh dependensi:

```bash
npm install
```

2. Jalankan server development:

```bash
npm run dev
```

3. Buka `http://localhost:3000` di browser.

## Perintah Build & Cek Kualitas Kode

- Cek linter (0 error & 0 warning): `npm run lint`
- Cek tipe TypeScript: `npm run typecheck`
- Cek format Prettier: `npm run format:check`
- Cek duplikasi kode (target JSCPD ≤ 10%): `npm run dup`
- Jalankan seluruh pemeriksaan sekaligus: `npm run check`
- Build produksi: `npm run build`

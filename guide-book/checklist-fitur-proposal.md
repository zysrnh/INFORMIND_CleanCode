# Checklist fitur EduRig berdasarkan proposal

Acuan fitur adalah PDF yang diberikan pengguna, `C:/Users/ADVAN/Downloads/Template Laporan Karya - Lomba Clean Code (Informind Fest Vol. II).pdf`, berisi proposal EduRig tim ZeroGravity sepanjang 14 halaman. Ruang lingkup dibatasi pada fitur dalam dokumen tersebut. Penambahan fitur di luar proposal tidak termasuk pekerjaan yang disetujui.

Checklist ini berdasarkan pembacaan kode lokal. Status **Sudah** berarti implementasi dan hubungan ke antarmukanya ditemukan. Status tersebut belum menyatakan lolos pengujian browser, build, atau integrasi produksi. **Sebagian** berarti fondasi tersedia tetapi alur dalam proposal belum lengkap. **Belum** berarti implementasinya tidak ditemukan di proyek.

## Checklist produk

| Status | Fitur dalam proposal | Acuan proposal | Kondisi kode saat diperiksa |
| --- | --- | --- | --- |
| Sudah | Landing page berisi beranda, tentang, cara kerja, bantuan/FAQ, dan kontak | 4.2 butir 1, hlm. 12 | `src/components/landing/LandingDeck.tsx` menghubungkan kelima bagian. FAQ memiliki interaksi buka/tutup. Kontak berupa informasi statis. |
| Sebagian | Preview isometrik 2.5D untuk tamu dengan batas akses | 4.2 butir 2, hlm. 12 | Preview tersedia, tetapi `HeroCopy.tsx` dan `WorkflowPanels.tsx` juga menyediakan aksi rakit dan daya. Pembatasan tamu sesuai proposal belum diterapkan. |
| Belum | Pengecekan sesi autentikasi saat pengguna masuk ke aplikasi | 4.2 butir 1, hlm. 12 | Halaman dan layout tidak memeriksa sesi. |
| Belum | Masuk/pendaftaran akun dan verifikasi email-password lewat Supabase | 4.2 butir 2–3, hlm. 12 | Route `/login`, UI akun, dan integrasi Supabase Auth belum ditemukan. |
| Belum | Pembedaan siswa dan admin/instruktur serta pengalihan sesuai peran | 4.2 butir 3–5, hlm. 12 | Belum ditemukan pembacaan role atau navigasi berdasarkan role. |
| Belum | Mengunci simulator penuh dan misi bagi tamu, lalu mengarahkan ke login | 4.2 butir 2, hlm. 12 | `/simulator` langsung merender `AssemblySimulator`; tombol landing juga langsung menuju route tersebut. |
| Sudah | Workbench perakitan isometrik 2.5D dengan SVG berlapis | 2.3, hlm. 6 | `src/components/simulator/canvas/BuildCanvas.tsx` merender casing dan komponen melalui SVG serta `HardwareModel`. |
| Sudah | Memilih dan memasang motherboard, CPU, RAM, GPU, storage, dan PSU | 2.3, hlm. 6; 4.2 butir 5, hlm. 12 | Katalog, `useAssembly`, dan reducer terhubung ke simulator. Alur pemasangan saat ini berurutan. |
| Sudah | Interaksi pemasangan dan animasi snap-to-socket | 2.3, hlm. 6 | `GhostPart.tsx` menangani drag/tap, reducer memasang ke slot aktif, dan kanvas menampilkan animasi pemasangan. |
| Sebagian | Katalog komponen dinamis dari Supabase | 3.1, hlm. 8; 4.2 butir 5, hlm. 12 | Katalog dapat dipilih, tetapi berasal dari `DEFAULT_HARDWARE_CATALOG` dalam `src/constants/catalog.ts`. Service dan sumber database belum tersedia. |
| Sudah | Validasi kecocokan soket CPU–motherboard secara real-time | 2.3.1, hlm. 6–7; 4.2 butir 6, hlm. 13 | `checkCpuSocket` dipanggil oleh `evaluateBuild` dan saat pemasangan komponen. |
| Sudah | Validasi tipe RAM terhadap motherboard | 2.3.1, hlm. 6–7; 4.2 butir 6, hlm. 13 | `checkRamType` membandingkan tipe memori dan memberi alasan serta saran perbaikan. |
| Sudah | Estimasi kebutuhan daya dan perbandingan kapasitas PSU | 1.3, hlm. 3; 4.2 butir 6, hlm. 13 | `calculatePowerDraw` menghitung total dan rekomendasi PSU; `PowerMeter` dan aturan kompatibilitas menampilkan hasil. Ini perhitungan simulasi berdasarkan data katalog. |
| Sudah | Pesan edukatif ketika pilihan komponen tidak sesuai | 2.3.1, hlm. 6–7 | `StepPanel` menampilkan pesan kesalahan dan `remediation` dari aturan kompatibilitas serta feedback pemasangan. |
| Sudah | Simulasi POST dengan log booting bertahap dan hasil berhasil/gagal | 2.3.1, hlm. 7; 4.2 butir 6, hlm. 13 | `simulatePost`, `usePostSequence`, dan `PostConsole` saling terhubung. Pemeriksaan mencakup daya, CPU, RAM, GPU, dan storage. |
| Sebagian | Diagnosis kegagalan dan perbaikan rakitan untuk mencoba kembali | 4.2 butir 6, hlm. 13 | Diagnosis dan ulang POST tersedia. Namun reducer simulator belum memiliki aksi lepas/ganti komponen terpasang. Pada kegagalan seperti PSU kurang, perbaikan saat ini memerlukan reset rakitan. POST di UI juga baru tersedia setelah langkah pemasangan dan kabel selesai. |
| Sebagian | Mode misi terpandu melalui `/missions` | 2.3.1, hlm. 7; 4.2 butir 5, hlm. 12 | Data tiga misi tersedia dalam `src/constants/missions.ts`, tetapi belum diimpor ke alur UI. Route, pemilihan misi, evaluasi keberhasilan, dan integrasi simulator belum tersedia. |
| Sebagian | Misi PC standar kantor, PC editing, dan perbaikan PC gagal booting | 2.3.1, hlm. 7 | Ketiga deskripsi dan constraint ada sebagai data statis. Belum menjadi latihan yang bisa dijalankan, termasuk keadaan awal rusak untuk misi troubleshooting. |
| Belum | Menyimpan progres latihan ke database | 2.3, hlm. 6 | State simulator tersimpan sementara dalam React. Tidak ditemukan penyimpanan progres ke Supabase. |
| Belum | Menyimpan konfigurasi rakitan setelah POST berhasil | 4.2 butir 7, hlm. 13 | Belum ada tombol simpan, `builds.service.ts`, atau operasi database. |
| Belum | Membuka kembali riwayat rakitan di `/builds` | 4.2 butir 7, hlm. 13 | Route dan tampilan riwayat belum tersedia. |
| Belum | Dashboard `/admin` untuk admin/instruktur | 4.2 butir 4, hlm. 12 | Route dan dashboard belum tersedia. |
| Belum | Admin menambah, mengubah, dan menghapus katalog hardware | 4.2 butir 4, hlm. 12 | Belum ada form, operasi CRUD, atau penyimpanan katalog dinamis. |
| Belum | Admin menambah, mengubah, dan menghapus skenario misi | 4.2 butir 4, hlm. 12 | Belum ada form atau operasi CRUD misi. |
| Belum | Proteksi akses admin dan data dengan autentikasi, otorisasi, dan Supabase RLS | 4.2 butir 4, hlm. 12 | Belum ditemukan guard akses, schema database, atau kebijakan RLS dalam repository. Kondisi layanan Supabase eksternal belum diperiksa. |

## Checklist pendukung teknis yang disebut proposal

| Status | Komitmen proposal | Bukti dan batas pemeriksaan |
| --- | --- | --- |
| Sudah | Next.js App Router, TypeScript strict, Tailwind, SVG, dan Framer Motion | Dependensi, konfigurasi, dan pemakaian ditemukan. |
| Sebagian | Arsitektur modular UI → hooks → engine/services | `components`, `hooks`, `engine`, `types`, `constants`, dan `lib` tersedia. Layer `services` belum tersedia. Nama hook boleh berbeda selama tanggung jawabnya terpenuhi. |
| Sebagian | Supabase PostgreSQL dan Auth | Paket Supabase tercantum dalam `package.json`; implementasi client, query, dan schema belum ditemukan. |
| Sebagian | `ServiceResult<T>` untuk penanganan hasil dan error akses data | Tipe dan helper ada di `src/types/result.ts` serta `src/lib/result.ts`; belum digunakan pada service data. |
| Sebagian | Responsif di desktop dan mobile | Tersedia breakpoint, layout mobile, serta kontrol responsif. Pengujian visual lintas ukuran layar dan pengukuran performa belum dilakukan dalam audit ini. |
| Sebagian | Clean Code, ESLint, Prettier, JSCPD, dan nol warning/error | Konfigurasi dan perintah pemeriksaan tersedia. Audit ini belum menjalankan pemeriksaan kualitas, sehingga hasil kelulusannya belum dinyatakan. |

## Batas ruang lingkup dan hal yang perlu diselaraskan

- Jadikan proposal PDF ini patokan fitur berikutnya. README dan rancangan lama tidak menambah ruang lingkup secara otomatis.
- Proposal menjelaskan preview tamu sebagai read-only dan mewajibkan login untuk simulator penuh. Perilaku publik saat ini perlu diselaraskan dengan ketentuan tersebut.
- Preview landing dan simulator penuh memakai alur state berbeda. Keberadaan aksi lepas komponen pada preview tidak berarti fitur perbaikan di `/simulator` sudah lengkap.
- Kebutuhan instruktur untuk memantau progres disebut di bagian persona 2.2. Penyimpanan progres termasuk cakupan, tetapi proposal belum merinci dashboard analitik atau bentuk pelaporannya. Jangan menambahkan fitur analitik tanpa penetapan lebih lanjut.
- Data `EVALUATION_QUIZ` ditemukan di kode, tetapi kuis bukan fitur eksplisit dalam proposal ini. Kuis tidak dimasukkan sebagai pekerjaan yang harus diselesaikan.
- Checklist ini tidak mengubah kode aplikasi atau menghapus fitur yang sudah ada.

## Urutan penyelesaian dalam cakupan proposal

1. Siapkan schema dan akses Supabase untuk akun, role, katalog, misi, progres, dan rakitan, termasuk RLS.
2. Hubungkan login/pendaftaran, pengecekan sesi, serta batas akses tamu, siswa, dan admin.
3. Hubungkan katalog dinamis dan lengkapi alur perbaikan rakitan setelah diagnosis POST.
4. Aktifkan tiga misi beserta evaluasi dan penyimpanan progresnya.
5. Tambahkan penyimpanan rakitan setelah POST berhasil dan halaman riwayat.
6. Selesaikan dashboard admin serta CRUD katalog dan misi.
7. Verifikasi seluruh alur peran, tampilan responsif, performa, dan pemeriksaan Clean Code.

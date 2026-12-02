# CLEAN_CODE.md — Pedoman Resmi Tim EduRig

> **EduRig** — Simulator Rakit PC Virtual Isometric 2.5D
> **Lomba:** INFORMIND FEST VOL. II — Clean Code Web Programming (Subtema STEM)
> **Stack:** Next.js (App Router) · TypeScript `strict: true` · Tailwind CSS · Supabase (`@supabase/supabase-js`, `@supabase/ssr`) · Layered Interactive SVG · Framer Motion

Dokumen ini **mengikat** seluruh anggota tim. Kode yang melanggar aturan di sini **tidak boleh di-merge**.

**Target internal (lebih ketat dari syarat lomba):**

| Metrik | Syarat Lomba | Target Tim |
| --- | --- | --- |
| JSCPD (duplikasi) | ≤ 50% | **≤ 10%** |
| ESLint error & warning | — | **0** |
| `tsc --noEmit` error | — | **0** |
| `eslint-disable` / `@ts-ignore` | Dilarang agresif | **0** |
| `any` eksplisit | — | **0** |
| Runtime error saat demo | Bebas bug | **0** |

---

## 1. Prinsip Utama & Arsitektur Proyek

### 1.1 Lima Prinsip Utama

1. **Separation of Concerns** — UI, logika bisnis, akses data, dan konfigurasi hidup di folder yang berbeda.
2. **Data-driven, bukan copy-paste** — slot isometrik, katalog komponen, dan aturan kompatibilitas didefinisikan sebagai **data**, lalu dirender/dievaluasi oleh **satu** komponen/fungsi generik.
3. **Pure engine** — validasi kompatibilitas dan simulasi POST adalah fungsi murni TypeScript: tanpa React, tanpa Next.js, tanpa Supabase, tanpa side effect.
4. **Type-safe sampai ujung** — tidak ada `any`; data dari Supabase dipetakan ke tipe domain di layer `services/`.
5. **Fail explicitly** — error ditangani dan dikembalikan sebagai nilai (`ServiceResult`), bukan ditelan atau dilempar sembarangan.

### 1.2 Struktur Folder

```
edurig/
├── src/
│   ├── app/                      # Routing Next.js (App Router) — tipis, hanya komposisi
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── simulator/
│   │   │   └── page.tsx
│   │   └── api/                  # Route handlers (jika perlu)
│   ├── components/
│   │   ├── ui/                   # Primitif generik: Button, Modal, Badge
│   │   ├── simulator/            # BuildCanvas, IsometricSlot, ComponentCatalog, PostConsole
│   │   └── layout/               # Header, Sidebar
│   ├── engine/                   # PURE TypeScript (tanpa React/Next/Supabase)
│   │   ├── compatibility/        # rules.ts, evaluate-build.ts
│   │   ├── post/                 # simulate-post.ts, post-steps.ts
│   │   └── power/                # calculate-power-draw.ts
│   ├── services/                 # Satu-satunya layer yang bicara ke Supabase
│   │   ├── components.service.ts
│   │   └── builds.service.ts
│   ├── hooks/                    # useBuild, useComponentCatalog, useSlotSelection
│   ├── constants/                # slots.ts, animation.ts, post-messages.ts
│   ├── types/                    # hardware.ts, build.ts, result.ts, database.ts
│   └── lib/                      # Util lintas-layer: supabase/client.ts, supabase/server.ts, env.ts, format.ts
├── supabase/
│   └── migrations/               # Skema & seed SQL
├── public/
│   └── sprites/                  # Aset SVG ringan
├── .env.example
├── .jscpd.json
├── eslint.config.mjs
├── CLEAN_CODE.md
└── README.md
```

### 1.3 Tanggung Jawab Tiap Folder

| Folder | Boleh | Dilarang |
| --- | --- | --- |
| `app/` | Routing, metadata, komposisi komponen, Server Component fetch lewat `services/` | Logika bisnis, query Supabase langsung, JSX berulang |
| `components/` | Render UI, menerima data lewat props/hooks | Query Supabase, aturan kompatibilitas, `fetch` langsung |
| `engine/` | Fungsi murni: input → output | Import `react`, `next/*`, `@supabase/*`; akses `window`/`document`; `Date.now()`/`Math.random()` tanpa injeksi |
| `services/` | Query Supabase, mapping row → tipe domain, konversi error | Import komponen/hooks React, logika UI |
| `hooks/` | State & orkestrasi (menghubungkan `services/` + `engine/` ke UI) | Markup JSX, query Supabase mentah |
| `constants/` | Data statis (definisi slot, preset animasi, teks POST) | Logika/fungsi dengan side effect |
| `types/` | `interface`, `type`, union, tipe turunan | Kode runtime (kecuali type guard kecil) |
| `lib/` | Util kecil lintas-layer, inisialisasi client | Logika domain PC |

### 1.4 Arah Dependensi (satu arah, tidak boleh melingkar)

```
app → components → hooks → services ─┐
                      │              ├→ types, constants, lib
                      └→ engine ─────┘
```

- `engine/` dan `types/` **tidak boleh** meng-import layer di atasnya.
- `components/` **tidak boleh** meng-import `services/` langsung — lewat `hooks/` (atau Server Component di `app/`).
- Import antar-folder memakai alias `@/` (contoh: `@/engine/compatibility/evaluate-build`), bukan `../../../`.

---

## 2. Naming Conventions

| Objek | Aturan | Contoh |
| --- | --- | --- |
| Folder | `kebab-case`, huruf kecil | `components/simulator`, `engine/compatibility` |
| File komponen React | `PascalCase.tsx`, satu komponen utama per file | `IsometricSlot.tsx`, `BuildCanvas.tsx` |
| File non-komponen | `kebab-case.ts`, tambahkan sufiks peran bila perlu | `evaluate-build.ts`, `components.service.ts`, `slots.ts` |
| Custom hook (file & fungsi) | Awalan `use`, `camelCase` | `useBuild.ts` → `useBuild()` |
| Variabel & fungsi | `camelCase`, **kata kerja** untuk fungsi | `calculatePowerDraw()`, `selectedCpu` |
| Type / Interface | `PascalCase`, **tanpa prefix `I`** | `Hardware`, `SlotDefinition`, `BuildState` |
| Props komponen | `NamaKomponenProps` | `IsometricSlotProps` |
| Konstanta global | `UPPER_SNAKE_CASE` | `SLOT_DEFINITIONS`, `MAX_PSU_HEADROOM` |
| Enum-like | Gunakan union string literal, **bukan** `enum` | `type CpuSocket = 'AM5' \| 'LGA1700'` |
| Boolean | Awalan `is` / `has` / `can` / `should` | `isCompatible`, `hasGpu`, `canSnap` |
| Event handler | `handle` + aksi (di komponen), `on` + aksi (di props) | `handleSlotClick`, `onSlotSelect` |

**Larangan penamaan:** singkatan tidak jelas (`cmp`, `tmp`, `d`, `res`), nama generik (`data`, `info`, `handleStuff`, `utils.ts` yang menampung segalanya), dan campuran bahasa dalam satu identifier. **Kode (identifier) memakai Bahasa Inggris**; teks yang tampil ke pengguna boleh Bahasa Indonesia dan disimpan di `constants/`.

---

## 3. Standar Penulisan Kode (Do's & Don'ts)

### 3.1 Data-driven Rendering Slot Isometrik

Setiap slot (CPU, RAM, GPU, dst.) **dilarang** ditulis sebagai blok JSX sendiri-sendiri. Definisikan sebagai data, render dengan satu komponen.

**Bad — JSX berulang (memicu JSCPD tinggi):**

```tsx
export function BuildCanvas({ build, onSelect }: BuildCanvasProps) {
  return (
    <svg viewBox="0 0 800 600">
      <g transform="translate(400 260)" onClick={() => onSelect('motherboard')}>
        {build.motherboard && <image href={build.motherboard.sprite} width={320} />}
      </g>
      <g transform="translate(400 180)" onClick={() => onSelect('cpu')}>
        {build.cpu && <image href={build.cpu.sprite} width={64} />}
      </g>
      <g transform="translate(300 200)" onClick={() => onSelect('ram')}>
        {build.ram && <image href={build.ram.sprite} width={48} />}
      </g>
      {/* ...GPU, PSU, storage, dst. disalin dengan pola yang sama */}
    </svg>
  );
}
```

**Good — satu definisi data, satu komponen:**

```ts
// src/constants/slots.ts
import type { HardwareCategory } from '@/types/hardware';

export interface SlotDefinition {
  category: HardwareCategory;
  x: number;
  y: number;
  width: number;
  layer: number;
}

export const SLOT_DEFINITIONS: readonly SlotDefinition[] = [
  { category: 'motherboard', x: 400, y: 260, width: 320, layer: 0 },
  { category: 'cpu', x: 400, y: 180, width: 64, layer: 1 },
  { category: 'ram', x: 300, y: 200, width: 48, layer: 1 },
  { category: 'gpu', x: 400, y: 340, width: 220, layer: 2 },
  { category: 'storage', x: 520, y: 300, width: 72, layer: 1 },
  { category: 'psu', x: 600, y: 440, width: 160, layer: 0 },
];
```

```tsx
// src/components/simulator/IsometricSlot.tsx
import { motion } from 'framer-motion';
import { SNAP_TRANSITION } from '@/constants/animation';
import type { SlotDefinition } from '@/constants/slots';
import type { Hardware } from '@/types/hardware';

interface IsometricSlotProps {
  slot: SlotDefinition;
  installed: Hardware | null;
  onSelect: (category: SlotDefinition['category']) => void;
}

export function IsometricSlot({ slot, installed, onSelect }: IsometricSlotProps) {
  return (
    <motion.g
      transform={`translate(${slot.x} ${slot.y})`}
      onClick={() => onSelect(slot.category)}
      transition={SNAP_TRANSITION}
      animate={{ opacity: installed ? 1 : 0.4 }}
    >
      {installed && <image href={installed.spriteUrl} width={slot.width} />}
    </motion.g>
  );
}
```

```tsx
// src/components/simulator/BuildCanvas.tsx
import { SLOT_DEFINITIONS } from '@/constants/slots';
import { IsometricSlot } from './IsometricSlot';
import type { BuildState } from '@/types/build';
import type { HardwareCategory } from '@/types/hardware';

interface BuildCanvasProps {
  build: BuildState;
  onSelect: (category: HardwareCategory) => void;
}

export function BuildCanvas({ build, onSelect }: BuildCanvasProps) {
  return (
    <svg viewBox="0 0 800 600" role="img" aria-label="Simulasi rakit PC">
      {SLOT_DEFINITIONS.map((slot) => (
        <IsometricSlot
          key={slot.category}
          slot={slot}
          installed={build[slot.category]}
          onSelect={onSelect}
        />
      ))}
    </svg>
  );
}
```

**Aturan turunan:**

- Katalog komponen (daftar CPU, GPU, dst.) dirender dengan `.map()` dari array data — satu `CatalogCard` untuk semua kategori.
- Preset animasi Framer Motion (`SNAP_TRANSITION`, `FADE_IN`) ditaruh di `constants/animation.ts`, **tidak** ditulis ulang di tiap komponen.
- Aturan kompatibilitas adalah **array of rules** (lihat 3.2), bukan rangkaian `if` panjang.
- Menemukan pola yang disalin ≥ 2 kali → **ekstrak** menjadi komponen / hook / service / fungsi engine **pada PR yang sama**.

### 3.2 Fungsi Kecil, Single Responsibility, Early Return

**Aturan:** satu fungsi = satu tugas · maksimal **±30 baris** · maksimal **2 level nesting** · maksimal **3 parameter** (lebih dari itu pakai objek) · **wajib early return**, bukan `else` bertingkat.

**Bad — nesting dalam, banyak tanggung jawab:**

```ts
export function checkBuild(cpu: Cpu | null, mobo: Motherboard | null, ram: Ram | null) {
  const errors: string[] = [];
  if (cpu) {
    if (mobo) {
      if (cpu.socket !== mobo.socket) {
        errors.push('Socket tidak cocok');
      } else {
        if (ram) {
          if (ram.type !== mobo.ramType) {
            errors.push('Tipe RAM tidak cocok');
          }
        }
      }
    }
  }
  return errors;
}
```

**Good — aturan sebagai data, tiap rule kecil, early return:**

```ts
// src/engine/compatibility/rules.ts
import type { BuildState } from '@/types/build';

export interface CompatibilityIssue {
  code: 'CPU_SOCKET_MISMATCH' | 'RAM_TYPE_MISMATCH' | 'PSU_INSUFFICIENT';
  message: string;
}

export type CompatibilityRule = (build: BuildState) => CompatibilityIssue | null;

const checkCpuSocket: CompatibilityRule = ({ cpu, motherboard }) => {
  if (!cpu || !motherboard) return null;
  if (cpu.socket === motherboard.socket) return null;

  return {
    code: 'CPU_SOCKET_MISMATCH',
    message: `Socket CPU ${cpu.socket} tidak cocok dengan motherboard ${motherboard.socket}.`,
  };
};

const checkRamType: CompatibilityRule = ({ ram, motherboard }) => {
  if (!ram || !motherboard) return null;
  if (ram.memoryType === motherboard.memoryType) return null;

  return {
    code: 'RAM_TYPE_MISMATCH',
    message: `RAM ${ram.memoryType} tidak didukung motherboard (${motherboard.memoryType}).`,
  };
};

export const COMPATIBILITY_RULES: readonly CompatibilityRule[] = [
  checkCpuSocket,
  checkRamType,
];
```

```ts
// src/engine/compatibility/evaluate-build.ts
import { COMPATIBILITY_RULES, type CompatibilityIssue } from './rules';
import type { BuildState } from '@/types/build';

export function evaluateBuild(build: BuildState): CompatibilityIssue[] {
  return COMPATIBILITY_RULES.flatMap((rule) => {
    const issue = rule(build);
    return issue ? [issue] : [];
  });
}
```

Menambah aturan baru = menambah satu fungsi + satu entri array. Tidak ada `if` baru di `evaluateBuild`.

**Simulasi POST** mengikuti pola yang sama: daftar `POST_STEPS` (data) + `simulatePost(build)` (pure) yang mengembalikan `PostResult` — tanpa `setTimeout`/`console.log` di dalam engine. Penjadwalan animasi/delay dilakukan di hook.

### 3.3 Type Safety Ketat

**Aturan:** `strict: true` + `noUncheckedIndexedAccess: true` di `tsconfig.json` · **dilarang `any`** (gunakan `unknown` + narrowing) · dilarang `as` untuk "memaksa" tipe (kecuali di mapper `services/` yang tervalidasi) · gunakan **discriminated union** untuk kategori hardware · gunakan `assertNever` untuk exhaustive check.

**Bad:**

```ts
interface Hardware {
  type: string;
  specs: any;
}

function describe(hw: Hardware) {
  if (hw.type === 'cpu') return `${hw.specs.cores} core`;
  if (hw.type === 'ram') return `${hw.specs.sizeGb} GB`;
  return '';
}
```

**Good:**

```ts
// src/types/hardware.ts
export type CpuSocket = 'AM4' | 'AM5' | 'LGA1700';
export type MemoryType = 'DDR4' | 'DDR5';

interface HardwareBase {
  id: string;
  name: string;
  priceIdr: number;
  tdpWatt: number;
  spriteUrl: string;
}

export interface Cpu extends HardwareBase {
  category: 'cpu';
  socket: CpuSocket;
  cores: number;
}

export interface Motherboard extends HardwareBase {
  category: 'motherboard';
  socket: CpuSocket;
  memoryType: MemoryType;
}

export interface Ram extends HardwareBase {
  category: 'ram';
  memoryType: MemoryType;
  sizeGb: number;
}

export interface Gpu extends HardwareBase {
  category: 'gpu';
  vramGb: number;
  lengthMm: number;
}

export interface Psu extends HardwareBase {
  category: 'psu';
  wattage: number;
}

export interface Storage extends HardwareBase {
  category: 'storage';
  capacityGb: number;
}

export type Hardware = Cpu | Motherboard | Ram | Gpu | Psu | Storage;
export type HardwareCategory = Hardware['category'];
```

```ts
// src/lib/assert-never.ts
export function assertNever(value: never): never {
  throw new Error(`Unhandled case: ${JSON.stringify(value)}`);
}
```

```ts
// src/lib/describe-hardware.ts
import { assertNever } from './assert-never';
import type { Hardware } from '@/types/hardware';

export function describeHardware(hw: Hardware): string {
  switch (hw.category) {
    case 'cpu':
      return `${hw.cores} core · ${hw.socket}`;
    case 'motherboard':
      return `${hw.socket} · ${hw.memoryType}`;
    case 'ram':
      return `${hw.sizeGb} GB ${hw.memoryType}`;
    case 'gpu':
      return `${hw.vramGb} GB VRAM`;
    case 'psu':
      return `${hw.wattage} W`;
    case 'storage':
      return `${hw.capacityGb} GB`;
    default:
      return assertNever(hw);
  }
}
```

Jika kategori baru ditambahkan tapi `switch` belum diperbarui, `tsc` langsung gagal — bug tertangkap sebelum runtime.

### 3.4 Error Handling Konsisten di Layer `services/`

**Aturan:** semua fungsi di `services/` mengembalikan `ServiceResult<T>` · tidak ada `throw` ke luar service · tidak ada `data` yang dipakai tanpa cek `error` · row database **selalu** dipetakan ke tipe domain lewat mapper · UI menampilkan state `loading` / `error` / `empty` secara eksplisit.

**Bad:**

```ts
export async function getCpus() {
  const { data } = await supabase.from('components').select('*').eq('category', 'cpu');
  return data as any;
}
```

**Good:**

```ts
// src/types/result.ts
export interface ServiceError {
  code: 'NOT_FOUND' | 'UNAUTHORIZED' | 'NETWORK' | 'UNKNOWN';
  message: string;
}

export type ServiceResult<T> =
  | { ok: true; data: T }
  | { ok: false; error: ServiceError };
```

```ts
// src/lib/result.ts
import type { ServiceError, ServiceResult } from '@/types/result';

export const success = <T>(data: T): ServiceResult<T> => ({ ok: true, data });
export const failure = <T>(error: ServiceError): ServiceResult<T> => ({ ok: false, error });
```

```ts
// src/services/components.service.ts
import type { SupabaseClient } from '@supabase/supabase-js';
import { failure, success } from '@/lib/result';
import { mapComponentRow, toServiceError } from './mappers';
import type { Database } from '@/types/database';
import type { Hardware, HardwareCategory } from '@/types/hardware';
import type { ServiceResult } from '@/types/result';

export async function fetchComponentsByCategory(
  client: SupabaseClient<Database>,
  category: HardwareCategory,
): Promise<ServiceResult<Hardware[]>> {
  const { data, error } = await client
    .from('components')
    .select('*')
    .eq('category', category);

  if (error) return failure(toServiceError(error));
  if (data.length === 0) return success([]);

  return success(data.map(mapComponentRow));
}
```

Pemakaian di hook:

```ts
const result = await fetchComponentsByCategory(client, category);
if (!result.ok) {
  setStatus({ kind: 'error', message: result.error.message });
  return;
}
setStatus({ kind: 'ready', items: result.data });
```

**Supabase client:** `lib/supabase/client.ts` (browser, `createBrowserClient`) dan `lib/supabase/server.ts` (server, `createServerClient` + cookies) — **dua file terpisah, tidak boleh dicampur**. Hanya `NEXT_PUBLIC_SUPABASE_URL` dan `NEXT_PUBLIC_SUPABASE_ANON_KEY` yang boleh dipakai di client; **service-role key tidak boleh ada di repo maupun bundle client**.

### 3.5 Aturan Komponen & Hooks

- Komponen **presentasional** (menerima props, merender) dipisah dari **logika** (hook). Komponen > ±120 baris → pecah.
- State kompleks (build PC: pilih/lepas komponen) memakai `useReducer` di dalam `useBuild`; reducer-nya fungsi murni di `engine/` atau `hooks/` yang bisa dites tanpa React.
- Dilarang `useEffect` untuk hal yang bisa dihitung langsung saat render (gunakan `useMemo` untuk hasil `evaluateBuild`/`calculatePowerDraw` yang berat).
- Gunakan `"use client"` **hanya** pada komponen yang butuh interaktivitas/Framer Motion; default Server Component.
- Tidak ada *magic number* / *magic string* — angka dan teks bermakna masuk `constants/`.
- Komentar menjelaskan **mengapa**, bukan **apa**. Nama yang baik lebih utama daripada komentar.

### 3.6 Ringkasan Do's & Don'ts

| Do | Don't |
| --- | --- |
| Render slot & katalog dengan `.map()` dari data | Menyalin blok JSX per komponen hardware |
| Early return, nesting ≤ 2 | `if/else` bertingkat |
| Discriminated union + `assertNever` | `any`, `string` bebas untuk kategori |
| Service mengembalikan `ServiceResult` | `data as any`, mengabaikan `error` |
| Engine murni, bisa dites mandiri | Memanggil Supabase/DOM dari engine |
| Konstanta bernama di `constants/` | Angka/teks ajaib tersebar di JSX |
| Perbaiki akar masalah lint/type | `// eslint-disable`, `// @ts-ignore`, mengubah rule agar lolos |

---

## 4. Linting, Formatting, & Git Workflow

### 4.1 ESLint, TypeScript, Prettier

- **ESLint:** `eslint-config-next` (`core-web-vitals`) + `typescript-eslint` (`strictTypeChecked` / minimal `recommendedTypeChecked`). Rule yang aktif **tidak boleh dilonggarkan**.
- **TypeScript:** `strict: true`, `noUncheckedIndexedAccess: true`, `noImplicitReturns: true`, `noUnusedLocals: true`, `noUnusedParameters: true`.
- **Prettier:** satu konfigurasi bersama (`singleQuote`, `semi`, `trailingComma: 'all'`, `printWidth: 100`).

Script wajib di `package.json`:

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "lint": "eslint . --max-warnings=0",
    "typecheck": "tsc --noEmit",
    "format": "prettier --write .",
    "format:check": "prettier --check .",
    "dup": "jscpd src --threshold 10",
    "check": "npm run lint && npm run typecheck && npm run format:check && npm run dup && npm run build"
  }
}
```

### 4.2 Integritas Linter (Anti-Diskualifikasi)

1. **Dilarang** menambah `// eslint-disable`, `/* eslint-disable */`, `// @ts-ignore`, `// @ts-nocheck`. Target resmi tim: **0 kemunculan** (`grep -rnE "eslint-disable|@ts-ignore|@ts-nocheck" src` harus kosong).
2. **Dilarang** mengubah `eslint.config.mjs`, `tsconfig.json`, atau `.jscpd.json` untuk melonggarkan aturan, mematikan rule, menaikkan batas, atau mengecualikan folder `src/` dari pemindaian. Perubahan konfigurasi hanya boleh **memperketat** dan harus lewat PR dengan alasan tertulis.
3. Folder yang boleh di-ignore hanya artefak build: `node_modules`, `.next`, `coverage`, `public`.
4. Warning = error. Setiap warning diselesaikan dari akarnya (perbaiki tipe, ekstrak fungsi, hapus kode mati) — bukan disembunyikan.
5. Library pihak ketiga tanpa tipe: buat deklarasi tipe sendiri di `types/` — jangan `any`.
6. Hanya jika benar-benar tak terhindarkan: gunakan `@ts-expect-error` (bukan `@ts-ignore`) **dengan alasan tertulis di baris yang sama**, disetujui reviewer, dan dicatat di deskripsi PR. Pengecualian ini harus langka dan dapat dipertanggungjawabkan di depan juri.

### 4.3 Commit Convention (Conventional Commits)

Format: `type(scope): deskripsi singkat dalam bentuk perintah`

| Type | Kegunaan |
| --- | --- |
| `feat` | Fitur baru |
| `fix` | Perbaikan bug |
| `refactor` | Perubahan struktur tanpa mengubah perilaku |
| `perf` | Peningkatan performa |
| `style` | Format/whitespace (tanpa perubahan logika) |
| `test` | Menambah/memperbaiki test |
| `docs` | Dokumentasi |
| `chore` | Konfigurasi, dependensi, tooling |

Contoh:

```
feat(engine): add PSU wattage compatibility rule
fix(simulator): prevent double snap animation on GPU slot
refactor(components): extract IsometricSlot from BuildCanvas
chore(lint): enable noUncheckedIndexedAccess
```

Satu commit = satu perubahan logis. Dilarang pesan seperti `update`, `fix bug`, `asdf`, `final`.

### 4.4 Branch & Pull Request

- Branch dari `main`: `feat/<topik>`, `fix/<topik>`, `refactor/<topik>`. **Dilarang push langsung ke `main`.**
- PR kecil (idealnya < 400 baris diff), satu tujuan per PR.
- PR harus: lulus `npm run check`, punya deskripsi (apa & mengapa), dan **minimal 1 reviewer** menyetujui.
- Reviewer wajib memeriksa: pelanggaran arah dependensi, duplikasi, `any`, nesting > 2, magic value, penanganan error, dan sisa `console.log`.
- Pasang **Husky + lint-staged** agar `eslint --max-warnings=0` dan `prettier --check` berjalan sebelum commit.

### 4.5 Environment & Secrets

- **Dilarang commit** `.env`, `.env.local`, atau file kredensial apa pun. Pastikan `.gitignore` memuat `.env*` dengan pengecualian `!.env.example`.
- Wajib ada `.env.example` berisi nama variabel tanpa nilai rahasia:

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

- Variabel env divalidasi sekali di `lib/env.ts` (error jelas jika hilang), bukan diakses `process.env.X!` di mana-mana.
- Jika secret pernah ter-commit: anggap bocor → **rotasi key** di Supabase, jangan hanya menghapus file.

### 4.6 Kebersihan Kode

- **Dilarang** sisa `console.log` / `console.debug` / `debugger` (rule `no-console` aktif).
- **Dilarang** dead code: import tak terpakai, fungsi tak terpanggil, variabel tak terpakai, kode yang di-comment-out, file yatim.
- **Dilarang** `TODO`/`FIXME` tanpa tiket/alasan; bersihkan semua sebelum pengumpulan.
- Hapus, jangan di-comment — riwayat sudah ada di Git.

---

## 5. Pre-Submission Checklist

### 5.1 Tahap 2 — Sebelum Repo Dikumpulkan ke Panitia

**Kualitas statis**
- [ ] `npm run lint` — 0 error, 0 warning
- [ ] `npm run typecheck` (`tsc --noEmit`) — 0 error
- [ ] `npm run format:check` — lolos
- [ ] `npm run build` — sukses tanpa warning
- [ ] `npm run dup` (JSCPD) — di bawah 10% (batas lomba 50%)
- [ ] `grep -rnE "eslint-disable|@ts-ignore|@ts-nocheck" src` — kosong
- [ ] `grep -rnE ":\s*any\b|as any" src` — kosong
- [ ] `grep -rn "console\." src` — kosong
- [ ] Tidak ada import tak terpakai, fungsi mati, atau kode yang di-comment-out
- [ ] Konfigurasi ESLint/TS/JSCPD tidak dilonggarkan dibanding versi awal

**Arsitektur**
- [ ] `engine/` tidak meng-import `react`, `next/*`, atau `@supabase/*`
- [ ] Semua query Supabase hanya ada di `services/`
- [ ] Slot isometrik & katalog dirender dari data (`constants/`), tanpa JSX berulang
- [ ] Aturan kompatibilitas berupa array of rules, bukan `if` raksasa
- [ ] Kategori hardware memakai discriminated union + `assertNever`
- [ ] Tidak ada fungsi > ±30 baris atau nesting > 2 level
- [ ] Tidak ada magic number/string di komponen

**Repo & keamanan**
- [ ] `.env` / `.env.local` **tidak** ada di repo maupun riwayat Git
- [ ] `.env.example` ada dan lengkap
- [ ] Service-role key tidak muncul di kode client
- [ ] `README.md` berisi: deskripsi, cara install, cara menjalankan, struktur folder, env yang dibutuhkan
- [ ] Skema/seed Supabase tersedia di `supabase/migrations/`
- [ ] Riwayat commit mengikuti Conventional Commits
- [ ] `main` stabil dan bisa di-`clone` → `install` → `dev` tanpa langkah tersembunyi

**Fungsional & performa**
- [ ] Seluruh alur utama berjalan tanpa runtime error (pilih → snap → validasi → POST)
- [ ] Tidak ada error/warning di console browser
- [ ] Hanya aset SVG ringan; tidak ada model 3D/gambar berat
- [ ] State `loading` / `error` / `empty` tampil benar saat Supabase lambat/gagal

### 5.2 Tahap 3 — Sebelum Sesi Juri Cek Code & Demo Live

**Persiapan teknis**
- [ ] Jalankan ulang seluruh checklist 5.1 pada commit final
- [ ] Clone bersih ke mesin lain → install → `npm run dev` berhasil
- [ ] Koneksi Supabase aktif, data katalog terisi, env demo siap
- [ ] Cadangan offline: build produksi lokal (`npm run build && npm run start`) dan rekaman demo
- [ ] Tidak ada perubahan kode setelah commit final yang belum di-review

**Persiapan demo live**
- [ ] Skenario demo tertulis: rakit PC valid → pasang komponen tidak kompatibel (tampilkan pesan error) → simulasi POST sukses
- [ ] Setiap anggota tahu bagian kode yang akan dijelaskan
- [ ] Browser bersih (tanpa extension mengganggu), resolusi diuji di layar presentasi

**Persiapan tanya-jawab juri**
- [ ] Bisa menjelaskan alasan pemisahan `app/` · `components/` · `engine/` · `services/` · `hooks/` dalam < 1 menit
- [ ] Bisa menunjukkan bukti anti-duplikasi: `constants/slots.ts` + `IsometricSlot` + laporan JSCPD
- [ ] Bisa menunjukkan engine murni dan cara menambah aturan kompatibilitas baru (cukup 1 fungsi + 1 entri array)
- [ ] Bisa menunjukkan penanganan error end-to-end (`ServiceResult` → hook → UI)
- [ ] Bisa membuktikan nol `eslint-disable` / `@ts-ignore` / `any` secara live lewat `grep`
- [ ] Bisa menjelaskan setiap file/fungsi yang dipilih juri secara acak — **tidak ada kode yang tidak dipahami anggota tim**

---

> **Aturan emas:** jika sebuah warning terasa "mengganggu", itu tanda ada masalah desain — perbaiki desainnya, jangan diamkan warning-nya.

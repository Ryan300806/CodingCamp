# Dokumen Desain — Productivity Dashboard

## Ikhtisar

Productivity Dashboard adalah aplikasi web single-page yang dibangun dengan HTML5, CSS3, dan Vanilla JavaScript murni. Aplikasi ini mengintegrasikan empat widget utama — Greeting (jam, tanggal, sapaan), Focus Timer (Pomodoro), To-Do List, dan Quick Links — dalam satu antarmuka yang bersih dan responsif. Seluruh data persisten disimpan di Browser Local Storage; tidak ada server, tidak ada dependensi eksternal.

### Tujuan Desain

- **Kesederhanaan**: Satu file HTML, satu CSS, satu JS. Tidak ada proses build.
- **Keandalan data**: Setiap perubahan state langsung disinkronkan ke Local Storage.
- **Keterbacaan kode**: Fungsi dikelompokkan per fitur dengan komentar pemisah bagian yang jelas.
- **Responsivitas**: Layout menyesuaikan diri dari mobile (320px) hingga desktop (≥1024px).

---

## Arsitektur

### Gambaran Umum

```
┌─────────────────────────────────────────────────────────┐
│                     index.html                          │
│  (struktur DOM, menghubungkan style.css & script.js)    │
└──────────────┬──────────────────────────┬───────────────┘
               │                          │
       css/style.css                 js/script.js
   (semua styling,               (semua logika aplikasi,
    variabel tema,                diorganisir per fitur)
    responsif)
               │                          │
               └──────────────────────────┘
                          │
               Browser Local Storage API
         (tasks, quickLinks, theme, username)
```

### Struktur File

```
project/
├── index.html          ← Entry point, seluruh markup DOM
├── css/
│   └── style.css       ← Styling, CSS Variables, Media Queries
├── js/
│   └── script.js       ← Semua logika: init, greeting, timer, todo, links, theme
└── assets/
    ├── icons/          ← Ikon SVG/PNG
    └── images/         ← Gambar latar atau ilustrasi (jika ada)
```

### Organisasi `script.js`

File JavaScript diorganisir dengan komentar pemisah bagian (section separator):

```
script.js
│
├── ── CONSTANTS & CONFIG ──────────────────────────────────
│   (STORAGE_KEYS, TIMER_DURATION, GREETING_RANGES)
│
├── ── LOCAL STORAGE HELPERS ───────────────────────────────
│   (saveToStorage, loadFromStorage, isStorageAvailable)
│
├── ── GREETING WIDGET ─────────────────────────────────────
│   (formatClock, formatDate, getGreeting, updateGreeting,
│    initGreeting, handleUsernameSetup)
│
├── ── FOCUS TIMER ─────────────────────────────────────────
│   (formatTimer, startTimer, stopTimer, resetTimer,
│    handleTimerTick, playNotificationSound, initTimer)
│
├── ── TO-DO LIST ──────────────────────────────────────────
│   (loadTasks, saveTasks, renderTasks, addTask, deleteTask,
│    toggleTaskComplete, editTask, isDuplicateTask, initTodo)
│
├── ── QUICK LINKS ─────────────────────────────────────────
│   (loadLinks, saveLinks, renderLinks, addLink, deleteLink,
│    normalizeURL, initLinks)
│
├── ── THEME MANAGER ───────────────────────────────────────
│   (applyTheme, toggleTheme, initTheme)
│
└── ── APP INIT ────────────────────────────────────────────
    (DOMContentLoaded → init semua modul)
```

### Batas Modul (Module Boundaries)

Setiap kelompok fitur bersifat *loosely coupled*: mereka berbagi hanya dua titik integrasi:

1. **Local Storage Helpers** — semua modul memanggil `saveToStorage(key, value)` dan `loadFromStorage(key)` alih-alih menulis ke `localStorage` secara langsung.
2. **DOM Initialization** — setiap modul mengekspos fungsi `init*()` yang dipanggil sekali oleh event listener `DOMContentLoaded`.

Tidak ada state global yang dibagi antar modul (timer tidak tahu apa-apa tentang todo list, dsb.).

---

## Komponen dan Antarmuka

### Layout Halaman

```
┌──────────────────────────────────────────────────┐
│  HEADER: Logo/Judul + Theme Toggle Button        │
├──────────────────────────────────────────────────┤
│                                                  │
│  ┌────────────────────────────────────────────┐  │
│  │         GREETING WIDGET (full width)       │  │
│  │  HH:MM:SS │ Hari, DD Bulan YYYY │ Sapaan   │  │
│  └────────────────────────────────────────────┘  │
│                                                  │
│  ┌──────────────────┐  ┌───────────────────────┐ │
│  │  FOCUS TIMER     │  │  TO-DO LIST           │ │
│  │  MM:SS display   │  │  Input + Add Button   │ │
│  │  Start/Stop/Reset│  │  Task items list      │ │
│  └──────────────────┘  └───────────────────────┘ │
│                                                  │
│  ┌────────────────────────────────────────────┐  │
│  │         QUICK LINKS (full width)           │  │
│  │  Input(name) + Input(URL) + Add Link Btn   │  │
│  │  [Link 1] [Link 2] [Link 3] ...            │  │
│  └────────────────────────────────────────────┘  │
│                                                  │
└──────────────────────────────────────────────────┘
```

### Responsive Breakpoints

| Breakpoint | Layout |
|---|---|
| Desktop ≥ 1024px | Greeting full-width, Timer + Todo berdampingan (2 kolom), Quick Links full-width |
| Tablet ≥ 768px | Greeting full-width, Timer + Todo berdampingan (2 kolom), Quick Links full-width |
| Mobile ≥ 320px | Semua widget stack vertikal (1 kolom) |

Implementasi menggunakan CSS Grid:

```css
.dashboard-grid {
  display: grid;
  grid-template-columns: 1fr;          /* mobile default */
  gap: 1.5rem;
}

@media (min-width: 768px) {
  .dashboard-grid {
    grid-template-columns: 1fr 1fr;    /* tablet & desktop */
  }
  .greeting-card,
  .quick-links-card {
    grid-column: 1 / -1;              /* full width */
  }
}
```

### Struktur Card

Setiap widget dibungkus dalam `.card`:

```html
<div class="card" id="[feature]-card">
  <div class="card-header">
    <h2 class="card-title">Judul Widget</h2>
  </div>
  <div class="card-body">
    <!-- konten widget -->
  </div>
</div>
```

Style dasar card:

```css
.card {
  background: var(--color-card-bg);     /* #ffffff (light) / #1e1e2e (dark) */
  border-radius: 16px;
  box-shadow: 0 4px 24px rgba(108, 99, 255, 0.10);
  padding: 1.5rem;
}
```

### CSS Custom Properties (Tema)

```css
:root {
  /* Light mode (default) */
  --color-bg-start: #6C63FF;
  --color-bg-end: #4a90e2;
  --color-card-bg: #ffffff;
  --color-text-primary: #1a1a2e;
  --color-text-secondary: #555577;
  --color-accent: #6C63FF;
  --color-danger: #e53935;
  --color-clock: #6C63FF;
}

[data-theme="dark"] {
  --color-card-bg: #1e1e2e;
  --color-text-primary: #e8e8f0;
  --color-text-secondary: #a0a0c0;
  --color-clock: #a89cff;
}
```

### Elemen Interaktif (Accessibility)

Semua elemen interaktif memenuhi syarat aksesibilitas:
- `<button>` dengan atribut `aria-label` deskriptif untuk tombol ikon
- `<input>` dengan atribut `id` dan `<label>` yang terhubung via `for`
- `<input type="checkbox">` dengan label tersembunyi untuk screen reader
- Fokus keyboard menggunakan urutan `tabindex` alami (tidak ada `tabindex` positif kustom)
- Tombol hapus menggunakan warna merah (`var(--color-danger)`) untuk diferensiasi visual

---

## Model Data

### Task (Tugas)

Setiap tugas direpresentasikan sebagai objek JavaScript dan disimpan dalam JSON array di Local Storage:

```js
/**
 * @typedef {Object} Task
 * @property {string} id          - UUID unik (Date.now() + Math.random)
 * @property {string} text        - Teks deskripsi tugas (trimmed, non-empty)
 * @property {boolean} completed  - Status penyelesaian (default: false)
 * @property {number} createdAt   - Unix timestamp (Date.now()) saat dibuat
 */

// Contoh:
{
  id: "1720953600000-0.7423",
  text: "Belajar desain sistem",
  completed: false,
  createdAt: 1720953600000
}
```

Local Storage:
```
key:   "tasks"
value: JSON.stringify(Task[])   // array of Task objects
```

### Link (Tautan Favorit)

```js
/**
 * @typedef {Object} Link
 * @property {string} id    - UUID unik
 * @property {string} name  - Nama tampilan tautan (trimmed, non-empty)
 * @property {string} url   - URL lengkap (selalu diawali https:// atau http://)
 */

// Contoh:
{
  id: "1720953700000-0.2891",
  name: "GitHub",
  url: "https://github.com"
}
```

Local Storage:
```
key:   "quickLinks"
value: JSON.stringify(Link[])   // array of Link objects
```

### Preferensi Tema

```
key:   "theme"
value: "light" | "dark"        // string literal
```

### Nama Pengguna

```
key:   "username"
value: string                  // nama pengguna yang sudah di-trim, non-empty
```

### Skema Lengkap Local Storage

| Key | Tipe Nilai | Default jika tidak ada |
|---|---|---|
| `tasks` | JSON string (array of Task) | `"[]"` |
| `quickLinks` | JSON string (array of Link) | `"[]"` |
| `theme` | string `"light"` atau `"dark"` | `"light"` |
| `username` | string | `null` (memicu prompt) |

### Helper Functions

```js
/**
 * Menyimpan nilai ke Local Storage dalam format JSON.
 * @param {string} key - Kunci penyimpanan
 * @param {*} value    - Nilai yang akan disimpan (di-serialize ke JSON)
 */
function saveToStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    showStorageWarning();
  }
}

/**
 * Membaca dan meng-parse nilai dari Local Storage.
 * @param {string} key       - Kunci penyimpanan
 * @param {*} defaultValue   - Nilai default jika kunci tidak ditemukan
 * @returns {*} Nilai yang di-parse, atau defaultValue jika tidak ada
 */
function loadFromStorage(key, defaultValue = null) {
  try {
    const raw = localStorage.getItem(key);
    return raw !== null ? JSON.parse(raw) : defaultValue;
  } catch (e) {
    return defaultValue;
  }
}
```

---

## Properti Kebenaran (Correctness Properties)

*Sebuah properti adalah karakteristik atau perilaku yang harus berlaku benar di seluruh eksekusi sistem yang valid — pada dasarnya, pernyataan formal tentang apa yang seharusnya dilakukan sistem. Properti berfungsi sebagai jembatan antara spesifikasi yang dapat dibaca manusia dan jaminan kebenaran yang dapat diverifikasi mesin.*

---

### Properti 1: Round-trip serialisasi Task

*Untuk sembarang* array Task yang valid, menyimpan array tersebut ke Local Storage lalu membacanya kembali harus menghasilkan array yang strukturnya identik dengan array semula (id, text, completed, createdAt terjaga).

**Memvalidasi: Requirement 2.1, 2.5, 2.6, 6.11**

---

### Properti 2: Round-trip serialisasi Link

*Untuk sembarang* array Link yang valid, menyimpan array tersebut ke Local Storage lalu membacanya kembali harus menghasilkan array yang strukturnya identik dengan array semula (id, name, url terjaga).

**Memvalidasi: Requirement 2.2, 2.5, 2.6, 7.7**

---

### Properti 3: Round-trip username

*Untuk sembarang* string nama pengguna yang valid (non-kosong, bukan hanya spasi), menyimpan nama ke Local Storage lalu membacanya kembali harus menghasilkan string yang identik.

**Memvalidasi: Requirement 2.4, 4.8**

---

### Properti 4: Format jam selalu HH:MM:SS

*Untuk sembarang* objek `Date` yang valid, fungsi `formatClock(date)` harus menghasilkan string yang cocok dengan pola `^\d{2}:\d{2}:\d{2}$` — dua digit jam, dua digit menit, dua digit detik, dipisahkan titik dua.

**Memvalidasi: Requirement 4.1**

---

### Properti 5: Format tanggal mengandung semua komponen

*Untuk sembarang* objek `Date` yang valid, fungsi `formatDate(date)` harus menghasilkan string yang mengandung nama hari (dalam bahasa Indonesia), angka tanggal (1-31), nama bulan (dalam bahasa Indonesia), dan tahun empat digit.

**Memvalidasi: Requirement 4.2**

---

### Properti 6: Sapaan sesuai jam

*Untuk sembarang* jam integer dalam rentang 0–23, fungsi `getGreeting(hour)` harus mengembalikan tepat salah satu dari tiga nilai: `"Good Morning"` (jam 5–11), `"Good Afternoon"` (jam 12–17), atau `"Good Evening"` (jam 18–4 hari berikutnya / 18–23 dan 0–4). Tidak ada jam valid yang menghasilkan nilai di luar tiga kategori ini.

**Memvalidasi: Requirement 4.3, 4.4, 4.5**

---

### Properti 7: Sapaan menyertakan nama pengguna

*Untuk sembarang* string nama valid dan sembarang jam integer 0–23, fungsi `buildGreetingMessage(hour, username)` harus menghasilkan string yang mengandung nama pengguna tersebut sebagai substring.

**Memvalidasi: Requirement 4.6**

---

### Properti 8: Timer berkurang tepat satu detik per tick

*Untuk sembarang* nilai timer awal dalam rentang 1–1500 detik (25 menit = 1500 detik), setiap pemanggilan `handleTimerTick()` harus mengurangi nilai tersimpan tepat satu detik tanpa lebih dan tanpa kurang.

**Memvalidasi: Requirement 5.3**

---

### Properti 9: Menambah task memperbesar list

*Untuk sembarang* string teks task yang valid (non-kosong, bukan hanya spasi), memanggil `addTask(text)` pada list yang ada harus menghasilkan list baru dengan panjang tepat `list.length + 1`, dan task baru tersebut ada di dalam list.

**Memvalidasi: Requirement 6.2**

---

### Properti 10: Input whitespace-only ditolak saat tambah task

*Untuk sembarang* string yang hanya terdiri dari karakter whitespace (spasi, tab, newline), memanggil `addTask(text)` harus mengembalikan kondisi gagal dan panjang list tidak berubah.

**Memvalidasi: Requirement 6.4**

---

### Properti 11: Duplikasi task dicegah (case-insensitive)

*Untuk sembarang* task yang sudah ada dalam list, mencoba menambahkan task dengan teks yang identik secara case-insensitive (setelah di-trim) harus ditolak dan panjang list tidak berubah.

**Memvalidasi: Requirement 6.3**

---

### Properti 12: Toggle selesai adalah idempoten ganda (round-trip)

*Untuk sembarang* task dengan status `completed` apa pun, memanggil `toggleTaskComplete` dua kali secara berurutan pada task yang sama harus mengembalikan task ke status `completed` semula. Dengan kata lain, `toggle(toggle(task)).completed === task.completed`.

**Memvalidasi: Requirement 6.5, 6.6**

---

### Properti 13: Edit task dengan teks valid mengubah teks

*Untuk sembarang* task dan *sembarang* string teks baru yang valid (non-kosong, bukan hanya spasi), memanggil `editTask(id, newText)` harus menghasilkan task dengan `text === newText.trim()` dan semua properti lainnya (id, completed, createdAt) tidak berubah.

**Memvalidasi: Requirement 6.7, 6.8**

---

### Properti 14: Edit task dengan teks kosong dibatalkan

*Untuk sembarang* task dengan teks yang ada, memanggil `editTask(id, newText)` dengan `newText` yang hanya berisi whitespace harus membatalkan perubahan dan teks task tetap sama seperti sebelum edit.

**Memvalidasi: Requirement 6.9**

---

### Properti 15: Hapus task mengurangi list

*Untuk sembarang* list yang berisi minimal satu task, memanggil `deleteTask(id)` dengan id yang valid harus menghasilkan list dengan panjang `list.length - 1` dan task dengan id tersebut tidak lagi ada dalam list.

**Memvalidasi: Requirement 6.10**

---

### Properti 16: Normalisasi URL

*Untuk sembarang* URL yang tidak diawali `http://` atau `https://`, fungsi `normalizeURL(url)` harus menghasilkan URL yang diawali `https://` diikuti string URL asli. URL yang sudah diawali `http://` atau `https://` harus dibiarkan tidak berubah.

**Memvalidasi: Requirement 7.4**

---

### Properti 17: Toggle tema adalah idempoten ganda (round-trip)

*Untuk sembarang* tema awal (`"light"` atau `"dark"`), memanggil `toggleTheme()` dua kali berurutan harus mengembalikan aplikasi ke tema semula — baik di dalam state aplikasi maupun di nilai yang tersimpan di Local Storage.

**Memvalidasi: Requirement 8.2**

---

## Penanganan Error

### Ketersediaan Local Storage

```js
function isStorageAvailable() {
  try {
    const testKey = '__storage_test__';
    localStorage.setItem(testKey, '1');
    localStorage.removeItem(testKey);
    return true;
  } catch (e) {
    return false;
  }
}
```

Jika `isStorageAvailable()` mengembalikan `false`, sebuah banner peringatan non-blocking ditampilkan di atas halaman:

```html
<div class="storage-warning" role="alert" aria-live="polite">
  ⚠️ Browser Anda tidak mendukung Local Storage. Data tidak akan tersimpan secara permanen.
</div>
```

### Validasi Input

| Konteks | Kondisi Error | Penanganan |
|---|---|---|
| Tambah Task | Teks kosong / hanya spasi | Tidak tambah, bersihkan input |
| Tambah Task | Duplikasi (case-insensitive) | Tampilkan pesan peringatan inline, fokus ke input |
| Edit Task | Teks baru kosong / hanya spasi | Batalkan edit, tampilkan teks lama |
| Tambah Link | Nama atau URL kosong | Tampilkan pesan peringatan inline |
| Username | Input kosong / hanya spasi | Tampilkan error dalam modal, jangan tutup modal |

Semua pesan peringatan ditampilkan sebagai elemen inline di dekat input, bukan sebagai `alert()` browser.

### Error Pembacaan Local Storage

```js
function loadFromStorage(key, defaultValue = null) {
  try {
    const raw = localStorage.getItem(key);
    return raw !== null ? JSON.parse(raw) : defaultValue;
  } catch (e) {
    // JSON parse gagal (data korup) → kembalikan defaultValue
    console.warn(`[Storage] Gagal membaca kunci "${key}":`, e);
    return defaultValue;
  }
}
```

Jika data JSON korup (misalnya diubah manual), aplikasi kembali ke nilai default (array kosong atau tema light) tanpa crash.

### Timer Edge Cases

- Jika timer mencapai 0, `clearInterval` dipanggil sebelum notifikasi ditampilkan untuk mencegah tick tambahan.
- Tombol Start dinonaktifkan (`disabled`) selama timer berjalan untuk mencegah double-start.
- State timer (`isRunning`, `remainingSeconds`) disimpan hanya di memori (tidak di Local Storage) karena timer tidak perlu berlanjut antar sesi.

### Web Audio API

```js
function playNotificationSound() {
  if (typeof AudioContext === 'undefined' && typeof webkitAudioContext === 'undefined') {
    return; // Browser tidak mendukung, skip tanpa error
  }
  // ... buat dan mainkan oscillator pendek
}
```

---

## Strategi Pengujian

### Pendekatan Ganda

Pengujian menggunakan dua pendekatan yang saling melengkapi:

1. **Unit tests berbasis contoh**: Memverifikasi skenario spesifik, kasus tepi, dan kondisi error.
2. **Property-based tests**: Memverifikasi properti universal yang harus berlaku untuk semua input valid.

### Library yang Digunakan

- **Property-based testing**: [fast-check](https://fast-check.dev/) — library PBT untuk JavaScript/TypeScript.
- **Test runner**: [Vitest](https://vitest.dev/) atau [Jest](https://jestjs.io/) (keduanya kompatibel dengan fast-check).
- **DOM testing**: `jsdom` (sudah terintegrasi di Vitest/Jest) untuk mensimulasikan browser environment.

### Konfigurasi Property Tests

Setiap property test dikonfigurasi dengan minimal **100 iterasi** (default fast-check sudah 100):

```js
import fc from 'fast-check';

// Contoh: Properti 4 — Format jam
test('formatClock menghasilkan HH:MM:SS untuk sembarang Date valid', () => {
  // Feature: productivity-dashboard, Property 4: Format jam selalu HH:MM:SS
  fc.assert(
    fc.property(
      fc.date({ min: new Date(2000, 0, 1), max: new Date(2099, 11, 31) }),
      (date) => {
        const result = formatClock(date);
        return /^\d{2}:\d{2}:\d{2}$/.test(result);
      }
    ),
    { numRuns: 100 }
  );
});
```

Tag komentar format: `Feature: productivity-dashboard, Property {N}: {judul properti}`

### Cakupan Unit Tests (Berbasis Contoh)

| Fitur | Skenario yang Diuji |
|---|---|
| Local Storage | Nilai default jika kunci tidak ada, recovery dari JSON korup |
| Greeting | Tampilan saat pertama kali buka (tanpa username), format tanggal dalam bahasa Indonesia |
| Focus Timer | Nilai awal "25:00", Stop mempertahankan nilai saat ini, Reset kembali ke 25:00, notifikasi saat 00:00 |
| Todo List | Input kosong ditolak, checkbox mengubah tampilan visual, delete menghilangkan dari DOM |
| Quick Links | URL "github.com" → "https://github.com", tombol membuka di tab baru |
| Theme | Default light tanpa data tersimpan, dark mode menerapkan `[data-theme="dark"]` ke `<html>` |
| Error handling | Banner muncul saat localStorage tidak tersedia, edit dibatalkan saat teks kosong |

### Cakupan Property Tests

| # | Properti | fast-check Arbitraries |
|---|---|---|
| 1 | Round-trip Task | `fc.array(fc.record({id, text, completed, createdAt}))` |
| 2 | Round-trip Link | `fc.array(fc.record({id, name, url}))` |
| 3 | Round-trip username | `fc.string({minLength:1}).filter(s => s.trim().length > 0)` |
| 4 | Format jam HH:MM:SS | `fc.date()` |
| 5 | Format tanggal mengandung komponen | `fc.date()` |
| 6 | Sapaan sesuai jam | `fc.integer({min:0, max:23})` |
| 7 | Sapaan menyertakan nama | `fc.integer({min:0, max:23})`, `fc.string` (non-empty) |
| 8 | Timer berkurang 1 per tick | `fc.integer({min:1, max:1500})` |
| 9 | Tambah task memperbesar list | `fc.array(validTask)`, `fc.string` (non-empty) |
| 10 | Whitespace ditolak | `fc.string().map(s => s.replace(/\S/g, ' '))` |
| 11 | Duplikasi dicegah | `fc.string` (non-empty), variasi case |
| 12 | Toggle selesai round-trip | `fc.boolean()` sebagai completed awal |
| 13 | Edit valid mengubah teks | `fc.string` (non-empty) sebagai teks baru |
| 14 | Edit kosong dibatalkan | `fc.string().filter(s => s.trim() === '')` |
| 15 | Hapus mengurangi list | `fc.array(validTask, {minLength:1})` |
| 16 | Normalisasi URL | `fc.webUrl()`, `fc.string` tanpa protokol |
| 17 | Toggle tema round-trip | `fc.constantFrom('light', 'dark')` |

### Aksesibilitas

Pengujian aksesibilitas dilakukan secara manual dengan:
- Navigasi keyboard penuh (Tab, Enter, Space) melalui semua widget
- Screen reader (NVDA/VoiceOver) untuk memverifikasi label `aria-label` dan `role="alert"`
- Validator kontras warna (WebAIM Contrast Checker) untuk rasio ≥ 4.5:1 (WCAG 2.1 AA)

Validasi penuh aksesibilitas memerlukan pengujian manual dengan assistive technology dan expert accessibility review.

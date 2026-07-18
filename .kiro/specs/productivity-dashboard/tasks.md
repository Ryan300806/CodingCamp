# Rencana Implementasi: Productivity Dashboard

## Ikhtisar

Implementasi dilakukan secara bertahap, membangun fondasi struktur file dan helper terlebih dahulu, kemudian setiap widget secara mandiri, lalu mengintegrasikan semuanya. Setiap langkah menghasilkan kode yang langsung terintegrasi — tidak ada kode yang menggantung tanpa dihubungkan ke langkah sebelumnya. Bahasa implementasi: **Vanilla JavaScript (ES6+)**, test runner **Vitest**, dan library PBT **fast-check**.

---

## Tugas

- [x] 1. Buat struktur proyek dan fondasi file
  - Buat file `d:\CodingCamp\project\index.html` dengan struktur HTML5 dasar: elemen `<header>`, area grid dashboard, dan placeholder untuk keempat widget (greeting, focus timer, todo list, quick links)
  - Buat file `d:\CodingCamp\project\css\style.css` dengan CSS Custom Properties untuk tema light/dark, layout CSS Grid responsif, dan styling dasar card
  - Buat file `d:\CodingCamp\project\js\script.js` dengan skeleton komentar pemisah bagian: `CONSTANTS & CONFIG`, `LOCAL STORAGE HELPERS`, `GREETING WIDGET`, `FOCUS TIMER`, `TO-DO LIST`, `QUICK LINKS`, `THEME MANAGER`, `APP INIT`
  - Buat folder `d:\CodingCamp\project\assets\icons\` dan `d:\CodingCamp\project\assets\images\`
  - Buat file konfigurasi Vitest (`vitest.config.js`) dan `package.json` dengan dependensi `vitest` dan `fast-check`
  - _Requirement: 1.1, 1.2, 1.3, 11.1, 11.2_

- [x] 2. Implementasi Local Storage Helpers
  - [x] 2.1 Implementasi fungsi `isStorageAvailable`, `saveToStorage`, dan `loadFromStorage` di `js/script.js`
    - `isStorageAvailable()` melakukan test tulis-hapus dan mengembalikan boolean
    - `saveToStorage(key, value)` melakukan `JSON.stringify` dan menangkap exception StorageError
    - `loadFromStorage(key, defaultValue)` melakukan `JSON.parse` dan mengembalikan `defaultValue` jika kunci tidak ada atau JSON korup
    - Tampilkan banner peringatan non-blocking jika storage tidak tersedia (Requirement 2.7)
    - _Requirement: 2.1–2.7, 11.3, 11.4_

  - [ ]* 2.2 Tulis property test untuk round-trip serialisasi Task (Properti 1)
    - **Properti 1: Round-trip serialisasi Task**
    - **Memvalidasi: Requirement 2.1, 2.5, 2.6, 6.11**
    - Gunakan `fc.array(fc.record({ id: fc.string(), text: fc.string({minLength:1}), completed: fc.boolean(), createdAt: fc.integer() }))` sebagai arbitrary
    - Verifikasi bahwa `loadFromStorage('tasks', [])` setelah `saveToStorage('tasks', arr)` menghasilkan array yang strukturnya identik

  - [ ]* 2.3 Tulis property test untuk round-trip serialisasi Link (Properti 2)
    - **Properti 2: Round-trip serialisasi Link**
    - **Memvalidasi: Requirement 2.2, 2.5, 2.6, 7.7**
    - Gunakan `fc.array(fc.record({ id: fc.string(), name: fc.string({minLength:1}), url: fc.webUrl() }))` sebagai arbitrary

  - [ ]* 2.4 Tulis property test untuk round-trip username (Properti 3)
    - **Properti 3: Round-trip username**
    - **Memvalidasi: Requirement 2.4, 4.8**
    - Gunakan `fc.string({minLength:1}).filter(s => s.trim().length > 0)` sebagai arbitrary

- [x] 3. Implementasi Theme Manager
  - [x] 3.1 Implementasi fungsi `applyTheme(theme)`, `toggleTheme()`, dan `initTheme()` di bagian `THEME MANAGER`
    - `applyTheme` menerapkan atribut `data-theme` pada elemen `<html>` dan menyimpan ke storage
    - `toggleTheme` membaca tema saat ini dan memanggil `applyTheme` dengan nilai kebalikannya
    - `initTheme` membaca dari storage, menerapkan tema tersimpan atau default `"light"` jika tidak ada
    - Tambahkan tombol toggle tema di `index.html` dengan `aria-label` yang deskriptif
    - _Requirement: 8.1–8.5_

  - [ ]* 3.2 Tulis property test untuk toggle tema round-trip (Properti 17)
    - **Properti 17: Toggle tema adalah idempoten ganda (round-trip)**
    - **Memvalidasi: Requirement 8.2**
    - Gunakan `fc.constantFrom('light', 'dark')` sebagai arbitrary tema awal
    - Verifikasi bahwa dua kali toggle mengembalikan tema ke nilai semula, baik di state maupun di storage

- [x] 4. Checkpoint — Pastikan semua tes yang ada lulus
  - Pastikan semua tes lulus, tanyakan kepada pengguna jika ada pertanyaan.

- [ ] 5. Implementasi Greeting Widget
  - [ ] 5.1 Implementasi fungsi `formatClock(date)` dan `formatDate(date)` di bagian `GREETING WIDGET`
    - `formatClock` mengembalikan string `HH:MM:SS` dengan zero-padding menggunakan `String.padStart(2, '0')`
    - `formatDate` mengembalikan string format "Hari, DD Bulan YYYY" dalam Bahasa Indonesia menggunakan `Intl.DateTimeFormat` atau array nama hari/bulan manual
    - _Requirement: 4.1, 4.2_

  - [ ]* 5.2 Tulis property test untuk format jam HH:MM:SS (Properti 4)
    - **Properti 4: Format jam selalu HH:MM:SS**
    - **Memvalidasi: Requirement 4.1**
    - Gunakan `fc.date({ min: new Date(2000, 0, 1), max: new Date(2099, 11, 31) })` sebagai arbitrary
    - Verifikasi output cocok dengan regex `^\d{2}:\d{2}:\d{2}$`

  - [ ]* 5.3 Tulis property test untuk format tanggal mengandung semua komponen (Properti 5)
    - **Properti 5: Format tanggal mengandung semua komponen**
    - **Memvalidasi: Requirement 4.2**
    - Gunakan `fc.date()` sebagai arbitrary
    - Verifikasi output mengandung nama hari Indonesia, angka tanggal, nama bulan Indonesia, dan tahun 4 digit

  - [ ] 5.4 Implementasi fungsi `getGreeting(hour)` dan `buildGreetingMessage(hour, username)` di bagian `GREETING WIDGET`
    - `getGreeting` mengembalikan `"Good Morning"` (jam 5–11), `"Good Afternoon"` (12–17), `"Good Evening"` (18–23 dan 0–4)
    - `buildGreetingMessage` menggabungkan hasil `getGreeting` dengan nama pengguna jika tersedia
    - _Requirement: 4.3–4.7_

  - [ ]* 5.5 Tulis property test untuk sapaan sesuai jam (Properti 6)
    - **Properti 6: Sapaan sesuai jam**
    - **Memvalidasi: Requirement 4.3, 4.4, 4.5**
    - Gunakan `fc.integer({min:0, max:23})` sebagai arbitrary
    - Verifikasi output adalah salah satu dari tiga nilai yang valid; tidak ada nilai di luar tiga kategori ini

  - [ ]* 5.6 Tulis property test untuk sapaan menyertakan nama pengguna (Properti 7)
    - **Properti 7: Sapaan menyertakan nama pengguna**
    - **Memvalidasi: Requirement 4.6**
    - Gunakan `fc.integer({min:0, max:23})` dan `fc.string({minLength:1}).filter(s => s.trim().length > 0)` sebagai arbitrary
    - Verifikasi output `buildGreetingMessage` mengandung nama pengguna sebagai substring

  - [ ] 5.7 Implementasi fungsi `handleUsernameSetup()` dan `updateGreeting()` serta `initGreeting()`
    - `handleUsernameSetup` menampilkan modal/prompt jika `username` tidak tersimpan; validasi input tidak kosong/hanya spasi; simpan ke storage
    - `updateGreeting` memperbarui DOM jam, tanggal, dan teks sapaan; dipanggil oleh `setInterval` setiap 1000ms
    - `initGreeting` memanggil `handleUsernameSetup` jika perlu lalu memulai interval
    - Hubungkan semua elemen DOM greeting di `index.html`
    - _Requirement: 4.6, 4.7, 4.8_

- [ ] 6. Implementasi Focus Timer
  - [ ] 6.1 Implementasi fungsi `formatTimer(seconds)`, `startTimer()`, `stopTimer()`, `resetTimer()`, dan `handleTimerTick()` di bagian `FOCUS TIMER`
    - `formatTimer` mengonversi detik ke format `MM:SS` dengan zero-padding
    - `startTimer` memeriksa `isRunning`, memanggil `setInterval` yang memanggil `handleTimerTick` setiap 1000ms, dan menonaktifkan tombol Start
    - `stopTimer` memanggil `clearInterval` dan mengaktifkan kembali tombol Start
    - `resetTimer` memanggil `stopTimer` lalu mengatur ulang `remainingSeconds = 1500` dan memperbarui tampilan ke `"25:00"`
    - `handleTimerTick` mengurangi `remainingSeconds` tepat satu, memperbarui tampilan; jika mencapai 0, memanggil `clearInterval` lalu `showTimerNotification()`
    - _Requirement: 5.1–5.6_

  - [ ]* 6.2 Tulis property test untuk timer berkurang tepat satu detik per tick (Properti 8)
    - **Properti 8: Timer berkurang tepat satu detik per tick**
    - **Memvalidasi: Requirement 5.3**
    - Gunakan `fc.integer({min:1, max:1500})` sebagai arbitrary nilai awal
    - Verifikasi bahwa setelah satu panggilan `handleTimerTick`, nilai `remainingSeconds` berkurang tepat 1

  - [ ] 6.3 Implementasi fungsi `playNotificationSound()` dan `initTimer()`
    - `playNotificationSound` memeriksa ketersediaan `AudioContext`/`webkitAudioContext`; buat oscillator pendek jika tersedia; skip tanpa error jika tidak
    - `initTimer` menginisialisasi state timer dan menghubungkan event listener tombol Start/Stop/Reset
    - Tambahkan markup HTML timer dan tombol-tombolnya di `index.html`
    - _Requirement: 5.1, 5.2, 5.4, 5.5, 5.7_

- [ ] 7. Checkpoint — Pastikan semua tes yang ada lulus
  - Pastikan semua tes lulus, tanyakan kepada pengguna jika ada pertanyaan.

- [ ] 8. Implementasi To-Do List
  - [ ] 8.1 Implementasi fungsi `isDuplicateTask(text, tasks)` dan `addTask(text)` di bagian `TO-DO LIST`
    - `isDuplicateTask` membandingkan `text.trim().toLowerCase()` dengan `task.text.toLowerCase()` untuk setiap task dalam list
    - `addTask` memvalidasi input (tolak kosong/spasi → Req 6.4; tolak duplikat → Req 6.3); buat objek Task dengan `id = Date.now() + '-' + Math.random()`, `completed: false`, `createdAt: Date.now()`; tambahkan ke array dan simpan via `saveToStorage`; render ulang daftar
    - _Requirement: 6.1–6.4_

  - [ ]* 8.2 Tulis property test untuk menambah task memperbesar list (Properti 9)
    - **Properti 9: Menambah task memperbesar list**
    - **Memvalidasi: Requirement 6.2**
    - Gunakan `fc.array(validTaskArbitrary)` dan `fc.string({minLength:1}).filter(s => s.trim().length > 0)` sebagai arbitrary
    - Verifikasi panjang list bertambah tepat 1 dan task baru ada dalam list

  - [ ]* 8.3 Tulis property test untuk whitespace-only ditolak saat tambah task (Properti 10)
    - **Properti 10: Input whitespace-only ditolak saat tambah task**
    - **Memvalidasi: Requirement 6.4**
    - Gunakan `fc.string().map(s => s.replace(/\S/g, ' ') || ' ')` sebagai arbitrary
    - Verifikasi `addTask` mengembalikan kondisi gagal dan panjang list tidak berubah

  - [ ]* 8.4 Tulis property test untuk duplikasi task dicegah (Properti 11)
    - **Properti 11: Duplikasi task dicegah (case-insensitive)**
    - **Memvalidasi: Requirement 6.3**
    - Gunakan `fc.string({minLength:1}).filter(s => s.trim().length > 0)` sebagai arbitrary teks task yang sudah ada
    - Verifikasi bahwa menambahkan teks yang identik secara case-insensitive (setelah trim) ditolak dan panjang list tidak berubah

  - [ ] 8.5 Implementasi fungsi `toggleTaskComplete(id)` di bagian `TO-DO LIST`
    - Temukan task berdasarkan `id`, toggle nilai `completed`, simpan ke storage via `saveToStorage`, render ulang daftar
    - _Requirement: 6.5, 6.6_

  - [ ]* 8.6 Tulis property test untuk toggle selesai adalah idempoten ganda (Properti 12)
    - **Properti 12: Toggle selesai adalah idempoten ganda (round-trip)**
    - **Memvalidasi: Requirement 6.5, 6.6**
    - Gunakan `fc.boolean()` sebagai arbitrary status `completed` awal
    - Verifikasi `toggle(toggle(task)).completed === task.completed`

  - [ ] 8.7 Implementasi fungsi `editTask(id, newText)` di bagian `TO-DO LIST`
    - Validasi `newText.trim()` tidak kosong; jika kosong, batalkan dan pertahankan teks lama (Req 6.9)
    - Jika valid, perbarui `text = newText.trim()` tanpa mengubah `id`, `completed`, atau `createdAt`; simpan ke storage; render ulang
    - _Requirement: 6.7–6.9_

  - [ ]* 8.8 Tulis property test untuk edit task dengan teks valid mengubah teks (Properti 13)
    - **Properti 13: Edit task dengan teks valid mengubah teks**
    - **Memvalidasi: Requirement 6.7, 6.8**
    - Gunakan `fc.string({minLength:1}).filter(s => s.trim().length > 0)` sebagai arbitrary `newText`
    - Verifikasi `task.text === newText.trim()` dan properti lain (id, completed, createdAt) tidak berubah

  - [ ]* 8.9 Tulis property test untuk edit task dengan teks kosong dibatalkan (Properti 14)
    - **Properti 14: Edit task dengan teks kosong dibatalkan**
    - **Memvalidasi: Requirement 6.9**
    - Gunakan `fc.string().filter(s => s.trim() === '')` sebagai arbitrary `newText`
    - Verifikasi teks task tidak berubah setelah `editTask` dipanggil dengan input whitespace

  - [ ] 8.10 Implementasi fungsi `deleteTask(id)` di bagian `TO-DO LIST`
    - Filter array tasks untuk menghapus task dengan id yang cocok; simpan ke storage; render ulang daftar
    - _Requirement: 6.10_

  - [ ]* 8.11 Tulis property test untuk hapus task mengurangi list (Properti 15)
    - **Properti 15: Hapus task mengurangi list**
    - **Memvalidasi: Requirement 6.10**
    - Gunakan `fc.array(validTaskArbitrary, {minLength:1})` sebagai arbitrary; pilih id acak dari array yang dihasilkan
    - Verifikasi panjang list berkurang tepat 1 dan task dengan id tersebut tidak lagi ada

  - [ ] 8.12 Implementasi fungsi `renderTasks()`, `loadTasks()`, `saveTasks()`, dan `initTodo()`
    - `renderTasks` membangun ulang seluruh DOM daftar task dari array tasks; setiap item memiliki checkbox, teks (coret jika `completed`), tombol edit, dan tombol hapus dengan `aria-label`
    - `loadTasks` membaca dari storage kunci `tasks` dengan default `[]`
    - `saveTasks` memanggil `saveToStorage('tasks', tasks)`
    - `initTodo` memanggil `loadTasks`, `renderTasks`, dan menghubungkan event listener input dan tombol "Add"
    - Tambahkan markup HTML todo list di `index.html`
    - _Requirement: 6.1, 6.11, 9.6_

- [ ] 9. Checkpoint — Pastikan semua tes yang ada lulus
  - Pastikan semua tes lulus, tanyakan kepada pengguna jika ada pertanyaan.

- [ ] 10. Implementasi Quick Links
  - [ ] 10.1 Implementasi fungsi `normalizeURL(url)` di bagian `QUICK LINKS`
    - Jika `url` tidak dimulai dengan `http://` atau `https://` (setelah trim), tambahkan awalan `https://`
    - URL yang sudah diawali `http://` atau `https://` dikembalikan tidak berubah
    - _Requirement: 7.4_

  - [ ]* 10.2 Tulis property test untuk normalisasi URL (Properti 16)
    - **Properti 16: Normalisasi URL**
    - **Memvalidasi: Requirement 7.4**
    - Gunakan `fc.webUrl()` untuk URL yang sudah valid dan `fc.string({minLength:1}).filter(s => !s.startsWith('http://') && !s.startsWith('https://'))` untuk URL tanpa protokol
    - Verifikasi: URL tanpa protokol diawali `https://`; URL dengan `http://` atau `https://` tidak berubah

  - [ ] 10.3 Implementasi fungsi `addLink(name, url)`, `deleteLink(id)`, `renderLinks()`, `loadLinks()`, `saveLinks()`, dan `initLinks()`
    - `addLink` memvalidasi nama dan URL tidak kosong/hanya spasi (Req 7.3); memanggil `normalizeURL`; membuat objek Link dengan `id`; menyimpan ke storage; render ulang
    - `deleteLink` memfilter array links dan menyimpan ke storage; render ulang
    - `renderLinks` membangun ulang DOM daftar link; setiap link adalah tombol yang membuka URL di tab baru (`window.open(url, '_blank')`) dan memiliki tombol hapus "x"
    - `initLinks` memanggil `loadLinks`, `renderLinks`, dan menghubungkan event listener tombol "Add Link"
    - Tambahkan markup HTML quick links di `index.html`
    - _Requirement: 7.1–7.7_

- [ ] 11. Integrasi dan Penyelesaian
  - [ ] 11.1 Hubungkan semua modul di bagian `APP INIT` dalam `js/script.js`
    - Tambahkan event listener `DOMContentLoaded` yang memanggil: `initTheme()`, `initGreeting()`, `initTimer()`, `initTodo()`, `initLinks()`
    - Verifikasi urutan inisialisasi: theme diterapkan sebelum elemen lain dirender agar tidak ada flash of unstyled content
    - _Requirement: 1.3, 2.6_

  - [ ] 11.2 Selesaikan styling CSS lengkap di `css/style.css`
    - Implementasi gradient background (`#6C63FF` ke `#4a90e2`) untuk `<body>`
    - Styling card (background putih, `border-radius: 16px`, `box-shadow`)
    - Warna aksen ungu/biru (`#6C63FF`) untuk tombol utama, teks jam, teks timer (minimal 32px)
    - Warna merah (`#e53935`) untuk tombol hapus
    - Ukuran teks konten minimal 14px
    - Responsivitas CSS Grid: 1 kolom di mobile (<768px), 2 kolom di tablet/desktop (≥768px); greeting dan quick links full-width
    - Styling dark mode via `[data-theme="dark"]` CSS custom properties
    - Kontras warna minimal 4.5:1 (WCAG 2.1 AA)
    - _Requirement: 3.1–3.4, 8.5, 9.1–9.7_

  - [ ]* 11.3 Tulis unit tests untuk skenario-skenario kritis
    - Test Local Storage: nilai default jika kunci tidak ada, recovery dari JSON korup
    - Test Greeting: tampilan saat pertama kali buka tanpa username
    - Test Focus Timer: nilai awal "25:00", Stop mempertahankan nilai, Reset kembali ke 25:00
    - Test Todo: input kosong ditolak, checkbox mengubah status `completed`, delete menghapus dari array
    - Test Quick Links: "github.com" → "https://github.com", format objek Link yang dihasilkan
    - Test Theme: default light tanpa data tersimpan, dark mode menerapkan `[data-theme="dark"]`
    - _Requirement: seluruh requirement terkait di atas_

- [ ] 12. Checkpoint Final — Pastikan semua tes lulus
  - Pastikan semua tes lulus, tanyakan kepada pengguna jika ada pertanyaan.

---

## Catatan

- Tugas yang ditandai `*` bersifat opsional dan dapat dilewati untuk MVP yang lebih cepat
- Setiap tugas mereferensikan requirement spesifik untuk keterlacakan
- Checkpoint memastikan validasi bertahap sebelum melanjutkan ke fitur berikutnya
- Property tests memvalidasi properti universal kebenaran; unit tests memvalidasi skenario dan kasus tepi spesifik
- Semua kode ditulis dalam Bahasa Inggris (nama variabel/fungsi) sesuai Requirement 11.1
- Komentar penjelasan fungsi utama wajib ada sesuai Requirement 11.4

## Task Dependency Graph

```json
{
  "waves": [
    { "id": 0, "tasks": ["2.1"] },
    { "id": 1, "tasks": ["2.2", "2.3", "2.4", "3.1"] },
    { "id": 2, "tasks": ["3.2", "5.1", "6.1"] },
    { "id": 3, "tasks": ["5.2", "5.3", "5.4", "6.2", "8.1"] },
    { "id": 4, "tasks": ["5.5", "5.6", "5.7", "6.3", "8.2", "8.3", "8.4", "8.5"] },
    { "id": 5, "tasks": ["8.6", "8.7", "8.10", "10.1"] },
    { "id": 6, "tasks": ["8.8", "8.9", "8.11", "8.12", "10.2", "10.3"] },
    { "id": 7, "tasks": ["11.1", "11.2"] },
    { "id": 8, "tasks": ["11.3"] }
  ]
}
```

# Dokumen Requirements

## Pendahuluan

Productivity Dashboard adalah sebuah aplikasi web produktivitas berbasis satu halaman (single-page) yang dibangun menggunakan HTML5, CSS3, dan Vanilla JavaScript murni tanpa framework atau backend. Aplikasi ini menggabungkan empat fitur utama — Greeting dengan jam dan tanggal real-time, Focus Timer berbasis Pomodoro, To-Do List, dan Quick Links — dalam satu antarmuka yang bersih dan modern. Seluruh data pengguna disimpan secara lokal menggunakan Browser Local Storage API sehingga tidak memerlukan koneksi server. Aplikasi juga mendukung fitur tantangan berupa Light/Dark Mode, sapaan dengan nama pengguna, dan pencegahan duplikasi tugas.

---

## Glosarium

- **Dashboard**: Antarmuka utama aplikasi yang menampilkan semua widget dalam satu layar.
- **Greeting_Widget**: Komponen yang menampilkan jam, tanggal, dan sapaan berdasarkan waktu kepada pengguna.
- **Focus_Timer**: Komponen countdown timer 25 menit bergaya Pomodoro.
- **Todo_List**: Komponen pengelola daftar tugas pengguna.
- **Quick_Links**: Komponen pengelola tautan favorit pengguna.
- **Local_Storage**: Browser Local Storage API yang digunakan untuk menyimpan data secara persisten di sisi klien.
- **Theme_Manager**: Komponen yang mengelola preferensi tampilan terang/gelap.
- **Username_Manager**: Komponen yang mengelola nama pengguna untuk personalisasi sapaan.
- **Task**: Satu entri tugas dalam Todo_List yang memiliki teks, status selesai, dan pengenal unik.
- **Link**: Satu entri tautan dalam Quick_Links yang memiliki nama dan URL.
- **Sesi_Timer**: Satu siklus countdown 25 menit pada Focus_Timer.

---

## Requirements

---

### Requirement 1: Batasan Teknologi

**User Story:** Sebagai developer, saya ingin aplikasi dibangun hanya dengan HTML5, CSS3, dan Vanilla JavaScript tanpa dependensi eksternal, sehingga aplikasi ringan, mudah di-deploy, dan tidak bergantung pada framework apa pun.

#### Kriteria Penerimaan

1. THE Dashboard SHALL dibangun menggunakan HTML5, CSS3, dan Vanilla JavaScript tanpa framework frontend, library UI eksternal, atau backend.
2. THE Dashboard SHALL menggunakan struktur folder: `index.html` di root, satu file `css/style.css`, satu file `js/script.js`, dan folder `assets/` untuk ikon dan gambar.
3. THE Dashboard SHALL dapat dijalankan secara langsung dengan membuka `index.html` di browser tanpa proses build atau instalasi.
4. WHERE aplikasi digunakan sebagai browser extension, THE Dashboard SHALL tetap berfungsi penuh dengan struktur file yang sama.

---

### Requirement 2: Penyimpanan Data Lokal

**User Story:** Sebagai pengguna, saya ingin data saya tersimpan secara otomatis di browser, sehingga data tidak hilang ketika halaman di-refresh atau browser ditutup.

#### Kriteria Penerimaan

1. THE Local_Storage SHALL menyimpan daftar tugas menggunakan kunci `tasks` dalam format JSON array.
2. THE Local_Storage SHALL menyimpan daftar tautan favorit menggunakan kunci `quickLinks` dalam format JSON array.
3. THE Local_Storage SHALL menyimpan preferensi tema (terang/gelap) menggunakan kunci `theme` dalam format string.
4. THE Local_Storage SHALL menyimpan nama pengguna menggunakan kunci `username` dalam format string.
5. WHEN pengguna memperbarui data apa pun (tugas, tautan, tema, atau nama), THE Local_Storage SHALL memperbarui nilai yang sesuai secara langsung tanpa penundaan.
6. WHEN halaman dimuat ulang, THE Dashboard SHALL membaca semua data dari Local_Storage dan menampilkan kembali data tersebut dalam keadaan yang sama seperti sebelum halaman ditutup.
7. IF Local_Storage tidak tersedia di browser, THEN THE Dashboard SHALL menampilkan pesan peringatan bahwa data tidak akan tersimpan secara permanen.

---

### Requirement 3: Kompatibilitas Browser dan Responsivitas

**User Story:** Sebagai pengguna, saya ingin aplikasi berjalan dengan baik di berbagai browser dan perangkat, sehingga saya dapat menggunakannya dari mana saja.

#### Kriteria Penerimaan

1. THE Dashboard SHALL berfungsi dengan benar pada Google Chrome, Mozilla Firefox, Microsoft Edge, dan Safari versi rilis terbaru.
2. THE Dashboard SHALL menampilkan layout yang dapat digunakan pada lebar layar desktop (≥ 1024px), tablet (≥ 768px), dan mobile (≥ 320px).
3. THE Dashboard SHALL menggunakan CSS Flexbox dan/atau CSS Grid untuk mengatur tata letak yang responsif.
4. THE Dashboard SHALL menyesuaikan jumlah kolom layout secara otomatis berdasarkan lebar layar yang tersedia.

---

### Requirement 4: Greeting Widget — Jam, Tanggal, dan Sapaan

**User Story:** Sebagai pengguna, saya ingin melihat waktu saat ini, tanggal lengkap, dan sapaan yang sesuai waktu begitu saya membuka dashboard, sehingga saya langsung mengetahui konteks waktu tanpa membuka aplikasi lain.

#### Kriteria Penerimaan

1. THE Greeting_Widget SHALL menampilkan jam dalam format HH:MM:SS yang diperbarui setiap detik.
2. THE Greeting_Widget SHALL menampilkan tanggal saat ini dalam format hari, tanggal bulan tahun (contoh: "Senin, 14 Juli 2025").
3. WHEN jam sistem berada di antara 05:00 dan 11:59, THE Greeting_Widget SHALL menampilkan sapaan "Good Morning" disertai ikon ☀️.
4. WHEN jam sistem berada di antara 12:00 dan 17:59, THE Greeting_Widget SHALL menampilkan sapaan "Good Afternoon" disertai ikon 🌤️.
5. WHEN jam sistem berada di antara 18:00 dan 04:59 hari berikutnya, THE Greeting_Widget SHALL menampilkan sapaan "Good Evening" disertai ikon 🌙.
6. WHERE nama pengguna telah disimpan, THE Greeting_Widget SHALL menampilkan nama pengguna dalam sapaan (contoh: "Good Morning, Rayyan!").
7. WHEN aplikasi pertama kali dibuka dan belum ada nama pengguna tersimpan, THE Username_Manager SHALL meminta pengguna memasukkan nama melalui sebuah prompt atau modal.
8. WHEN pengguna memasukkan nama yang valid (tidak kosong dan tidak hanya spasi), THE Username_Manager SHALL menyimpan nama tersebut ke Local_Storage menggunakan kunci `username` dan menampilkannya dalam sapaan.

---

### Requirement 5: Focus Timer

**User Story:** Sebagai pengguna, saya ingin menggunakan timer 25 menit untuk sesi fokus kerja, sehingga saya dapat mengelola waktu kerja dengan teknik Pomodoro.

#### Kriteria Penerimaan

1. WHEN halaman dimuat, THE Focus_Timer SHALL menampilkan hitungan mundur awal "25:00" dalam format MM:SS.
2. WHEN pengguna menekan tombol Start dan Sesi_Timer belum berjalan, THE Focus_Timer SHALL memulai hitungan mundur dari waktu yang sedang ditampilkan.
3. WHILE Sesi_Timer sedang berjalan, THE Focus_Timer SHALL memperbarui tampilan hitungan mundur setiap satu detik.
4. WHEN pengguna menekan tombol Stop dan Sesi_Timer sedang berjalan, THE Focus_Timer SHALL menghentikan hitungan mundur pada waktu yang sedang ditampilkan.
5. WHEN pengguna menekan tombol Reset, THE Focus_Timer SHALL menghentikan hitungan mundur dan mengatur ulang tampilan ke "25:00".
6. WHEN hitungan mundur mencapai "00:00", THE Focus_Timer SHALL menghentikan timer dan menampilkan notifikasi kepada pengguna bahwa sesi fokus telah selesai.
7. WHERE browser mendukung Web Audio API, WHEN hitungan mundur mencapai "00:00", THE Focus_Timer SHALL memainkan suara notifikasi.

---

### Requirement 6: To-Do List — Manajemen Tugas

**User Story:** Sebagai pengguna, saya ingin mengelola daftar tugas harian saya langsung dari dashboard, sehingga saya dapat melacak pekerjaan yang perlu diselesaikan tanpa berpindah aplikasi.

#### Kriteria Penerimaan

1. THE Todo_List SHALL menampilkan input field dengan teks placeholder "Add a new task..." dan tombol "Add".
2. WHEN pengguna memasukkan teks yang tidak kosong ke input field dan menekan tombol "Add" atau menekan tombol Enter, THE Todo_List SHALL menambahkan Task baru ke daftar dan menyimpannya ke Local_Storage.
3. IF pengguna mencoba menambahkan Task dengan teks yang identik (case-insensitive) dengan Task yang sudah ada, THEN THE Todo_List SHALL menampilkan pesan peringatan dan tidak menambahkan Task duplikat.
4. IF pengguna mencoba menambahkan Task dengan input field kosong atau hanya berisi spasi, THEN THE Todo_List SHALL tidak menambahkan Task dan mengosongkan kembali input field.
5. WHEN pengguna menandai checkbox pada sebuah Task, THE Todo_List SHALL menandai Task tersebut sebagai selesai dengan tampilan teks yang dicoret dan memperbarui status di Local_Storage.
6. WHEN pengguna menghapus tanda centang pada checkbox sebuah Task yang sudah selesai, THE Todo_List SHALL mengembalikan Task tersebut ke status belum selesai dan memperbarui status di Local_Storage.
7. WHEN pengguna menekan tombol edit pada sebuah Task, THE Todo_List SHALL mengaktifkan mode edit yang memungkinkan pengguna mengubah teks Task tersebut secara inline.
8. WHEN pengguna selesai mengedit teks Task dan mengkonfirmasi perubahan, THE Todo_List SHALL menyimpan teks Task yang baru ke Local_Storage.
9. IF pengguna menyimpan Task dengan teks hasil edit yang kosong atau hanya spasi, THEN THE Todo_List SHALL membatalkan perubahan dan menampilkan kembali teks Task sebelumnya.
10. WHEN pengguna menekan tombol "Delete" pada sebuah Task, THE Todo_List SHALL menghapus Task tersebut dari daftar dan dari Local_Storage secara permanen.
11. WHEN halaman dimuat, THE Todo_List SHALL membaca data dari Local_Storage kunci `tasks` dan menampilkan semua Task yang tersimpan beserta status selesainya.

---

### Requirement 7: Quick Links — Manajemen Tautan Favorit

**User Story:** Sebagai pengguna, saya ingin menyimpan dan mengakses tautan website favorit saya langsung dari dashboard, sehingga saya dapat membuka situs yang sering digunakan dengan cepat.

#### Kriteria Penerimaan

1. THE Quick_Links SHALL menampilkan input field "Link name" dan input field "URL" serta tombol "Add Link".
2. WHEN pengguna mengisi nama dan URL yang valid lalu menekan tombol "Add Link", THE Quick_Links SHALL menambahkan Link baru ke daftar tombol dan menyimpannya ke Local_Storage.
3. IF pengguna mencoba menambahkan Link dengan salah satu atau kedua input field kosong atau hanya berisi spasi, THEN THE Quick_Links SHALL tidak menambahkan Link dan menampilkan pesan peringatan kepada pengguna.
4. IF URL yang dimasukkan tidak diawali dengan "http://" atau "https://", THEN THE Quick_Links SHALL secara otomatis menambahkan awalan "https://" sebelum menyimpan URL tersebut.
5. WHEN pengguna menekan tombol sebuah Link, THE Quick_Links SHALL membuka URL yang tersimpan di tab browser baru.
6. WHEN pengguna menekan tombol "x" (hapus) pada sebuah Link, THE Quick_Links SHALL menghapus Link tersebut dari tampilan dan dari Local_Storage secara permanen.
7. WHEN halaman dimuat, THE Quick_Links SHALL membaca data dari Local_Storage kunci `quickLinks` dan menampilkan semua Link yang tersimpan sebagai tombol.

---

### Requirement 8: Light/Dark Mode

**User Story:** Sebagai pengguna, saya ingin dapat beralih antara tampilan terang dan gelap, sehingga saya dapat menyesuaikan tampilan dashboard dengan preferensi atau kondisi pencahayaan saya.

#### Kriteria Penerimaan

1. THE Theme_Manager SHALL menyediakan tombol toggle yang dapat diakses dari header atau posisi yang selalu terlihat.
2. WHEN pengguna menekan tombol toggle tema, THE Theme_Manager SHALL beralih antara mode terang (light) dan mode gelap (dark) dan menyimpan preferensi tersebut ke Local_Storage menggunakan kunci `theme`.
3. WHEN halaman dimuat, THE Theme_Manager SHALL membaca nilai dari Local_Storage kunci `theme` dan menerapkan tema yang tersimpan secara otomatis.
4. IF nilai tema tidak ditemukan di Local_Storage saat halaman dimuat, THEN THE Theme_Manager SHALL menerapkan mode terang sebagai default.
5. WHILE mode gelap aktif, THE Dashboard SHALL menampilkan seluruh antarmuka dengan warna latar belakang gelap dan teks berwarna terang yang kontras dan mudah dibaca.

---

### Requirement 9: Tampilan Visual dan Aksesibilitas

**User Story:** Sebagai pengguna, saya ingin tampilan dashboard yang bersih, modern, dan mudah dibaca, sehingga penggunaan aplikasi terasa nyaman dan tidak membingungkan.

#### Kriteria Penerimaan

1. THE Dashboard SHALL menampilkan latar belakang gradient dengan warna dominan ungu-biru (contoh: dari `#6C63FF` ke warna biru terkait).
2. THE Dashboard SHALL menampilkan setiap widget (Greeting, Focus Timer, Todo List, Quick Links) dalam card berwarna putih dengan sudut membulat (border-radius) dan efek bayangan (box-shadow).
3. THE Dashboard SHALL menggunakan warna aksen ungu/biru (contoh: `#6C63FF`) untuk elemen interaktif seperti tombol utama, teks jam, dan teks timer.
4. THE Dashboard SHALL menggunakan warna merah untuk tombol hapus (delete) agar dapat dibedakan dengan jelas dari tombol aksi utama.
5. THE Dashboard SHALL menggunakan tipografi yang mudah dibaca dengan ukuran minimal 14px untuk teks konten dan minimal 32px untuk tampilan jam dan timer.
6. THE Dashboard SHALL memastikan setiap elemen interaktif (tombol, input, checkbox) dapat diakses melalui navigasi keyboard (Tab dan Enter).
7. THE Dashboard SHALL memastikan kontras warna antara teks dan latar belakang memenuhi rasio kontras minimum 4.5:1 sesuai standar WCAG 2.1 Level AA.

---

### Requirement 10: Performa Pemuatan dan Responsivitas UI

**User Story:** Sebagai pengguna, saya ingin aplikasi memuat dengan cepat dan merespons interaksi saya secara instan, sehingga pengalaman menggunakan dashboard tidak terganggu oleh keterlambatan.

#### Kriteria Penerimaan

1. THE Dashboard SHALL menampilkan seluruh konten antarmuka dalam waktu kurang dari 2 detik pada koneksi jaringan lokal atau tanpa koneksi jaringan (file lokal).
2. WHEN pengguna melakukan aksi apa pun (menambah/menghapus tugas atau tautan, mengganti tema), THE Dashboard SHALL memperbarui tampilan dalam waktu kurang dari 100ms.
3. THE Dashboard SHALL tidak menggunakan animasi yang menyebabkan penurunan frame rate di bawah 30fps pada perangkat dengan spesifikasi sedang.
4. THE Dashboard SHALL menggunakan aset gambar dan ikon berukuran kecil dan teroptimasi untuk meminimalkan ukuran total halaman.

---

### Requirement 11: Kualitas Kode

**User Story:** Sebagai developer, saya ingin kode yang bersih dan terstruktur dengan baik, sehingga mudah dipahami, dipelihara, dan dikembangkan lebih lanjut.

#### Kriteria Penerimaan

1. THE Dashboard SHALL menggunakan nama variabel dan fungsi yang deskriptif dan mencerminkan tujuannya dalam Bahasa Inggris.
2. THE Dashboard SHALL mengorganisasi fungsi-fungsi JavaScript ke dalam kelompok logis berdasarkan fitur (Greeting, Timer, Todo, Links, Theme) menggunakan komentar pemisah bagian.
3. THE Dashboard SHALL menghindari duplikasi kode dengan menggunakan fungsi yang dapat digunakan ulang untuk operasi yang berulang seperti menyimpan dan membaca dari Local_Storage.
4. THE Dashboard SHALL menyertakan komentar penjelasan pada setiap fungsi utama yang mendeskripsikan tujuan dan parameter fungsi tersebut.

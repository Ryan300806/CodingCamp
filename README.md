# Productivity Dashboard

Simple productivity dashboard built with HTML, CSS, and JavaScript.

## Struktur Proyek

- `project/index.html` — halaman utama aplikasi.
- `project/css/style.css` — styling dan tema gelap.
- `project/js/script.js` — logika aplikasi (clock, timer, todo, quick links, tema).
- `project/package.json` — dependensi dan script test.
- `.kiro/` — folder khusus yang harus dijaga.

## Fitur

- Real-time greeting dan jam.
- Focus timer dengan kontrol mulai/jeda.
- Daftar tugas sederhana.
- Quick links dengan validasi URL.
- Tema gelap yang diterapkan ke latar belakang.

## Penggunaan

1. Buka `project/index.html` di browser.
2. Atur nama dan mulai gunakan dashboard.

## Pengembangan

Dari root `d:/CodingCamp/project`:

```bash
npm install
npm test
```

## Catatan Git

Jangan push `project/node_modules/` atau file hasil test.
`.gitignore` sudah dibuat untuk mengabaikan file tersebut.

Folder `.kiro/` disimpan dan tidak diabaikan.

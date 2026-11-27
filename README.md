# Testbed APT — kursus interaktif

Situs belajar interaktif yang disusun dari dokumen **“Skenario Pembangunan Testbed APT”** (29 Oktober 2026). Materi dibagi menjadi 12 modul dan 26 pelajaran; setiap pelajaran berisi langkah-langkah dengan diagram yang berubah mengikuti langkah.

## Menjalankan

```bash
npm install
npm run dev
```

Buka `http://localhost:5173`.

Build produksi:

```bash
npm run build
npm run preview
```

Hasil build ada di `dist/` dan dapat diunggah ke Vercel, Netlify, GitHub Pages, atau hosting statis lain. Routing memakai hash (`#/l/<lesson-id>`), jadi tidak perlu konfigurasi rewrite.

## Deploy ke GitHub Pages

Jangan commit `dist/` atau `node_modules/`; keduanya sudah diabaikan. Push source saja, lalu biarkan GitHub Actions yang menjalankan build.

1. Buat repository di GitHub, lalu dari folder ini:

```bash
git init
git add .
git commit -m "Testbed APT course"
git branch -M main
git remote add origin https://github.com/USERNAME/NAMA-REPO.git
git push -u origin main
```

2. Di repository: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Workflow `.github/workflows/deploy.yml` akan berjalan otomatis setiap push ke `main`. URL situs muncul di tab **Actions** dan **Settings → Pages**.

Jika memakai Vercel/Netlify: hubungkan repository, build command `npm run build`, output directory `dist`.

## Yang ada di dalamnya

- **12 modul, 26 pelajaran** yang mengikuti struktur dokumen sumber.
- **Diagram interaktif**: topologi empat segmen, matriks alamat, graph proses–berkas–soket, rantai serangan SA1–SA5, Gantt 10 minggu, papan QC Q1–Q7, dan daftar periksa yang bisa dicentang.
- **Progres belajar** dan centang daftar periksa tersimpan di `localStorage`.
- **Pencarian pelajaran** (tombol `/`), navigasi keyboard (`←`/`→`), tema terang/gelap, dan tautan unduh dokumen sumber.
- **Tautan langsung ke langkah** untuk berbagi: `#/l/empat-segmen?step=6` (indeks langkah mulai dari 0).

## Struktur

```text
src/
  data/
    modules/m01.ts … m12.ts   # isi 12 modul
    attacks.ts                # rantai teknik SA1–SA3
    course.ts                 # agregasi modul + helper navigasi
  diagrams/                   # diagram per topik
  components/                 # top bar, sidebar, panel langkah, stepper
  lib/hooks.ts                # hash route + localStorage
  styles.css                  # tema, layout, primitif diagram
public/
  Skenario-Pembangunan-Testbed-APT.docx   # dokumen sumber
```

## Catatan isi

Dokumen sumber tidak mencantumkan alamat IP per host. Alamat host yang muncul pada contoh diagram (misalnya pada visualisasi penyelarasan) bersifat ilustratif; yang ditetapkan dokumen adalah subnet per segmen.

Situs ini adalah alat belajar, bukan pengganti dokumen sumber atau Bab III disertasi.

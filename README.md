# SAIFUL.ZIP

Personal portfolio dan digital CV interaktif berbasis web dengan konsep **2D Pixel-Art Platformer Game**, **NewJeans-inspired Y2K aesthetic**, dan **Interactive Digital Identification Card**.

> **Status Proyek:** > Website telah dikembangkan dan berhasil dipublikasikan melalui Vercel. Pengembangan dan pembaruan fitur dilakukan secara bertahap.

---

## Struktur Folder

```text
SAIFUL-ZIP/
├── docs/
│   ├── references/
│   └── PROJECT_BRIEF.md
├── public/
│   ├── documents/
│   └── images/
│       ├── personal/
│       ├── internship/
│       ├── projects/
│       ├── certificates/
│       └── game/
│           ├── backgrounds/
│           ├── characters/
│           ├── environment/
│           ├── objects/
│           ├── ui/
│           └── effects/
├── src/
│   ├── components/
│   ├── data/
│   ├── game/
│   ├── styles/
│   └── utils/
└── README.md
```

---

## Penjelasan Fungsi Setiap Folder

### Root & Dokumentasi
- **`README.md`** — Gambaran umum proyek dan panduan fungsi setiap folder pada workspace.
- **`docs/`** — Menyimpan seluruh dokumentasi perencanaan, brief desain, dan catatan teknis proyek.
  - **`docs/PROJECT_BRIEF.md`** — Dokumen acuan utama yang berisi konsep, arah visual, palet warna, referensi, struktur halaman, dan ketentuan desain **SAIFUL.ZIP**.
  - **`docs/references/`** — Tempat menyimpan gambar referensi visual (termasuk inspirasi halaman pembuka) sebagai acuan saat tahap desain dan implementasi.

### Aset Publik (`public/`)
Menyimpan file statis yang nantinya disajikan langsung ke browser:
- **`public/documents/`** — Dokumen resmi yang dapat dilihat atau diunduh pengunjung, seperti file CV/Resume (PDF), transkrip, atau dokumen pendukung lainnya.
- **`public/images/`** — Folder induk untuk seluruh aset gambar dan grafis:
  - **`public/images/personal/`** — Foto profil, foto ID Card digital, potret diri, dan aset visual pribadi pemilik portofolio.
  - **`public/images/internship/`** — Dokumentasi visual pengalaman magang (foto kegiatan, logo institusi/perusahaan, cuplikan hasil kerja magang).
  - **`public/images/projects/`** — Screenshot, thumbnail, mockup, atau preview visual dari karya dan proyek portofolio.
  - **`public/images/certificates/`** — Gambar/scan sertifikat, piagam penghargaan, atau lisensi kompetensi.
  - **`public/images/game/`** — Seluruh aset visual khusus untuk mode/elemen 2D Pixel-Art Platformer:
    - **`public/images/game/backgrounds/`** — Lapisan latar belakang game (langit, awan, parallax city/scenery Y2K, backdrop level).
    - **`public/images/game/characters/`** — Sprite sheet karakter utama (idle, walk, run, jump, interact) serta karakter pendukung/NPC jika ada.
    - **`public/images/game/environment/`** — Tileset lantai, platform, dinding, dekorasi panggung, dan elemen lingkungan level.
    - **`public/images/game/objects/`** — Objek interaktif dalam game (portal, collectible item, papan informasi, checkpoint, terminal proyek/sertifikat).
    - **`public/images/game/ui/`** — Elemen antarmuka bertema pixel-art & Y2K (ikon HUD, tombol kontrol, frame dialog, badge, kursor, dekorasi ID card).
    - **`public/images/game/effects/`** — Sprite/animasi efek visual (partikel lompat, kilauan/sparkle Y2K, transisi, indikator interaksi).

### Kode Sumber (`src/`)
Disiapkan sebagai kerangka kode aplikasi web untuk tahap implementasi berikutnya (saat ini masih kosong):
- **`src/components/`** — Komponen antarmuka pengguna (UI), seperti Interactive Digital Identification Card, modal detail proyek/sertifikat, navbar, dan HUD.
- **`src/game/`** — Logika inti 2D platformer (game loop, fisika/kolisi, manajemen scene/level, kontrol keyboard/touch, dan interaksi objek).
- **`src/data/`** — Data terstruktur untuk konten portofolio (profil diri, riwayat magang, daftar proyek, daftar sertifikat, dan tautan kontak).
- **`src/styles/`** — Konfigurasi gaya global, variabel tema warna, tipografi Y2K/pixel, dan utilitas styling.
- **`src/utils/`** — Fungsi pembantu umum (loader aset, formatter data, deteksi input/perangkat, dsb.).

## Teknologi yang Digunakan
- **HTML5** — Struktur halaman website.
- **CSS3** — Styling, layout, animasi, dan desain responsif.
- **JavaScript (ES6+)** — Logika interaksi dan fungsionalitas website.
- **React.js** — Pengembangan antarmuka berbasis komponen.
- **Vite** — Development server dan build tool.
- **Git & GitHub** — Version control dan penyimpanan source code.
- **Vercel** — Hosting dan deployment website.

# ASSET MANIFEST — SAIFUL.ZIP

> Inventaris lengkap seluruh aset visual dan dokumen proyek **SAIFUL.ZIP** berdasarkan kondisi aktual workspace `d:\SAIFUL-ZIP`.
> **Status:** Tahap 2 Selesai (Design System & Aset Visual Game/UI telah dibuat).

---

## 1. Aset Visual Game & UI (`public/images/game/`)

### A. Backgrounds (`public/images/game/backgrounds/`)
| File | Format | Dimensi | Fungsi & Keterangan |
| :--- | :--- | :--- | :--- |
| `sky-clouds.png` | PNG (Opaq) | `1280 × 720` | Latar langit gradasi sky-blue ke pale-cyan dengan awan pixel putih/baby-blue dan kilauan bintang kecil; ruang bawah lapang untuk layer skyline parallax. |
| `city-skyline.png` | PNG (Transparan) | `960 × 280` | Siluet gedung kota pixel-art (bernuansa denim navy, periwinkle, jendela cyan/lime/pastel pink, antena & billboard Y2K) dengan langit transparan untuk layer parallax. |

### B. Characters (`public/images/game/characters/`)
Semua sprite karakter menggunakan grid dasar `32 × 32` per frame (skala nearest-neighbor `4×` menjadi `128 × 128` per frame) dengan proporsi dan palet konsisten (jaket denim navy, kaus putih, headphone cyan, sepatu aksen lime yellow).

| File | Format | Dimensi Total | Layout Frame | Fungsi & Keterangan |
| :--- | :--- | :--- | :--- | :--- |
| `player-idle.png` | PNG (Transparan) | `256 × 128` | `2` frame horizontal (`128 × 128`) | Animasi karakter utama diam (*idle* + *breathing*). |
| `player-walk.png` | PNG (Transparan) | `512 × 128` | `4` frame horizontal (`128 × 128`) | Siklus berjalan karakter utama (*stride A, passing, stride B, passing*). |
| `player-jump.png` | PNG (Transparan) | `256 × 128` | `2` frame horizontal (`128 × 128`) | Pose melompat naik (*jump up*) dan melayang/turun (*fall*). |

### C. Environment (`public/images/game/environment/`)
| File | Format | Dimensi | Fungsi & Keterangan |
| :--- | :--- | :--- | :--- |
| `platform-ground.png` | PNG (Transparan) | `192 × 64` | Tileset platform tanah utama (3 segmen tile `64 × 64`: tepi kiri, tengah, tepi kanan) dengan rumput mint-lime dan bata denim navy. |
| `platform-floating.png` | PNG (Transparan) | `192 × 40` | Platform melayang bertema Y2K chrome-silver, strip cyan/lime, dan alas denim navy. |
| `env-tree.png` | PNG (Transparan) | `108 × 132` | Pohon pixel-art dekoratif dengan tajuk mint/lime dan batang denim navy. |
| `env-grass-flowers.png` | PNG (Transparan) | `144 × 48` | Strip 3 variasi rumpun rumput & bunga pixel (aksen pastel pink, lime yellow, dan cyan). |

### D. Interactive Objects (`public/images/game/objects/`)
| File | Format | Dimensi | Fungsi & Keterangan |
| :--- | :--- | :--- | :--- |
| `obj-cd-player.png` | PNG (Transparan) | `128 × 128` | Pemutar CD portabel Y2K berwarna chrome dengan cakram holografik cyan/pink dan tombol lime yellow. |
| `obj-digital-camera.png` | PNG (Transparan) | `128 × 128` | Kamera digital saku Y2K baby-blue/chrome dengan lensa cyan, flash, dan tali gantungan pastel pink. |
| `obj-retro-monitor.png` | PNG (Transparan) | `128 × 128` | Monitor CRT desktop retro bernuansa silver/baby-blue dengan layar antarmuka pixel cyan/lime/pink. |
| `obj-info-sign.png` | PNG (Transparan) | `128 × 128` | Papan informasi interaktif bertiang dengan ikon huruf `i` cyan dan lampu indikator lime yellow. |
| `obj-flip-phone.png` | PNG (Transparan) | `128 × 128` | Ponsel lipat Y2K pastel pink & chrome dengan layar mini cyan dan gantungan bintang lime yellow. |
| `obj-y2k-star.png` | PNG (Transparan) | `96 × 96` | Bintang glossy pixel lime yellow berinti permata cyan untuk collectible / dekorasi Y2K. |

### E. Effects (`public/images/game/effects/`)
| File | Format | Dimensi Total | Layout Frame | Fungsi & Keterangan |
| :--- | :--- | :--- | :--- | :--- |
| `fx-sparkle.png` | PNG (Transparan) | `256 × 64` | `4` frame horizontal (`64 × 64`) | Efek kilauan bintang Y2K (*sparkle burst*) warna putih, lime yellow, cyan, dan pastel pink. |
| `fx-jump-dust.png` | PNG (Transparan) | `256 × 64` | `4` frame horizontal (`64 × 64`) | Efek kepulan debu putih/baby-blue saat karakter melompat atau mendarat. |

### F. Game HUD & Digital ID Card (`public/images/game/ui/`)
| File | Format | ViewBox / Ukuran | Fungsi & Keterangan |
| :--- | :--- | :--- | :--- |
| `hud-logo-saifulzip.svg` | SVG | `320 × 80` | Logo header game `SAIFUL.ZIP` bergaya Y2K pill/chrome dengan badge oval lime yellow. |
| `hud-life-bar.svg` | SVG | `280 × 64` | Indikator `LIFE` dengan 3 pixel heart pastel pink dan pill status `READY`. |
| `hud-score-counter.svg` | SVG | `220 × 64` | Penghitung collectible/skor (`STARS / SCORE`) dengan layar LCD denim navy. |
| `hud-nav-pause.svg` | SVG | `320 × 64` | Set tombol HUD navigasi dan kontrol (`ID CARD`, `CV INDEX`, `SOUND`, `PAUSE`). |
| `hud-controls-hint.svg` | SVG | `420 × 64` | Petunjuk tombol keyboard (`A` `D` Move, `SPACE` Jump, `E` Interact). |
| `digital-id-card-design.svg` | SVG | `720 × 520` | Desain komponen Digital ID Card orisinal mengacu pada `docs/references/id-card-reference.jpg` dan mereferensikan `../../personal/profile.jpg` (tanpa mengubah file foto asli). |

---

## 2. Aset Milik Pengguna & Referensi (Tetap / Tidak Diubah)

- **Foto Profil (`public/images/personal/`):** `profile.jpg` (`.jpg`)
- **Dokumentasi Magang (`public/images/internship/`):** `internship_01.jpg`, `internship_02.jpg`, `internship_03.jpg`, `internship_04.jpg`, `internship_05.jpg` (`.jpg`)
- **Sertifikat (`public/images/certificates/`):** `ccna_ensa.jpg`, `ccna_intro.jpg`, `ccna_sre.jpg`, `linux_unhatched.jpg` (`.jpg`)
- **Referensi Desain (`docs/references/`):** `id-card-reference.jpg` (`.jpg`)

---

## 3. Aset yang Belum Tersedia / Belum Dibuat

- **Ilustrasi / screenshot proyek portofolio (`public/images/projects/`):** Folder masih kosong (menunggu konten proyek asli pemilik).
- **Dokumen CV / Resume PDF (`public/documents/`):** Folder masih kosong (menunggu file dokumen asli pemilik).

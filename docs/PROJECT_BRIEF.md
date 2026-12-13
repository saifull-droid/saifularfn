# PROJECT BRIEF — SAIFUL.ZIP

> Dokumen ini menjadi acuan konsep, design system, arah visual, struktur halaman, sumber data CV permanen, daftar aset aktual, dan ketentuan desain untuk pengembangan website personal portfolio & digital CV **SAIFUL.ZIP**.
> **Status:** Tahap 3 (Sumber Data CV Lengkap & Pembangunan Website).

---

## 1. Ringkasan Konsep

**SAIFUL.ZIP** adalah website personal portfolio dan digital CV yang dikemas dalam pengalaman interaktif lintas tiga pilar utama:

1. **2D Pixel-Art Platformer Game**
   - Pengunjung dapat menjelajahi portofolio layaknya memainkan level game 2D side-scrolling/platformer.
   - Setiap zona atau objek interaktif di dalam level merepresentasikan bagian portofolio (Tentang Saya, Pengalaman Magang, Proyek, Sertifikat, dan Kontak/CV).
2. **NewJeans-inspired Y2K Aesthetic**
   - Nuansa visual Y2K akhir 90-an hingga awal 2000-an yang segar, playful, ikonik, dan bersih—memadukan elemen digital nostalgia (CD/MP3 player, stiker pixel, glossy/chrome UI, typografi eksperimental-kompak, soft pastel & sky blue).
3. **Interactive Digital Identification Card**
   - Kartu identitas digital interaktif milik pemilik portofolio yang berfungsi sebagai identitas visual utama sekaligus pintu masuk/ringkasan profil (dapat diklik, di-hover/tilt, dilihat detailnya, atau diintegrasikan dengan status karakter/CV).

---

## 2. Referensi Visual

- **Inspirasi Halaman Pembuka (`docs/references/id-card-reference.jpg`):**
  - Gambar referensi Digital ID Card sudah tersedia di [`docs/references/id-card-reference.jpg`](references/id-card-reference.jpg) (format `.jpg`).
  - **Elemen visual utama yang diamati dari referensi:**
    - Latar belakang gradasi biru langit cerah (_sky blue gradient_).
    - Kartu identitas digital berbentuk persegi panjang bersudut membulat (_rounded card_) berwarna putih bersih dengan garis tepi hitam tipis tegas dan bayangan halus (_drop shadow_).
    - Area kiri atas kartu memuat tipografi editorial serif dengan sorotan oval kuning cerah (_yellow oval badge_).
    - Area kanan atas memuat judul kartu huruf kapital (`IDENTIFICATION CARD`) beserta nomor seri bergaris bawah.
    - Area kiri kartu menampilkan bingkai foto potret berbingkai garis tipis dan keterangan singkat di bawahnya; area kanan menampilkan daftar atribut profil (_key-value_) yang dipisahkan garis putus-putus (_dotted dividers_).
    - Di bawah kartu terdapat tiga tombol aksi berbentuk lingkaran berwarna kuning-limau cerah dengan ikon garis hitam minimalis (`+`, ikon pakaian/profil, `×`) serta lencana pil (_pill badge_) di bagian paling bawah.
- **Referensi Gaya Umum (dari brief pengguna):**
  - Era UI desktop/handheld awal 2000-an (Y2K borders, pixel icons, mini window frames, badge/sticker system).
  - Visual era _NewJeans_ (kombinasi clean editorial Y2K, biru langit/putih bersih, aksen kuning cerah, serta tata letak kartu identitas interaktif).
  - Game 2D pixel-art platformer klasik dengan keterbacaan siluet yang tinggi.

---

## 3. Design System SAIFUL.ZIP

Design system **SAIFUL.ZIP** memadukan ketajaman grafis **2D Pixel-Art Platformer Game** dengan estetika **NewJeans-inspired Y2K** yang cerah, bersih, playful, dan mudah dibaca.

### A. Palet Warna & Penggunaannya

| Token Warna     | Kode Hex                    | Peran & Penggunaan Utama                                                                                                                        |
| :-------------- | :-------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------- |
| **Sky Blue**    | `#6EB5FF`                   | Latar belakang utama halaman pembuka, langit game bagian atas, tombol sekunder (`CV INDEX`).                                                    |
| **Baby Blue**   | `#B8E1FF`                   | Gradasi langit, permukaan panel HUD sekunder, highlight awan, aksen latar foto/kartu.                                                           |
| **Ice White**   | `#DDF2FF` / `#E2F3FF`       | Gradasi langit bawah, highlight jendela UI Y2K.                                                                                                 |
| **Pure White**  | `#FFFFFF`                   | Permukaan utama Digital ID Card, panel kontrol HUD, highlight awan pixel, kaus karakter.                                                        |
| **Cyan**        | `#22D3EE` (glow `#99F6FF`)  | Layar monitor/ponsel pixel, lensa kamera, headphone karakter, teks readout digital LCD, aksen interaksi.                                        |
| **Lime Yellow** | `#E2FF4A`                   | Aksen utama Y2K: oval badge `.ZIP`, 3 tombol lingkaran di bawah Digital ID Card, tombol `PAUSE`, keycap `SPACE`, highlight collectible/bintang. |
| **Pastel Pink** | `#FF9FD2`                   | Aksen tambahan playful: pixel heart (`LIFE`), tombol audio, bodi flip phone Y2K, bunga & kilauan partikel.                                      |
| **Denim Navy**  | `#1E325C` (gelap `#14213D`) | Jaket karakter, batu bata platform, siluet gedung kota, layar LCD HUD, label badge gelap, teks sekunder kontras tinggi.                         |
| **Crisp Black** | `#11131A`                   | Garis tepi tipis (`2px`) Digital ID Card, outline sprite pixel-art (`1px`), bayangan keras (_offset pixel shadow_), ikon garis.                 |

### B. Tipografi

| Kategori                         | Jenis Font yang Ditetapkan                                                                   | Penggunaan                                                                                                                      |
| :------------------------------- | :------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------ |
| **Display Editorial (Y2K Card)** | Serif klasik kontras tinggi (contoh: _Georgia / Instrument Serif / Playfair Display_)        | Wordmark `SAIFUL.ZIP` pada Digital ID Card (dipadukan dengan sorotan oval lime yellow).                                         |
| **Game HUD & Pixel UI**          | Monospace / Pixel Display (contoh: _Press Start 2P / Silkscreen / Courier New Bold_)         | Logo HUD, label `LIFE`, `STARS / SCORE`, nomor seri ID Card, tombol HUD, dan petunjuk tombol keyboard (`A`, `D`, `SPACE`, `E`). |
| **Body & Informasi CV**          | Geometric Sans-Serif bersih (contoh: _Plus Jakarta Sans / Space Grotesk / Inter / Segoe UI_) | Atribut identitas pada Digital ID Card, keterangan kartu, deskripsi magang/proyek, dan konten CV agar mudah dipindai rekruter.  |

### C. Garis, Border, Bayangan, dan Tekstur

- **Kartu & Panel Y2K:** Sudut membulat (`12px`–`18px` untuk kartu/panel, `9999px` untuk tombol lingkaran/pill), border tegas `2px–2.5px solid #11131A`.
- **Garis Pemisah Identitas:** Garis horizontal bergaya _dotted_ (`1.6px dotted #11131A` / `stroke-dasharray: 2 5`) di antara baris metadata Digital ID Card.
- **Bayangan:**
  - _Digital ID Card:_ Drop shadow lembut (`0 8px 20px rgba(20, 33, 61, 0.16)`).
  - _Tombol & HUD Game:_ Hard offset shadow (`3px 4px 0 #11131A`) untuk kesan taktil retro-digital.
- **Tekstur & Rendering Pixel:** Seluruh sprite `.png` wajib dirender tajam (`image-rendering: pixelated`) dengan outline gelap konsisten (`#11131A`) dan cel-shading 2 tingkat (tanpa blur).

### D. Gaya Ikon, Tombol, Label, dan Elemen HUD

- **Ikon:** Menggunakan vektor garis geometris tegas (`2px` stroke `#11131A`) atau ikon pixel-art orisinal (dilarang menggunakan emoji sebagai pengganti aset visual).
- **Tombol Aksi Digital ID:** Lingkaran diameter simetris warna lime yellow (`#E2FF4A`), border tipis `#11131A`, ikon garis minimalis di tengah.
- **Tombol HUD Game:** Pill/rounded-rectangle dengan shadow keras, warna disesuaikan fungsi (putih untuk `ID CARD`, sky blue untuk `CV INDEX`, pastel pink untuk `AUDIO`, lime yellow untuk `PAUSE`).
- **Label & Badge:** Menggunakan kapsul/oval dengan kontras tinggi (`#1E325C` teks `#E2FF4A` atau `#E2FF4A` teks `#11131A`).

### E. Aturan Konsistensi Visual Seluruh Website

1. Seluruh aset pixel-art dibuat dengan ukuran piksel konsisten (`32 × 32` grid dasar untuk karakter & objek interaktif) dan tanpa anti-aliasing buram.
2. Tidak mencampur gaya ilustrasi generik di luar kombinasi **2D Pixel-Art + Y2K Clean Card**.
3. Tidak memenuhi layar dengan dekorasi pasif tanpa fungsi; ruang sky-blue tetap lega agar Digital ID Card dan area gameplay terbaca jelas.
4. Tidak menyalin logo, foto, atau karakter berhak cipta pihak lain—seluruh aset grafis dibuat orisinal.

---

## 4. Ringkasan Palet Warna Resmi (Referensi Cepat)

Palet ini mengacu langsung pada `docs/references/id-card-reference.jpg` serta dikunci untuk seluruh aset game dan UI **SAIFUL.ZIP** (lihat detail penggunaan pada Bagian 3A):

| Peran Warna             | Kode Hex              | Catatan                                                              |
| :---------------------- | :-------------------- | :------------------------------------------------------------------- |
| **Primary Sky**         | `#6EB5FF` / `#B8E1FF` | Sky blue & baby blue untuk latar pembuka dan langit game             |
| **Surface White**       | `#FFFFFF` / `#DDF2FF` | Permukaan Digital ID Card & ice-white highlights                     |
| **Primary Accent**      | `#E2FF4A`             | Lime yellow untuk badge oval, tombol lingkaran ID, & collectible     |
| **Digital Glow**        | `#22D3EE` / `#99F6FF` | Cyan untuk layar monitor/ponsel, lensa, & headphone                  |
| **Secondary Accent**    | `#FF9FD2`             | Pastel pink untuk indikator LIFE, flip phone, & detail bunga/sparkle |
| **Contrast Ink & Navy** | `#1E325C` / `#11131A` | Denim navy & hitam tegas untuk border, outline pixel, & teks         |

---

## 5. Struktur Halaman & Alur Pengalaman (Rencana)

1. **Halaman Pembuka (Opening / Entry Screen)**
   - Menampilkan **Interactive Digital Identification Card** sebagai fokus utama pembuka (mengacu pada [`docs/references/id-card-reference.jpg`](references/id-card-reference.jpg)).
   - Menyediakan dua jalur yang jelas:
     - **Play / Explore World:** Masuk ke mode eksplorasi 2D Pixel-Art Platformer.
     - **Quick View / Digital CV:** Akses cepat ke ringkasan profil & unduh CV (`public/documents/`) bagi pengunjung/rekruter yang ingin membaca secara langsung.
2. **Area Eksplorasi 2D Platformer (Portfolio World)**
   - **Zone 1 — Spawn / Personal Profile:** Pengenalan diri, bio singkat, skill utama, dan foto (`public/images/personal/`).
   - **Zone 2 — Internship History:** Pos pengalaman magang dengan detail peran, periode, dan dokumentasi (`public/images/internship/`).
   - **Zone 3 — Projects Showcase:** Terminal/objek proyek yang membuka kartu detail karya, tech stack, demo/repo, dan gambar (`public/images/projects/`).
   - **Zone 4 — Certificates & Achievements:** Koleksi/galeri sertifikat yang dapat diperiksa (`public/images/certificates/`).
   - **Zone 5 — Finish / Contact & CV Download:** Tautan kontak dan unduhan dokumen CV (`public/documents/`).
3. **HUD & Panel Interaktif**
   - Mini-navigasi cepat antar zona (fast travel) agar pengunjung tidak terjebak jika ingin langsung melompat ke bagian tertentu.
   - Tombol kontrol ramah desktop (Keyboard `A/D` atau Arrow + `Space`/`E`) dan mobile/touch (on-screen D-pad/tombol aksi).

---

## 6. Inventaris & Daftar Aset (Hasil Pemeriksaan Aktual)

Daftar berikut dicatat berdasarkan pemeriksaan langsung isi folder proyek pada workspace `d:\SAIFUL-ZIP` tanpa mengubah, memindahkan, atau menambahkan file apa pun.

### A. Aset yang Sudah Tersedia (Dikelompokkan Berdasarkan Fungsi)

1. **Foto Profil Pribadi (`public/images/personal/`)**
   - `profile.jpg` (`.jpg`)
2. **Dokumentasi Magang (`public/images/internship/`)**
   - `internship_01.jpg` (`.jpg`)
   - `internship_02.jpg` (`.jpg`)
   - `internship_03.jpg` (`.jpg`)
   - `internship_04.jpg` (`.jpg`)
   - `internship_05.jpg` (`.jpg`)
3. **Ilustrasi / Gambar Proyek (`public/images/projects/`)**
   - _(Belum ada file — folder masih kosong)_
4. **Sertifikat (`public/images/certificates/`)**
   - `ccna_ensa.jpg` (`.jpg`)
   - `ccna_intro.jpg` (`.jpg`)
   - `ccna_sre.jpg` (`.jpg`)
   - `linux_unhatched.jpg` (`.jpg`)
5. **Referensi Desain Website (`docs/references/`)**
   - `id-card-reference.jpg` (`.jpg`) — Referensi desain Interactive Digital Identification Card untuk halaman pembuka.

### B. Aset Visual yang Berhasil Dibuat pada Tahap 2 (`public/images/game/`)

Daftar lengkap beserta dimensi dan layout frame terdokumentasi di [docs/ASSET_MANIFEST.md](ASSET_MANIFEST.md). Ringkasan lokasi penyimpanan:

1. **Game World — Backgrounds (`public/images/game/backgrounds/`):**
   - `sky-clouds.png` (`1280×720`, PNG)
   - `city-skyline.png` (`960×280`, PNG transparan)
2. **Game World — Environment (`public/images/game/environment/`):**
   - `platform-ground.png` (`192×64`, PNG transparan)
   - `platform-floating.png` (`192×40`, PNG transparan)
   - `env-tree.png` (`108×132`, PNG transparan)
   - `env-grass-flowers.png` (`144×48`, PNG transparan)
3. **Game World — Effects (`public/images/game/effects/`):**
   - `fx-sparkle.png` (`256×64`, 4 frame, PNG transparan)
   - `fx-jump-dust.png` (`256×64`, 4 frame, PNG transparan)
4. **Character (`public/images/game/characters/`):**
   - `player-idle.png` (`256×128`, 2 frame, PNG transparan)
   - `player-walk.png` (`512×128`, 4 frame, PNG transparan)
   - `player-jump.png` (`256×128`, 2 frame, PNG transparan)
5. **Interactive Objects (`public/images/game/objects/`):**
   - `obj-cd-player.png` (`128×128`, PNG transparan)
   - `obj-digital-camera.png` (`128×128`, PNG transparan)
   - `obj-retro-monitor.png` (`128×128`, PNG transparan)
   - `obj-info-sign.png` (`128×128`, PNG transparan)
   - `obj-flip-phone.png` (`128×128`, PNG transparan)
   - `obj-y2k-star.png` (`96×96`, PNG transparan)
6. **Game HUD & Digital ID Card (`public/images/game/ui/`):**
   - `hud-logo-saifulzip.svg` (`320×80`, SVG)
   - `hud-life-bar.svg` (`280×64`, SVG)
   - `hud-score-counter.svg` (`220×64`, SVG)
   - `hud-nav-pause.svg` (`320×64`, SVG)
   - `hud-controls-hint.svg` (`420×64`, SVG)
   - `digital-id-card-design.svg` (`720×520`, SVG — mereferensikan `public/images/personal/profile.jpg`)

### C. Folder yang Masih Kosong

- `public/images/projects/`
- `public/documents/`
- _(Folder kerangka kode `src/components/`, `src/data/`, `src/game/`, `src/styles/`, dan `src/utils/` masih kosong sesuai batasan belum membangun website pada Tahap 2)._

### D. Daftar Aset yang Belum Tersedia / Belum Dibuat

- **Gambar / ilustrasi / screenshot proyek** untuk portofolio (`public/images/projects/`) — belum tersedia dari pemilik.
- **Dokumen CV / Resume** (misalnya file PDF) atau dokumen pendukung lainnya (`public/documents/`) — belum tersedia dari pemilik.
- _(Seluruh kategori aset visual game dan UI yang diminta pada Tahap 2 telah berhasil dibuat; tidak ada aset Tahap 2 yang gagal dibuat)._

---

## 7. Ketentuan Desain & Teknis

- **Aksesibilitas & Dual Mode:** Pengunjung harus selalu bisa mengakses informasi CV dan portofolio tanpa wajib mahir bermain game (tersedia navigasi cepat / mode ringkas).
- **Konsistensi Aset:** Semua aset ditempatkan sesuai pembagian folder di `public/images/...` dan `public/documents/` (lihat [README.md](../README.md)).
- **Integritas Aset Awal:** Tidak mengubah nama, memindahkan, atau mengonversi format file gambar yang sudah disediakan pemilik tanpa instruksi eksplisit.
- **Optimasi:** Aset gambar portofolio dan sprite sheet game perlu dioptimalkan ukurannya sebelum dipublikasikan agar waktu muat halaman pembuka tetap cepat.
- **Ruang Lingkup Saat Ini (Tahap 3):**
  - Sumber data konten CV resmi telah tersimpan permanen di Bagian 8 dokumen ini.
  - Seluruh 7 bagian website (Digital ID, About Me, Experience, Projects, Certificates & Achievements, Education, Contact) dibangun berdasarkan data terverifikasi tanpa informasi fiktif.
  - Fitur gameplay platformer kompleks (fisika penuh, skor dinamis, interaksi level lanjutan) ditunda ke tahap berikutnya sesuai rencana bertahap.

---

## 8. Sumber Data Konten CV Resmi (Permanen)

Seluruh data di bawah ini adalah satu-satunya sumber kebenaran konten website **SAIFUL.ZIP**. Dilarang menambah pengalaman, teknologi, pencapaian, hasil penelitian, atau kontak pribadi yang tidak tercantum di sini.

### A. Identitas & About Me

- **Nama:** Saiful Arifin
- **Pendidikan Saat Ini:** Mahasiswa Sarjana Terapan Teknik Telekomunikasi, Jurusan Teknik Elektro, Politeknik Negeri Semarang
- **Minat:** Computer Networking, Telecommunications, Network Infrastructure, Cyber Security, Artificial Intelligence
- **Karakter:** Adaptif, bertanggung jawab, mampu bekerja sama, antusias mempelajari teknologi
- **Keahlian:** Cisco configuration, routing dan switching, fiber optic splicing, FTTH installation and activation, wireless network planning, network troubleshooting, Proxmox, MikroTik, Machine Learning
- **Foto Profil:** `public/images/personal/profile.jpg`

### B. Experience

1. **PT Mega Data Perkasa (Perkasa Networks)**

   - **Posisi:** Internship
   - **Lokasi:** Pati, Jawa Tengah
   - **Periode:** 2 Maret–8 Agustus 2026
   - **Divisi yang Diikuti:** PSB, Jointer, Expand, NOC _(fokus dan aktivitas terbanyak di **PSB** dan **NOC**)_
   - **Aktivitas Utama:**
     - **PSB:** Instalasi FTTH pelanggan baru, penarikan _dropcore_, penyambungan fiber optik, pemasangan ONT, pengukuran _optical power_ menggunakan OPM, dan pengujian koneksi.
     - **Jointer:** Mengikuti kegiatan penyambungan kabel fiber optik.
     - **Expand:** Mengikuti kegiatan pengembangan jaringan.
     - **NOC:** Mempelajari aktivasi pelanggan, registrasi ONU pada OLT, serta konfigurasi SSID dan password Wi-Fi.
   - **Dokumentasi Foto (`public/images/internship/`):** `internship_01.jpg`, `internship_02.jpg`, `internship_03.jpg`, `internship_04.jpg`, `internship_05.jpg`

2. **IPNU Ranting Jontro**
   - **Posisi:** Secretary
   - **Periode:** 2023–2025
   - **Deskripsi:** Pengalaman organisasi dalam bidang administrasi dan kegiatan organisasi.

### C. Projects (8 Proyek)

_(Catatan ketat: Jangan menampilkan proyek Cyber Security atau TEMS Investigation. Jangan membuat hasil penelitian atau pencapaian fiktif. Tidak ada foto proyek buatan.)_

1. **WLAN Analysis Using RUCKUS R550**

   - **Kategori:** Final Year Project / Academic Research
   - **Status:** In Progress
   - **Deskripsi:** Analisis karakteristik spektrum dan kinerja WLAN 2,4 GHz dan 5 GHz terhadap variasi alokasi dan lebar kanal.
   - **Tags:** `RUCKUS R550`, `WLAN`, `Spectrum Analysis`, `2.4 GHz`, `5 GHz`, `Channel Allocation`

2. **Network Topology Design — Cisco Packet Tracer**

   - **Deskripsi:** Perancangan dan simulasi topologi jaringan komputer, konfigurasi perangkat, dan pengujian konektivitas.
   - **Tags:** `Cisco Packet Tracer`, `Networking`, `Topology Design`, `Routing`, `Switching`

3. **IoT-Based Worker Attendance System**

   - **Deskripsi:** Proyek sistem presensi pekerja berbasis IoT dengan deteksi kelengkapan APD.
   - **Tags:** `IoT`, `PPE Detection`, `Automation`, `Embedded System`

4. **Microstrip Antenna Array 2×1**

   - **Deskripsi:** Perancangan antena microstrip array 2×1 pada frekuensi 2,4 GHz untuk Wi-Fi.
   - **Tags:** `Microstrip Antenna`, `Antenna Array`, `2.4 GHz`, `RF Engineering`, `Wi-Fi`

5. **Wireless Network Planning Using Atoll**

   - **Deskripsi:** Perencanaan dan optimasi jaringan wireless menggunakan Atoll.
   - **Tags:** `Atoll`, `Wireless Planning`, `Radio Network`, `Coverage Analysis`, `Network Optimization`

6. **Network Infrastructure Management: Proxmox & MikroTik**

   - **Deskripsi:**
     - Manajemen _clustering_ server menggunakan lingkungan virtual Proxmox.
     - Konfigurasi dan manajemen router MikroTik melalui Winbox.
     - Monitoring dan konfigurasi menggunakan The Dude dan Jagalog pada lingkungan Proxmox.
   - **Tags:** `Proxmox VE`, `Server Clustering`, `MikroTik`, `Winbox`, `The Dude`, `Jagalog`

7. **Machine Learning Model Development & Evaluation**

   - **Deskripsi:** Pembuatan, pelatihan, dan pengujian model Machine Learning menggunakan dataset, mencakup klasifikasi dan regresi.
   - **Tags:** `Machine Learning`, `Model Training`, `Model Testing`, `Classification`, `Regression`, `Orange Data Mining`

8. **Website Management Air**
   - **Deskripsi:** Proyek pengelolaan dan pengembangan website. _(Catatan: tampilkan sesuai ruang lingkup yang tersedia tanpa mengarang fitur/teknologi tambahan)._
   - **Tags:** `Web Development`, `Website Management`

### D. Education

1. **Politeknik Negeri Semarang** — Sarjana Terapan Teknik Telekomunikasi (2023–Sekarang)
2. **SMA Negeri 2 Pati** — Jurusan MIPA (2020–2023)

### E. Certificates & Achievements

- **Sertifikat Visual (`public/images/certificates/`):**
  1. `Linux Unhatched` — 18 Desember 2024 (`linux_unhatched.jpg`)
  2. `CCNA: Switching, Routing, and Wireless Essentials` — 17 Juni 2025 (`ccna_sre.jpg`)
  3. `CCNA: Enterprise Networking, Security, and Automation` — 24 Februari 2026 (`ccna_ensa.jpg`)
  4. `CCNA: Introduction to Networks` — 23 April 2026 (`ccna_intro.jpg`)
- **Pencapaian Berbentuk Teks (Tanpa Gambar Sertifikat):**
  - **TOEIC Score (2026)**

### F. Contact

- **Kanal Kontak Resmi (Disetujui untuk Publikasi):**
  - **Email:** `saifularifin142505@gmail.com` (`mailto:saifularifin142505@gmail.com`)
  - **LinkedIn:** `https://www.linkedin.com/in/saiful-arifin-7168073a7/`
  - **GitHub:** `https://github.com/saifull-droid`
  - **Instagram:** `@saifularfn__` (`https://www.instagram.com/saifularfn__/`)
- _(Tidak menambahkan nomor telepon atau alamat rumah di luar daftar di atas.)_

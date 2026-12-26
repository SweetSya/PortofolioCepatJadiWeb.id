# 02. Daftar Route (Vue Router) & Konten Setiap Halaman

Dokumen ini mendefinisikan seluruh route yang dibutuhkan pada `vue-router` beserta detail section, elemen UI, dan data yang ditampilkan pada setiap halaman.

---

## 1. Ringkasan Peta Route (`src/router/index.js`)

| No | Path | Route Name | View Component | Status | Referensi |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 1 | `/` | `home` | `HomeView.vue` | **Core (MVP)** | JAECOO + BYD |
| 2 | `/profile` | `profile` | `ProfileView.vue` | **Core (MVP)** | JAECOO + BYD |
| 3 | `/models` | `models` | `ModelsView.vue` | **Core (MVP)** | JAECOO + BYD |
| 4 | `/models/:slug` | `model-detail` | `ModelDetailView.vue` | **Core (MVP)** | BYD + JAECOO |
| 5 | `/promo` | `promo` | `PromoView.vue` | **Core (MVP)** | BYD |
| 6 | `/promo/:slug` | `promo-detail` | `PromoDetailView.vue` | **Core (MVP)** | BYD |
| 7 | `/test-drive` | `test-drive` | `TestDriveView.vue` | **Core (MVP)** | BYD + JAECOO |
| 8 | `/credit-calculator` | `credit-calculator` | `CreditCalculatorView.vue` | **Core (MVP)** | BYD |
| 9 | `/gallery` | `gallery` | `GalleryView.vue` | **Core (MVP)** | JAECOO |
| 10 | `/newsroom` | `newsroom` | `NewsroomView.vue` | **Core (MVP)** | JAECOO |
| 11 | `/newsroom/:slug` | `news-detail` | `NewsDetailView.vue` | **Core (MVP)** | JAECOO |
| 12 | `/contact` | `contact` | `ContactView.vue` | **Core (MVP)** | JAECOO |
| 13 | `/dealers` | `dealers` | `DealersView.vue` | *Optional (Multi-branch)* | BYD |
| 14 | `/search` | `search` | `SearchView.vue` | *Optional (Phase 2)* | JAECOO + BYD |
| 15 | `/:pathMatch(.*)*` | `not-found` | `NotFoundView.vue` | **Core (MVP)** | Standard |

> **Catatan Konfigurasi Router:**
> - Setiap route memiliki `meta: { title, description, breadcrumb }` untuk update `document.title` otomatis dan rendering komponen breadcrumb.
> - Gunakan `scrollBehavior` agar navigasi antar halaman kembali ke atas (`top: 0`), atau *smooth scroll* jika menuju anchor hash (misal `/#test-drive-section`).

---

## 2. Detail Apa yang Ditampilkan di Setiap Route

### 2.1. Beranda — `/` (`HomeView.vue`)
Mengikuti struktur konversi tinggi dari **JAECOO Surabaya Jatim**, disusun dari atas ke bawah:

1. **Hero Section (Full-Width Slider / Banner)**
   - Visual utama kendaraan flagship (misal JAECOO J8 SHS / J7 SHS) dengan overlay gelap elegan.
   - Teks: Eyebrow (`Welcome to Official Website`), Headline besar (`Dealer Resmi JAECOO Jawa Timur`), Subheadline promo/tagline singkat.
   - CTA Utama: `Lihat Unit` (`/models`) & `Book Test Drive` (`/test-drive` atau scroll ke form).
2. **Quick Action Bar (4 Kartu Shortcut)**
   - `Unit JAECOO` -> `/models`
   - `Promo Kredit` -> `/promo` atau buka modal Kalkulator Cicilan
   - `Test Drive` -> scroll ke section Test Drive / `/test-drive`
   - `Lokasi Dealer` -> `/contact` atau scroll ke alamat dealer
3. **Section Testimoni / Serah Terima Pelanggan**
   - Judul: `Testimoni & Delivery`
   - Carousel / Grid foto serah terima kunci pelanggan dengan kutipan singkat & nama model yang dibeli.
4. **Section Sekilas Profil Dealer ("Official Dealer Resmi")**
   - Layout 2 kolom: Foto showroom / tim sales di satu sisi, narasi singkat komitmen pelayanan & after sales di sisi lain.
   - Tombol `Selengkapnya` -> `/profile`.
5. **Section Katalog Unit ("Unit JAECOO — Penawaran Spesial")**
   - Subjudul: *"DP rendah, tenor panjang, proses mudah!"*
   - Filter cepat kategori/powertrain opsional (`Semua`, `EV / BEV`, `Hybrid / SHS`, `ICE / AWD`).
   - Grid kartu unit (contoh data awal: `J8 SHS ARDIS`, `J8 ARDIS`, `J7 SHS`, `J7 AWD`, `J5 Premium`, `J5 Comfort`).
   - Isi tiap kartu:
     - Badge powertrain (`EV`, `SHS Hybrid`, `AWD`)
     - Foto unit bersih
     - Nama model & varian
     - Harga OTR (`Mulai Rp ...`)
     - 4 spesifikasi kunci (Max Power, Torque, Wheelbase, Jarak Tempuh / Wading Depth)
     - 2 tombol aksi: `Detail & Spesifikasi` (`/models/:slug`) dan `Test Drive` (pre-select model di form/route `/test-drive?model=slug`).
6. **Section Promo Highlight (Opsional / Banner Strip)**
   - 1–3 kartu promo bulan ini + tombol `Lihat Semua Promo` -> `/promo` & tombol `Hitung Simulasi Cicilan`.
7. **Section "Mengapa Harus Kami?" (Value Propositions)**
   - 4 kartu keunggulan dengan ikon:
     1. *Profesional* — Konsultasi ramah & terpercaya.
     2. *Proses Mudah* — Pembelian tunai maupun kredit cepat & transparan.
     3. *Harga Kompetitif* — Promo eksklusif & penawaran terbaik.
     4. *After Sales Terbaik* — Layanan purna jual resmi & garansi terjamin.
8. **Section Preview Galeri**
   - Grid 6–8 foto pilihan (eksterior, interior, showroom, serah terima) yang bisa diklik (Lightbox).
   - Tombol `Lihat Lainnya` -> `/gallery`.
9. **Section Booking Test Drive (Inline Form ala JAECOO)**
   - Layout 2 kolom:
     - Kiri: Ajakan *"Test Drive! Rasakan langsung kenyamanan dan performa..."*, benefit test drive (bisa di showroom atau home test drive).
     - Kanan: Formulir (Nama Lengkap, Email, No WhatsApp, Lokasi/Dealer, Pilih Model, Tanggal, Jam) -> tombol `Daftar Test Drive` (validasi + kirim format rapi ke WhatsApp / API).
10. **Section Kunjungi Dealer Kami**
    - Informasi alamat showroom utama, jam operasional, embed peta ringkas / link Google Maps, dan tombol `Buat Janji Temu` (WhatsApp / `/contact`).
11. **Section Newsroom (Berita & Artikel Terbaru)**
    - 3 kartu artikel terbaru (thumbnail, tanggal, kategori, judul, cuplikan singkat).
    - Tombol `Lihat Semua Berita` -> `/newsroom`.

---

### 2.2. Profil Dealer — `/profile` (`ProfileView.vue`)
1. **Page Hero / Header Banner**: Judul `Profile`, Breadcrumb (`Home / Profile`), subjudul singkat.
2. **Tentang Dealer**: Narasi lengkap sejarah, status dealer resmi (3S: Sales, Service, Spare Part), visi & misi pelayanan.
3. **Statistik / Pencapaian Singkat**: Contoh angka unit terjual, kepuasan pelanggan, garansi resmi, dukungan leasing.
4. **Fasilitas Showroom (Adopsi BYD Arista)**: Tab/kartu interaktif berisi foto & deskripsi fasilitas (*Showroom Display*, *Service Centre*, *Waiting Lounge*, *Musholla*, *EV Charging Station / Wall Charger*).
5. **Tim & Komitmen Layanan**: Penjelasan mengenai Sales Executive & teknisi tersertifikasi.
6. **CTA Banner**: Ajak konsultasi pembelian atau kunjungi showroom -> `/contact` & `/test-drive`.

---

### 2.3. Katalog Model — `/models` (`ModelsView.vue`)
1. **Page Hero**: Judul `Models`, Breadcrumb (`Home / Models`), deskripsi singkat lini produk.
2. **Filter & Sort Bar**:
   - Filter berdasarkan tipe penggerak/kategori (`Semua`, `Electric / BEV`, `Hybrid / SHS`, `SUV Petrol / AWD`).
   - Filter / pilihan wilayah harga OTR (opsional, adopsi BYD Arista, default misal `Surabaya / Jawa Timur`).
   - Urutkan harga (`Termurah`, `Termahal`, `Terbaru`).
3. **Grid Daftar Unit**:
   - Kartu lengkap semua model beserta harga, 4 highlight spesifikasi, tombol `Lihat Detail` (`/models/:slug`), tombol `Download Brosur` (PDF), dan tombol `Test Drive`.
4. **Banner Simulasi Kredit & Konsultasi**: Ajak pengunjung menghitung cicilan untuk unit pilihannya -> buka Kalkulator Cicilan.

---

### 2.4. Detail Model — `/models/:slug` (`ModelDetailView.vue`)
Menggabungkan data model JAECOO dengan kelengkapan halaman detail produk **BYD Arista**:
1. **Breadcrumb & Header Unit**: `Home / Models / JAECOO J8 SHS ARDIS`, badge kategori (`Super Hybrid / AWD`), tagline model.
2. **Hero Showcase & Ringkasan Harga**:
   - Galeri foto utama (slider angle eksterior & interior).
   - **Interactive Color Picker (Pilihan Warna)**: Swatch warna eksterior yang mengubah gambar unit & nama warna aktif (dengan catatan kecil: *warna dapat sedikit berbeda dengan unit asli*).
   - Harga OTR mulai dari `Rp ...` + catatan OTR wilayah.
   - Tombol CTA utama: `Book Test Drive` (otomatis terisi model ini), `Simulasi Cicilan` (otomatis terisi model & harga ini), `Download Brosur (PDF)`, dan `Tanya Sales via WhatsApp`.
3. **Key Highlights Strip**: 4–6 angka performa utama (Max Power, Torque, Range/Battery, Acceleration 0–100 km/h, Wading Depth, Dimensi).
4. **Daftar Varian & Harga (`Tipe`)**:
   - Kartu/tabel perbandingan varian dalam 1 seri (misal `J5 Comfort` vs `J5 Premium`, atau `J7 AWD` vs `J7 SHS`) dengan perbedaan utama & harga OTR masing-masing.
5. **Tab Fitur Unggulan**:
   - Tab `Eksterior`, `Interior`, `Performa & Teknologi`, `Fitur Keselamatan (ADAS / Safety)`.
   - Masing-masing menampilkan visual + poin-poin fitur.
6. **Spesifikasi Teknis Lengkap (Accordion / Table)**:
   - Kategori: *Dimensi*, *Mesin / Motor Listrik & Baterai*, *Transmisi & Penggerak*, *Kaki-kaki & Rem*, *Keamanan*.
7. **Simulasi Kredit Mini (Embedded)** atau tombol cepat ke kalkulator untuk model tersebut.
8. **Model Lainnya (`Produk Lainnya`)**: Carousel/grid 3–4 model lain untuk eksplorasi lanjutan.

---

### 2.5. Promo & Penawaran — `/promo` (`PromoView.vue`) & `/promo/:slug` (`PromoDetailView.vue`)
1. **Halaman Daftar Promo (`/promo`)**:
   - Page Hero (`Promo & Penawaran Spesial`).
   - **Hot Deals / Featured Promo Banner**: Highlight promo bulan ini (misal DP Ringan, Bunga 0%, Free Wall Charger, Gratis Servis).
   - Grid daftar promo aktif (poster/banner, periode berlaku, judul, ringkasan, tombol `Lihat Detail` & `Klaim via WhatsApp`).
2. **Halaman Detail Promo (`/promo/:slug`)**:
   - Poster promo ukuran penuh, periode promo, deskripsi lengkap, syarat & ketentuan, model yang berlaku, dan tombol `Klaim Promo Ini via WhatsApp`.

---

### 2.6. Booking Test Drive — `/test-drive` (`TestDriveView.vue`)
Halaman khusus untuk konversi iklan maupun tombol CTA navbar/model:
1. **Page Hero**: Judul `Book A Test Drive`, Breadcrumb.
2. **Layout 2 Kolom**:
   - **Kolom Kiri (Info & Alur)**: Alur mudah test drive (1. Pilih Unit & Jadwal -> 2. Konfirmasi Sales -> 3. Rasakan Pengalaman Berkendara), opsi *Showroom Test Drive* atau *Home Test Drive*, dan daftar unit tersedia.
   - **Kolom Kanan (Form Test Drive)**:
     - Pilih Model & Varian (mendukung pre-fill via query `?model=j7-shs`)
     - Pilih Cabang / Lokasi Test Drive
     - Nama Lengkap
     - Nomor WhatsApp / HP
     - Email (opsional)
     - Tanggal & Jam Test Drive
     - Catatan tambahan
     - Tombol Submit -> menampilkan ringkasan konfirmasi & mengarahkan ke WhatsApp dengan pesan terformat otomatis (atau submit ke endpoint jika terhubung backend).

---

### 2.7. Kalkulator Simulasi Cicilan — `/credit-calculator` (`CreditCalculatorView.vue`)
Selain tersedia sebagai modal cepat, halaman ini memudahkan pengunjung yang ingin menghitung kredit dengan leluasa:
1. **Page Hero**: Judul `Simulasi Kredit / Kalkulator Cicilan`.
2. **Panel Input Simulasi**:
   - Pilih Wilayah OTR (opsional)
   - Pilih Model Mobil
   - Pilih Varian/Tipe (otomatis mengisi **Harga OTR**)
   - Pilih Persentase DP (`15%`, `20%`, `25%`, `30%`, `40%`, `50%` atau slider nominal)
   - Pilih Tenor (`12`, `24`, `36`, `48`, `60` bulan)
   - (Opsional) Perkiraan suku bunga tahunan (flat/konfigurasi default dealer)
3. **Panel Hasil Perhitungan (Real-time)**:
   - Harga OTR
   - Estimasi Total DP (Uang Muka)
   - Pokok Hutang
   - **Estimasi Angsuran / Bulan** (tampil menonjol)
   - Disclaimer: *"Perhitungan merupakan simulasi estimasi dan bukan merupakan harga/angsuran final."*
   - CTA: `Ajukan Simulasi Ini via WhatsApp` (otomatis membawa rincian model, DP, tenor, dan estimasi cicilan ke chat WhatsApp) & `Jadwalkan Test Drive`.

---

### 2.8. Galeri — `/gallery` (`GalleryView.vue`)
Mengadopsi halaman Gallery JAECOO dengan pengalaman lebih interaktif:
1. **Page Hero**: Judul `Gallery`, Breadcrumb.
2. **Filter Kategori (Tabs/Pills)**: `Semua`, `Unit & Eksterior`, `Interior`, `Serah Terima (Testimoni)`, `Showroom & Event`.
3. **Masonry / Responsive Photo Grid**:
   - Thumbnail foto dengan caption hover.
   - Klik foto membuka **Lightbox Modal** (prev/next, caption, zoom/close dengan keyboard `Esc`, `ArrowLeft`, `ArrowRight`).

---

### 2.9. Newsroom & Detail Artikel — `/newsroom` (`NewsroomView.vue`) & `/newsroom/:slug` (`NewsDetailView.vue`)
1. **Halaman Daftar Newsroom (`/newsroom`)**:
   - Page Hero (`Newsroom`).
   - Search input (cari judul/kata kunci) & Filter kategori (`Semua`, `Berita`, `Promo`, `Tips & Edukasi`, `Event`).
   - Featured Article (1 artikel paling baru di posisi atas).
   - Grid daftar artikel (gambar sampul, badge kategori, tanggal publikasi, judul, ringkasan, tombol `Baca Selengkapnya`).
   - Pagination / Load More.
2. **Halaman Detail Artikel (`/newsroom/:slug`)**:
   - Breadcrumb (`Home / Newsroom / Judul Artikel`).
   - Judul, metadata (tanggal, kategori, estimasi waktu baca), gambar utama.
   - Konten artikel terformat rapi (heading, paragraf, kutipan, daftar, gambar pendukung).
   - Tombol Share (WhatsApp, Copy Link, Facebook/X).
   - CTA Box di bawah artikel (misal: ajakan tanya promo/test drive).
   - Bagian **Artikel Terkait** (3 artikel lain).

---

### 2.10. Kontak — `/contact` (`ContactView.vue`)
Mengadopsi halaman Contact JAECOO:
1. **Page Hero**: Judul `Contact`, Breadcrumb.
2. **Kartu Informasi Kontak**:
   - Alamat Showroom + Jam Operasional
   - Nomor Telepon / WhatsApp Sales Executive
   - Email Resmi
   - Tautan Media Sosial (Instagram, TikTok, YouTube, Facebook)
3. **Layout 2 Kolom**:
   - **Form Kirim Pesan / Konsultasi Pembelian**: Nama, Email, No Telepon/WA, Topik (Tanya Harga/Promo, Test Drive, Trade-in, After Sales), Pesan -> tombol kirim (WhatsApp / Form handler).
   - **Google Maps Embed**: Peta interaktif lokasi showroom + tombol `Buka di Google Maps`.

---

### 2.11. Route Opsional (Template Extensibility)
- **`/dealers` (`DealersView.vue`)** *(Aktif jika `config.features.multiBranch === true`)*: Daftar jaringan cabang dealer (adopsi BYD Arista) dengan filter kota, alamat, jam buka, nomor telepon, dan link Google Maps tiap cabang.
- **`/search` (`SearchView.vue`)**: Pencarian lintas entitas (menampilkan hasil dari `Models`, `Promo`, dan `Newsroom` secara bersamaan).
- **`/:pathMatch(.*)*` (`NotFoundView.vue`)**: Halaman 404 bersih dengan tombol kembali ke Beranda dan link cepat ke Daftar Unit.

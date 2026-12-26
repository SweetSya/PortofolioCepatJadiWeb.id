# 02. Daftar Route (Vue Router) & Konten Setiap Halaman — BYD Arista

Dokumen ini merinci seluruh route Vue Router untuk aplikasi **BYD Arista** beserta struktur section dan konten yang ditampilkan di setiap halaman.

---

## 1. Peta Route (`src/router/index.js`)

| No | Path | Route Name | View Component | Status | Sumber |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 1 | `/` | `home` | `HomeView.vue` | **Core (MVP)** | BYD Arista + CARVIX |
| 2 | `/product` | `product` | `ProductView.vue` | **Core (MVP)** | BYD Arista + CARVIX |
| 3 | `/product/:slug` | `product-detail` | `ProductDetailView.vue` | **Core (MVP)** | BYD Arista |
| 4 | `/promosi` | `promosi` | `PromoView.vue` | **Core (MVP)** | BYD Arista |
| 5 | `/promosi/:slug` | `promo-detail` | `PromoDetailView.vue` | **Core (MVP)** | BYD Arista |
| 6 | `/jaringan-dealer` | `dealers` | `DealersView.vue` | **Core (MVP)** | BYD Arista |
| 7 | `/test-drive` | `test-drive` | `TestDriveView.vue` | **Core (MVP)** | BYD Arista |
| 8 | `/konsultasi-pembelian` | `konsultasi` | `KonsultasiView.vue` | **Core (MVP)** | BYD Arista + CARVIX |
| 9 | `/booking-servis` | `booking-servis` | `BookingServiceView.vue` | **Core (MVP)** | BYD Arista |
| 10 | `/kalkulator-cicilan` | `kalkulator` | `CreditCalculatorView.vue` | **Core (MVP)** | BYD Arista |
| 11 | `/tentang-kami` | `about` | `AboutView.vue` | **Core (MVP)** | BYD Arista + CARVIX |
| 12 | `/search` | `search` | `SearchView.vue` | **Core (MVP)** | BYD Arista + CARVIX |
| 13 | `/:pathMatch(.*)*` | `not-found` | `NotFoundView.vue` | **Core (MVP)** | Standard |

---

## 2. Rincian Konten Setiap Halaman

### 2.1. Beranda — `/` (`HomeView.vue`)
Mengikuti ritme visual 4 gambar referensi CARVIX (matte dark) dengan alur konten BYD Arista:

1. **Cinematic Dark Hero (`media0`)**:
   - Foto penuh flagship EV BYD (Sealion 7 / Seal) berlatar twilight gelap yang melebur ke `#07090B`.
   - Kiri-bawah: Display headline uppercase (`DRIVE ELECTRIC.`), subheadline singkat (`DEALER RESMI BYD ARISTA — SALES, SERVICE, SPARE PART DI SELURUH INDONESIA`), CTA pill solid `JELAJAHI PRODUK →` (`/product`) dan tombol sekunder `BOOK TEST DRIVE` (`/test-drive`).
   - Kanan-bawah (desktop): **2 Featured Preview Cards** (`BYD SEALION 7` & `BYD SEAL`) dalam bingkai matte `#101418` — klik langsung ke halaman detail produk.
2. **3-Column Value Pillars (`media0` bawah)**:
   - 3 kartu matte gelap sejajar dengan ikon garis tipis:
     1. *Jaringan Dealer Resmi Nasional* — Tersebar di kota-kota besar Indonesia.
     2. *Layanan 3S & Booking Servis SIAP* — Perawatan EV & Hybrid oleh teknisi tersertifikasi.
     3. *Garansi Resmi Baterai & Motor* — Ketenangan berkendara dengan Blade Battery BYD.
3. **Koleksi Produk BYD (`media2`)**:
   - Judul rata tengah: `JELAJAHI PRODUK BYD` + subjudul singkat + **Selector Lokasi OTR** ringkas (`Jakarta`, `Surabaya`, `Bandung`, `Medan`, `Batam`).
   - **Tab Kategori Bertitik (`•`) dengan Underline `#5EEAD4`**: `• SEMUA`, `• SUV`, `• SEDAN`, `• MPV`, `• HATCHBACK`, `• HYBRID DM`.
   - Grid 3 kolom kartu fotografi besar untuk 8 unit BYD (`TiTAN 7 DM`, `M6 DM`, `Atto 1`, `Sealion 7`, `Dolphin`, `Atto 3`, `Seal`, `M6`) dengan nama model, tipe bodi/powertrain, dan harga OTR sesuai kota terpilih.
   - CTA bawah: `LIHAT SEMUA PRODUK →` (`/product`).
4. **Fasilitas & Layanan Dealer Bernomor `01`–`05` (`media1`)**:
   - Header 2 kolom: Kiri `FASILITAS & LAYANAN DEALER BYD ARISTA.`, kanan deskripsi ringkas.
   - 5 baris interaktif bernomor (`01 SERVICE CENTRE`, `02 WAITING ROOM`, `03 WALL CHARGER`, `04 TEST DRIVE`, `05 MUSHOLLA & KENYAMANAN`) dengan latar foto gelap saat aktif/hover + tombol panah bundar `↗`.
5. **Promo Terbaru / Hot Deals Strip**:
   - Highlight 1–2 promo bulan ini (DP ringan, paket Wall Charger, bunga 0%) + tombol `LIHAT PROMO` (`/promosi`) & `KALKULATOR CICILAN` (buka modal).
6. **Jaringan Dealer Ringkas**:
   - Pratinjau 3 cabang unggulan (Jakarta, Bandung Suci, Surabaya) + tombol `CEK SEMUA DEALER →` (`/jaringan-dealer`).
7. **Section Konsultasi Cepat ("Ada Pertanyaan? Kami Siap Membantu!") (`media3`)**:
   - Layout split: Kiri headline + informasi layanan cepat (Test Drive, Kalkulator Cicilan, Download Brosur, Chat Live WA); Kanan form konsultasi matte gelap yang terhubung ke WhatsApp.
8. **Footer Editorial + Giant Wordmark `BYD ARISTA` (`media3`)**.

---

### 2.2. Katalog Produk — `/product` (`ProductView.vue`)
1. **Page Hero (Dark Matte)**: Judul `PRODUK BYD ARISTA`, Breadcrumb (`Home / Product`), deskripsi singkat.
2. **Bar Pilih Lokasi OTR & Filter**:
   - Dropdown **Pilih Lokasi OTR** (`Jakarta`, `Bekasi`, `Bandung`, `Surabaya`, `Medan`, `Batam`, `Banjarmasin`, `Bengkulu`) yang langsung memperbarui seluruh harga OTR pada kartu produk!
   - Tab kategori bertitik (`• SEMUA`, `• SUV`, `• SEDAN`, `• MPV`, `• HATCHBACK`, `• HYBRID DM`) + pencarian & urutan harga.
3. **Grid 8 Model BYD**: Menampilkan foto, badge `BEV` / `DM-i`, nama, harga OTR wilayah terpilih, highlight jarak tempuh / tenaga, tombol `Selengkapnya` & `Test Drive`.
4. **Banner Kalkulator Cicilan**: Ajak pengunjung mensimulasikan kredit unit pilihannya.

---

### 2.3. Detail Produk — `/product/:slug` (`ProductDetailView.vue`)
Mengadopsi kelengkapan halaman detail `byd.arista-group.co.id` dalam tampilan dark matte:
1. **Breadcrumb & Header Model**: `Home / Product / BYD Sealion 7`, badge powertrain (`BEV` / `DM-i`), dropdown **Lokasi OTR** (mengubah harga secara real-time).
2. **Hero Showcase & Interactive Color Picker**:
   - Galeri foto utama multi-angle + thumbnail strip.
   - **Pilihan Warna Eksterior**: Swatch lingkaran warna dengan ring aktif `#5EEAD4`, label nama warna aktif, dan disclaimer (*pilihan warna mungkin sedikit berbeda dengan warna mobil sebenarnya*).
3. **Ringkasan Harga & Daftar Tipe / Varian**:
   - Harga OTR aktif (`tabular-nums`) + catatan *"Harga OTR bervariasi tergantung lokasi pembelian"*.
   - Pemilih **Tipe / Varian** (misal untuk Sealion 7: `Premium`, `Premium + Home Charging`, `Performance`, `Performance + Home Charging`, `Extended`). Hanya ditampilkan sebagai pemilih jika model memiliki lebih dari 1 tipe.
   - Tombol CTA: `Book A Test Drive` (`/test-drive?model=slug`), `Kalkulator Cicilan` (buka modal pre-selected), `Konsultasi Pembelian` (WhatsApp), dan `Download Brosur`.
4. **Key EV/DM Metrics Strip**: 4 angka kunci (Range WLTP/NEDC, Kapasitas Baterai / Powertrain, Tenaga Maksimum, Akselerasi 0–100 km/h atau Pengisian Cepat DC).
5. **Deskripsi & Tab Fitur**:
   - Tab `Fitur Keselamatan` (Blade Battery, Airbags, ADAS DiPilot) dan `Fitur Lainnya` (Eksterior, Interior, Infotainment Rotatable Screen, V2L).
6. **Tabel / Accordion Spesifikasi Teknis Lengkap**.
7. **Produk Lainnya**: Grid 3 model BYD lain untuk eksplorasi lanjutan.

---

### 2.4. Promosi — `/promosi` (`PromoView.vue`) & `/promosi/:slug` (`PromoDetailView.vue`)
- **Daftar Promosi (`/promosi`)**: Section *Hot Deals* (promo utama bulan ini) + grid promo lainnya (masa berlaku, ringkasan benefit, tombol `Lihat Detail` & `Klaim via WhatsApp`).
- **Detail Promosi (`/promosi/:slug`)**: Banner promo, periode berlaku, daftar model BYD yang tercakup, syarat & ketentuan, dan CTA klaim via WhatsApp / Test Drive.

---

### 2.5. Jaringan Dealer — `/jaringan-dealer` (`DealersView.vue`)
- **Page Hero**: Judul `JARINGAN DEALER BYD ARISTA`.
- **Filter Kota & Pencarian Cabang**: Filter cepat (`Semua Kota`, `Jabodetabek`, `Jawa Barat`, `Jawa Timur`, `Sumatera`, `Kalimantan`) + input cari nama cabang/alamat.
- **Grid Kartu Cabang Matte (`#101418`)**:
  - Nama cabang (misal *BYD Arista Jakarta Samanhudi*, *BYD Arista BSD City*, *BYD Arista Bekasi Summarecon*, *BYD Arista Bandung Suci*, *BYD Arista Surabaya*, *BYD Arista Medan Amir Hamzah*, *BYD Arista Batam*, *BYD Arista Banjarmasin*, *BYD Arista Bengkulu*).
  - Alamat lengkap, badge layanan (`3S`, `Fast Charging`, `Body & Paint`), nomor telepon, jam operasional.
  - 3 aksi sesuai referensi BYD Arista: `Lihat Lokasi` (Google Maps), `Telepon / WhatsApp`, dan `Book Test Drive di Cabang Ini`.

---

### 2.6. Book A Test Drive — `/test-drive` (`TestDriveView.vue`)
- Layout 2 kolom: Kiri panduan alur test drive bernomor (`01`–`03`) & manfaat test drive EV; Kanan formulir sesuai referensi BYD Arista:
  - Pilih Model BYD (mendukung `?model=slug`)
  - Pilih Cabang Dealer (mendukung `?dealer=id`)
  - Nama Lengkap & Nomor WhatsApp
  - Tanggal & Waktu Test Drive (`09:00` – `16:00`)
  - Submit -> format pesan booking terstruktur ke WhatsApp BYD Arista.

---

### 2.7. Konsultasi Pembelian — `/konsultasi-pembelian` (`KonsultasiView.vue`)
- Halaman terdedikasi sesuai rute BYD Arista bagi calon pembeli yang ingin berkonsultasi mengenai perbandingan unit EV vs DM, pemasangan *Home Wall Charger*, skema *fleet/corporate*, maupun *trade-in*.
- Form: Nama, No WhatsApp, Email, Kota/Cabang, Unit yang Diminati, Metode Pembelian (`Tunai` / `Kredit` / `Fleet`), Pesan -> kirim ke WhatsApp.

---

### 2.8. Booking Service — `/booking-servis` (`BookingServiceView.vue`)
- Menjelaskan layanan purna jual 3S BYD Arista (servis berkala EV, pemeriksaan Blade Battery, update software, suku cadang asli).
- Form booking jadwal servis (Nama, No HP, Model BYD, Nomor Polisi, Cabang Bengkel, Tanggal, Jenis Layanan) + tautan ke portal resmi `siap.arista-group.co.id` atau konfirmasi via WhatsApp Service Advisor.

---

### 2.9. Kalkulator Cicilan — `/kalkulator-cicilan` (`CreditCalculatorView.vue`)
- Halaman penuh (dan tersedia pula sebagai **Modal Global** dari navbar/detail produk):
  - Pilih **Lokasi OTR**
  - Pilih **Model BYD**
  - Pilih **Tipe / Varian** (jika model memiliki lebih dari 1 tipe) -> auto-fill **Harga OTR**
  - Pilih **DP %** (`15%`, `20%`, `25%`, `30%`, `40%`, `50%`)
  - Pilih **Tenor** (`12`, `24`, `36`, `48`, `60` bulan)
  - Output real-time: Harga OTR, Total DP, Pokok Pembiayaan, **Estimasi Cicilan / Bulan**, disclaimer simulasi, dan CTA `Ajukan via WhatsApp`.

---

### 2.10. Tentang Kami — `/tentang-kami` (`AboutView.vue`)
- Profil BYD Arista (jaringan dealer di bawah Arista Group), tim wiraniaga & mekanik tersertifikasi, pengakuan & penghargaan.
- **Section Fasilitas Dealer (`01`–`05` ala `media1`)**: `Service Centre`, `Waiting Room`, `Wall Charger`, `Musholla`, `Kamar Mandi`.
- **Form "Send Us A Message"**: Nama, Email, No HP, Topik, Pesan.

---

### 2.11. Pencarian Global — `/search` (`SearchView.vue`) & 404 (`NotFoundView.vue`)
- `/search`: Input pencarian lintas entitas yang langsung menampilkan hasil terkelompok untuk **Produk BYD**, **Cabang Dealer**, dan **Promo Aktif**.
- `/:pathMatch(.*)*`: Halaman 404 bernuansa dark matte dengan tombol kembali ke Beranda & Produk.

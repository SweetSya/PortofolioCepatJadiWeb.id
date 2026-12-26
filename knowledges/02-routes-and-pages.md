# 02. Daftar Route (Vue Router) & Konten Setiap Halaman — BMW Jakarta

Dokumen ini merinci seluruh route yang dibutuhkan pada `vue-router` beserta detail section, elemen UI, dan konten yang ditampilkan di setiap halaman **BMW Jakarta**.

---

## 1. Peta Route (`src/router/index.js`)

| No | Path | Route Name | View Component | Status | Fokus Utama |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 1 | `/` | `home` | `HomeView.vue` | **Core (MVP)** | Hero flagship, quick finder, koleksi model per seri, keunggulan kepemilikan BMW, promo, test drive, newsroom |
| 2 | `/models` | `models` | `ModelsView.vue` | **Core (MVP)** | Katalog lengkap seluruh lini BMW (i, X, Sedan/Coupé, M) dengan filter & sorting |
| 3 | `/models/:slug` | `model-detail` | `ModelDetailView.vue` | **Core (MVP)** | Detail unit lengkap: galeri, color picker, varian/trim, highlight performa, fitur, spesifikasi, CTA |
| 4 | `/pricelist` | `pricelist` | `PricelistView.vue` | **Core (MVP)** | Daftar harga OTR Jakarta lengkap per seri + status Ready Stock/NIK + aksi cepat cicilan & WA |
| 5 | `/promo` | `promo` | `PromoView.vue` | **Core (MVP)** | Daftar penawaran spesial, diskon NIK, program bunga 0%, paket BMW i Wallbox, Trade-In |
| 6 | `/promo/:slug` | `promo-detail` | `PromoDetailView.vue` | **Core (MVP)** | Detail promo, model yang berlaku, syarat & ketentuan, CTA klaim via WhatsApp |
| 7 | `/test-drive` | `test-drive` | `TestDriveView.vue` | **Core (MVP)** | Form booking Showroom Test Drive atau Home/Office Test Drive di Jakarta |
| 8 | `/credit-simulation` | `credit-simulation` | `CreditSimulationView.vue` | **Core (MVP)** | Kalkulator simulasi kredit (DP, Tenor 1–5 thn, estimasi cicilan + ajukan WA). Tersedia juga sbg Modal |
| 9 | `/after-sales` | `after-sales` | `AfterSalesView.vue` | **Core (MVP)** | BMW Service Inclusive, BMW Warranty, Tire Coverage, Roadside Assistance 24/7, Trade-In |
| 10 | `/news` | `news` | `NewsView.vue` | **Core (MVP)** | Berita peluncuran model BMW, teknologi BMW i / M, tips kepemilikan |
| 11 | `/news/:slug` | `news-detail` | `NewsDetailView.vue` | **Core (MVP)** | Halaman baca artikel lengkap, copy link/share, CTA konsultasi, artikel terkait |
| 12 | `/about` | `about` | `AboutView.vue` | **Core (MVP)** | Profil Dealer BMW Jakarta, profil Business Consultant, fasilitas showroom |
| 13 | `/contact` | `contact` | `ContactView.vue` | **Core (MVP)** | Kontak langsung Business Consultant, alamat showroom, jam operasional, Google Maps & form pesan |
| 14 | `/:pathMatch(.*)*` | `not-found` | `NotFoundView.vue` | **Core (MVP)** | Halaman 404 dengan navigasi cepat ke Beranda, Models & Pricelist |

---

## 2. Rincian Apa yang Ditampilkan di Setiap Halaman

### 2.1. Beranda — `/` (`HomeView.vue`)
1. **Hero Section**:
   - Visual flagship BMW (misal BMW i5 / BMW 330i M Sport / BMW X5 / BMW iX) dengan headline utama (*Sheer Driving Pleasure* / *BMW Jakarta Official Sales*), subheadline singkat, CTA primer `Jelajahi Model` (`/models`) & `Book Test Drive` (`/test-drive`), serta akses cepat ke `Pricelist` (`/pricelist`).
2. **Value Showcase / Pengalaman Kepemilikan BMW**:
   - Pengenalan singkat BMW Jakarta + keunggulan utama (*BMW Service Inclusive 5 Tahun*, *Home/Office Test Drive*, *Unit Ready Stock & Proses Kredit Cepat*).
3. **Katalog Model Populer per Keluarga BMW**:
   - Tab filter keluarga: `Semua`, `BMW i (Electric)`, `BMW X (SUV)`, `Sedan & Coupé`, `BMW M`.
   - Grid model unggulan menampilkan foto unit, badge keluarga/powertrain, nama model, harga OTR Jakarta, 1–2 angka highlight (hp / 0–100 km/h / range), tombol ke detail model & test drive.
   - CTA: `Lihat Semua Model` (`/models`) & `Lihat Daftar Harga Lengkap` (`/pricelist`).
4. **Program Kepemilikan & Purna Jual BMW (`01`–`04`)**:
   - `01 BMW Service Inclusive (5 Tahun)`
   - `02 BMW Warranty (5 Tahun Unlimited Mileage)`
   - `03 BMW Tire Coverage (2 Tahun)`
   - `04 BMW 24/7 Roadside Assistance & Trade-In`
   - Tautan ke `/after-sales`.
5. **Promo & Simulasi Kredit Highlight**:
   - Sorotan promo bulan ini (bunga spesial, DP ringan, bonus Wallbox BMW i) + tombol `Lihat Promo` (`/promo`) & `Simulasi Kredit` (buka modal kalkulator).
6. **Section Booking Test Drive / Konsultasi Business Consultant**:
   - Layout 2 kolom: Info layanan *Showroom / Home Test Drive* + kartu profil Business Consultant resmi di satu sisi, dan form cepat di sisi lain.
7. **Berita & Artikel Terbaru (Newsroom)**:
   - 3 artikel terbaru seputar lini BMW Indonesia + tombol `Semua Berita` (`/news`).

---

### 2.2. Katalog Model — `/models` (`ModelsView.vue`)
1. **Page Hero**: Judul `All BMW Models`, Breadcrumb (`Home / Models`), deskripsi singkat.
2. **Filter & Pencarian Bar**:
   - Tab Keluarga (`Semua`, `BMW i`, `BMW X`, `Sedan & Coupé`, `BMW M`).
   - Filter Powertrain (`Semua`, `Electric (BEV)`, `Petrol / Mild-Hybrid`, `M Performance`).
   - Input cari nama model (`320i`, `X5`, `iX`, `M4`, dll.) & urutan harga (`Rekomendasi`, `Termurah`, `Termahal`).
3. **Grid Seluruh Model BMW**: Kartu unit dengan harga OTR Jakarta, tag status (`Ready Stock` / `Indent`), dan CTA ke detail & test drive.
4. **Banner Link ke Pricelist & Simulasi Kredit**.

---

### 2.3. Detail Model — `/models/:slug` (`ModelDetailView.vue`)
1. **Breadcrumb & Header Unit**: `Home / Models / BMW 320i M Sport`, badge keluarga (`Sedan · Petrol` atau `BMW i · Electric`), tagline.
2. **Galeri & Interactive Color Picker**:
   - Foto utama multi-angle + thumbnail strip.
   - **Pilihan Warna Eksterior BMW** (misal *Mineral White*, *Black Sapphire*, *Skyscraper Grey*, *Portimao Blue*, *Brooklyn Grey*) dengan nama warna aktif & disclaimer ilustrasi warna.
3. **Ringkasan Harga OTR Jakarta & Pilihan Varian/Trim**:
   - Harga OTR Jakarta (`tabular-nums`) + keterangan NIK & ketersediaan stok.
   - Pemilih varian (hanya tampil bila seri memiliki >1 trim di halaman tersebut).
   - CTA Utama: `Book Test Drive` (`/test-drive?model=slug`), `Simulasi Kredit` (buka modal pre-selected), `Tanya Stok & Diskon (WA)`, dan `Minta E-Brosur`.
4. **Key Performance Highlights**: 4 angka kunci (Tenaga `hp`, Torsi `N.m`, Akselerasi `0–100 km/h`, Konsumsi BBM / Jarak Tempuh `WLTP km`).
5. **Deskripsi & Tab Fitur**:
   - Tab `Eksterior & Desain`, `Interior & iDrive`, `Performa & Pengendalian`, `Keselamatan & Driving Assistant`.
6. **Accordion Spesifikasi Teknis Lengkap**.
7. **Model BMW Lainnya** (3 kartu rekomendasi).

---

### 2.4. Daftar Harga (Pricelist) — `/pricelist` (`PricelistView.vue`)
Fitur unggulan yang sangat dicari di situs dealer BMW Jakarta:
1. **Page Hero**: Judul `Daftar Harga BMW Jakarta (OTR)`, keterangan pembaruan periode/NIK.
2. **Filter Cepat per Keluarga BMW** + pencarian model.
3. **Tabel / Daftar Pricelist Responsif**:
   - Dikelompokkan rapi per keluarga (`BMW i — Electric`, `BMW X — SAV/SAC`, `BMW Sedan & Coupé`, `BMW M & Z`).
   - Kolom: Nama Model & Trim, Powertrain, Status (`Ready Stock` / `Order`), Harga OTR Jakarta (`tabular-nums`), dan tombol aksi cepat (`Detail`, `Simulasi`, `Tanya Promo WA`).
4. **Catatan Kaki OTR**: Keterangan harga OTR Jakarta sewaktu-waktu dapat berubah menyesuaikan BBNKB/NIK.

---

### 2.5. Promo & Penawaran — `/promo` (`PromoView.vue`) & `/promo/:slug` (`PromoDetailView.vue`)
- **Daftar Promo**: Kartu penawaran aktif (Program Bunga 0% / DP Ringan, Promo NIK Ready Stock, Paket BMW i Wallbox + Instalasi, Program Trade-In BMW Premium Selection).
- **Detail Promo**: Masa berlaku, model yang tercakup, syarat & ketentuan, tombol klaim promo via WhatsApp Business Consultant.

---

### 2.6. Test Drive — `/test-drive` (`TestDriveView.vue`)
- **Pilihan Mode Test Drive**: `Showroom Test Drive` atau `Home / Office Test Drive (Jakarta & Sekitarnya)`.
- **Form Booking**: Pilih Model BMW (pre-fill via `?model=slug`), Mode Test Drive, Alamat/Lokasi (bila Home Test Drive), Nama Lengkap, Nomor WhatsApp, Email (opsional), Tanggal & Jam -> format pesan terstruktur ke WhatsApp Business Consultant.

---

### 2.7. Simulasi Kredit — `/credit-simulation` (`CreditSimulationView.vue`)
- Tersedia sebagai halaman khusus sekaligus **Modal Global**:
  - Pilih **Model BMW** (1 dropdown model langsung menampilkan nama & harga OTR Jakarta — tidak perlu dropdown varian duplikat).
  - Pilih **Uang Muka (DP %)**: `20%`, `25%`, `30%`, `40%`, `50%`.
  - Pilih **Tenor**: `12`, `24`, `36`, `48`, `60` bulan.
  - Panel Ringkasan: Harga OTR Jakarta, Estimasi DP, Pokok Pembiayaan, **Estimasi Angsuran / Bulan**, disclaimer simulasi, dan tombol `Ajukan Simulasi via WhatsApp`.

---

### 2.8. After Sales & Kepemilikan — `/after-sales` (`AfterSalesView.vue`)
- Menjelaskan 4 jaminan kepemilikan resmi BMW Indonesia:
  1. **BMW Service Inclusive** (5 Tahun / 60.000 km)
  2. **BMW Warranty** (5 Tahun Unlimited Mileage & 8 Tahun Baterai HV BMW i)
  3. **BMW Tire Coverage** (2 Tahun)
  4. **BMW 24/7 Roadside Assistance** & **Trade-In / BMW Premium Selection**
- CTA konsultasi servis / trade-in via WhatsApp.

---

### 2.9. News & Articles — `/news` (`NewsView.vue`) & `/news/:slug` (`NewsDetailView.vue`)
- Daftar berita dengan filter kategori (`Semua`, `Peluncuran`, `BMW i Electric`, `BMW M`, `Tips & Info`) dan pencarian.
- Detail artikel lengkap dengan tombol salin tautan, CTA konsultasi, dan artikel terkait.

---

### 2.10. Tentang Kami & Kontak — `/about` (`AboutView.vue`) & `/contact` (`ContactView.vue`)
- `/about`: Profil Dealer Resmi BMW Jakarta, keunggulan layanan personal **BMW Business Consultant**, fasilitas showroom (Display Lounge, BMW i Charging Corner, Delivery Bay, Service Centre), dan proses pembelian mudah.
- `/contact`: Kartu kontak cepat Business Consultant (WhatsApp, Telepon, Email, Alamat Showroom Jakarta, Jam Operasional), form kirim pesan konsultasi, dan Google Maps embed.

# 02 — Arsitektur Route & Halaman (Vue Router 4)

Template **Suzuki Ketapang** menggunakan **14 route** berbasis `createWebHistory()` dengan lazy-loaded views, auto scroll-to-top, dan judul halaman dinamis per route.

## Daftar Route Lengkap

| No | Path | Name | View | Konten & Tujuan Utama |
|---:|---|---|---|---|
| 1 | `/` | `home` | `HomeView.vue` | Hero utama, Quick-Finder unit Suzuki, kategori segmen (SUV/Hybrid, MPV/City Car, Commercial/Niaga, EV), koleksi unggulan, keunggulan SHVS & niaga, banner promo DP ringan, cakupan area Ketapang & Kayong Utara, dan berita terbaru. |
| 2 | `/models` | `models` | `ModelsView.vue` | Katalog seluruh 10 lini Suzuki dengan tab segmen (`Semua`, `SUV & Hybrid`, `MPV & City Car`, `Commercial`, `Electric`), filter powertrain (`Smart Hybrid`, `Petrol`, `Electric`, `4x4`), pencarian, urut harga OTR, dan status Ready Stock. |
| 3 | `/models/:slug` | `model-detail` | `ModelDetailView.vue` | Galeri foto + pemilih warna eksterior interaktif, harga OTR Ketapang, tabel daftar tipe/varian model tersebut, 4 highlight performa, tab fitur (`Eksterior`, `Interior`, `Performa & SHVS`, `Keselamatan`), accordion spesifikasi, CTA Test Drive / Simulasi / WA / Brosur, dan 3 model terkait. |
| 4 | `/pricelist` | `pricelist` | `PricelistView.vue` | **Daftar Harga OTR Ketapang 2026** lengkap & terkelompok per kategori (`SUV & Hybrid`, `MPV & City Car`, `Commercial`, `Electric`), menampilkan semua tipe/varian, status stok, harga OTR, dan aksi cepat (`Detail`, `Simulasi`, `Tanya WA`). |
| 5 | `/promo` | `promo` | `PromoView.vue` | Daftar promo berjalan Suzuki Ketapang: DP Ringan New Carry Usaha, Paket Kredit XL7 Hybrid & Fronx, Promo Tukar Tambah (Trade-In), & Bonus Aksesoris. |
| 6 | `/promo/:slug` | `promo-detail` | `PromoDetailView.vue` | Rincian promo, daftar model yang berlaku, syarat & ketentuan, kartu Sales Consultant, dan tombol klaim via WhatsApp. |
| 7 | `/test-drive` | `test-drive` | `TestDriveView.vue` | Form booking **Showroom Test Drive (Delta Pawan)** maupun **Home / Kantor Test Drive** area Ketapang, pre-filled via `?model=<slug>`, kirim otomatis ke WhatsApp. |
| 8 | `/credit-simulation` | `credit-simulation` | `CreditSimulationView.vue` | Kalkulator simulasi kredit interaktif (1 dropdown Model Suzuki, pilihan DP 15%–50% sesuai karakter DP ringan Suzuki, tenor 12–60 bulan) + tombol ajukan simulasi ke WA. |
| 9 | `/after-sales` | `after-sales` | `AfterSalesView.vue` | 4 pilar purna jual Suzuki Indonesia: **Garansi Baterai SHVS 8 Tahun**, **Gratis Jasa Servis s/d 50.000 km**, **Garansi Kendaraan 3 Tahun / 100.000 km**, dan **Suzuki Genuine Parts / Halo Suzuki 24 Jam & Trade-In**. |
| 10 | `/news` | `news` | `NewsView.vue` | Artikel panduan harga OTR Ketapang, ulasan Suzuki Fronx & XL7 Hybrid, tips pilih New Carry Pick-Up untuk usaha, dan filter kategori artikel. |
| 11 | `/news/:slug` | `news-detail` | `NewsDetailView.vue` | Halaman baca artikel lengkap dengan breadcrumb, tanggal publikasi, estimasi waktu baca, artikel terkait, dan kartu kontak Sales Consultant. |
| 12 | `/about` | `about` | `AboutView.vue` | Profil **Dealer Resmi Suzuki Ketapang**, keunggulan layanan Cash/Kredit/Fleet UMKM & Perkebunan, jam operasional, dan ringkasan purna jual 3S. |
| 13 | `/contact` | `contact` | `ContactView.vue` | Kartu kontak cepat (Telepon/WA, Email, Jam Buka), formulir konsultasi langsung ke WA, alamat Jl. Jend. A. Yani Delta Pawan, dan embed Google Maps Ketapang. |
| 14 | `/:pathMatch(.*)*` | `not-found` | `NotFoundView.vue` | Halaman 404 dengan navigasi balik ke Beranda, Models, dan Pricelist OTR. |

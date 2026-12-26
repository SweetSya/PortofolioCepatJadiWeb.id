# 01. Benchmark Analysis — Role Model Referensi

Dokumen ini merangkum hasil observasi langsung terhadap kedua situs referensi untuk menentukan arsitektur informasi, fitur, dan pengalaman pengguna pada template showroom Vue 3 kita.

---

## 1. Analisa Role Model Utama: JAECOO Surabaya Jatim

**URL**: `https://www.jaecoosurabayajatim.com/`
**Karakteristik**: Website dealer resmi regional yang fokus, elegan, cepat dipahami pengunjung, dan kuat dalam *lead generation* (Test Drive & WhatsApp Sales).

### Struktur Navigasi
- **Top Bar**: Label dealer resmi, nomor WhatsApp klik-langsung (`0813 5945 5511`), ikon media sosial (Instagram, TikTok, YouTube).
- **Main Navbar**: `Home`, `Profile`, `Models`, `Gallery`, `Newsroom`, `Contact`, serta tombol `Search`.

### Section di Halaman Beranda (Home)
1. **Hero Banner**: Headline sambutan ("Welcome to official website — Dealer Jaecoo Jawa Timur") + **Quick Shortcut Strip** (`Unit Jaecoo`, `Promo Kredit`, `Test Drive`, `Lokasi Dealer`).
2. **Testimoni / Delivery Showcase**: Foto-foto serah terima unit bersama pelanggan.
3. **Sekilas Profil Dealer**: Pengenalan singkat "Jaecoo Surabaya", komitmen layanan pembelian & purna jual, plus tombol `Selengkapnya` menuju halaman Profile.
4. **Katalog Unit Jaecoo ("Penawaran Spesial")**: Grid kartu model:
   - `J8 SHS ARDIS (AWD)` — Rp 853.500.000
   - `J8 ARDIS (AWD)` — Rp 710.400.000
   - `J7 SHS (FWD)` — Rp 530.400.000
   - `J7 (AWD)` — Rp 570.400.000
   - `J5 PREMIUM (FWD)` — Rp 347.500.000
   - `J5 COMFORT (FWD)` — Rp 262.500.000
   - Tiap kartu memuat: foto unit, nama varian, harga OTR, 4 poin spesifikasi kunci (Max Power, Torque, Wheelbase, Wading Depth / Max Speed / Jarak Tempuh), tombol `Test Drive`, dan tombol `Spesifikasi` (tautan brosur PDF).
5. **Mengapa Harus Kami?**: 4 pilar keunggulan (*Profesional*, *Proses Mudah*, *Harga Kompetitif*, *After Sales Terbaik*).
6. **Preview Galeri**: Kumpulan foto unit/showroom + CTA `Lihat Lainnya` ke halaman Gallery.
7. **Section Booking Test Drive**: Form inline langsung di beranda (Nama Lengkap, Email, No HP, Dealer/Lokasi, Pilih Mobil, Tanggal, Jam) yang mengirim pesan terjadwal ke WhatsApp.
8. **Kunjungi Dealer Kami**: Alamat showroom lengkap + tombol `Buat Janji Temu`.
9. **Newsroom (Artikel Terbaru)**: 3 kartu artikel terbaru seputar promo, harga, tips, dan info dealer.
10. **Footer**: Deskripsi dealer, Quick Links, kontak WhatsApp & Email, form langganan email (newsletter), dan tombol Back to Top.

### Kelebihan & Peluang Peningkatan dari Jaecoo
- **Kelebihan**: Alur beranda sangat jelas, navigasi tidak membingungkan (6 menu utama), fokus kuat ke konversi WhatsApp & Test Drive, ada Gallery & Newsroom untuk SEO dan trust.
- **Peluang Peningkatan**:
  - Belum ada halaman **Detail Model** yang interaktif (tombol "Spesifikasi" langsung membuka file PDF brosur).
  - Belum ada **Kalkulator Simulasi Cicilan** interaktif.
  - Belum ada halaman **Promo** khusus yang terpisah dari Newsroom.

---

## 2. Analisa Role Model Pelengkap: BYD Arista

**URL**: `https://byd.arista-group.co.id/`
**Karakteristik**: Website jaringan dealer berskala besar (*multi-branch enterprise*) dengan katalog produk detail dan utilitas konversi yang lengkap.

### Struktur Navigasi & Route Kunci
- **Main Navbar**: `Home`, `Product`, `Booking Service`, `About Us`, `Promotion`, `Search`.
- **Route Penting**:
  - `/product/` (Katalog produk dengan filter lokasi OTR)
  - `/produk/:slug` (Halaman detail produk yang sangat kaya)
  - `/promosi/` & `/promo-bulan-ini/` (Daftar promo & Hot Deals)
  - `/test-drive/` (Halaman form test drive khusus dengan pilihan model, cabang, tanggal, jam -> WhatsApp)
  - `/konsultasi-pembelian/` (Form konsultasi pembelian)
  - `/jaringan-dealer/` (Daftar cabang dealer dengan alamat, peta, telepon, website)
  - `/tentang-kami/` (Profil perusahaan, tim, penghargaan, fasilitas dealer, form kontak)

### Fitur Unggulan yang Layak Diadopsi
1. **Halaman Detail Produk (`/produk/:slug`)**:
   - Deskripsi model & catatan harga OTR per wilayah.
   - Daftar tipe/varian beserta perbandingan harga (misal: Comfort vs Premium, atau + Home Charging).
   - **Pilihan Warna Interaktif (Color Switcher)** dengan disclaimer visual warna.
   - **Tab Fitur** (Fitur Keselamatan, Fitur Lainnya, Eksterior/Interior) & **Spesifikasi Teknis**.
   - Rekomendasi **Produk Lainnya** di bagian bawah.
2. **Kalkulator Cicilan (Global Modal / Halaman)**:
   - Input: Lokasi/Kota, Model, Tipe Mobil -> auto-fill Harga OTR -> pilih Tenor & DP -> output estimasi DP dan Cicilan per bulan.
3. **Fasilitas Dealer (Interactive Tabs/Cards)**:
   - Menampilkan fasilitas showroom (Service Centre, Waiting Room, Musholla, Wall Charger, dll).
4. **Quick Action Bar / Utility Shortcut**:
   - Akses cepat ke *Konsultasi*, *Test Drive*, *Kalkulator Cicilan*, *Download Brosur*, dan *Chat Live WhatsApp*.

---

## 3. Matriks Keputusan Adopsi Template

Karena **JAECOO menjadi role model utama**, struktur navigasi, tata letak, dan nuansa visual mengikuti gaya JAECOO, sementara fitur-fitur krusial dari BYD Arista disuntikkan secara harmonis agar menjadi template showroom yang lengkap.

| Aspek / Fitur | Sumber Role Model | Keputusan untuk Template Vue 3 |
| :--- | :--- | :--- |
| **Struktur Navigasi Utama** | JAECOO | `Home`, `Profile`, `Models`, `Promo`, `Gallery`, `Newsroom`, `Contact` (CTA `Test Drive` di kanan navbar). |
| **Alur Halaman Beranda** | JAECOO + BYD | Alur utama ikut JAECOO (Hero + Quick Bar, Testimoni, About, Katalog Unit, Why Us, Gallery Preview, Form Test Drive, Lokasi Dealer, Newsroom), ditambah akses cepat Kalkulator Cicilan & Promo. |
| **Halaman Detail Model** | BYD Arista | **Wajib ada** (`/models/:slug`): Varian & harga, Color Picker interaktif, Spesifikasi, Fitur Keselamatan/Teknologi, Download Brosur PDF, CTA Test Drive & Simulasi Kredit, Model Lainnya. |
| **Kalkulator Simulasi Cicilan** | BYD Arista | Tersedia sebagai **Modal Global** (bisa dibuka dari mana saja) sekaligus **Halaman Khusus** (`/credit-calculator` atau tab di Promo/Detail Unit). |
| **Test Drive** | JAECOO + BYD | Ada section form inline di Home (ala JAECOO) **dan** halaman khusus `/test-drive` (ala BYD) untuk keperluan link iklan / tombol CTA. |
| **Halaman Promo** | BYD Arista | Ada halaman khusus `/promo` (daftar promo aktif & detail penawaran) agar terpisah rapi dari artikel berita di `/newsroom`. |
| **Gallery & Testimoni** | JAECOO | Halaman `/gallery` lengkap dengan filter kategori (Unit, Showroom, Serah Terima/Testimoni) dan modal Lightbox. |
| **Newsroom & Artikel** | JAECOO | Halaman `/newsroom` + `/newsroom/:slug` dengan pencarian, filter kategori, dan artikel terkait. |
| **Profile & Fasilitas Dealer** | JAECOO + BYD | Halaman `/profile` bergaya JAECOO diperkaya seksi Fasilitas Dealer (ala BYD) dan daftar cabang opsional (mendukung single dealer maupun multi-cabang). |
| **Contact & Maps** | JAECOO | Halaman `/contact` dengan kartu kontak cepat, sosmed, Google Maps embed, dan form pesan / WhatsApp. |
| **Booking Service** | BYD Arista | Opsional (bisa diaktifkan via config jika showroom 3S membutuhkan rute `/booking-service` atau redirect ke sistem eksternal). |

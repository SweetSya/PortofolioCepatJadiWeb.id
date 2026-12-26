# 01. Benchmark Analysis — BYD Arista & Visual Direction (CARVIX Matte)

Dokumen ini memetakan seluruh struktur fungsional dari situs referensi **BYD Arista** (`https://byd.arista-group.co.id/`) ke dalam bahasa visual 4 gambar referensi **CARVIX** dengan pengurangan efek *glassy*.

---

## 1. Analisa Fungsional: BYD Arista (`byd.arista-group.co.id`)

### Navigasi & Arsitektur Situs Asli
- **Header Utama**: `Home`, `Product`, `Booking Service` (SIAP Arista), `About Us`, `Promotion`, `Search`.
- **Footer & Utilitas Konversi**: `Konsultasi Pembelian`, `Test Drive`, `Kalkulator Cicilan` (global popup), `Download Brosur`, `Chat Live` (WhatsApp), `Jaringan Dealer`.

### Lini Produk yang Ditawarkan (8 Model)
1. **BYD TiTAN 7 DM** — Dual Mode Hybrid SUV
2. **BYD M6 DM** — Dual Mode Hybrid MPV
3. **BYD Atto 1** — Compact City EV
4. **BYD Sealion 7** — Electric Performance SUV (*Varian: Premium, Performance, Extended, + paket Home Charging*)
5. **BYD Dolphin** — Electric Hatchback
6. **BYD Atto 3** — Electric Compact SUV
7. **BYD Seal** — Electric Performance Sedan
8. **BYD M6** — Electric Family MPV

### Fitur Bisnis Kunci BYD Arista
- **Harga OTR Berbasis Wilayah/Kota**: Di halaman Produk & Detail Produk serta Kalkulator Cicilan, harga OTR dapat berbeda tergantung lokasi pembelian (Jakarta, Bekasi, Bandung, Surabaya, Medan, Batam, Banjarmasin, Bengkulu, dll.).
- **Halaman Detail Produk Kaya Informasi**:
  - Deskripsi model + catatan variasi OTR lokasi
  - Pilihan **Tipe / Varian** beserta harga masing-masing (misal Standard vs Extended vs + Home Charging)
  - **Pilihan Warna Eksterior Interaktif**
  - **Fitur Keselamatan** & **Fitur Lainnya**
  - **Spesifikasi Teknis**
  - Rekomendasi **Produk Lainnya**
- **Fasilitas Dealer (5 Pilar Fisik)**:
  1. `Service Centre`
  2. `Waiting Room`
  3. `Wall Charger`
  4. `Musholla`
  5. `Kamar Mandi`
- **Jaringan Dealer Multi-Cabang**: Daftar cabang resmi BYD Arista lintas kota lengkap dengan alamat, tombol `Lihat Lokasi` (Google Maps), nomor telepon, dan tautan WhatsApp.
- **Alur Konversi Lengkap**:
  - Form **Book A Test Drive** (Model, Cabang, Nama, No HP, Tanggal, Waktu -> WhatsApp)
  - Form **Konsultasi Pembelian**
  - **Kalkulator Cicilan** (Lokasi, Model, Tipe -> Harga OTR -> Tenor & DP -> Estimasi Cicilan)
  - **Booking Service** (halaman informasi + form / redirect ke SIAP Arista)

---

## 2. Pemetaan Visual 4 Gambar Referensi (CARVIX → BYD Arista)

| Referensi Visual | Pola Desain Asli | Adaptasi untuk BYD Arista | Penyesuaian (Kurangi Glassy) |
| :--- | :--- | :--- | :--- |
| **`media0` (Hero & Pillars)** | Dark twilight hero dengan headline besar `DRIVE EASY`, tombol pill, 2 kartu kecil model unggulan di kanan bawah, dan 3 kartu keunggulan di bawahnya. | Headline `DRIVE ELECTRIC` / `BUILD YOUR DREAMS`, CTA `JELAJAHI PRODUK →`, 2 kartu preview unggulan (`BYD Sealion 7` & `BYD Seal`), dan 3 kartu pilar BYD Arista (*Jaringan Nasional*, *Layanan 3S & SIAP*, *Garansi Resmi Baterai*). | Hilangkan blur/transparansi kaca pada tombol `LOGIN`/`EXPLORE` dan kartu preview; ganti dengan latar **matte solid** `#101418` / `#161C22` + border `1px solid #2E3B49` dan tombol primer putih solid `#F5F7FA`. |
| **`media1` (Services Rows)** | Header 2 kolom + baris horizontal bernomor `01`, `02`, ... dengan gambar mobil gelap saat aktif/hover dan tombol panah bundar `↗`. | Dipakai untuk section **Fasilitas & Layanan Dealer BYD Arista** (`01 Service Centre`, `02 Waiting Room`, `03 Wall Charger`, `04 Test Drive`, `05 Musholla & Kenyamanan`). | Tombol panah bundar memakai border tipis `#2E3B49` dan latar matte `#13292A` saat aktif (bukan orb kaca berpendar). |
| **`media2` (Car Collection)** | Judul rata tengah, tab kategori bertitik (`• POPULAR`, `• SMALL CAR`, dll.) dengan underline cyan-teal, grid 3 kolom foto besar & caption minimal di bawahnya. | Dipakai untuk **Jelajahi Produk BYD** dengan tab (`• SEMUA`, `• SUV`, `• SEDAN`, `• MPV`, `• HYBRID DM`) dan 8 model BYD beserta harga OTR kota aktif. | Kartu foto berbingkai solid `#101418` + `1px solid #1F2832` (tanpa efek frosted badge kaca); badge powertrain memakai latar matte gelap opaque. |
| **`media3` (Contact & Footer)** | Split section *"GOT QUESTIONS? WE'RE HERE TO HELP!"* + form gelap, email/kontak dengan `↗` + 3 kolom link, serta *giant cropped wordmark* di bagian bawah. | Dipakai untuk section **Konsultasi Pembelian Cepat** di Beranda & Footer dengan kontak BYD Arista + **Giant Wordmark `BYD ARISTA`** di bawah footer. | Input & tombol submit memakai permukaan matte solid `#13181E` dan tombol primer solid `#F5F7FA` (menghapus efek *glowing glassy pill* pada tombol `SUBMIT FORM`). |

# 01. Benchmark Analysis — BMW Jakarta (`bmwjakarta.co.id`)

Dokumen ini merangkum hasil riset terhadap situs referensi **BMW Jakarta** (`https://www.bmwjakarta.co.id/`) serta standar ekosistem dealer resmi BMW di Indonesia sebagai dasar perancangan fitur aplikasi.

---

## 1. Profil & Model Layanan `bmwjakarta.co.id`

`bmwjakarta.co.id` berfungsi sebagai kanal digital resmi penjualan & konsultasi **BMW Jakarta** (jaringan dealer resmi BMW seperti PT Performance Motors Indonesia) yang menghubungkan calon pemilik BMW dengan **BMW Business Consultant** secara langsung dan personal.

### Pilar Utama yang Ditawarkan
1. **Line-up Lengkap BMW Indonesia (4 Keluarga Utama)**:
   - **BMW Sedan & Coupé (Series 2, 3, 4, 5, 7)**: `218i Gran Coupé M Sport`, `320i M Sport`, `330i M Sport Pro`, `430i M Sport Pro Coupé / Convertible`, `520i M Sport`, `735i M Sport`.
   - **BMW X-Series (SAV / SAC)**: `X1 sDrive18i xLine`, `X3 xDrive M Sport`, `X5 xDrive40i M Sport Pro`, `X6 xDrive40i M Sport Pro`, `X7 M Sport`.
   - **BMW i-Series (Full Electric / BEV)**: `iX1`, `i4`, `i5`, `i7 xDrive60 Gran Lusso`, `iX`.
   - **BMW M & Z Performance**: `M2 LCI`, `M3 Competition`, `M4 Competition`, `Z4 sDrive30i M Sport`.
2. **Pricelist OTR Jakarta & Ketersediaan Stok (NIK)**:
   - Pembeli kendaraan premium sangat sering membandingkan harga OTR Jakarta lintas seri secara langsung dalam satu halaman ringkas (lengkap dengan catatan NIK tahun produksi dan ketersediaan *Ready Stock*).
3. **Layanan Test Drive Fleksibel (Showroom & Home/Office Test Drive)**:
   - Pengaturan jadwal test drive di showroom BMW Jakarta maupun pengantaran *test car* langsung ke rumah atau kantor calon pembeli di area Jakarta & sekitarnya.
4. **Simulasi Kredit & Skema Pembelian Fleksibel**:
   - Pembelian Tunai (*Cash*) maupun Kredit (tenor 1–5 tahun, pilihan DP, program bunga spesial/0%, dukungan leasing resmi, serta kemudahan pemberkasan hingga *approve*).
5. **Program Kepemilikan & Purna Jual BMW Indonesia**:
   - **BMW Service Inclusive**: Gratis biaya perawatan berkala 5 tahun / 60.000 km.
   - **BMW Warranty**: Garansi kendaraan 5 tahun tanpa batas jarak tempuh (+ garansi baterai HV 8 tahun / 160.000 km untuk BMW i).
   - **BMW Tire Coverage**: Perlindungan ban selama 2 tahun.
   - **BMW Roadside Assistance 24/7**: Layanan bantuan darurat 24 jam.
   - **Trade-In / BMW Premium Selection**: Kemudahan tukar tambah kendaraan lama.
6. **Berita & Pembaruan BMW (News / Articles)**:
   - Informasi peluncuran model terbaru (LCI), inovasi teknologi BMW i / eDrive, serta edukasi kepemilikan BMW.

---

## 2. Daftar Harga Referensi OTR Jakarta (Seed Data)

| Keluarga | Model & Varian | Powertrain | Kisaran OTR Jakarta |
| :--- | :--- | :--- | ---: |
| **BMW X** | BMW X1 sDrive18i xLine | Petrol | Rp 1.029.000.000 |
| **BMW Series** | BMW 218i Gran Coupé M Sport | Petrol | Rp 1.052.000.000 |
| **BMW Series** | BMW 320i M Sport | Petrol | Rp 1.210.000.000 |
| **BMW Series** | BMW 330i M Sport Pro | Petrol | Rp 1.325.000.000 |
| **BMW i (EV)** | BMW iX1 eDrive20 M Sport | Electric (BEV) | Rp 1.370.000.000 |
| **BMW Series** | BMW 520i M Sport | Petrol / Mild-Hybrid | Rp 1.513.000.000 |
| **BMW X** | BMW X3 20 xDrive M Sport | Petrol / Mild-Hybrid | Rp 1.580.000.000 |
| **BMW i (EV)** | BMW i4 eDrive35 Gran Coupé | Electric (BEV) | Rp 1.841.000.000 |
| **BMW Series** | BMW 430i M Sport Pro Coupé | Petrol | Rp 1.790.000.000 |
| **BMW X** | BMW X5 xDrive40i M Sport Pro | Petrol / Mild-Hybrid | Rp 2.120.000.000 |
| **BMW M** | BMW M2 LCI | M Performance | Rp 2.165.000.000 |
| **BMW i (EV)** | BMW i5 eDrive40 M Sport | Electric (BEV) | Rp 2.225.000.000 |
| **BMW i (EV)** | BMW iX xDrive45 Sport | Electric (BEV) | Rp 2.630.000.000 |
| **BMW Series** | BMW 735i M Sport | Petrol / Mild-Hybrid | Rp 2.725.000.000 |
| **BMW X** | BMW X7 xDrive40i M Sport | Petrol / Mild-Hybrid | Rp 2.875.000.000 |
| **BMW M** | BMW M3 Competition LCI | M Performance | Rp 2.880.000.000 |
| **BMW M** | BMW M4 Competition LCI | M Performance | Rp 2.890.000.000 |
| **BMW i (EV)** | BMW i7 xDrive60 Gran Lusso | Electric (BEV) | Rp 3.429.000.000 |

> *Catatan: Angka di atas digunakan sebagai seed data realistis OTR Jakarta dan dapat diperbarui kapan saja melalui `src/data/models.js`.*

---

## 3. Keputusan Fitur yang Akan Dibangun

- **Katalog Lini Model Filterable (`/models`) + Mega-Menu Desktop**: Pengelompokan jelas per keluarga BMW (`Semua`, `BMW i (Electric)`, `BMW X (SUV)`, `BMW Sedan & Coupé`, `BMW M`).
- **Halaman Detail Model (`/models/:slug`)**: Galeri, Color Picker eksterior, pilihan trim/varian (jika >1), angka performa kunci (Tenaga hp, Torsi N.m, 0–100 km/h, Range/Efisiensi), tab fitur, tabel spesifikasi, dan CTA langsung ke Test Drive / Simulasi Kredit / WhatsApp Business Consultant.
- **Halaman Pricelist Lengkap (`/pricelist`)**: Tabel harga OTR Jakarta terstruktur per seri dengan pencarian cepat, filter seri, status ketersediaan (*Ready Stock* / *Indent*), dan tombol langsung hitung cicilan atau tanya stok unit tersebut.
- **Simulasi Kredit (`/credit-simulation` + Modal Global)**: Pilih model -> auto OTR Jakarta -> pilih DP % & Tenor (1–5 tahun) -> estimasi angsuran bulanan -> ajukan via WhatsApp.
- **Booking Test Drive (`/test-drive`)**: Mendukung pilihan *Showroom Test Drive* maupun *Home / Office Test Drive* di Jakarta & sekitarnya.
- **Promo & Ready Stock (`/promo`)**, **After Sales & Kepemilikan (`/after-sales`)**, **News & Articles (`/news`)**, **Tentang & Business Consultant (`/about`)**, serta **Kontak (`/contact`)**.

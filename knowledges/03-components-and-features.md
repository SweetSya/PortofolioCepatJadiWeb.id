# 03 — Spesifikasi Komponen & Fitur Wajib

Seluruh komponen dirancang modular agar mudah disesuaikan dengan `DESIGN.md` yang akan dikirim user berikutnya, sambil menjaga standar UX yang sudah teruji di template sebelumnya.

## 1. Layout & Navigasi (`src/components/layout/`)
- **`AppNavbar.vue`**
  - **TopBar (`scrollY === 0`):** Teks informasi dealer & layanan di kiri, tautan cepat Pricelist + nomor WhatsApp di kanan (`justify-between`).
  - **Main Header:** Logo resmi Suzuki + wordmark **Suzuki Ketapang**, link navigasi utama bergaya normal-case santai (`Home`, `Models`, `Pricelist`, `Promo`, `After Sales`, `News`, `About`), tombol CTA `Test Drive`, dan tombol menu drawer dengan **3 garis asimetris**.
  - **Desktop Full-Width `Models` Mega-Menu:** Tab kategori (`Semua Model`, `SUV & Hybrid`, `MPV & City Car`, `Commercial`, `Electric`) dengan daftar model **non-card editorial (`border-b`)** berisi thumbnail, badge kategori, nama, dan harga OTR mulai.
  - **Mobile Drawer:** Klik `Models` pada perangkat mobile langsung berpindah ke halaman `/models`. Saat drawer atau modal terbuka, `overflow-y: hidden` dikunci pada `html` dan `body` (`useModal.js`) agar tidak terjadi double scroll.
- **`AppFooter.vue`**
  - Form newsletter/info promo, giant wordmark **1 baris (`whitespace-nowrap`) `SUZUKI KETAPANG`**, 3 kolom navigasi (`Explore`, `Experience`, `Discover`), dan alamat showroom Ketapang.
- **`FloatingWhatsApp.vue`**
  - Hanya **1 tombol WhatsApp** mengambang di kanan bawah (tanpa tombol kalkulator ganda).

## 2. Katalog & Konversi (`src/components/vehicle/`, `src/components/forms/`)
- **`VehicleCard.vue`**
  - Rasio foto `16:10`, badge status (`Ready Stock` / `Indent`), badge kategori (`SUV Hybrid`, `Commercial`, `Electric`, `4x4`), harga OTR mulai (`tabular-nums`), jumlah tipe tersedia, dan 4 mini-spec icon (`Mesin/Baterai`, `Tenaga`, `Bahan Bakar`, `Transmisi`).
- **`CreditSimulator.vue` & `CreditSimulationModal.vue`**
  - Cukup **1 dropdown Model Suzuki** (tidak perlu dropdown varian terpisah agar ringkas).
  - Pilihan DP ringan khas Suzuki: `15%`, `20%`, `25%`, `30%`, `40%`, `50%` dan tenor `12`, `24`, `36`, `48`, `60` bulan.
  - Tombol langsung **Ajukan Simulasi via WhatsApp** dengan pesan otomatis terformat.
- **`TestDriveForm.vue`**
  - Toggle layanan: **Showroom Test Drive (Delta Pawan)** vs **Home / Kantor Test Drive (Area Ketapang)**.
  - Pilihan area pengantaran Ketapang (`Delta Pawan`, `Benua Kayong`, `Kendawangan`, `Sandai`, `Nanga Tayap`, `Kayong Utara`).
- **`ConsultantCard.vue`**
  - Profil **Suzuki Sales Consultant Ketapang**, daftar keunggulan (data dijemput, bantu proses kredit, ready stock, terima trade-in), kontak WA/telepon, dan alamat.

## 3. Standar Detail Teknis (Quality Floor)
- Semua `<select>` menggunakan panah chevron kustom dengan jarak kanan lega (`background-position: right 14px center; padding-right: 42px`).
- Semua container tab horizontal menggunakan `overflow-x-auto overflow-y-hidden no-scrollbar` agar tidak muncul scrollbar vertikal.
- Seluruh ikon menggunakan `lucide-vue-next` (tanpa emoji sebagai ikon UI).
- Seluruh angka harga dan performa menggunakan `tabular-nums`.

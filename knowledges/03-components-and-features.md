# 03. Komponen Reusable, Fitur Interaktif & Arahan Visual

Dokumen ini merinci seluruh komponen UI yang perlu dibangun agar kode Vue 3 modular, konsisten, dan mudah dikustomisasi untuk berbagai merek showroom.

---

## 1. Layout & Komponen Global

| Komponen | Lokasi | Deskripsi & Fungsi |
| :--- | :--- | :--- |
| `DefaultLayout.vue` | `src/layouts/` | Pembungkus utama: `TopBar` + `AppNavbar` + `<router-view />` + `AppFooter` + `FloatingActions` + Global Modals. |
| `TopBar.vue` | `src/components/layout/` | Bar tipis di paling atas (ala JAECOO): Nama dealer resmi, nomor WhatsApp klik langsung, dan ikon media sosial. |
| `AppNavbar.vue` | `src/components/layout/` | Sticky header dengan logo brand, menu navigasi (`Home`, `Profile`, `Models`, `Promo`, `Gallery`, `Newsroom`, `Contact`), tombol Search, tombol CTA `Test Drive`, serta **Mobile Drawer Menu** yang halus. |
| `AppFooter.vue` | `src/components/layout/` | Logo & deskripsi showroom, Quick Links, alamat & kontak WhatsApp/Email, form subscribe info promo, copyright, dan tombol `Back to Top`. |
| `FloatingActions.vue` | `src/components/layout/` | Tombol melayang di kanan bawah (mobile & desktop): tombol utama **WhatsApp Chat**, plus quick-trigger opsional ke **Kalkulator Cicilan** & **Test Drive** (terinspirasi utility bar BYD Arista yang dibuat ringkas). |
| `PageHero.vue` | `src/components/common/` | Header standar untuk semua halaman dalam (gambar latar + overlay + judul + subjudul + komponen `AppBreadcrumb`). |
| `AppBreadcrumb.vue` | `src/components/common/` | Navigasi jejak halaman otomatis dari `route.meta` / props. |

---

## 2. Komponen Fitur & Domain Otomotif

### A. Katalog & Detail Produk
- `VehicleCard.vue`: Kartu model untuk Home & `/models` (badge powertrain, gambar, nama, harga OTR, 4 poin spek kunci, CTA Detail & Test Drive).
- `ColorPicker.vue`: Pemilih warna eksterior interaktif pada `/models/:slug` (swatch lingkaran warna, indikator warna aktif, transisi halus perubahan gambar unit).
- `VariantSelector.vue`: Kartu/tab perbandingan varian dalam satu seri model (harga & perbedaan fitur utama).
- `SpecAccordion.vue`: Tabel/accordion spesifikasi teknis terstruktur berdasarkan kategori (Dimensi, Mesin/Baterai, Performa, Safety).
- `FeatureTabs.vue`: Tab fitur (*Eksterior*, *Interior*, *Teknologi*, *Keselamatan*).

### B. Konversi & Interaktivitas
- `TestDriveForm.vue`: Komponen form booking test drive reusable (dipakai di section Home maupun halaman `/test-drive`). Mendukung prop `initialModelSlug` agar saat user klik "Test Drive" dari kartu/detail unit, model langsung terpilih otomatis.
- `CreditCalculator.vue`: Komponen kalkulator cicilan reusable (bisa ditampilkan di halaman `/credit-calculator` maupun di dalam `CreditCalculatorModal.vue`).
- `CreditCalculatorModal.vue`: Modal global yang bisa dipicu dari mana saja (Quick Bar, Detail Unit, Floating Button).
- `ContactForm.vue`: Form konsultasi & pesan kontak dengan validasi client-side.

### C. Konten & Media
- `GalleryGrid.vue` + `LightboxModal.vue`: Grid foto dengan filter kategori dan preview layar penuh (navigasi kiri/kanan + keyboard support).
- `TestimonialSlider.vue`: Slider foto serah terima & ulasan pelanggan.
- `NewsCard.vue`: Kartu artikel untuk Home & `/newsroom`.
- `PromoCard.vue`: Kartu promo untuk Home & `/promo`.
- `FacilityTabs.vue`: Showcase fasilitas dealer (Service Centre, Waiting Room, Charging Station, dll).
- `DealerCard.vue`: Kartu cabang dealer (alamat, telepon, jam buka, link Google Maps) untuk mode multi-cabang.

---

## 3. Spesifikasi Fitur Interaktif Kunci

### 3.1. WhatsApp Deep-Link Generator (`src/utils/whatsapp.js`)
Karena dealer otomotif di Indonesia sangat mengandalkan konversi WhatsApp (seperti terlihat jelas di kedua situs referensi), kita membuat helper terpusat `buildWhatsAppUrl(payload)` yang menghasilkan URL `https://wa.me/{phone}?text={encodedMessage}` untuk berbagai skenario:
- **Chat Umum**: *"Halo, saya ingin berkonsultasi mengenai unit JAECOO di Surabaya."*
- **Booking Test Drive**: Mengirim Nama, No HP, Model, Lokasi, Tanggal, dan Jam secara terstruktur.
- **Ajukan Simulasi Kredit**: Mengirim Model, Varian, Harga OTR, Nominal DP, Tenor, dan Estimasi Cicilan.
- **Klaim Promo**: Mengirim nama promo yang sedang dilihat user.
- **Tanya Detail Unit**: Mengirim nama model, varian, dan warna yang sedang dipilih user.

### 3.2. Logika Kalkulator Cicilan (`src/utils/credit.js`)
- Input: `otrPrice`, `dpPercent` (default 20%), `tenorMonths` (12, 24, 36, 48, 60), `annualInterestRate` (diatur di config per tenor, misal 3.5%–5.5% flat/estimasi).
- Output:
  - `dpAmount = otrPrice * (dpPercent / 100)`
  - `loanPrincipal = otrPrice - dpAmount`
  - `totalInterest = loanPrincipal * (annualInterestRate / 100) * (tenorMonths / 12)`
  - `monthlyInstallment = (loanPrincipal + totalInterest) / tenorMonths`
- Semua angka diformat ke Rupiah Indonesia (`Rp 853.500.000`) menggunakan `Intl.NumberFormat('id-ID')`.

### 3.3. Pencarian & Filter Client-Side
- Filter model berdasarkan kategori (`All`, `BEV`, `SHS Hybrid`, `AWD/ICE`) dan urut harga secara instan tanpa reload.
- Pencarian artikel di Newsroom berdasarkan judul, tag, dan kategori.
- Filter galeri berdasarkan kategori foto.

---

## 4. Arahan Visual & Design Tokens (Role Model Utama: JAECOO)

Agar tampil premium dan mudah di-rebrand sebagai template, seluruh warna dan tipografi didefinisikan menggunakan **CSS Custom Properties (Design Tokens)**:

### Estetika Default (Tema JAECOO)
- **Nuansa**: *Modern Rugged Luxury* — bersih, tegas, maskulin, kontras tinggi (dominasi hitam/charcoal gelap, putih bersih, abu-abu slate, serta aksen metalik/hijau emerald gelap atau biru-abu khas SUV premium modern).
- **Tipografi**:
  - Heading / Display: `Space Grotesk` atau `Archivo` (tegas, geometris, modern seperti situs JAECOO).
  - Body / UI: `Inter` atau `Montserrat` (sangat nyaman dibaca untuk tabel spesifikasi dan artikel Newsroom).
  - Angka Harga & Spesifikasi: `font-variant-numeric: tabular-nums` agar sejajar rapi.
- **Responsivitas**: Mobile-first design; navigasi nyaman di layar HP, tombol WhatsApp & Test Drive selalu mudah dijangkau dengan ibu jari.
- **Performa**: Lazy-loading gambar (`loading="lazy"`), lazy-loaded route chunks di Vue Router, dan animasi transisi yang halus namun ringan.

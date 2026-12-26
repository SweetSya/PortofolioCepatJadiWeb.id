---
name: JAECOO Showroom UI Template
description: Airy Horizon Luxury — sistem desain showroom otomotif minimalis, lapang, dan editorial yang terinspirasi dari referensi visual VeloDrive (media0) untuk aplikasi Vue 3 + Vue Router.
colors:
  ink-obsidian: "#0D0E10"
  ink-obsidian-hover: "#23262B"
  ink-body: "#525866"
  ink-muted: "#7D8592"
  surface-pure: "#FFFFFF"
  surface-soft: "#F5F6F8"
  surface-input: "#F2F4F7"
  surface-chip-active: "#ECEEF2"
  horizon-slate-deep: "#6F8AA8"
  horizon-slate-mid: "#96AFC7"
  horizon-mist: "#D5DFEA"
  border-subtle: "#E6E8EC"
  border-glass: "rgba(255, 255, 255, 0.28)"
  glass-control: "rgba(15, 23, 42, 0.18)"
  status-ev: "#1F6F5B"
  status-hybrid: "#2B547E"
  status-promo: "#B45309"
typography:
  display:
    fontFamily: "'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "clamp(2.5rem, 5.5vw, 4.5rem)"
    fontWeight: 500
    lineHeight: 1.05
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "clamp(2rem, 3.8vw, 3.25rem)"
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: "-0.03em"
  title:
    fontFamily: "'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "clamp(1.25rem, 2vw, 1.5rem)"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  body:
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "-0.005em"
  label:
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "0em"
  caption:
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.02em"
rounded:
  xs: "6px"
  sm: "10px"
  md: "16px"
  lg: "20px"
  xl: "24px"
  pill: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  2xl: "48px"
  3xl: "80px"
  4xl: "112px"
components:
  button-primary:
    backgroundColor: "{colors.ink-obsidian}"
    textColor: "{colors.surface-pure}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "13px 28px"
  button-primary-hover:
    backgroundColor: "{colors.ink-obsidian-hover}"
    textColor: "{colors.surface-pure}"
  button-light:
    backgroundColor: "{colors.surface-pure}"
    textColor: "{colors.ink-obsidian}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "11px 24px"
  button-ghost-glass:
    backgroundColor: "{colors.glass-control}"
    textColor: "{colors.surface-pure}"
    rounded: "{rounded.sm}"
    size: "42px"
  input-select:
    backgroundColor: "{colors.surface-input}"
    textColor: "{colors.ink-obsidian}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: "12px 16px"
    height: "46px"
  card-floating-bar:
    backgroundColor: "{colors.surface-pure}"
    rounded: "{rounded.lg}"
    padding: "24px 28px"
  card-soft:
    backgroundColor: "{colors.surface-soft}"
    rounded: "{rounded.xl}"
    padding: "32px"
  chip-filter-active:
    backgroundColor: "{colors.surface-chip-active}"
    textColor: "{colors.ink-obsidian}"
    rounded: "{rounded.xs}"
    padding: "6px 12px"
---

# Design System: JAECOO Showroom UI Template

## Overview

**Creative North Star: "Airy Horizon Luxury"**

Sistem desain ini diadaptasi dari referensi visual *VeloDrive* (`media0`) dan diselaraskan dengan kebutuhan showroom otomotif modern (**JAECOO** sebagai implementasi utama, serta reusable untuk merek showroom lainnya). Filosofinya menggabungkan **ketenangan ruang lapang (editorial whitespace)**, **fotografi kendaraan bernuansa atmosfer horizon biru-abu**, dan **kontras hitam-putih yang tegas** sehingga kendaraan menjadi bintang utama di setiap halaman tanpa gangguan visual yang ramai.

Berbeda dari situs dealer konvensional yang penuh banner diskon mencolok, garis kotak kaku, dan teks padat, *Airy Horizon Luxury* menampilkan kemewahan lewat proporsi yang lega, sudut membulat yang halus, tombol berbentuk pil (*pill CTA*) berwarna hitam pekat, dan transisi lembut antara fotografi hero menuju kanvas putih bersih. Setiap elemen interaktif—seperti *floating quick-finder bar* di bawah hero atau kartu bernomor (`01`, `02`, `03`, `04`)—dirancang agar langsung memandu pengunjung menuju konversi: **eksplorasi unit, simulasi cicilan, test drive, dan konsultasi WhatsApp**.

**Key Characteristics:**
- **Fotografi & Ruang Napas di Garis Depan**: Hero penuh melebur halus (*mist fade*) ke kanvas putih tanpa potongan kasar.
- **Kontras Monokrom Presisi**: Aksi utama selalu berwujud pil hitam solid (`#0D0E10`) di atas permukaan terang, atau pil putih murni di atas fotografi/navbar gelap.
- **Tonal Layering Tanpa Border Berat**: Permukaan kartu dibedakan lewat perubahan warna lembut (`#FFFFFF` vs `#F5F6F8`) bukan garis batas tebal.
- **Template-Ready via Tokens**: Seluruh warna atmosfer, tinta, dan radius dikendalikan lewat CSS Variables agar mudah di-rebrand ke merek lain.

---

## Colors

Palet ini mengandalkan dominasi **kanvas putih bersih & abu-abu tonal ultra-halus**, dipadukan dengan **tinta obsidian pekat** untuk aksi dan tipografi, serta **nuansa horizon slate-blue** sebagai penguat atmosfer fotografi hero.

### Primary (Action & Editorial Ink)
- **Ink Obsidian** (`#0D0E10`): Warna utama untuk tombol CTA primer (`Cari Unit`, `Book Test Drive`, `Selengkapnya`), judul utama section di latar putih, label input, dan angka harga OTR.
- **Ink Obsidian Hover** (`#23262B`): State hover tombol primer agar terasa responsif tanpa mengubah karakter monokrom.

### Atmospheric Accent (Horizon Palette — Hero & Subtle Tints)
- **Horizon Slate Deep** (`#6F8AA8`): Nuansa langit/air gelap pada area navbar transparan dan backdrop hero saat foto tidak penuh.
- **Horizon Slate Mid** (`#96AFC7`): Tone tengah atmosfer untuk gradient fallback hero dan aksen ilustrasi halus.
- **Horizon Mist** (`#D5DFEA`): Warna transisi lembut sebelum melebur ke `#FFFFFF` di bagian bawah hero.

### Neutral (Surfaces & Text Hierarchy)
- **Surface Pure** (`#FFFFFF`): Latar utama halaman, *floating finder bar*, kartu detail unit dengan shadow halus, dan teks/tombol di atas hero.
- **Surface Soft** (`#F5F6F8`): Latar kartu editorial bernomor (`01`–`04`), kartu spesifikasi, kartu unit pada grid katalog, dan blok testimoni.
- **Surface Input** (`#F2F4F7`): Isian field dropdown/input teks pada *floating finder bar*, form test drive, dan kalkulator cicilan.
- **Surface Chip Active** (`#ECEEF2`): State aktif untuk filter inline (`Semua`, `EV / BEV`, `SHS Hybrid`, `AWD`).
- **Ink Body** (`#525866`): Teks paragraf deskripsi, subjudul, dan spesifikasi sekunder.
- **Ink Muted** (`#7D8592`): Placeholder input, teks filter non-aktif, metadata tanggal artikel, dan disclaimer simulasi kredit.
- **Border Subtle** (`#E6E8EC`): Garis pemisah tipis (*hairline 1px*) pada tabel spesifikasi, divider footer, dan state fokus ringan.
- **Border Glass** (`rgba(255, 255, 255, 0.28)`): Garis pemisah bawah navbar transparan di atas hero.
- **Glass Control** (`rgba(15, 23, 42, 0.18)`): Latar tombol burger/ikon translucent di atas hero dengan `backdrop-filter: blur(10px)`.

### Semantic Badges (Digunakan Sangat Terukur)
- **Status EV / BEV** (`#1F6F5B`): Badge kecil bertinta lembut untuk unit listrik murni (misal JAECOO J5 EV).
- **Status Hybrid / SHS** (`#2B547E`): Badge kecil untuk unit Super Hybrid System (misal J7 SHS, J8 SHS).
- **Status Promo** (`#B45309`): Aksen terbatas hanya untuk label masa berlaku / badge *Hot Deal* di halaman Promo.

---

## Typography

Menggunakan pasangan sans-serif modern geometris yang bersih dengan **tracking negatif pada judul besar** (khas gaya *editorial automotive* pada referensi `media0`) dan **keterbacaan tinggi** pada teks spesifikasi dan harga.

- **Display & Headline Font**: `'Plus Jakarta Sans'` (fallback: `'Inter'`, system sans). Memberikan bentuk huruf yang bulat-tegas, modern, dan sangat cocok untuk headline 2 baris seperti *"Drive Your Dream Car Today."* dan *"We are the future of driving."*
- **Body & UI Font**: `'Inter'` (fallback: system sans). Optimal untuk form label, tabel spesifikasi teknis, artikel Newsroom, dan angka Rupiah.

| Role | Size | Weight | Line Height | Letter Spacing | Penggunaan |
| :--- | :--- | :-: | :-: | :-: | :--- |
| **Display** | `clamp(2.5rem, 5.5vw, 4.5rem)` | `500` | `1.05` | `-0.035em` | Hero H1 utama di Beranda (rata kiri, maks 2–3 baris) |
| **Headline** | `clamp(2rem, 3.8vw, 3.25rem)` | `500` | `1.10` | `-0.03em` | Judul section editorial (*"Official Dealer Resmi JAECOO"*, *"Unit JAECOO"*) & Page Hero H1 |
| **Title** | `clamp(1.25rem, 2vw, 1.5rem)` | `600` | `1.25` | `-0.02em` | Nama model kendaraan, judul kartu promo/berita, judul modal |
| **Body** | `1rem` (`16px`) | `400` | `1.60` | `-0.005em` | Paragraf pengantar, deskripsi model, isi artikel Newsroom |
| **Label** | `0.8125rem` (`13px`) | `600` | `1.30` | `0em` | Label input (`Model`, `Harga`, `Lokasi`), teks tombol pill, item navigasi |
| **Caption / Meta** | `0.75rem` (`12px`) | `500` | `1.40` | `0.02em` | Breadcrumb, badge powertrain, label spesifikasi kecil, disclaimer OTR |

**Aturan Angka & Harga:**
- Wajib menerapkan `font-variant-numeric: tabular-nums` pada seluruh **harga OTR (`Rp 853.500.000`)**, **hasil simulasi cicilan**, **angka spesifikasi (`385 hp`, `650 N.m`)**, dan **indeks kartu bernomor (`01`, `02`, `03`, `04`)**.

---

## Layout

Tata letak bertumpu pada **grid 12 kolom yang lega**, **container terpusat**, dan **irama spasi vertikal yang konsisten** agar halaman terasa lapang dan tenang di desktop maupun tetap ringkas di mobile.

### Container & Breakpoints
- **Max Container Width**: `1280px` (dengan `padding-inline: clamp(20px, 4vw, 48px)`).
- **Breakpoints**:
  - Mobile: `< 640px` (1 kolom, tombol CTA full-width di form, drawer menu).
  - Tablet: `640px – 1023px` (grid 2 kolom untuk unit & kartu bernomor, floating finder 2×2).
  - Desktop: `>= 1024px` (grid 3 kolom untuk katalog unit/newsroom, 4 kolom untuk floating finder & value cards, split 12-kolom untuk section editorial).

### Signature Section Patterns (Diambil Langsung dari `media0`)
1. **Transparent Overlay Header (`76px`–`84px`)**:
   - Di Beranda: menempel transparan di atas hero dengan garis bawah halus `1px solid rgba(255,255,255,0.28)`. Saat user scroll melewati hero, berubah menjadi sticky header putih translucent (`rgba(255,255,255,0.92)` + `backdrop-filter: blur(12px)`) dengan teks & CTA gelap.
   - Di Halaman Dalam: langsung memakai varian terang/bersih atau di atas Page Hero bernuansa horizon.
2. **Full-Bleed Horizon Hero + Floating Finder Bar**:
   - Tinggi hero desktop `min-height: 680px` hingga `88vh`.
   - Headline ditempatkan di kiri-atas dengan ruang aman di bawah navbar (`padding-top: 64px–88px`), kendaraan di tengah-bawah.
   - Bagian terbawah hero memakai *linear-gradient* lembut ke `#FFFFFF` (`height: 120px–160px`) tempat **Floating Finder Card** duduk mengambang dengan overlap halus.
3. **Asymmetric Split Editorial Section**:
   - Spasi vertikal antar section utama: `80px–112px` desktop (`56px–72px` mobile).
   - Kolom kiri (5–6 kolom): Headline besar 2–3 baris.
   - Kolom kanan (5–6 kolom, offset 1 kolom): Paragraf deskripsi singkat (maks 3–4 baris) + 1 tombol pill hitam solid.
4. **Numbered Soft-Surface Grid (`01`–`04`)**:
   - Dipakai untuk section **"Mengapa Harus Kami?"**, **"Alur Test Drive"**, dan **"Keunggulan Layanan"**.
   - Kartu besar bernuansa `#F5F6F8`, gap `24px`, nomor indeks `01`, `02`, `03`, `04` di kiri atas, konten singkat di sisi kanan atau bawah.

---

## Elevation & Depth

Filosofi kedalaman adalah **Flat Tonal Layering + Selective Floating Elevation**. Sebagian besar halaman bersifat datar dan tenang; bayangan (*drop shadow*) **hanya** diberikan pada elemen yang memang secara fungsional melayang di atas permukaan lain.

| Level | Shadow Value | Penggunaan |
| :--- | :--- | :--- |
| **Level 0 — Flat Canvas** | `none` | Kanvas halaman (`#FFFFFF`) dan kartu tonal (`#F5F6F8`). |
| **Level 1 — Interactive Hover** | `0 12px 30px rgba(13, 14, 16, 0.06)` | State hover halus pada kartu unit kendaraan, kartu promo, dan kartu Newsroom. |
| **Level 2 — Floating Utility** | `0 20px 50px rgba(15, 23, 42, 0.08), 0 4px 12px rgba(15, 23, 42, 0.04)` | **Floating Quick-Finder Bar** di bawah hero, Sticky Header saat scroll, dan Floating WhatsApp/Calculator Action. |
| **Level 3 — Overlay Modal** | `0 28px 70px rgba(13, 14, 16, 0.18)` | Modal Kalkulator Cicilan, Lightbox Galeri, dan Mobile Navigation Drawer (dengan backdrop `rgba(13, 14, 16, 0.45)` + blur). |

---

## Shapes

Bahasa bentuk sistem ini memadukan **tombol pil penuh** dengan **sudut membulat lembut dan konsisten** pada kartu serta input—tanpa sudut tajam 0px maupun bentuk dekoratif berlebihan.

- **Pill (`9999px`)**: Seluruh tombol aksi primer/sekunder (`Contact Us`, `Cari Unit`, `Selengkapnya`, `Book Test Drive`, `Ajukan Cicilan`) dan badge kategori kecil.
- **Extra Large Radius (`24px`)**: Kartu fitur bernomor (`01`–`04`), kartu katalog unit besar, dan panel modal utama.
- **Large Radius (`20px`)**: *Floating Quick-Finder Card*, container form test drive, dan banner promo utama.
- **Medium Radius (`16px`)**: Kartu berita (Newsroom), kartu galeri, dan preview foto di halaman detail.
- **Small Radius (`10px`)**: Field input/select di form (`#F2F4F7`), tombol ikon menu kaca, dan thumbnail mini.
- **Extra Small Radius (`6px`)**: Chip filter inline (`All`, `EV`, `SHS Hybrid`, `AWD`) seperti pada baris bawah floating bar referensi.

---

## Components

Spesifikasi penerapan gaya *Airy Horizon Luxury* ke seluruh komponen utama showroom JAECOO:

### 1. Navigation Bar (`AppNavbar`)
- **Struktur**: Logo wordmark bersih di kiri (`JAECOO` / konfigurasi brand), menu navigasi horizontal ringkas di tengah pada desktop (`Home`, `Profile`, `Models`, `Promo`, `Gallery`, `Newsroom`), serta di kanan terdapat tombol pill `Contact Us` / `Test Drive` (`#FFFFFF` teks `#0D0E10` di atas hero; `#0D0E10` teks `#FFFFFF` saat sticky putih) + tombol burger menu kotak kaca (`42px × 42px`, radius `10px`) untuk mobile/quick drawer.
- **Top Bar Opsional**: Jika diaktifkan, dibuat sangat tipis dan minimal (atau informasi nomor WhatsApp & lokasi dimasukkan rapi ke dalam drawer + footer agar hero tetap sebersih `media0`).

### 2. Floating Quick-Finder Bar (Beranda)
Adaptasi langsung kartu pencarian melayang pada `media0` untuk showroom JAECOO:
- **4 Kolom Field** (`#F2F4F7`, tinggi `46px`, radius `10px`, tanpa border):
  1. `Model` (e.g. J8 SHS, J7 AWD, J5 EV)
  2. `Rentang Harga` (e.g. < Rp 400 Jt, Rp 400–600 Jt, > Rp 600 Jt)
  3. `Tipe Penggerak` (e.g. Electric BEV, Super Hybrid, AWD)
  4. `Lokasi / Cabang` (e.g. Surabaya Gubeng, Jawa Timur)
- **Baris Bawah**:
  - Kiri: `Filter:` diikuti chip inline `Semua` (aktif `#ECEEF2` teks `#0D0E10`), `BEV`, `SHS Hybrid`, `AWD` (non-aktif teks `#7D8592`).
  - Kanan: Tombol pill hitam solid `Cari Unit` (`#0D0E10` teks `#FFFFFF`).

### 3. Vehicle Card (`VehicleCard`) — Katalog Unit
- Permukaan kartu `#F5F6F8` (radius `24px`, padding `24px`), foto mobil berlatar bersih di bagian atas dengan badge powertrain mungil di pojok kiri atas.
- Nama model (`Title`, `#0D0E10`) + Harga OTR (`tabular-nums`, tebal, `#0D0E10`).
- 4 spesifikasi kunci ditata dalam grid 2×2 rapi (ikon minimalis atau label muted + nilai tegas: `385 hp`, `650 N.m`, `2,820 mm`, `600 mm`).
- Footer kartu: Tombol pill hitam solid `Lihat Detail` (`/models/:slug`) + tombol pill outline/putih `Test Drive`.

### 4. Numbered Feature Card (`WhyUs` & `Alur Test Drive`)
- Permukaan `#F5F6F8`, radius `24px`, padding `32px`, tanpa border.
- Nomor indeks (`01`, `02`, `03`, `04`) dengan gaya minimalis (`14px`, `font-weight: 500`, `#525866`, `tabular-nums`).
- Eyebrow halus (`#7D8592`) diikuti pernyataan inti yang tegas (`#0D0E10`, `font-weight: 500–600`).

### 5. Interactive Color Picker & Variant Selector (`/models/:slug`)
- **Color Picker**: Lingkaran swatch warna (`32px × 32px`) dengan ring aktif jarak `3px` berwarna `#0D0E10`, ditempatkan di panel samping/bawah galeri mobil, menampilkan nama warna aktif + transisi fade gambar halus (`250ms ease`).
- **Variant Selector**: Pilihan kartu tonal (`#F5F6F8` default; `#FFFFFF` + ring `1.5px solid #0D0E10` + shadow halus saat terpilih) sehingga perubahan harga OTR & simulasi kredit terasa langsung.

### 6. Credit Calculator & Test Drive Form
- Menggunakan container kartu putih (`#FFFFFF`, radius `20px`, Level 2 shadow) atau panel soft (`#F5F6F8`, radius `24px`) di halaman khusus.
- Seluruh input menggunakan gaya seragam (`#F2F4F7`, radius `10px`, tinggi `46px`, focus ring `2px solid #0D0E10`).
- Output angsuran bulanan ditampilkan dalam blok kontras gelap (`#0D0E10` teks `#FFFFFF`, radius `16px`) atau kartu putih dengan tipografi `Headline` `tabular-nums`, disertai tombol pill `Ajukan via WhatsApp`.

### 7. Floating Action Widget (`FloatingActions`)
- Pojok kanan bawah yang tenang dan tidak menghalangi konten: tombol pill/bulat hitam `#0D0E10` (atau hijau WhatsApp muted bila ingin pengenalan instan) dengan label ringkas `WhatsApp` / ikon + tombol kecil sekunder untuk membuka modal **Kalkulator Cicilan**.

### 8. Motion & Micro-interactions
- **Easing**: `cubic-bezier(0.22, 1, 0.36, 1)` (halus dan meluncur elegan, selaras dengan karakter kendaraan premium).
- **Durasi**: Hover tombol/kartu `200ms`, pergantian tab/warna mobil `280ms`, buka/tutup modal & drawer `320ms`.
- **Hover Kartu**: Naik tipis `translateY(-4px)` + transisi ke Elevation Level 1.
- Hormati `@media (prefers-reduced-motion: reduce)` untuk menonaktifkan translasi/animasi besar.

---

## Do's and Don'ts

### Do's
- **Pertahankan ruang putih (whitespace) yang lega** antar section (`80px–112px` di desktop) agar nuansa mewah dan tenang dari `media0` tetap terasa.
- **Gunakan foto kendaraan resolusi tinggi** dengan pencahayaan bersih/natural; berikan *gradient mist fade* ke `#FFFFFF` di tepi bawah hero agar transisi ke floating bar mulus.
- **Konsisten memakai tombol berbentuk pill (`9999px`)** berwarna `#0D0E10` untuk aksi utama di seluruh halaman.
- **Gunakan tonal surface (`#F5F6F8`)** sebagai pemisah kartu daripada menumpuk garis border abu-abu gelap.
- **Pastikan kontras teks minimal WCAG AA (4.5:1)**—tambahkan scrim/gradient halus di balik teks putih pada hero bila foto langit terlalu terang.

### Don'ts
- **Jangan penuhi hero dengan banyak badge diskon merah/kuning, stiker promo bertumpuk, atau slider teks yang berisik**—itu merusak ketenangan *Airy Horizon Luxury*.
- **Jangan gunakan shadow hitam pekat atau berwarna neon** pada kartu katalog maupun tombol.
- **Jangan mencampur banyak warna aksen cerah** di satu layar; biarkan foto kendaraan dan nuansa horizon yang membawa warna alami.
- **Jangan pakai sudut lancip (0px) pada tombol atau input** agar konsistensi bentuk tetap harmonis dengan referensi `media0`.
- **Jangan membuat navbar penuh 10+ link sekaligus**; jaga navigasi utama tetap ringkas (maks 6–7 item + 1 CTA pill).

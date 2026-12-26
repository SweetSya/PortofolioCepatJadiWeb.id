---
name: BMW Jakarta Dealer UI Template (REVEX Layout — BMW Blue & White)
description: Bavarian Precision Editorial — sistem desain dealer resmi BMW Jakarta berbasis struktur layout 9 referensi REVEX yang diterjemahkan ke palet ikonik BMW Blue (#1C69D4) dan kanvas putih bersih (#FFFFFF) dengan blok kontras gelap arsitektural.
colors:
  bg-canvas: "#FFFFFF"
  surface-soft: "#F6F7F9"
  surface-card-image: "#F4F6F9"
  surface-dark: "#111317"
  surface-dark-panel: "#181B20"
  surface-dark-input: "#22262D"
  border-hairline: "#E5E7EB"
  border-strong: "#D1D5DB"
  border-dark: "#2A2F38"
  ink-primary: "#111317"
  ink-secondary: "#4B5563"
  ink-muted: "#9CA3AF"
  bmw-blue: "#1C69D4"
  bmw-blue-hover: "#1452A8"
  bmw-blue-deep: "#0B3B82"
  bmw-blue-tint: "#EFF6FF"
  bmw-blue-border: "#BFDBFE"
  bmw-m-red: "#D91E2A"
  status-ready: "#15803D"
  status-ready-tint: "#F0FDF4"
typography:
  display:
    fontFamily: "'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "clamp(2.5rem, 5.2vw, 4.4rem)"
    fontWeight: 700
    lineHeight: 1.04
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "clamp(1.9rem, 3.6vw, 3.1rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.03em"
  title:
    fontFamily: "'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "clamp(1.125rem, 1.6vw, 1.375rem)"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.015em"
  body:
    fontFamily: "'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: "0em"
  label:
    fontFamily: "'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: "0em"
  caption:
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.01em"
rounded:
  xs: "6px"
  sm: "10px"
  md: "14px"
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
  button-primary-blue:
    backgroundColor: "{colors.bmw-blue}"
    textColor: "{colors.bg-canvas}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "13px 24px"
  button-primary-blue-hover:
    backgroundColor: "{colors.bmw-blue-hover}"
    textColor: "{colors.bg-canvas}"
  button-primary-dark:
    backgroundColor: "{colors.surface-dark}"
    textColor: "{colors.bg-canvas}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "13px 24px"
  button-pill-filter-active:
    backgroundColor: "{colors.bmw-blue}"
    textColor: "{colors.bg-canvas}"
    rounded: "{rounded.sm}"
    padding: "9px 20px"
  card-vehicle:
    backgroundColor: "{colors.bg-canvas}"
    rounded: "{rounded.lg}"
    padding: "20px"
  navbar-floating:
    backgroundColor: "{colors.bg-canvas}"
    rounded: "{rounded.md}"
    padding: "12px 20px"
---

# Design System: BMW Jakarta Dealer UI Template

## Overview

**Creative North Star: "Bavarian Precision Editorial"**

Sistem desain ini menerjemahkan seluruh struktur layout 9 gambar referensi **REVEX** ke dalam identitas ikonik **BMW Jakarta**—menggantikan aksen oranye referensi dengan **BMW Royal Blue (`#1C69D4`)** di atas **kanvas putih bersih (`#FFFFFF`)** yang diselingi **blok kontras gelap arsitektural (`#111317`)** pada hero finder bar, showcase generasi terbaru, dan footer penutup.

Ritme halamannya menggabungkan dinamika *high-contrast editorial* (judul *two-tone* hitam & abu, bento grid 3 kolom, kartu kategori vertikal 3:4, banner promo biru penuh, kartu kendaraan 4-spesifikasi ringkas, dan showcase metrik performa besar) dengan keterbacaan modern yang santai dan bersih—tanpa efek *glassmorphism* berlebihan.

**Key Characteristics:**
- **BMW Blue & Pure White Identity**: Dominasi putih murni `#FFFFFF` dan biru khas BMW `#1C69D4`, ditopang warna hitam arsitektural `#111317` untuk tombol navigasi, panel pencarian hero, dan footer.
- **Two-Tone Editorial Headlines**: Judul section utama memadukan frasa pertama berwarna hitam pekat (`#111317`) dengan frasa lanjutan abu elegan (`#9CA3AF`), memberikan karakter visual khas referensi REVEX.
- **Structured High-Conversion Modules**: Floating white navbar di atas hero, dark matte quick-finder bar di tepi bawah hero, bento brand proof, kartu kategori vertikal, kartu katalog 4-spesifikasi berikon, serta showcase performa putih di atas backdrop gelap.
- **Crisp Non-Glassy Craft**: Permukaan solid dengan pemisahan tonal dan border `1px` presisi; seluruh `<select>`, scrollbar, tab `.no-scrollbar`, dan body scroll lock dirancang rapi lintas perangkat.

---

## Colors

Palet ini dibangun dari warna resmi **BMW Blue** dan **Pure White** dengan kontras gelap `#111317` untuk menciptakan kedalaman ritme antar section.

### Primary (BMW Brand Blue)
- **BMW Blue** (`#1C69D4`): Warna aksen utama untuk tombol aksi primer (`Discover`, `Book Test Drive`, `Cari`), harga OTR pada kartu kendaraan, highlight unit metrik performa (`510 HP`, `3.8s`, `582 km`), kartu statistik bento, banner promo utama, tab aktif, dan indikator slider.
- **BMW Blue Hover** (`#1452A8`): State hover tombol primer biru.
- **BMW Blue Deep** (`#0B3B82`): Tone gelap sekunder untuk gradasi halus pada banner promo biru.
- **BMW Blue Tint** (`#EFF6FF`) & **Border** (`#BFDBFE`): Latar chip kategori/powertrain `BMW i` dan state terpilih lembut.

### Neutral (White Canvas & Architectural Dark Blocks)
- **Bg Canvas** (`#FFFFFF`): Latar utama halaman, floating navbar, kartu kendaraan, kartu showcase performa, dan modal.
- **Surface Soft** (`#F6F7F9`): Latar area gambar kartu kendaraan (`#F4F6F9`), input form terang, dan section sekunder.
- **Surface Dark** (`#111317`): Tombol utama di navbar (`Test Drive →`), kartu tengah bento, backdrop section showcase generasi berikutnya, dan latar footer.
- **Surface Dark Panel** (`#181B20`): Panel quick-finder di bagian bawah hero dan kartu gelap di dalam footer.
- **Surface Dark Input** (`#22262D`): Input email newsletter di footer dan field gelap.
- **Border Hairline** (`#E5E7EB`) & **Border Strong** (`#D1D5DB`): Garis batas 1px kartu kendaraan, divider 4-spesifikasi, dan tombol outline.
- **Border Dark** (`#2A2F38`): Garis pembatas pada panel gelap & footer.

### Text Hierarchy
- **Ink Primary** (`#111317`): Paruh pertama judul *two-tone*, nama model, dan angka utama.
- **Ink Secondary** (`#4B5563`): Paragraf deskripsi, label spesifikasi, dan teks navigasi default.
- **Ink Muted** (`#9CA3AF`): Paruh kedua judul *two-tone* (`We build the way forward`), teks sekunder di latar gelap, dan metadata ringan.

### Semantic Accents (Terkendali)
- **BMW M Red** (`#D91E2A`): Hanya dipakai secara mikro pada badge/garis khas lini **BMW M** (`M2`, `M3`, `M4`) berdampingan dengan `#1C69D4`.
- **Status Ready** (`#15803D` di atas `#F0FDF4`): Badge status ketersediaan unit `Ready Stock`.

---

## Typography

Menggunakan **`Plus Jakarta Sans`** sebagai font utama yang modern, tegas pada bobot bold (judul *two-tone* & angka performa), sekaligus santai dan sangat nyaman dibaca pada navbar, tombol, dan spesifikasi (mengikuti gaya tipografi bersih pada referensi REVEX).

| Role | Size | Weight | Line Height | Letter Spacing | Penggunaan |
| :--- | :--- | :-: | :-: | :-: | :--- |
| **Display** | `clamp(2.5rem, 5.2vw, 4.4rem)` | `700` | `1.04` | `-0.035em` | Headline Hero utama (*"Made for Sheer Driving Pleasure"*) |
| **Headline** | `clamp(1.9rem, 3.6vw, 3.1rem)` | `700` | `1.10` | `-0.03em` | Judul *two-tone* antar section & Page Hero |
| **Title** | `clamp(1.125rem, 1.6vw, 1.375rem)` | `600` | `1.25` | `-0.015em` | Nama model, judul kartu bento, judul promo |
| **Body** | `0.9375rem` (`15px`) | `400` | `1.65` | `0em` | Paragraf pengantar, deskripsi model, artikel newsroom |
| **Label** | `0.8125rem` (`13px`) | `600` | `1.35` | `0em` | Navigasi santai, teks tombol, label input, filter tab |
| **Caption** | `0.75rem` (`12px`) | `500` | `1.40` | `0.01em` | Spesifikasi 4-kolom di kartu kendaraan, breadcrumb, disclaimer OTR |

**Aturan Angka (`tabular-nums`):**
- Wajib diterapkan pada seluruh **harga OTR Jakarta (`Rp 1.210.000.000`)**, **metrik performa (`510 HP`, `3.8s`, `582 km`)**, **tabel pricelist**, dan **simulasi cicilan**.

---

## Layout

Container utama `max-width: 1280px` (`padding-inline: clamp(20px, 4vw, 48px)`), section spacing `64px–112px`. Berikut pemetaan langsung 9 pola visual **REVEX** ke halaman Beranda **BMW Jakarta**:

1. **Floating White Capsule Navbar (`media0`)**:
   - Saat `scrollY === 0`: TopBar tipis putih (`justify-between`) + capsule navbar putih (`rounded-[14px]`) duduk rapi di dalam bagian atas hero; kiri logo BMW Jakarta, tengah menu santai (`Home`, `Models`, `Pricelist`, `Promo`, `After Sales`, `About`), kanan tombol hitam solid `Test Drive →` + tombol ikon kotak **BMW Blue (`#1C69D4`)** untuk menu drawer.
   - Saat scroll: berubah mulus menjadi sticky navbar penuh putih (`border-b border-[#E5E7EB]`).
   - Menu `Models` di desktop membuka **full-width mega-menu (`w-full`)** dengan tab keluarga BMW dan daftar model **non-card (`border-b`)** + foto; di mobile langsung menuju halaman `/models`.
2. **Hero `100vh` + Dark Matte Quick-Finder Bar (`media0`)**:
   - Hero tinggi penuh (`min-h-[680px]`, `h-[100svh]` / proporsional) dengan foto flagship BMW, headline kiri bold putih, dan di tepi bawah duduk panel gelap matte `#181B20` (`rounded-[18px]`) berisi toggle `Ready Stock` (aktif `#1C69D4`) / `All Models`, radio `Simulasi Kredit` / `Test Drive`, 4 dropdown (`Series`, `Model`, `Powertrain`, `Harga OTR`) bergaris bawah tipis, dan 2 tombol bundar putih (`Cari` & `Reset`).
3. **Two-Tone Intro + 3-Column Brand Bento (`media1`)**:
   - Judul tengah *two-tone* + 3 kolom bento sejajar:
     - Kiri: Foto BMW (atas) + **Kartu Statistik BMW Blue `#1C69D4`** (bawah: `5 Tahun` Service Inclusive & Warranty + kontak email).
     - Tengah: **Kartu Vertikal Gelap `#131518`** (*Built around the drive* · `BMW JAKARTA` · komitmen dealer resmi).
     - Kanan: **Foto Vertikal Penuh** interior/eksterior BMW dengan caption putih di kiri bawah.
4. **Browse by Category — 4 Vertical Portrait Cards (`media2`)**:
   - Judul *two-tone* kiri + deskripsi tengah + kontrol panah kanan.
   - 4 kartu vertikal (`aspect-[3/4]`, `rounded-[20px]`): `BMW i`, `BMW X`, `Sedan & Coupé`, `BMW M` dengan judul bold putih & jumlah model tersedia di kiri atas.
5. **Full-Width BMW Blue CTA Banner (`media3`)**:
   - Banner lebar penuh `rounded-[22px]` berlatar **BMW Blue (`#1C69D4` → `#0B3B82`)** dengan foto mobil BMW di kanan, rating `4.9/5 Verified Owners`, headline *"Jadwalkan Home Test Drive?"*, deskripsi singkat, dan tombol putih solid `BOOK TEST DRIVE →`.
6. **Latest Collection Cards (`media4`)**:
   - Judul kiri + tombol filter kanan (`Semua` aktif biru `#1C69D4`, `BMW i`, `BMW X`, `Sedan`, `BMW M`).
   - Grid 3 kolom kartu putih (`rounded-[20px] border border-[#E5E7EB]`): area foto `#F4F6F9` + badge `Ready Stock` & badge keluarga, harga OTR berwarna **BMW Blue `#1C69D4`**, nama model bold, dan **4 mini-spec berikon sejajar** (`Engine/Battery`, `Power`, `Powertrain`, `Transmisi`).
7. **Dark Architectural Showcase + Overlapping White Performance Card (`media5` & `media6`)**:
   - Section gelap `#111317` (*"Melangkah ke Generasi Berikutnya"*) berisi **Kartu Putih Besar (`rounded-[24px]`)**: kiri judul + harga mulai + tombol `#1C69D4` `JELAJAHI →`; kanan 3 angka metrik besar dengan satuan berwarna `#1C69D4` (`510 HP`, `3.8s`, `582 km`); bawah galeri 2 foto interaktif + progress bar `#1C69D4` & panah `← →`.
8. **Split Showroom & Pricelist Finder (`media7`)**:
   - Kiri: Judul *two-tone* (*"Temukan BMW **impian Anda di Jakarta.**"*), tombol hitam `LIHAT PRICELIST →`, 3 poin jaminan (*24/7 Roadside Assistance*, *Harga OTR Transparan*, *Respon Cepat Business Consultant*), dan ringkasan kepuasan pemilik BMW.
   - Kanan: Bingkai gelap `rounded-[24px]` membungkus kartu pencarian cepat showroom/area Jakarta (`Jakarta Selatan`, `Jakarta Pusat`, `PIK`, `BSD`) + visual peta interaktif.
9. **Dark Matte Footer + Pill Newsletter + Giant Wordmark (`media8`)**:
   - Latar `#0E1013` kontras tegas: bagian atas *"Stay Ahead of the Drive."* + input email pill dengan tombol panah bundar `#1C69D4`, tengah **Giant Single-Line Wordmark** `BMW` (putih) + `JAKARTA` (aksen `#1C69D4`, `whitespace-nowrap`), bawah info dealer + 3 kolom link (`Explore`, `Experience`, `Discover`).

---

## Elevation & Depth

Menggunakan sistem elevasi **Crisp Matte & Selective Soft Shadow** (tanpa efek kaca buram):
- **Level 0 — Flat Canvas**: `#FFFFFF` / `#F6F7F9` tanpa shadow.
- **Level 1 — Card Hover**: `0 14px 34px rgba(17, 19, 23, 0.08)` pada kartu kendaraan & promo.
- **Level 2 — Floating Navbar & Performance Showcase Card**: `0 20px 50px rgba(17, 19, 23, 0.12)`.
- **Level 3 — Modal & Drawer**: `0 24px 64px rgba(17, 19, 23, 0.24)` dengan backdrop solid-gelap `rgba(17, 19, 23, 0.55)`.

---

## Shapes

- **Rounded Rectangles (`10px`)**: Tombol utama bergaya REVEX (`Test Drive →`, `Discover →`, `Cari`), tombol ikon kotak `#1C69D4`, dan field input/select.
- **Medium Radius (`14px`)**: Floating white navbar, badge status, dan kartu mini.
- **Large Radius (`20px`–`24px`)**: Kartu kendaraan, kartu bento, kartu kategori vertikal 3:4, banner promo biru, kartu putih showcase performa, dan frame lokasi showroom.
- **Pill (`9999px`)**: Input newsletter footer, tombol panah bundar, dan badge kecil `Ready Stock`.

---

## Components

- **Button Hierarchy**:
  - `btn-primary-blue` (`#1C69D4` teks putih, `rounded-[10px]`) untuk CTA utama konversi.
  - `btn-primary-dark` (`#111317` teks putih, `rounded-[10px]`) untuk tombol navigasi navbar & CTA kontras di latar putih.
  - `btn-white-solid` (`#FFFFFF` teks `#111317`, `rounded-[10px]`) untuk CTA di atas banner BMW Blue atau Hero.
- **Custom Select & Scroll Lock**: Seluruh `<select>` memakai custom chevron SVG berjarak `right 14px`; drawer & modal otomatis mengunci `overflow-y: hidden` pada `html` dan `body`; seluruh horizontal tabs memakai `.no-scrollbar overflow-y-hidden`.
- **Single Floating Action**: Kanan bawah hanya menampilkan 1 tombol bersih **WhatsApp Business Consultant** (`#1C69D4`).

---

## Do's and Don'ts

### Do's
- **Pertahankan keseimbangan Putih, Biru BMW (`#1C69D4`), dan Hitam Arsitektural (`#111317`)** agar ritme terang-gelap dari 9 referensi REVEX terasa premium dan autentik BMW.
- **Gunakan judul *two-tone*** (`#111317` + `#9CA3AF`) untuk menonjolkan frasa utama tanpa menambah kicker/eyebrow kecil di atas heading.
- **Tampilkan harga OTR dalam warna `#1C69D4` + `tabular-nums`** pada kartu katalog agar mata pengunjung langsung menangkap informasi inti.

### Don'ts
- **Jangan gunakan warna oranye dari referensi REVEX** — seluruh aksen oranye diganti ke **BMW Blue `#1C69D4`**.
- **Jangan gunakan efek glassmorphism/blur berat** pada kartu, navbar, maupun tombol.
- **Jangan membungkus Giant Wordmark di footer ke 2 baris** — selalu jaga 1 baris (`whitespace-nowrap`) dengan skala fluid `clamp()`.

---
name: BYD Arista Dealer UI Template (Light — BYD Red)
description: Crimson Precision Light — sistem desain showroom kendaraan listrik BYD Arista bertema terang bersih dengan aksen merah khas BYD (#D91E2A), struktur editorial CARVIX non-glassy untuk Vue 3 + Vue Router.
colors:
  bg-canvas: "#FFFFFF"
  surface-soft: "#F5F6F8"
  surface-elevated: "#FFFFFF"
  surface-input: "#F3F4F6"
  border-hairline: "#E5E7EB"
  border-strong: "#D1D5DB"
  ink-primary: "#111317"
  ink-secondary: "#4B5563"
  ink-muted: "#6B7280"
  byd-red: "#D70C19"
  byd-red-hover: "#B50914"
  byd-red-tint: "#FEF2F2"
  byd-red-border: "#FECACA"
  surface-dark-contrast: "#111317"
  status-ev: "#D91E2A"
  status-dm: "#1D4ED8"
  status-promo: "#B45309"
typography:
  display:
    fontFamily: "'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "clamp(2.5rem, 5.5vw, 4.75rem)"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "clamp(1.85rem, 3.4vw, 3rem)"
    fontWeight: 600
    lineHeight: 1.12
    letterSpacing: "-0.025em"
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
    letterSpacing: "0.04em"
rounded:
  xs: "6px"
  sm: "10px"
  md: "14px"
  lg: "18px"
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
    backgroundColor: "{colors.byd-red}"
    textColor: "{colors.bg-canvas}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "13px 26px"
  button-primary-hover:
    backgroundColor: "{colors.byd-red-hover}"
    textColor: "{colors.bg-canvas}"
  button-secondary:
    backgroundColor: "{colors.bg-canvas}"
    textColor: "{colors.ink-primary}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "12px 24px"
  input-matte:
    backgroundColor: "{colors.surface-input}"
    textColor: "{colors.ink-primary}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: "12px 16px"
    height: "48px"
  card-matte:
    backgroundColor: "{colors.surface-soft}"
    rounded: "{rounded.lg}"
    padding: "28px"
---

# Design System: BYD Arista Dealer UI Template (Light — BYD Red)

## Overview

**Creative North Star: "Crimson Precision Light"**

Sistem desain ini mengubah arsitektur showroom **BYD Arista** (`byd.arista-group.co.id`) ke **kanvas terang yang bersih, profesional, dan tajam** (`#FFFFFF` dan `#F5F6F8`) dengan **warna merah khas BYD (`#D91E2A`)** sebagai aksen primer dan penanda aksi utama. Seluruh pola komposisi unggulan dari referensi CARVIX tetap dipertahankan—hero sinematik dengan 2 kartu preview unggulan, 3 pilar keunggulan, koleksi produk dengan tab bertitik (`•`), daftar fasilitas bernomor `01`–`05`, dan *giant wordmark* di footer—namun tanpa efek *glassy* berlebihan.

**Key Characteristics:**
- **Crisp Light Surfaces (Non-Glassy)**: Dominasi putih murni `#FFFFFF` dan permukaan tonal abu lembut `#F5F6F8` dengan border tipis `#E5E7EB`.
- **Signature BYD Red (`#D91E2A`)**: Digunakan tegas pada tombol CTA utama, indikator titik & underline tab aktif, focus state, serta sorotan status aktif.
- **High-Contrast Editorial Typography**: `Space Grotesk` untuk display & label uppercase, `Inter` untuk spesifikasi teknis, harga OTR (`tabular-nums`), dan formulir.

## Colors

### Primary (BYD Brand Red)
- **BYD Red** (`#D91E2A`): Tombol aksi primer (`Jelajahi Produk`, `Book Test Drive`, `Kirim Konsultasi`), indikator tab aktif (`•` dan garis bawah `2px`), ring warna terpilih, serta aksen brand `BYD`.
- **BYD Red Hover** (`#B81420`): State hover tombol primer.
- **BYD Red Tint** (`#FEF2F2`) & **Border** (`#FECACA`): Latar ikon pilar, state chip terpilih pada Kalkulator Cicilan, dan badge EV halus.

### Neutral (Light Matte Surfaces & Ink)
- **Bg Canvas** (`#FFFFFF`): Kanvas utama halaman, header sticky, modal, dan kartu putih.
- **Surface Soft** (`#F5F6F8`): Kartu pilar, panel filter, kartu cabang dealer, dan latar footer.
- **Surface Input** (`#F3F4F6`): Latar field input, textarea, dan dropdown select (matte opaque).
- **Border Hairline** (`#E5E7EB`) & **Border Strong** (`#D1D5DB`): Pemisah kartu dan input.
- **Ink Primary** (`#111317`): Teks judul, nama model, harga OTR, dan label aktif.
- **Ink Secondary** (`#4B5563`): Deskripsi paragraf dan label spesifikasi.
- **Ink Muted** (`#6B7280`): Metadata sekunder, placeholder input, dan disclaimer.

## Typography
- Display & Headline: `'Space Grotesk'` (`tabular-nums` untuk harga OTR, simulasi kredit, dan indeks `01`–`05`).
- Body & UI: `'Inter'`.

## Layout, Elevation, Shapes & Components
- Container `max-width: 1280px`, section spacing `64px–112px`.
- Elevation datar berbasis tonal + border 1px (`shadow` lembut hanya untuk floating card & modal, zero neon/glassy glow).
- Radius konsisten: `9999px` (pill CTA), `18px` (kartu koleksi & panel), `14px` (kartu fitur/dealer), `10px` (input & kontrol).
- Semua `<select>` memakai custom chevron SVG `#4B5563` berjarak `right 14px`.

## Do's and Don'ts
- **Do**: Gunakan merah BYD (`#D91E2A`) secara tegas untuk CTA utama dan indikator aktif, diimbangi ruang putih lega agar terasa premium.
- **Don't**: Jangan memakai efek kaca buram berlebihan atau mewarnai seluruh latar halaman dengan merah pekat.

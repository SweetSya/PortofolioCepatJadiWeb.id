# Knowledge Base — BYD Arista Dealer FE Template (Vue 3 + Vue Router)

Folder `knowledges/` ini menjadi **Single Source of Truth** untuk membangun aplikasi Frontend Template Dealer & Showroom **BYD Arista** menggunakan **Vue 3** dan **Vue Router**.

## 1. Tujuan Proyek

Membangun aplikasi frontend dealer resmi **BYD Arista** berbasis **Vue 3 + Vue Router** yang:
- **Mengadopsi kelengkapan bisnis jaringan dealer EV nasional** dari `byd.arista-group.co.id` (katalog 8 lini EV & DM Hybrid, harga OTR berbasis lokasi kota, halaman detail produk dengan varian & warna interaktif, jaringan multi-cabang dealer, kalkulator cicilan, promo, test drive, konsultasi pembelian, dan booking servis).
- **Mengusung identitas visual *Obsidian Volt Precision*** (gelap-matte, arsitektural, tajam, dan berteknologi tinggi) yang terinspirasi dari 4 gambar referensi **CARVIX**, dengan **pengurangan efek glassy** sesuai arahan desain.
- **Modular & Template-ready**: seluruh data cabang, harga OTR per wilayah, model kendaraan, promo, dan konfigurasi kontak terpisah rapi dari lapisan UI.

## 2. Referensi Utama

| Aspek | Referensi | Fokus yang Diambil |
| :--- | :--- | :--- |
| **Konten, Route & Bisnis** | [byd.arista-group.co.id](https://byd.arista-group.co.id/) | 8 lini produk BYD (EV & DM), pilihan lokasi harga OTR, detail produk lengkap (tipe/varian, warna, fitur keselamatan & lainnya, spesifikasi, brosur), jaringan cabang dealer se-Indonesia, fasilitas dealer (Service Centre, Waiting Room, Wall Charger, Musholla, Kamar Mandi), promo, test drive, konsultasi pembelian, booking servis, dan kalkulator cicilan. |
| **Arah Visual & Layout** | 4 Gambar Referensi **CARVIX** *(disesuaikan: kurangi glassy)* | Tema gelap obsidian matte (`#07090B`), hero sinematik + 2 preview card, 3 kartu pilar matte, daftar layanan/fasilitas bernomor (`01`–`05`) dengan reveal foto saat aktif, grid koleksi mobil dengan tab indikator titik (`•`) & underline cyan-teal, form kontak split, dan *giant cropped brand wordmark* di footer. |

## 3. Daftar Dokumen Knowledge

0. [DESIGN.md](../DESIGN.md) — Sistem desain visual (*Obsidian Volt Precision* — matte dark non-glassy): design tokens YAML, warna, tipografi, layout, elevasi, komponen, dan Do's/Don'ts.
1. [01-benchmark-analysis.md](./01-benchmark-analysis.md) — Analisa konten & struktur `byd.arista-group.co.id` dipetakan ke pola visual 4 referensi CARVIX (beserta penyesuaian pengurangan efek glassy).
2. [02-routes-and-pages.md](./02-routes-and-pages.md) — Daftar lengkap **Route Vue Router** beserta rincian section, fitur, form, dan konten yang ditampilkan pada setiap halaman.
3. [03-components-and-features.md](./03-components-and-features.md) — Inventaris komponen reusable, fitur interaktif (Multi-Lokasi OTR, Kalkulator Cicilan, Color Switcher, Dealer Locator, WhatsApp Builder, Product Mega-Menu), dan standar UX.
4. [04-data-schema-and-template-architecture.md](./04-data-schema-and-template-architecture.md) — Struktur proyek Vue 3 + Vue Router, skema data multi-wilayah & multi-cabang, serta roadmap implementasi.
5. [05-hero-video-brief.md](./05-hero-video-brief.md) — Brief & prompt siap-pakai (Opsi A) untuk generate video Hero 10 detik (`public/videos/hero-byd.mp4`) beserta spesifikasi teknis dan perintah kompresi web.

## 4. Tech Stack Rencana

- **Framework**: Vue 3 (`<script setup>`, Composition API)
- **Routing**: Vue Router 4 (History mode, lazy-loaded route chunks, scrollBehavior, dynamic meta title)
- **Build Tool**: Vite
- **Styling**: Tailwind CSS v4 + CSS Design Tokens (`tokens.css`)
- **Ikon**: `lucide-vue-next` (stroke konsisten `1.75`)

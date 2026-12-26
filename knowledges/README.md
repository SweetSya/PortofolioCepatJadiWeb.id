# Knowledge Base — BMW Jakarta Dealer FE Template (Vue 3 + Vue Router)

Folder `knowledges/` ini menjadi **Single Source of Truth** untuk membangun aplikasi Frontend Template Showroom & Dealer Resmi **BMW Jakarta** menggunakan **Vue 3** dan **Vue Router**.

## 1. Tujuan Proyek

Membangun aplikasi frontend dealer resmi **BMW Jakarta** berbasis **Vue 3 + Vue Router** yang:
- **Mengadopsi kelengkapan konten, katalog, dan alur konversi** dari referensi [bmwjakarta.co.id](https://www.bmwjakarta.co.id/) (lini lengkap BMW Series, X-Series, BMW i Electric, dan M-Series; daftar harga / pricelist OTR Jakarta; simulasi kredit; booking Showroom & Home Test Drive; promo & ready stock; program purna jual BMW; serta newsroom/artikel).
- **Berorientasi konversi Business Consultant**: pengunjung dapat langsung berkonsultasi via WhatsApp dengan konteks model, varian, warna, simulasi cicilan, atau jadwal test drive yang sedang dipilih.
- **Modular & Template-ready**: seluruh data lini model, harga OTR/NIK, promo, artikel, dan informasi showroom terpisah rapi dari komponen UI.

> **Status Sistem Desain (`DESIGN.md`)**: *Siap!* Disusun dalam [DESIGN.md](../DESIGN.md) dengan arah **Bavarian Precision Editorial** (struktur 9 referensi REVEX + warna khas **BMW Blue `#1C69D4`** & **Pure White `#FFFFFF`**).

## 2. Daftar Dokumen Knowledge

0. [DESIGN.md](../DESIGN.md) — Sistem desain visual (*Bavarian Precision Editorial* — layout REVEX dengan palet BMW Blue `#1C69D4` & putih bersih): design tokens YAML, warna, tipografi, pemetaan 9 section layout, elevasi, komponen, dan Do's/Don'ts.
1. [01-benchmark-analysis.md](./01-benchmark-analysis.md) — Analisa situs referensi `bmwjakarta.co.id`, struktur lini model BMW (Series, X, i, M), program kepemilikan BMW Indonesia, dan pemetaan fitur inti.
2. [02-routes-and-pages.md](./02-routes-and-pages.md) — Daftar lengkap **Route Vue Router** beserta rincian section, elemen UI, form, dan konten yang ditampilkan di setiap halaman.
3. [03-components-and-features.md](./03-components-and-features.md) — Inventaris komponen reusable, fitur interaktif (Pricelist interaktif, Simulasi Kredit, Color & Trim Switcher, Product Mega-Menu, Home Test Drive, WhatsApp Builder), dan standar UX.
4. [04-data-schema-and-template-architecture.md](./04-data-schema-and-template-architecture.md) — Rencana struktur proyek Vue 3 + Vue Router, skema data lengkap BMW Jakarta, serta roadmap implementasi.

## 3. Tech Stack Rencana

- **Framework**: Vue 3 (`<script setup>`, Composition API)
- **Routing**: Vue Router 4 (History mode, lazy-loaded route chunks, scrollBehavior, dynamic document title)
- **Build Tool**: Vite
- **Styling**: Tailwind CSS v4 + CSS Design Tokens (`tokens.css` mengikuti `DESIGN.md` yang akan dibuat)
- **Ikon**: `lucide-vue-next`

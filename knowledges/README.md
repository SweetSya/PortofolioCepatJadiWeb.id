# Knowledge Base — Automotive Showroom FE Template (Vue 3 + Vue Router)

Dokumen di dalam folder `knowledges/` ini menjadi **sumber kebenaran (Single Source of Truth)** sebelum memulai implementasi aplikasi Frontend Template Showroom Otomotif menggunakan **Vue 3** dan **Vue Router**.

## 1. Tujuan Proyek

Membangun **aplikasi frontend template showroom mobil** berbasis **Vue 3 + Vue Router** yang:
- **Modern, premium, dan berorientasi konversi** (Test Drive, Konsultasi WhatsApp, Simulasi Kredit, Download Brosur).
- **Berbasis data/konfigurasi (Template-ready)**: mudah di-rebrand untuk dealer/showroom merek apa pun hanya dengan mengganti konfigurasi brand, tema warna, dan dataset JSON/TS.
- **Implementasi perdana menggunakan identitas & alur JAECOO** sebagai **role model utama**, diperkaya dengan fitur-fitur showroom unggulan dari **BYD Arista**.

## 2. Role Model Referensi

| Peran | Website Referensi | Fokus yang Diambil |
| :--- | :--- | :--- |
| **Role Model Utama** | [jaecoosurabayajatim.com](https://www.jaecoosurabayajatim.com/) | Struktur navigasi ringkas & elegan, alur halaman beranda, gaya katalog SUV/EV premium, galeri & testimoni serah terima, newsroom/artikel, form booking test drive terintegrasi WhatsApp, dan estetika visual modern-bold khas JAECOO. |
| **Role Model Pelengkap** | [byd.arista-group.co.id](https://byd.arista-group.co.id/) | Halaman detail produk mendalam (pilihan warna interaktif, varian & harga OTR, tab fitur & spesifikasi), kalkulator simulasi cicilan, halaman promo terdedikasi, fasilitas showroom, dan dukungan multi-cabang dealer (opsional). |

## 3. Daftar Dokumen Knowledge

0. [DESIGN.md](../DESIGN.md) — Sistem desain visual (*Airy Horizon Luxury*, terinspirasi dari referensi UI `media0` / VeloDrive): design tokens (YAML frontmatter), palet warna, tipografi, layout, elevasi, bentuk, komponen, dan Do's/Don'ts.
1. [01-benchmark-analysis.md](./01-benchmark-analysis.md) — Analisa perbandingan detail `jaecoosurabayajatim.com` vs `byd.arista-group.co.id` serta keputusan fitur yang diadopsi.
2. [02-routes-and-pages.md](./02-routes-and-pages.md) — Daftar lengkap **Route Vue Router** beserta rincian **apa saja yang ditampilkan** di setiap halaman (section, komponen, form, dan CTA).
3. [03-components-and-features.md](./03-components-and-features.md) — Inventaris komponen UI global & reusable, fitur interaktif (Kalkulator Cicilan, WhatsApp Builder, Lightbox, Color Switcher), serta arahan visual/UX.
4. [04-data-schema-and-template-architecture.md](./04-data-schema-and-template-architecture.md) — Rencana struktur proyek Vue 3 + Vue Router dan skema data konfigurasi agar template reusable untuk berbagai merek showroom.

## 4. Tech Stack Rencana

- **Framework**: Vue 3 (`<script setup>`, Composition API)
- **Routing**: Vue Router 4 (History Mode, Lazy-loaded routes, Dynamic Page Title/Meta, Scroll Behavior)
- **Build Tool**: Vite
- **Styling**: Tailwind CSS / CSS Variables (Design Tokens agar warna & tipografi mudah di-theme per brand)
- **Data Layer**: Modular Static/Config Data (siap disambungkan ke Headless CMS / REST API di fase berikutnya)

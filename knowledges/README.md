# Knowledge Base — Website Showroom Suzuki Ketapang (Vue 3 Template)

Dokumentasi ini menjadi fondasi bisnis, konten, data harga, routing, dan arsitektur aplikasi frontend showroom **Suzuki Ketapang** (Kalimantan Barat) berbasis **Vue 3 + Vue Router 4 + Vite + Tailwind CSS v4**.

## Identitas Proyek
- **Nama Brand / Dealer:** Suzuki Ketapang (Dealer Resmi Mobil Suzuki Ketapang — Kalimantan Barat)
- **Referensi Konten & Harga Utama:** `https://www.suzukipusatkaltimtara.com/` (diadaptasi ke wilayah operasional **Kabupaten Ketapang & Kayong Utara, Kalimantan Barat**)
- **Area Layanan Utama:** Delta Pawan (Kota Ketapang), Benua Kayong, Kendawangan, Sandai, Nanga Tayap, Marau, Manis Mata, serta Sukadana (Kayong Utara)
- **Segmen Produk Lengkap (10 Lini Model):**
  - **SUV & Crossover (Hybrid & 4x4):** XL7 Hybrid, Fronx, Grand Vitara, Jimny 3 Doors, Jimny 5 Doors
  - **Electric (BEV):** e-Vitara
  - **MPV & City Car:** All New Ertiga, S-Presso
  - **Commercial / Niaga:** New Carry Pick-Up, APV (Blind Van & Arena)

## Daftar Dokumen Knowledge
1. [01-benchmark-analysis.md](./01-benchmark-analysis.md) — Analisis `suzukipusatkaltimtara.com`, tabel harga referensi Kalimantan 10 lini Suzuki, dan adaptasi lokalisasi Suzuki Ketapang.
2. [02-routes-and-pages.md](./02-routes-and-pages.md) — Daftar lengkap 14 route Vue Router beserta struktur section setiap halaman.
3. [03-components-and-features.md](./03-components-and-features.md) — Spesifikasi komponen layout, katalog, kalkulator kredit, booking test drive, dan konversi WhatsApp.
4. [04-data-schema-and-template-architecture.md](./04-data-schema-and-template-architecture.md) — Struktur folder proyek, `site.config.js`, dan skema data 10 model Suzuki + varian + promo + purna jual.

## Status Tahapan
- [x] Riset benchmark `suzukipusatkaltimtara.com` (harga, tipe, promo, layanan)
- [x] Penyusunan folder `knowledges/` untuk **Suzuki Ketapang**
- [ ] Pembuatan `DESIGN.md` *(menunggu referensi desain visual dari user)*
- [ ] Implementasi aplikasi Vue 3 + Vue Router + aset visual Suzuki

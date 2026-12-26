# 03. Komponen Reusable, Fitur Interaktif & Standar UX — BYD Arista

Dokumen ini merinci inventaris komponen Vue 3 dan perilaku fitur interaktif untuk template **BYD Arista** dengan gaya **Obsidian Volt Precision** (dark matte, non-glassy).

---

## 1. Layout & Komponen Global

| Komponen | Lokasi | Fungsi & Perilaku |
| :--- | :--- | :--- |
| `DefaultLayout.vue` | `src/layouts/` | Wrapper utama: `AppNavbar` + `<router-view />` + `AppFooter` + `FloatingWhatsApp` + `CreditCalculatorModal`. |
| `AppNavbar.vue` | `src/components/layout/` | Header dark matte sticky + **TopBar** saat `scrollY === 0` (`justify-between`: info BYD Arista kiri, hotline WA & link Jaringan Dealer kanan). Di desktop, menu `Product` membuka **full-width matte mega-menu (`w-full`)** dengan tab kategori bertitik (`•`) dan gambar unit BYD; di mobile, `Product` langsung menuju `/product`. Tombol drawer memakai ikon 3 garis staggered asimetris. |
| `AppFooter.vue` | `src/components/layout/` | Gaya `media3`: kontak utama & email besar dengan panah `↗` di kiri, 3 kolom link ringkas (`Produk`, `Layanan`, `Perusahaan`) di kanan, dan **Giant Cropped Wordmark `BYD ARISTA`** di tepi bawah. |
| `FloatingWhatsApp.vue` | `src/components/layout/` | Satu tombol melayang bersih di kanan bawah khusus **WhatsApp Sales** (tidak menumpuk banyak tombol). |
| `PageHero.vue` | `src/components/common/` | Header halaman dalam bernuansa dark matte dengan subtle radial slate di tepi atas, breadcrumb, judul uppercase `Space Grotesk`, dan deskripsi ringkas. |

---

## 2. Komponen Domain Otomotif EV & CARVIX Patterns

### A. Showcase & Katalog
- `VehicleCard.vue`: Kartu koleksi bergaya `media2` (bingkai foto rasio `4:3` radius `18px`, latar `#101418`, border `1px solid #1F2832`, badge matte `BEV` / `DM-i`, teks nama model uppercase + harga OTR kota terpilih tepat di bawah gambar).
- `HeroFeaturedCards.vue`: 2 kartu preview matte di kanan-bawah hero (`media0`) untuk akses instan ke unit flagship (`BYD Sealion 7` & `BYD Seal`).
- `DotCategoryTabs.vue`: Komponen tab kategori reusable bergaya `media2` (`• SEMUA`, `• SUV`, `• SEDAN`, `• MPV`, `• HYBRID DM`) dengan titik indikator & garis bawah `#5EEAD4` pada tab aktif.
- `NumberedFacilityRows.vue`: Daftar baris horizontal bernomor `01`–`05` bergaya `media1` dengan background fotografi yang muncul halus saat baris dipilih/di-hover dan tombol panah bundar `↗`.

### B. Detail Produk & Multi-Wilayah
- `OtrLocationSelect.vue`: Pemilih kota OTR yang disinkronkan secara global via composable (`useLocationOtr.js`), sehingga ketika user memilih *Surabaya* atau *Bandung* di halaman Produk, harga OTR pada Detail Produk dan Kalkulator Cicilan ikut menyesuaikan otomatis.
- `ColorPicker.vue`: Pemilih warna eksterior interaktif di `/product/:slug` dengan ring aktif `#5EEAD4` dan disclaimer warna.
- `FeatureTabs.vue` & `SpecAccordion.vue`: Tab fitur (*Fitur Keselamatan* & *Fitur Lainnya*) serta accordion spesifikasi teknis EV/DM yang terstruktur rapi.

### C. Konversi & Jaringan Dealer
- `DealerCard.vue`: Kartu cabang BYD Arista (nama cabang, badge `3S`/`Fast Charging`, alamat, jam buka, tombol `Lihat Lokasi`, `WhatsApp`, dan `Test Drive`).
- `TestDriveForm.vue`: Form booking test drive reusable dengan dukungan query pre-fill `?model=...&dealer=...`.
- `CreditCalculator.vue` + `CreditCalculatorModal.vue`: Kalkulator simulasi kredit terintegrasi dengan `useLocationOtr.js` dan format pesan WhatsApp otomatis.
- `ConsultationForm.vue`: Form konsultasi pembelian & pertanyaan cepat bergaya `media3` (dipakai di Home bagian bawah dan halaman `/konsultasi-pembelian`).

---

## 3. Standar UX & Interaksi Wajib

1. **Body Scroll Lock (`useModal.js`)**:
   - Setiap kali Navigation Drawer, Modal Kalkulator Cicilan, atau Search Overlay terbuka, `overflow-y: hidden` otomatis diterapkan ke `html` dan `body` sehingga tidak pernah terjadi scrollbar ganda.
2. **Global Custom `<select>` (`select.field-input`)**:
   - Semua `<select>` menggunakan `appearance: none`, `padding-right: 42px`, dan chevron SVG terang (`#94A3B8`) di `right 14px center` agar tidak pernah menepi di browser mana pun.
3. **WhatsApp Deep-Link Generator (`src/utils/whatsapp.js`)**:
   - Helper terpusat untuk 5 skenario: Chat Umum, Tanya Detail Unit (membawa lokasi OTR, model, tipe, dan warna), Booking Test Drive, Ajukan Simulasi Cicilan, Booking Servis, dan Klaim Promo.
4. **Pengurangan Efek Glassy**:
   - Tidak ada `backdrop-filter: blur` berat pada kartu, tombol, atau input.
   - Seluruh tombol, input, dan kartu memakai warna permukaan matte opaque dengan border 1px yang tajam dan respons hover bersih.
